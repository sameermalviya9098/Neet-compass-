import React, { useState, useEffect } from "react";
import { Mnemonic, Flashcard, BookResource, Subject } from "../types";
import { 
  Brain, BookOpen, Star, RefreshCw, Layers, Sparkles, 
  ChevronRight, ArrowRight, CheckCircle2, ChevronDown, Award, Search,
  Play, Youtube, ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { syllabusHighlights } from "../data/highYieldTopics";
import { animatedVideos } from "../data/animatedVideos";

export default function NCERTHighlights() {
  const [activeSubTab, setActiveSubTab] = useState<"mnemonics" | "flashcards" | "books" | "highlights" | "videos">("highlights");
  const [loading, setLoading] = useState(true);

  const [mnemonics, setMnemonics] = useState<Mnemonic[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [books, setBooks] = useState<BookResource[]>([]);

  // Filtering
  const [selectedSubject, setSelectedSubject] = useState<Subject | "">("");
  const [selectedChapter, setSelectedChapter] = useState<string>("");
  const [highlightSearchQuery, setHighlightSearchQuery] = useState("");

  // Video Search & Playback State
  const [videoSearchQuery, setVideoSearchQuery] = useState("");
  const [selectedVideoChapter, setSelectedVideoChapter] = useState("");
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [playingHighlightVideoId, setPlayingHighlightVideoId] = useState<{ [key: string]: string | null }>({});

  // Flashcards active recall states
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcResults, setFcResults] = useState<{ [fcId: string]: boolean }>({});

  // Reset chapter filter on subject change
  useEffect(() => {
    setSelectedChapter("");
    setHighlightSearchQuery("");
    setVideoSearchQuery("");
    setSelectedVideoChapter("");
    setPlayingVideoId(null);
    setPlayingHighlightVideoId({});
  }, [selectedSubject]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [mnRes, fcRes, bkRes] = await Promise.all([
          fetch("/api/mnemonics"),
          fetch("/api/flashcards"),
          fetch("/api/books")
        ]);
        if (mnRes.ok) setMnemonics(await mnRes.json());
        if (fcRes.ok) setFlashcards(await fcRes.json());
        if (bkRes.ok) setBooks(await bkRes.json());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(true);
        // Add artificial delay for beautiful smooth compiling effect
        setTimeout(() => setLoading(false), 200);
      }
    };
    fetchData();
  }, []);

  const handleNextFlashcard = () => {
    setFcFlipped(false);
    setTimeout(() => {
      setFcIndex(prev => (prev < filteredFlashcards.length - 1 ? prev + 1 : 0));
    }, 150);
  };

  const handlePrevFlashcard = () => {
    setFcFlipped(false);
    setTimeout(() => {
      setFcIndex(prev => (prev > 0 ? prev - 1 : filteredFlashcards.length - 1));
    }, 150);
  };

  const handleMarkFlashcard = (id: string, mastered: boolean) => {
    setFcResults(prev => ({
      ...prev,
      [id]: mastered
    }));
    handleNextFlashcard();
  };

  // Filtered collections
  const filteredMnemonics = selectedSubject 
    ? mnemonics.filter(m => m.subject === selectedSubject) 
    : mnemonics;

  const filteredFlashcards = selectedSubject 
    ? flashcards.filter(f => f.subject === selectedSubject) 
    : flashcards;

  const filteredBooks = selectedSubject 
    ? books.filter(b => b.subject === selectedSubject) 
    : books;

  // Active recall math
  const masteredCount = Object.values(fcResults).filter(Boolean).length;
  const totalAttempted = Object.keys(fcResults).length;

  const activeFlashcard = filteredFlashcards[fcIndex];

  // Extract unique chapters for the selected subject
  const availableChapters = Array.from(
    new Set(
      syllabusHighlights
        .filter(h => !selectedSubject || h.subject === selectedSubject)
        .map(h => h.chapter)
    )
  );

  const filteredHighlights = syllabusHighlights.filter(h => {
    const matchSubject = !selectedSubject || h.subject === selectedSubject;
    const matchChapter = !selectedChapter || h.chapter === selectedChapter;
    const matchSearch = !highlightSearchQuery || 
      h.concept.toLowerCase().includes(highlightSearchQuery.toLowerCase()) ||
      h.summary.toLowerCase().includes(highlightSearchQuery.toLowerCase()) ||
      h.chapter.toLowerCase().includes(highlightSearchQuery.toLowerCase());
    return matchSubject && matchChapter && matchSearch;
  });

  return (
    <div className="space-y-6 font-sans" id="highlights-view">
      {/* SECTION BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Brain className="w-6 h-6 text-indigo-400" /> NCERT Syllabus Highlights & Memory Techniques
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Review core formulas, inorganic exceptions, biology mnemonic shortcuts, and launch active recall flashcard reviews to retain key edtech concepts easily.
        </p>

        {/* SUB NAVIGATION FOR HIGHLIGHTS */}
        <div className="flex flex-wrap gap-2 mt-6 border-b border-slate-800 pb-3 text-xs">
          <button
            onClick={() => { setActiveSubTab("highlights"); setSelectedSubject(""); }}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "highlights" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📋 High-Yield Chapters (Mapped)
          </button>
          <button
            onClick={() => { setActiveSubTab("videos"); setSelectedSubject(""); }}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "videos" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            🎥 Animated Video Lessons
          </button>
          <button
            onClick={() => { setActiveSubTab("mnemonics"); setSelectedSubject(""); }}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "mnemonics" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            💡 Memory Mnemonics
          </button>
          <button
            onClick={() => { setActiveSubTab("flashcards"); setSelectedSubject(""); setFcIndex(0); setFcFlipped(false); }}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "flashcards" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            🎴 Active Recall Flashcards
          </button>
          <button
            onClick={() => { setActiveSubTab("books"); setSelectedSubject(""); }}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "books" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📚 Books & Concept mapping
          </button>
        </div>
      </div>

      {/* GLOBAL SUBJECTS FILTER ROW */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 font-semibold uppercase">Filter Subject:</span>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedSubject("")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              selectedSubject === "" 
                ? "bg-rose-500/15 border-rose-500 text-rose-400" 
                : "bg-[#161f2a] border-[#243347] text-gray-400 hover:text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedSubject(Subject.BIOLOGY)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              selectedSubject === Subject.BIOLOGY 
                ? "bg-rose-500/15 border-rose-500 text-rose-400" 
                : "bg-[#161f2a] border-[#243347] text-gray-400 hover:text-white"
            }`}
          >
            Biology
          </button>
          <button
            onClick={() => setSelectedSubject(Subject.PHYSICS)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              selectedSubject === Subject.PHYSICS 
                ? "bg-rose-500/15 border-rose-500 text-rose-400" 
                : "bg-[#161f2a] border-[#243347] text-gray-400 hover:text-white"
            }`}
          >
            Physics
          </button>
          <button
            onClick={() => setSelectedSubject(Subject.CHEMISTRY)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              selectedSubject === Subject.CHEMISTRY 
                ? "bg-rose-500/15 border-rose-500 text-rose-400" 
                : "bg-[#161f2a] border-[#243347] text-gray-400 hover:text-white"
            }`}
          >
            Chemistry
          </button>
        </div>
      </div>

      {/* CORE DISPLAY PORTION */}
      {loading ? (
        <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400">
          <RefreshCw className="w-8 h-8 mx-auto animate-spin text-rose-400 mb-3" />
          <p className="text-xs">Compiling memory maps...</p>
        </div>
      ) : activeSubTab === "highlights" ? (
        /* HIGH-YIELD NCERT MAPPED TOPICS */
        <div className="space-y-4" id="high-yield-explorer">
          {/* FILTER & SEARCH PANEL */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-inner">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <Search className="w-4 h-4 text-rose-400" />
              </span>
              <input
                type="text"
                value={highlightSearchQuery}
                onChange={(e) => setHighlightSearchQuery(e.target.value)}
                placeholder="Search 100+ concepts or key terms..."
                className="w-full bg-[#0c1015] border border-[#243347] text-white rounded-xl py-2 pl-10 pr-10 text-xs focus:outline-none focus:border-rose-500/50 transition-colors"
              />
              {highlightSearchQuery && (
                <button 
                  onClick={() => setHighlightSearchQuery("")}
                  className="absolute right-3 top-2.5 text-xs text-gray-500 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Chapter Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-[11px] text-gray-400 font-semibold uppercase whitespace-nowrap">Select Chapter:</span>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="w-full md:w-64 bg-[#0c1015] border border-[#243347] text-gray-300 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-rose-500/50 transition-colors cursor-pointer"
              >
                <option value="">All Chapters (10-15 topics each)</option>
                {availableChapters.map((ch, i) => (
                  <option key={i} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats Badge */}
            <div className="text-right whitespace-nowrap hidden lg:block">
              <span className="text-[10px] text-gray-400 font-medium">
                Showing <strong className="text-rose-400 font-bold">{filteredHighlights.length}</strong> of <strong className="text-white">{syllabusHighlights.length}</strong> topics
              </span>
            </div>
          </div>

          {/* NO RESULTS VIEW */}
          {filteredHighlights.length === 0 ? (
            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-12 text-center text-gray-400 text-xs">
              <p className="font-semibold">No high-yielding topics match your filter or search query.</p>
              <button 
                onClick={() => { setSelectedChapter(""); setHighlightSearchQuery(""); }}
                className="text-rose-400 hover:underline mt-2 font-bold focus:outline-none"
              >
                Reset Chapter & Search Filters
              </button>
            </div>
          ) : (
            /* TOPICS LIST */
            <div className="space-y-4">
              {filteredHighlights.map((hl, idx) => {
                const matchingVideo = animatedVideos.find(
                  v => v.concept.toLowerCase() === hl.concept.toLowerCase() ||
                       hl.concept.toLowerCase().includes(v.concept.toLowerCase()) ||
                       v.concept.toLowerCase().includes(hl.concept.toLowerCase()) ||
                       v.title.toLowerCase().includes(hl.concept.toLowerCase())
                );
                const isPlaying = playingHighlightVideoId[`${hl.subject}-${hl.concept}`];

                return (
                  <div key={idx} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 hover:border-rose-500/10 transition-all space-y-3">
                    <div className="flex justify-between items-start flex-wrap gap-2 border-b border-[#243347] pb-2">
                      <div>
                        <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-md">
                          {hl.subject} Concept
                        </span>
                        <h4 className="text-white text-sm font-bold mt-2">{hl.concept}</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">Chapter: <span className="text-gray-300 font-medium">{hl.chapter}</span></p>
                      </div>

                      <div className="text-right">
                        <span className={`border text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                          hl.weightage === "Critical" ? "bg-red-500/10 border-red-500/20 text-red-400" :
                          hl.weightage === "High" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
                          "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                        }`}>
                          Weightage: {hl.weightage}
                        </span>
                        <div className="text-[10px] text-gray-500 mt-2 font-mono">Exam Years: {hl.mappingYear}</div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed font-normal whitespace-pre-line bg-[#0c1015]/40 p-4 rounded-xl border border-[#1e2a38]">
                      {hl.summary}
                    </p>

                    {/* Inline Animated Video Player */}
                    {matchingVideo && (
                      <div className="pt-3 border-t border-[#243347]/40 flex flex-col gap-3">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
                            <Youtube className="w-3.5 h-3.5 text-red-500" />
                            Animated Video by <strong className="text-gray-300">{matchingVideo.creator}</strong> ({matchingVideo.duration})
                          </span>
                          <button
                            onClick={() => {
                              const key = `${hl.subject}-${hl.concept}`;
                              setPlayingHighlightVideoId(prev => ({
                                ...prev,
                                [key]: prev[key] ? null : matchingVideo.youtubeId
                              }));
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border cursor-pointer ${
                              isPlaying
                                ? "bg-rose-500/20 border-rose-500 text-rose-300 shadow"
                                : "bg-[#0c1015] border-[#243347] text-rose-400 hover:text-rose-300 hover:border-rose-500/30"
                            }`}
                          >
                            <Play className="w-3 h-3 shrink-0" />
                            {isPlaying ? "Hide Animated Lesson" : "Play Animated Lesson"}
                          </button>
                        </div>

                        {isPlaying && (
                          <div className="space-y-2">
                            <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#243347] bg-black shadow-inner relative">
                              <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${isPlaying}?autoplay=1`}
                                title={matchingVideo.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="w-full h-full"
                              ></iframe>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 justify-between items-center bg-[#0c1015]/80 border border-[#243347]/40 rounded-xl p-3 text-[11px] text-gray-400">
                              <span className="flex items-center gap-1.5 text-rose-300">
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping shrink-0" />
                                Video displays "unavailable"? Some regions/devices require direct YouTube play.
                              </span>
                              <a
                                href={`https://www.youtube.com/watch?v=${isPlaying}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-lg font-bold flex items-center gap-1 shrink-0 transition-all text-xs"
                              >
                                Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeSubTab === "videos" ? (
        /* ANIMATED VIDEO LESSONS GALLERY */
        <div className="space-y-6" id="animated-video-library">
          
          {/* SEARCH & FILTER BAR */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-inner">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <Search className="w-4 h-4 text-indigo-400" />
              </span>
              <input
                type="text"
                value={videoSearchQuery}
                onChange={(e) => setVideoSearchQuery(e.target.value)}
                placeholder="Search animated lessons..."
                className="w-full bg-[#0c1015] border border-[#243347] text-white rounded-xl py-2 pl-10 pr-10 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
              {videoSearchQuery && (
                <button 
                  onClick={() => setVideoSearchQuery("")}
                  className="absolute right-3 top-2.5 text-xs text-gray-500 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Chapter Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-[11px] text-gray-400 font-semibold uppercase whitespace-nowrap">Select Chapter:</span>
              <select
                value={selectedVideoChapter}
                onChange={(e) => setSelectedVideoChapter(e.target.value)}
                className="w-full md:w-64 bg-[#0c1015] border border-[#243347] text-gray-300 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors cursor-pointer"
              >
                <option value="">All Video Chapters ({animatedVideos.length} total)</option>
                {Array.from(
                  new Set(
                    animatedVideos
                      .filter(v => !selectedSubject || v.subject === selectedSubject)
                      .map(v => v.chapter)
                  )
                ).map((ch, i) => (
                  <option key={i} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats Badge */}
            <div className="text-right whitespace-nowrap hidden lg:block">
              <span className="text-[10px] text-gray-400 font-medium">
                Active: <strong className="text-indigo-400 font-bold">{
                  animatedVideos.filter(v => {
                    const matchSubject = !selectedSubject || v.subject === selectedSubject;
                    const matchChapter = !selectedVideoChapter || v.chapter === selectedVideoChapter;
                    const matchSearch = !videoSearchQuery || 
                      v.title.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                      v.concept.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                      v.chapter.toLowerCase().includes(videoSearchQuery.toLowerCase());
                    return matchSubject && matchChapter && matchSearch;
                  }).length
                }</strong> of <strong className="text-white">{animatedVideos.length}</strong> animated lessons
              </span>
            </div>
          </div>

          {/* VIDEOS LISTING GRID */}
          {animatedVideos.filter(v => {
            const matchSubject = !selectedSubject || v.subject === selectedSubject;
            const matchChapter = !selectedVideoChapter || v.chapter === selectedVideoChapter;
            const matchSearch = !videoSearchQuery || 
              v.title.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
              v.concept.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
              v.chapter.toLowerCase().includes(videoSearchQuery.toLowerCase());
            return matchSubject && matchChapter && matchSearch;
          }).length === 0 ? (
            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-12 text-center text-gray-400 text-xs">
              <p className="font-semibold">No animated videos match your selection or search query.</p>
              <button 
                onClick={() => { setSelectedVideoChapter(""); setVideoSearchQuery(""); }}
                className="text-indigo-400 hover:underline mt-2 font-bold focus:outline-none"
              >
                Reset Filters & Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {animatedVideos
                .filter(v => {
                  const matchSubject = !selectedSubject || v.subject === selectedSubject;
                  const matchChapter = !selectedVideoChapter || v.chapter === selectedVideoChapter;
                  const matchSearch = !videoSearchQuery || 
                    v.title.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                    v.concept.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                    v.chapter.toLowerCase().includes(videoSearchQuery.toLowerCase());
                  return matchSubject && matchChapter && matchSearch;
                })
                .map((video) => {
                  const isCurrentlyPlaying = playingVideoId === video.id;

                  return (
                    <div key={video.id} className="bg-[#161f2a] border border-[#243347] rounded-3xl overflow-hidden hover:border-indigo-500/20 transition-all flex flex-col justify-between shadow-lg">
                      {/* Media Container (Thumbnail or Iframe player) */}
                      <div className="relative aspect-video bg-black w-full overflow-hidden border-b border-[#243347]">
                        {isCurrentlyPlaying ? (
                          <div className="w-full h-full relative group">
                            <iframe
                              width="100%"
                              height="100%"
                              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                              title={video.title}
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              className="w-full h-full"
                            ></iframe>
                            <div className="absolute bottom-2 left-2 right-2 bg-black/95 border border-slate-800 p-1.5 px-3 rounded-lg flex justify-between items-center text-[10px] text-gray-400 transition-all duration-300">
                              <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping shrink-0" />
                                Blocked?
                              </span>
                              <a
                                href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-rose-400 hover:text-rose-300 font-bold flex items-center gap-0.5"
                              >
                                Watch on YouTube <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div 
                            onClick={() => setPlayingVideoId(video.id)}
                            className="w-full h-full cursor-pointer relative group"
                          >
                            <img 
                              src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`} 
                              alt={video.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center" />
                            {/* YouTube Play Icon */}
                            <div className="absolute w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                            </div>
                            {/* Duration Badge */}
                            <div className="absolute bottom-3 right-3 bg-black/80 px-2.5 py-1 rounded-md text-[10px] font-bold text-white tracking-wider font-mono">
                              {video.duration}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Video Information Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-500/20 uppercase tracking-wide">
                              {video.subject} Lesson
                            </span>
                            <span className="text-gray-500 text-[10px] font-medium flex items-center gap-1">
                              <Youtube className="w-3.5 h-3.5 text-red-500" />
                              {video.creator}
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-white leading-snug hover:text-indigo-400 transition-colors">
                            {video.title}
                          </h4>

                          <div className="space-y-1">
                            <p className="text-[11px] text-gray-400">
                              Chapter: <span className="text-gray-300 font-medium">{video.chapter}</span>
                            </p>
                            <p className="text-[11px] text-gray-400">
                              Target Concept: <span className="text-indigo-300 font-semibold">{video.concept}</span>
                            </p>
                          </div>

                          <p className="text-xs text-gray-400 leading-relaxed font-normal bg-[#0c1015]/40 p-3 rounded-xl border border-[#1e2a38]">
                            {video.description}
                          </p>
                        </div>

                        {/* Interactive Play Controls */}
                        <div className="flex items-center gap-2 pt-3 border-t border-[#243347]/40">
                          <button
                            onClick={() => setPlayingVideoId(isCurrentlyPlaying ? null : video.id)}
                            className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all flex-1 cursor-pointer ${
                              isCurrentlyPlaying
                                ? "bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20"
                                : "bg-indigo-600 border border-indigo-600 text-white shadow hover:bg-indigo-500 hover:border-indigo-500"
                            }`}
                          >
                            <Play className="w-3.5 h-3.5" />
                            {isCurrentlyPlaying ? "Stop Lesson" : "Play Lesson"}
                          </button>
                          
                          <a
                            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center bg-[#0c1015] hover:bg-[#121921] border border-[#243347] text-gray-400 hover:text-white p-2 rounded-xl transition-all"
                            title="Open in YouTube"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      ) : activeSubTab === "mnemonics" ? (
        /* MNEMONICS CARDS GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMnemonics.map((mn) => (
            <div key={mn.id} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 hover:border-rose-500/10 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="bg-rose-500/10 text-rose-400 font-bold px-2.5 py-0.5 rounded-full uppercase border border-rose-500/20">
                    {mn.subject} shortcut
                  </span>
                  <span className="text-gray-500 font-medium">{mn.chapter}</span>
                </div>

                <h4 className="text-sm font-bold text-white mt-2">{mn.title}</h4>
                
                {/* Mnemonic phrase accent box */}
                <div className="bg-[#0c1015] border border-[#243347] p-3.5 rounded-xl text-center">
                  <div className="text-xs font-black text-emerald-400 italic font-sans">
                    "{mn.phrase}"
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">
                  <strong>Meaning:</strong> {mn.meaning}
                </p>
              </div>

              <div className="p-2.5 bg-[#0c1015]/60 rounded-lg text-[10px] text-rose-300 flex items-start gap-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-400" />
                <span><strong>Trick/Exceptions:</strong> {mn.trick}</span>
              </div>
            </div>
          ))}
        </div>
      ) : activeSubTab === "flashcards" ? (
        /* INTERACTIVE ACTIVE RECALL FLASHCARDS FLIP DECK */
        <div className="max-w-xl mx-auto space-y-6">
          {filteredFlashcards.length === 0 ? (
            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-12 text-center text-gray-400 text-xs">
              No flashcards matching the selection. Select an alternate subject!
            </div>
          ) : (
            <div className="space-y-4">
              {/* Progress counter */}
              <div className="flex items-center justify-between text-xs text-gray-400 px-1">
                <span>Active recall review: <strong className="text-white">{fcIndex + 1}</strong> of {filteredFlashcards.length}</span>
                <span className="bg-rose-500/10 text-rose-400 font-bold px-2 py-0.5 rounded-md border border-rose-500/20">
                  Mastered: {masteredCount} / {totalAttempted} cards
                </span>
              </div>

              {/* CARD CONTAINER WITH FLIP TRANSITION */}
              <div 
                onClick={() => setFcFlipped(!fcFlipped)}
                className="w-full min-h-[220px] bg-[#161f2a] border border-[#243347] rounded-3xl p-6 md:p-8 flex flex-col justify-between items-center text-center cursor-pointer relative shadow-lg overflow-hidden transition-all duration-300 hover:border-rose-500/30"
              >
                {/* Visual backgound layout grids */}
                <div className="absolute top-0 left-0 w-2 h-full bg-rose-500" />
                
                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                  {activeFlashcard.subject} &gt; {activeFlashcard.chapter}
                </span>

                <div className="my-4 px-4">
                  {!fcFlipped ? (
                    <h4 className="text-sm md:text-base font-bold text-white tracking-tight leading-relaxed">
                      {activeFlashcard.question}
                    </h4>
                  ) : (
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Master Answer</h4>
                      <div className="text-base md:text-lg font-black text-emerald-400">
                        {activeFlashcard.answer}
                      </div>
                      {activeFlashcard.explanation && (
                        <p className="text-[11px] text-gray-400 leading-relaxed italic max-w-sm mx-auto">
                          "{activeFlashcard.explanation}"
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-gray-500 font-semibold uppercase animate-pulse">
                  {fcFlipped ? "⚡ Click to view question card" : "💡 Click card to reveal answer sheet"}
                </span>
              </div>

              {/* ACTION CHOICES ROW */}
              <div className="flex gap-2">
                <button
                  onClick={handlePrevFlashcard}
                  className="bg-[#0c1015] hover:bg-[#121921] border border-[#243347] text-white px-4 py-2.5 rounded-xl text-xs font-bold flex-1 cursor-pointer"
                >
                  Previous
                </button>

                {fcFlipped && (
                  <>
                    <button
                      onClick={() => handleMarkFlashcard(activeFlashcard.id, false)}
                      className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2.5 rounded-xl text-xs font-bold flex-1 cursor-pointer"
                    >
                      Needs Review
                    </button>
                    <button
                      onClick={() => handleMarkFlashcard(activeFlashcard.id, true)}
                      className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-4 py-2.5 rounded-xl text-xs font-bold flex-1 cursor-pointer"
                    >
                      ✓ Mastered
                    </button>
                  </>
                )}

                <button
                  onClick={handleNextFlashcard}
                  className="bg-[#0c1015] hover:bg-[#121921] border border-[#243347] text-white px-4 py-2.5 rounded-xl text-xs font-bold flex-1 cursor-pointer"
                >
                  Skip / Next
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* BOOKS RECOMMENDED LIST MAPPING */
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">NEET Syllabus Mapped Reference Books</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredBooks.map((bk) => (
              <div key={bk.id} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 hover:border-rose-500/10 transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="bg-rose-500/10 text-rose-400 font-bold px-2.5 py-0.5 rounded-full uppercase border border-rose-500/20">
                      Sequence Rank #{bk.sequenceOrder}
                    </span>
                    <span className="text-gray-500 font-mono font-bold uppercase">{bk.difficulty}</span>
                  </div>

                  <h4 className="text-sm font-bold text-white mt-1">{bk.title}</h4>
                  <div className="text-[11px] text-gray-500 font-medium">Author: {bk.author} | Subject: {bk.subject}</div>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    {bk.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#243347] flex justify-between items-center">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Syllabus Chapters: <strong className="text-gray-300">{bk.chapter}</strong></span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    bk.priority === "High" ? "bg-red-500/10 text-red-400" :
                    bk.priority === "Medium" ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"
                  }`}>
                    Priority: {bk.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
