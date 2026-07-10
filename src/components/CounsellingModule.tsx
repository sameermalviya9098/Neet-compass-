import React, { useState, useEffect } from "react";
import { College, Cutoff, CounsellingGuide } from "../types";
import { 
  Search, ShieldCheck, HelpCircle, ArrowRightLeft, 
  MapPin, Landmark, DollarSign, Award, ChevronDown, CheckSquare, Sparkles, Compass 
} from "lucide-react";
import { motion } from "motion/react";

export default function CounsellingModule() {
  const [activeSubTab, setActiveSubTab] = useState<"predictor" | "comparator" | "cutoffs" | "guides">("predictor");
  
  // Predictor state
  const [predScore, setPredScore] = useState<number | "">("");
  const [predRank, setPredRank] = useState<number | "">("");
  const [predState, setPredState] = useState("Maharashtra");
  const [predCategory, setPredCategory] = useState("GEN");
  const [predQuota, setPredQuota] = useState<"All India Quota" | "State Quota">("All India Quota");
  const [predSeatType, setPredSeatType] = useState<"Government" | "Private" | "">("");
  const [predictionResults, setPredictionResults] = useState<any>(null);
  const [predicting, setPredicting] = useState(false);

  // Database lists fetched from Express server
  const [colleges, setColleges] = useState<College[]>([]);
  const [cutoffs, setCutoffs] = useState<Cutoff[]>([]);
  const [guides, setGuides] = useState<CounsellingGuide[]>([]);

  // Comparator state
  const [compColl1, setCompColl1] = useState("");
  const [compColl2, setCompColl2] = useState("");
  const [compResult, setCompResult] = useState<any>(null);

  // Cutoffs lookup state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterState, setFilterState] = useState("");
  const [filterCategory, setFilterCategory] = useState("GEN");
  const [filterQuota, setFilterQuota] = useState("");
  const [filterRound, setFilterRound] = useState("");

  const categories = ["GEN", "OBC", "SC", "ST", "EWS"];
  const indianStates = [
    "Delhi", "Maharashtra", "Tamil Nadu", "Karnataka", "Uttar Pradesh", "Rajasthan"
  ];

  // Fetch initial db collections
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [colRes, cutRes, gdRes] = await Promise.all([
          fetch("/api/colleges"),
          fetch("/api/cutoffs"),
          fetch("/api/counselling")
        ]);
        if (colRes.ok) setColleges(await colRes.json());
        if (cutRes.ok) setCutoffs(await cutRes.json());
        if (gdRes.ok) setGuides(await gdRes.json());
      } catch (err) {
        console.error("Error fetching counselling records:", err);
      }
    };
    fetchData();
  }, []);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setPredicting(true);
    setPredictionResults(null);

    try {
      const res = await fetch("/api/predict/colleges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score: predScore || undefined,
          rank: predRank || undefined,
          state: predState,
          category: predCategory,
          quota: predQuota,
          seatType: predSeatType || undefined
        }),
      });
      if (res.ok) {
        setPredictionResults(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPredicting(false);
    }
  };

  const handleCompare = () => {
    if (!compColl1 || !compColl2) return;
    const c1 = colleges.find(c => c.id === compColl1);
    const c2 = colleges.find(c => c.id === compColl2);
    if (!c1 || !c2) return;

    // Get cutoff trends for both
    const cuts1 = cutoffs.filter(cut => cut.collegeId === c1.id && cut.category === "GEN" && cut.quota === "All India Quota" && cut.round === 1);
    const cuts2 = cutoffs.filter(cut => cut.collegeId === c2.id && cut.category === "GEN" && cut.quota === "All India Quota" && cut.round === 1);

    setCompResult({
      coll1: c1,
      coll2: c2,
      cutoffs1: cuts1,
      cutoffs2: cuts2
    });
  };

  return (
    <div className="space-y-6 font-sans" id="counselling-view">
      {/* SECTION BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Landmark className="w-6 h-6 text-indigo-400" /> Counselling & College Predictor Hub
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Search over last 5 years' MCC All India Quota and State Quota allotment ranks. Predict likely medical college seat prospects or compare college fee structures side-by-side.
        </p>

        {/* TAB NAVIGATION */}
        <div className="flex flex-wrap gap-2 mt-6 border-b border-slate-800 pb-3 text-xs">
          <button
            onClick={() => setActiveSubTab("predictor")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "predictor" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            🔮 College Seat Predictor
          </button>
          <button
            onClick={() => setActiveSubTab("comparator")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "comparator" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            ⚖️ Side-by-Side Comparison
          </button>
          <button
            onClick={() => setActiveSubTab("cutoffs")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "cutoffs" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📊 Cutoffs Lookup (5 Years)
          </button>
          <button
            onClick={() => setActiveSubTab("guides")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeSubTab === "guides" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📋 Official Steps & Checklists
          </button>
        </div>
      </div>

      {/* SUB-VIEW CONDITIONAL RENDERING */}
      {activeSubTab === "predictor" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CRITERIA FORM */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 h-fit">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#243347] pb-2">
              Allotment Criteria
            </h3>
            
            <form onSubmit={handlePredict} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-400 mb-1">NEET UG Score</label>
                  <input
                    type="number"
                    min="100"
                    max="720"
                    value={predScore}
                    onChange={(e) => { setPredScore(e.target.value === "" ? "" : Number(e.target.value)); setPredRank(""); }}
                    placeholder="e.g. 680"
                    className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-400 mb-1">Or NEET Air Rank</label>
                  <input
                    type="number"
                    min="1"
                    value={predRank}
                    onChange={(e) => { setPredRank(e.target.value === "" ? "" : Number(e.target.value)); setPredScore(""); }}
                    placeholder="e.g. 1500"
                    className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-400 mb-1">Home State</label>
                <select
                  value={predState}
                  onChange={(e) => setPredState(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  {indianStates.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-400 mb-1">Counselling Quota</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPredQuota("All India Quota")}
                    className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold ${
                      predQuota === "All India Quota" 
                        ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                        : "bg-[#0c1015] border-[#243347] text-gray-400"
                    }`}
                  >
                    AIQ (15%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPredQuota("State Quota")}
                    className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold ${
                      predQuota === "State Quota" 
                        ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                        : "bg-[#0c1015] border-[#243347] text-gray-400"
                    }`}
                  >
                    State Quota (85%)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-400 mb-1">Seat Category</label>
                  <select
                    value={predCategory}
                    onChange={(e) => setPredCategory(e.target.value)}
                    className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-400 mb-1">College Type</label>
                  <select
                    value={predSeatType}
                    onChange={(e) => setPredSeatType(e.target.value as any)}
                    className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    <option value="">All Types</option>
                    <option value="Government">Government Only</option>
                    <option value="Private">Private Only</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 mt-4 cursor-pointer"
              >
                <span>🔮 Predict My College Chances</span>
              </button>
            </form>

            <div className="mt-5 p-3.5 bg-[#0c1015] rounded-xl border border-[#243347] text-[10px] text-gray-400 leading-relaxed">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 mb-1 inline" /> Predictions are estimations computed via historical round-by-round seat allotment benchmarks. Real counseling cutoffs vary according to target year paper difficulties and student distributions.
            </div>
          </div>

          {/* RESULTS VIEW */}
          <div className="lg:col-span-2 space-y-4">
            {predictionResults ? (
              <div className="space-y-4">
                <div className="bg-[#1e2c38]/40 border border-[#2d4154] p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">NEET Metric Map</span>
                    <h4 className="text-white text-lg font-bold">
                      Predicted Score: <span className="font-mono text-emerald-400">{predictionResults.predictedScore}</span>
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">Estimated AIR Rank</span>
                    <h4 className="text-white text-lg font-bold font-mono text-teal-400">
                      #{predictionResults.predictedRank.toLocaleString()}
                    </h4>
                  </div>
                </div>

                {predictionResults.predictions.length === 0 ? (
                  <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-10 text-center text-gray-400">
                    <HelpCircle className="w-10 h-10 mx-auto text-gray-600 mb-2" />
                    <p className="text-sm">No exact college matches found for the criteria.</p>
                    <p className="text-xs mt-1">Try relaxing category filters or adding Private/Deemed universities.</p>
                  </div>
                ) : (
                  <div className="bg-[#161f2a] border border-[#243347] rounded-2xl overflow-hidden shadow-lg">
                    <div className="p-4 bg-[#0c1015]/40 border-b border-[#243347] flex justify-between items-center">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Matched Seat Predictions</h4>
                      <span className="text-[10px] text-emerald-400 font-mono">{predictionResults.predictions.length} Colleges Mapped</span>
                    </div>

                    <div className="divide-y divide-[#243347] max-h-[480px] overflow-y-auto">
                      {predictionResults.predictions.map((pred: any, idx: number) => (
                        <div key={idx} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-[#1c2937]/30 transition-all">
                          <div className="space-y-1">
                            <h5 className="text-xs font-semibold text-white">{pred.collegeName}</h5>
                            <div className="flex flex-wrap gap-2 text-[10px]">
                              <span className="bg-[#0c1015] border border-[#243347] text-gray-400 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                                <MapPin className="w-3 h-3 text-red-400" /> {pred.state}
                              </span>
                              <span className="bg-[#0c1015] border border-[#243347] text-gray-400 px-2 py-0.5 rounded-md">
                                {pred.quota}
                              </span>
                              <span className="bg-[#0c1015] border border-[#243347] text-emerald-400 px-2 py-0.5 rounded-md font-semibold">
                                {pred.collegeType}
                              </span>
                              <span className="bg-[#0c1015] border border-[#243347] text-gray-400 px-2 py-0.5 rounded-md font-mono">
                                Fee: ₹{(pred.feePerAnnum / 100000).toFixed(2)} Lakhs/yr
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-right shrink-0">
                            <div>
                              <span className="text-[9px] text-gray-500 block uppercase font-medium">Last Allotment</span>
                              <span className="text-[11px] font-mono font-semibold text-gray-300">
                                Rank #{pred.closingRank} ({pred.closingScore} Marks)
                              </span>
                            </div>
                            <div className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold text-center w-28 ${
                              pred.status === "High Chance" 
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                                : pred.status === "Moderate" 
                                ? "bg-amber-500/10 border-amber-500/30 text-amber-400" 
                                : "bg-red-500/10 border-red-500/30 text-red-400"
                            }`}>
                              <div>{pred.probability}% Match</div>
                              <div className="text-[9px] font-normal uppercase mt-0.5">{pred.status}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-12 text-center text-gray-400">
                <Compass className="w-12 h-12 mx-auto text-gray-600 mb-3 animate-spin" style={{ animationDuration: '6s' }} />
                <h4 className="text-white font-semibold">No active predictions compiled.</h4>
                <p className="text-xs mt-1.5 max-w-sm mx-auto">
                  Enter your expected NEET score or Air Rank in the left panel to discover eligible colleges and allotment statistics.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeSubTab === "comparator" && (
        <div className="space-y-6">
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#243347] pb-2">
              Compare Colleges Side-by-Side
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-[11px] font-medium text-gray-400 mb-1">Select College 1</label>
                <select
                  value={compColl1}
                  onChange={(e) => setCompColl1(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                >
                  <option value="">Select College</option>
                  {colleges.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-400 mb-1">Select College 2</label>
                <select
                  value={compColl2}
                  onChange={(e) => setCompColl2(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                >
                  <option value="">Select College</option>
                  {colleges.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  onClick={handleCompare}
                  disabled={!compColl1 || !compColl2}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                  <span>Execute Head-to-Head Analysis</span>
                </button>
              </div>
            </div>
          </div>

          {compResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* College 1 Details */}
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 space-y-4">
                <div className="border-b border-[#243347] pb-3">
                  <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    College Alpha
                  </span>
                  <h4 className="text-white font-bold text-sm mt-2">{compResult.coll1.name}</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5">{compResult.coll1.city}, {compResult.coll1.state}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Established</div>
                    <div className="text-white font-bold font-mono mt-0.5">{compResult.coll1.established}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Annual Fee</div>
                    <div className="text-emerald-400 font-bold font-mono mt-0.5">₹{compResult.coll1.feePerAnnum.toLocaleString()}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">MBBS Seats</div>
                    <div className="text-white font-bold font-mono mt-0.5">{compResult.coll1.totalSeats}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Hostel Facilities</div>
                    <div className="text-white font-bold mt-0.5">{compResult.coll1.hostelAvailable ? "Available" : "Not Provided"}</div>
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed italic bg-[#0c1015]/40 p-3 rounded-xl">
                  "{compResult.coll1.description}"
                </p>
              </div>

              {/* College 2 Details */}
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 space-y-4">
                <div className="border-b border-[#243347] pb-3">
                  <span className="bg-teal-500/10 text-teal-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    College Beta
                  </span>
                  <h4 className="text-white font-bold text-sm mt-2">{compResult.coll2.name}</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5">{compResult.coll2.city}, {compResult.coll2.state}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Established</div>
                    <div className="text-white font-bold font-mono mt-0.5">{compResult.coll2.established}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Annual Fee</div>
                    <div className="text-emerald-400 font-bold font-mono mt-0.5">₹{compResult.coll2.feePerAnnum.toLocaleString()}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">MBBS Seats</div>
                    <div className="text-white font-bold font-mono mt-0.5">{compResult.coll2.totalSeats}</div>
                  </div>
                  <div className="bg-[#0c1015] p-3 rounded-xl border border-[#243347]">
                    <div className="text-gray-500 text-[10px] uppercase">Hostel Facilities</div>
                    <div className="text-white font-bold mt-0.5">{compResult.coll2.hostelAvailable ? "Available" : "Not Provided"}</div>
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed italic bg-[#0c1015]/40 p-3 rounded-xl">
                  "{compResult.coll2.description}"
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {activeSubTab === "cutoffs" && (
        <div className="space-y-4">
          {/* LOOKUP FILTER GRID */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[11px] text-gray-400 mb-1">Search College Name</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="AIIMS, Maulana Azad, Seth GS..."
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-gray-400 mb-1">Quota</label>
              <select
                value={filterQuota}
                onChange={(e) => setFilterQuota(e.target.value)}
                className="bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="">All Quotas</option>
                <option value="All India Quota">All India Quota</option>
                <option value="State Quota">State Quota</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-gray-400 mb-1">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-xs text-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-gray-400 mb-1">State</label>
              <select
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
                className="bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="">All States</option>
                {indianStates.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          {/* LOOKUP LIST */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#0c1015]/60 text-gray-400 border-b border-[#243347]">
                    <th className="p-3">College Name</th>
                    <th className="p-3">Quota</th>
                    <th className="p-3">Category</th>
                    <th className="p-3 text-center">Round</th>
                    <th className="p-3 text-right">Opening Rank</th>
                    <th className="p-3 text-right">Closing Rank</th>
                    <th className="p-3 text-right">Closing Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#243347]">
                  {cutoffs
                    .filter(cut => {
                      if (searchQuery && !cut.collegeName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
                      if (filterQuota && cut.quota !== filterQuota) return false;
                      if (filterCategory && cut.category !== filterCategory) return false;
                      if (filterState && cut.state.toLowerCase() !== filterState.toLowerCase()) return false;
                      return true;
                    })
                    .map((cut, idx) => (
                      <tr key={idx} className="hover:bg-[#1c2937]/30 text-gray-300">
                        <td className="p-3 font-semibold text-white">{cut.collegeName}</td>
                        <td className="p-3 text-gray-400">{cut.quota}</td>
                        <td className="p-3 font-mono">{cut.category}</td>
                        <td className="p-3 text-center font-bold">R{cut.round}</td>
                        <td className="p-3 text-right font-mono">#{cut.openingRank}</td>
                        <td className="p-3 text-right font-mono text-emerald-400">#{cut.closingRank}</td>
                        <td className="p-3 text-right font-mono text-teal-400">{cut.closingScore}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === "guides" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide, idx) => (
            <div key={idx} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 space-y-4">
              <div className="border-b border-[#243347] pb-3 flex items-start justify-between">
                <div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    guide.type === "MCC" ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"
                  }`}>
                    {guide.type} Counselling
                  </span>
                  <h4 className="text-white font-bold text-sm mt-3.5">
                    Step {guide.stepNumber}: {guide.title}
                  </h4>
                </div>
                {guide.stateName && (
                  <span className="text-xs text-gray-400 bg-[#0c1015] px-2 py-0.5 rounded border border-[#243347]">
                    {guide.stateName}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                {guide.description}
              </p>

              <div>
                <h5 className="text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> Mandatory Checklist
                </h5>
                <ul className="space-y-1.5">
                  {guide.checklist.map((item, id) => (
                    <li key={id} className="text-xs text-gray-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
