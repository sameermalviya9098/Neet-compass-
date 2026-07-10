import React, { useState, useEffect } from "react";
import { 
  Cloud, FolderOpen, FileText, Plus, Search, Trash2, ExternalLink, 
  Check, RefreshCw, AlertTriangle, User, LogOut, CheckCircle2, FileUp, Sparkles, Folder
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  initAuth, googleSignIn, logout, searchDriveFiles, 
  createFolderIfNotExist, uploadFileToDrive, deleteDriveFile, DriveFile 
} from "../lib/googleDriveHelper";
import { User as FirebaseUser } from "firebase/auth";

export default function GoogleDriveModule() {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<"library" | "backup">("library");

  // Library/Search State
  const [searchTerm, setSearchTerm] = useState("");
  const [mimeTypeFilter, setMimeTypeFilter] = useState("");
  const [driveFiles, setDriveFiles] = useState<DriveFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);

  // Backup & Writing State
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  // Custom Modal States (Confirmation & Operations)
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<() => Promise<void>>(() => async () => {});
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmDesc, setConfirmDesc] = useState("");
  const [confirmBtnText, setConfirmBtnText] = useState("Confirm");
  const [confirmBtnColor, setConfirmBtnColor] = useState("bg-indigo-600 hover:bg-indigo-500");

  useEffect(() => {
    // Listen to authentication changes
    const unsubscribe = initAuth(
      (user, token) => {
        setFirebaseUser(user);
        setAccessToken(token);
        setLoadingAuth(false);
        fetchFiles(token);
      },
      () => {
        setFirebaseUser(null);
        setAccessToken(null);
        setLoadingAuth(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleConnect = async () => {
    setLoadingAuth(true);
    setDriveError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setFirebaseUser(result.user);
        setAccessToken(result.accessToken);
        fetchFiles(result.accessToken);
      }
    } catch (err: any) {
      console.error(err);
      setDriveError(err.message || "Failed to authenticate with Google Drive.");
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleDisconnect = async () => {
    setLoadingAuth(true);
    try {
      await logout();
      setFirebaseUser(null);
      setAccessToken(null);
      setDriveFiles([]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAuth(false);
    }
  };

  const fetchFiles = async (tokenStr: string, customSearch: string = "") => {
    setLoadingFiles(true);
    setDriveError(null);
    try {
      const files = await searchDriveFiles(tokenStr, customSearch, mimeTypeFilter);
      setDriveFiles(files);
    } catch (err: any) {
      console.error(err);
      setDriveError("Failed to fetch Google Drive files. The access token might be expired. Please sign in again.");
    } finally {
      setLoadingFiles(false);
    }
  };

  const triggerConfirmation = (
    title: string,
    desc: string,
    action: () => Promise<void>,
    btnText: string = "Confirm",
    btnColor: string = "bg-indigo-600 hover:bg-indigo-500"
  ) => {
    setConfirmTitle(title);
    setConfirmDesc(desc);
    setConfirmAction(() => action);
    setConfirmBtnText(btnText);
    setConfirmBtnColor(btnColor);
    setShowConfirmModal(true);
  };

  const handleExecuteConfirmedAction = async () => {
    setShowConfirmModal(false);
    try {
      await confirmAction();
    } catch (err: any) {
      console.error(err);
      setDriveError(err.message || "An error occurred during operation.");
    }
  };

  const handleDeleteFile = (fileId: string, fileName: string) => {
    if (!accessToken) return;
    
    triggerConfirmation(
      "Permanently Delete File?",
      `Are you sure you want to delete "${fileName}" from your Google Drive? This action is irreversible and will move the file to trash/permanent removal.`,
      async () => {
        setLoadingFiles(true);
        await deleteDriveFile(accessToken, fileId);
        await fetchFiles(accessToken, searchTerm);
      },
      "Delete Permanently",
      "bg-red-600 hover:bg-red-500"
    );
  };

  const handleSaveCustomNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken || !noteTitle.trim() || !noteContent.trim()) return;

    triggerConfirmation(
      "Save Note to Google Drive",
      `This will create a new file named "${noteTitle.trim()}.md" inside a "NEET Compass Materials" folder in your personal Google Drive workspace. Do you wish to proceed?`,
      async () => {
        setSavingNote(true);
        setSaveSuccess(null);
        try {
          const folderId = await createFolderIfNotExist(accessToken, "NEET Compass Materials");
          await uploadFileToDrive(
            accessToken,
            `${noteTitle.trim()}.md`,
            noteContent,
            "text/markdown",
            folderId
          );
          setSaveSuccess(`Successfully saved "${noteTitle.trim()}.md" to your Google Drive folder!`);
          setNoteTitle("");
          setNoteContent("");
          fetchFiles(accessToken, searchTerm);
        } catch (err: any) {
          console.error(err);
          setDriveError(err.message || "Failed to save custom note.");
        } finally {
          setSavingNote(false);
        }
      }
    );
  };

  const handleUploadHighYieldTemplate = (templateName: string, title: string, content: string) => {
    if (!accessToken) return;

    triggerConfirmation(
      `Upload NEET Study Template`,
      `Are you sure you want to upload the "${templateName}" study cheat sheet to your Google Drive? This creates a Markdown file inside the "NEET Compass Materials" folder.`,
      async () => {
        setLoadingFiles(true);
        try {
          const folderId = await createFolderIfNotExist(accessToken, "NEET Compass Materials");
          await uploadFileToDrive(
            accessToken,
            title,
            content,
            "text/markdown",
            folderId
          );
          setSaveSuccess(`Successfully uploaded "${title}" template!`);
          fetchFiles(accessToken, searchTerm);
        } catch (err: any) {
          console.error(err);
          setDriveError(err.message || "Failed to upload template.");
        } finally {
          setLoadingFiles(false);
        }
      }
    );
  };

  const templates = [
    {
      name: "Biology: Genetics Revision Cheat Sheet",
      title: "NEET_Genetics_Mendelian_Summary.md",
      content: `# NEET High-Yield Biology Cheat Sheet: Genetics & Inheritance
## 1. Mendelian Laws of Inheritance
- **Law of Dominance**: Characters are controlled by discrete units called factors (alleles) which occur in pairs. One is dominant over the other.
- **Law of Segregation**: Alleles do not blend, both characters are recovered in F2. Gametes get only one allele. (Universal Law)
- **Law of Independent Assortment**: Segregation of one pair of traits is completely independent of another. (Applicable to dihybrid crosses on different chromosomes).

## 2. Key Genetic Ratios
- **Monohybrid Phenotypic Ratio**: 3 : 1
- **Monohybrid Genotypic Ratio**: 1 : 2 : 1
- **Dihybrid Phenotypic Ratio**: 9 : 3 : 3 : 1
- **Incomplete Dominance (Mirabilis jalapa)**: 1 : 2 : 1 (Phenotypic & Genotypic)
- **Codominance (ABO blood grouping)**: Shared dominance, controlled by gene I (three alleles: I^A, I^B, i)
`
    },
    {
      name: "Physics: Electrostatics Formula Sheet",
      title: "NEET_Physics_Electrostatics_Formulae.md",
      content: `# NEET Physics: Electrostatics & Potential Formulas
## 1. Coulomb's Law
Force between two point charges:
$$F = k \\cdot \\frac{q_1 \\cdot q_2}{r^2}$$
where $k = \\frac{1}{4\\pi\\varepsilon_0} \\approx 9 \\times 10^9 \\text{ N m}^2/\\text{C}^2$.

## 2. Electric Field Intensity (E)
- **Point Charge**: $E = k \\cdot \\frac{q}{r^2}$
- **Infinite Line Charge**: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$
- **Infinite Sheet of Charge**: $E = \\frac{\\sigma}{2\\varepsilon_0}$
- **Electric Dipole (Axial)**: $E_a = k \\cdot \\frac{2p}{r^3}$
- **Electric Dipole (Equatorial)**: $E_e = -k \\cdot \\frac{p}{r^3}$

## 3. Potential & Capacitance
- **Potential (V)**: $V = k \\cdot \\frac{q}{r}$
- **Capacitance of Parallel Plate**: $C = \\frac{\\varepsilon_0 A}{d}$
`
    },
    {
      name: "Chemistry: Physical Kinetics Cheat Sheet",
      title: "NEET_Chemistry_Kinetics_Formulas.md",
      content: `# NEET Chemistry: High-Yield Physical Kinetics Notes
## 1. Zero-Order Reactions
- **Rate Equation**: $k = \\frac{[A]_0 - [A]_t}{t}$
- **Half-Life ($t_{1/2}$)**: $t_{1/2} = \\frac{[A]_0}{2k}$
- **Unit of Rate Constant (k)**: $\\text{mol L}^{-1} \\text{s}^{-1}$

## 2. First-Order Reactions
- **Rate Equation**: $k = \\frac{2.303}{t} \\log \\frac{[A]_0}{[A]_t}$
- **Half-Life ($t_{1/2}$)**: $t_{1/2} = \\frac{0.693}{k}$
- **99.9% Completion Time**: $t_{99.9\\%} \\approx 10 \\times t_{1/2}$
- **Unit of Rate Constant (k)**: $\\text{s}^{-1}$
`
    }
  ];

  const formatBytes = (bytes?: number) => {
    if (!bytes) return "Unknown size";
    const b = parseInt(bytes.toString());
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    return (b / 1048576).toFixed(1) + " MB";
  };

  const formatDate = (isoStr?: string) => {
    if (!isoStr) return "";
    return new Date(isoStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="space-y-6 font-sans" id="google-drive-view">
      {/* SECTION BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
          <Cloud className="w-6 h-6 text-teal-400" /> Google Drive Cloud Workspace
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Securely link your Google account to back up high-yield NEET study schedules, upload handwritten mock notes, or browse external revision guides directly in your workspace.
        </p>

        {/* CONNECTION CARD / STATUS AREA */}
        <div className="mt-6 p-4 bg-[#0F172A] border border-slate-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
              firebaseUser ? "bg-teal-500/10 border-teal-500/20 text-teal-400" : "bg-slate-800/50 border-slate-700 text-slate-400"
            }`}>
              <User className="w-5 h-5" />
            </div>
            {firebaseUser ? (
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  Connected to Google Drive
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                </div>
                <div className="text-[10px] text-slate-400 font-mono">{firebaseUser.email}</div>
              </div>
            ) : (
              <div>
                <div className="text-xs font-bold text-slate-300">Google Drive Offline</div>
                <p className="text-[10px] text-slate-500">Sign in to sync, backup, and pull study worksheets securely.</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {firebaseUser ? (
              <button
                onClick={handleDisconnect}
                disabled={loadingAuth}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" /> Disconnect
              </button>
            ) : (
              <button
                onClick={handleConnect}
                disabled={loadingAuth}
                className="gsi-material-button text-xs font-bold px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all cursor-pointer shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2"
              >
                {loadingAuth ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Cloud className="w-4 h-4 shrink-0 text-white" />
                    <span>Connect Google Drive</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {firebaseUser && (
          /* SUB TAB SELECTION */
          <div className="flex gap-2 mt-6 border-b border-slate-800 pb-3 text-xs">
            <button
              onClick={() => setActiveSubTab("library")}
              className={`px-4 py-2 font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeSubTab === "library" 
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-500/20" 
                  : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" /> Search & Browse Notes
            </button>
            <button
              onClick={() => setActiveSubTab("backup")}
              className={`px-4 py-2 font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeSubTab === "backup" 
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-500/20" 
                  : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
              }`}
            >
              <FileUp className="w-3.5 h-3.5" /> Export & Upload backups
            </button>
          </div>
        )}
      </div>

      {driveError && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-400 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold">Sync Error</h4>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">{driveError}</p>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3 text-emerald-400 text-xs">
          <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
          <span>{saveSuccess}</span>
          <button 
            onClick={() => setSaveSuccess(null)}
            className="ml-auto text-slate-500 hover:text-white text-[10px]"
          >
            Dismiss
          </button>
        </div>
      )}

      {!firebaseUser ? (
        /* PROMPT SIGN-IN CONTAINER */
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-10 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
            <Cloud className="w-8 h-8" />
          </div>
          <h3 className="text-white font-bold text-base">Authorize Google Drive Sync</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Take full command of your studies. Authenticating grants NEET Compass safe permissions to save your customized study timetables or fetch review files from your drive storage.
          </p>
          <button
            onClick={handleConnect}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Cloud className="w-4 h-4" /> Grant Access with Google
          </button>
        </div>
      ) : activeSubTab === "library" ? (
        /* BROWSE & SEARCH FILES UI */
        <div className="space-y-6">
          <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search files by name in your Drive (e.g. 'NEET', 'physics', 'notes')..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && fetchFiles(accessToken!, searchTerm)}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <select
                value={mimeTypeFilter}
                onChange={(e) => {
                  setMimeTypeFilter(e.target.value);
                  // Refresh files list with new mime type
                  setTimeout(() => fetchFiles(accessToken!, searchTerm), 10);
                }}
                className="bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2 text-white text-xs focus:outline-none focus:border-teal-500 shrink-0"
              >
                <option value="">All File Types</option>
                <option value="text/markdown">Markdown Notes (.md)</option>
                <option value="application/pdf">PDF Documents (.pdf)</option>
                <option value="application/vnd.google-apps.folder">Folders</option>
              </select>

              <button
                onClick={() => fetchFiles(accessToken!, searchTerm)}
                disabled={loadingFiles}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shrink-0 transition-all cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingFiles ? "animate-spin" : ""}`} />
                <span>Search</span>
              </button>
            </div>

            {loadingFiles ? (
              <div className="py-12 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-400 rounded-full animate-spin" />
                <span className="text-xs text-slate-400">Scanning Google Drive database...</span>
              </div>
            ) : driveFiles.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-slate-800 rounded-xl">
                <FolderOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h4 className="text-xs font-bold text-slate-300">No matching files found</h4>
                <p className="text-[10px] text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  We couldn't locate any items matching your criteria. Try uploading study sheets in the next tab or broadening your query!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {driveFiles.map((file) => (
                  <div 
                    key={file.id}
                    className="p-3 bg-[#0F172A] border border-slate-800 hover:border-slate-700/80 rounded-xl flex items-center justify-between gap-3 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                        {file.mimeType === "application/vnd.google-apps.folder" ? (
                          <Folder className="w-4.5 h-4.5" />
                        ) : (
                          <FileText className="w-4.5 h-4.5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-semibold text-white truncate pr-2" title={file.name}>
                          {file.name}
                        </h4>
                        <div className="flex gap-2 items-center text-[9px] text-slate-500 font-mono mt-0.5">
                          <span>{formatBytes(file.size as any)}</span>
                          <span>•</span>
                          <span>{formatDate(file.createdTime)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 bg-[#1E293B] hover:bg-[#334155] border border-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                          title="Open/Preview File"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        onClick={() => handleDeleteFile(file.id, file.name)}
                        className="p-1.5 bg-[#1E293B] hover:bg-red-500/15 border border-slate-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                        title="Delete File"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* BACKUP & EXPORTS TAB */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick-Upload NEET templates */}
          <div className="lg:col-span-1 bg-[#1E293B] border border-slate-800 rounded-2xl p-5 space-y-4 h-fit">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> NEET Revision Templates
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Instantly push high-yield scientific templates and quick recall summaries straight to your synced folder for self-study and printing.
            </p>

            <div className="space-y-3 pt-1">
              {templates.map((tmpl) => (
                <div 
                  key={tmpl.name} 
                  className="p-3 bg-[#0F172A] border border-slate-800 rounded-xl hover:border-teal-500/40 transition-colors"
                >
                  <h4 className="text-[11px] font-bold text-slate-200 mb-2">{tmpl.name}</h4>
                  <button
                    onClick={() => handleUploadHighYieldTemplate(tmpl.name, tmpl.title, tmpl.content)}
                    className="w-full text-center bg-teal-600/10 hover:bg-teal-600 text-teal-400 hover:text-white font-bold py-1.5 rounded-lg text-[10px] border border-teal-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <FileUp className="w-3 h-3" /> Push to Google Drive
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Create custom study note form */}
          <div className="lg:col-span-2 bg-[#1E293B] border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-teal-400" /> Write Study Note & Sync to Cloud
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Jot down essential organic chemical equations, biological exceptions, or physical concepts below. Saving compiles it to a rich Markdown document instantly synced to your Drive directory.
            </p>

            <form onSubmit={handleSaveCustomNote} className="space-y-4 pt-1">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Note Title
                </label>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="e.g. Zoology Exception List, Mechanics Formula Matrix"
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4.5 py-2.5 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Revision Notes Content (Supports Markdown)
                </label>
                <textarea
                  required
                  rows={8}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder={`# Quick Notes Heading\n- Write down your chemical formulas...\n- List taxonomic order: Dear King Philip Came Over...\n- Outline high-yield NCERT chapters...`}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4.5 py-3 text-white text-xs focus:outline-none focus:border-teal-500 font-mono resize-none leading-relaxed"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingNote}
                  className="bg-teal-600 hover:bg-teal-500 disabled:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-all shadow-lg hover:shadow-teal-500/25 cursor-pointer flex items-center gap-2"
                >
                  {savingNote ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving to Drive...</span>
                    </>
                  ) : (
                    <>
                      <FileUp className="w-3.5 h-3.5" />
                      <span>Save Study Note to Google Drive</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRMATION DIALOG MODAL */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-6 relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm tracking-tight truncate">
                    {confirmTitle}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {confirmDesc}
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExecuteConfirmedAction}
                  className={`${confirmBtnColor} text-white font-bold py-2 px-5 rounded-xl text-xs transition-all shadow-md cursor-pointer`}
                >
                  {confirmBtnText}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
