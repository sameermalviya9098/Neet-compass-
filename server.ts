import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Initialize Gemini client lazy-loaded to prevent crashing if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not set or using default placeholder. AI features will run in fallback simulation.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Pre-seeded Datasets
const defaultUsers = [
  {
    id: "stud_01",
    name: "Aarav Sharma",
    email: "student@neetcompass.com",
    password: "password",
    role: "Student",
    state: "Maharashtra",
    category: "GEN",
    targetYear: 2027,
    targetScore: 685,
    streak: 5,
    lastStudyDate: new Date().toISOString().split("T")[0],
    totalStudyMinutes: 340,
    joinedAt: "2026-06-01T10:00:00Z",
  },
  {
    id: "teach_01",
    name: "Dr. Rohini Iyer",
    email: "teacher@neetcompass.com",
    password: "password",
    role: "Teacher",
    state: "Delhi",
    category: "GEN",
    targetYear: 2027,
    targetScore: 720,
    streak: 12,
    lastStudyDate: new Date().toISOString().split("T")[0],
    totalStudyMinutes: 1200,
    joinedAt: "2026-05-15T09:00:00Z",
  },
  {
    id: "mentor_01",
    name: "Saurabh Mukherjee",
    email: "mentor@neetcompass.com",
    password: "password",
    role: "Mentor",
    state: "West Bengal",
    category: "OBC",
    targetYear: 2027,
    targetScore: 690,
    streak: 0,
    lastStudyDate: null,
    totalStudyMinutes: 0,
    joinedAt: "2026-05-20T11:30:00Z",
  },
  {
    id: "admin_01",
    name: "NEET Compass Admin",
    email: "admin@neetcompass.com",
    password: "password",
    role: "Admin",
    state: "Delhi",
    category: "GEN",
    targetYear: 2027,
    targetScore: 720,
    streak: 0,
    lastStudyDate: null,
    totalStudyMinutes: 0,
    joinedAt: "2026-01-01T08:00:00Z",
  }
];

const defaultColleges = [
  {
    id: "coll_01",
    name: "All India Institute of Medical Sciences (AIIMS)",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    totalSeats: 125,
    established: 1956,
    feePerAnnum: 1628,
    hostelAvailable: true,
    rating: 5.0,
    description: "The premier medical institute of India, consistently ranked #1. AIIMS New Delhi is globally acclaimed for its state-of-the-art research, absolute clinical excellence, and highly subsidized medical education."
  },
  {
    id: "coll_02",
    name: "Maulana Azad Medical College (MAMC)",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    totalSeats: 250,
    established: 1959,
    feePerAnnum: 4445,
    hostelAvailable: true,
    rating: 4.8,
    description: "Affiliated with the University of Delhi, MAMC is located in the heart of India's capital. Its associated hospitals (Lok Nayak, GB Pant) handle a massive daily outpatient count, offering unparalleled clinical exposure."
  },
  {
    id: "coll_03",
    name: "Seth GS Medical College & KEM Hospital",
    state: "Maharashtra",
    city: "Mumbai",
    type: "Government",
    totalSeats: 250,
    established: 1926,
    feePerAnnum: 112000,
    hostelAvailable: true,
    rating: 4.7,
    description: "Located in Parel, Mumbai, Seth GS Medical College is a cornerstone of medical training in western India. It is highly coveted for its rich clinical legacy, dynamic student research, and highly intense residency program."
  },
  {
    id: "coll_04",
    name: "King George's Medical University (KGMU)",
    state: "Uttar Pradesh",
    city: "Lucknow",
    type: "Government",
    totalSeats: 250,
    established: 1911,
    feePerAnnum: 54600,
    hostelAvailable: true,
    rating: 4.6,
    description: "KGMU Lucknow is one of the oldest and most prestigious medical universities in India, renowned for its architectural majesty and pioneering clinical departments."
  },
  {
    id: "coll_05",
    name: "Christian Medical College (CMC)",
    state: "Tamil Nadu",
    city: "Vellore",
    type: "Private",
    totalSeats: 100,
    established: 1900,
    feePerAnnum: 52000,
    hostelAvailable: true,
    rating: 4.9,
    description: "A world-renowned private medical institution that focuses deeply on primary healthcare, social medicine, and high-impact clinical research. Highly competitive selection process."
  },
  {
    id: "coll_06",
    name: "Kasturba Medical College (KMC)",
    state: "Karnataka",
    city: "Manipal",
    type: "Private",
    totalSeats: 250,
    established: 1953,
    feePerAnnum: 1780000,
    hostelAvailable: true,
    rating: 4.5,
    description: "India's top private medical college situated in Manipal's vibrant university town. KMC offers ultra-modern simulation labs, robust infrastructure, and prestigious global elective links."
  },
  {
    id: "coll_07",
    name: "Sawai Man Singh (SMS) Medical College",
    state: "Rajasthan",
    city: "Jaipur",
    type: "Government",
    totalSeats: 250,
    established: 1947,
    feePerAnnum: 33500,
    hostelAvailable: true,
    rating: 4.5,
    description: "SMS Medical College Jaipur is Rajasthan's leading institute, known for massive state-quota clinical training, highly active student associations, and prestigious teaching staff."
  },
  {
    id: "coll_08",
    name: "Madras Medical College (MMC)",
    state: "Tamil Nadu",
    city: "Chennai",
    type: "Government",
    totalSeats: 250,
    established: 1835,
    feePerAnnum: 18073,
    hostelAvailable: true,
    rating: 4.7,
    description: "The third oldest medical college in India, boasting a magnificent history of teaching, pioneering surgeries, and producing world-renowned clinicians."
  },
  {
    id: "coll_09",
    name: "Grant Medical College & JJ Group of Hospitals",
    state: "Maharashtra",
    city: "Mumbai",
    type: "Government",
    totalSeats: 250,
    established: 1845,
    feePerAnnum: 114000,
    hostelAvailable: true,
    rating: 4.6,
    description: "JJ Hospital is a historic medical landmark in Byculla, Mumbai, providing robust state-quota exposure and a vibrant academic atmosphere."
  },
  {
    id: "coll_10",
    name: "Hamdard Institute of Medical Sciences (HIMSR)",
    state: "Delhi",
    city: "New Delhi",
    type: "Private",
    totalSeats: 150,
    established: 2012,
    feePerAnnum: 1400000,
    hostelAvailable: true,
    rating: 4.2,
    description: "A prestigious private medical institution in New Delhi, recognized for high-standard medical education, elegant infrastructure, and minority quota advantages."
  }
];

const defaultCutoffs = [
  // AIIMS Delhi AIQ cutoffs
  { id: "cut_01", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 1, closingRank: 47, openingScore: 720, closingScore: 715 },
  { id: "cut_02", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2024, quota: "All India Quota", category: "OBC", seatType: "Government", round: 1, openingRank: 48, closingRank: 250, openingScore: 715, closingScore: 705 },
  { id: "cut_03", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2024, quota: "All India Quota", category: "SC", seatType: "Government", round: 1, openingRank: 120, closingRank: 990, openingScore: 700, closingScore: 680 },
  { id: "cut_04", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2024, quota: "All India Quota", category: "ST", seatType: "Government", round: 1, openingRank: 350, closingRank: 1650, openingScore: 685, closingScore: 670 },
  { id: "cut_05", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2023, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 1, closingRank: 57, openingScore: 720, closingScore: 710 },
  { id: "cut_06", collegeId: "coll_01", collegeName: "AIIMS New Delhi", state: "Delhi", year: 2022, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 1, closingRank: 61, openingScore: 715, closingScore: 705 },

  // MAMC Delhi cutoffs
  { id: "cut_07", collegeId: "coll_02", collegeName: "Maulana Azad Medical College", state: "Delhi", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 48, closingRank: 85, openingScore: 715, closingScore: 710 },
  { id: "cut_08", collegeId: "coll_02", collegeName: "Maulana Azad Medical College", state: "Delhi", year: 2024, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 90, closingRank: 1050, openingScore: 710, closingScore: 685 },
  { id: "cut_09", collegeId: "coll_02", collegeName: "Maulana Azad Medical College", state: "Delhi", year: 2024, quota: "State Quota", category: "OBC", seatType: "Government", round: 1, openingRank: 1100, closingRank: 3500, openingScore: 683, closingScore: 660 },

  // Seth GS Mumbai cutoffs
  { id: "cut_10", collegeId: "coll_03", collegeName: "Seth GS Medical College", state: "Maharashtra", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 86, closingRank: 657, openingScore: 710, closingScore: 695 },
  { id: "cut_11", collegeId: "coll_03", collegeName: "Seth GS Medical College", state: "Maharashtra", year: 2024, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 600, closingRank: 2400, openingScore: 696, closingScore: 672 },
  { id: "cut_12", collegeId: "coll_03", collegeName: "Seth GS Medical College", state: "Maharashtra", year: 2024, quota: "State Quota", category: "OBC", seatType: "Government", round: 1, openingRank: 2500, closingRank: 4800, openingScore: 671, closingScore: 655 },
  { id: "cut_13", collegeId: "coll_03", collegeName: "Seth GS Medical College", state: "Maharashtra", year: 2023, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 550, closingRank: 2200, openingScore: 685, closingScore: 660 },

  // KGMU Lucknow cutoffs
  { id: "cut_14", collegeId: "coll_04", collegeName: "King George's Medical University", state: "Uttar Pradesh", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 300, closingRank: 1120, openingScore: 702, closingScore: 684 },
  { id: "cut_15", collegeId: "coll_04", collegeName: "King George's Medical University", state: "Uttar Pradesh", year: 2024, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 1200, closingRank: 2900, openingScore: 683, closingScore: 666 },

  // CMC Vellore cutoffs
  { id: "cut_16", collegeId: "coll_05", collegeName: "Christian Medical College", state: "Tamil Nadu", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Private", round: 1, openingRank: 50, closingRank: 450, openingScore: 712, closingScore: 700 },

  // KMC Manipal cutoffs
  { id: "cut_17", collegeId: "coll_06", collegeName: "Kasturba Medical College", state: "Karnataka", year: 2024, quota: "All India Quota", category: "GEN", seatType: "Private", round: 1, openingRank: 5000, closingRank: 28000, openingScore: 652, closingScore: 585 },
  { id: "cut_18", collegeId: "coll_06", collegeName: "Kasturba Medical College", state: "Karnataka", year: 2023, quota: "All India Quota", category: "GEN", seatType: "Private", round: 1, openingRank: 4500, closingRank: 26000, openingScore: 645, closingScore: 578 },

  // SMS Jaipur cutoffs
  { id: "cut_19", collegeId: "coll_07", collegeName: "Sawai Man Singh Medical College", state: "Rajasthan", year: 2024, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 700, closingRank: 1950, openingScore: 694, closingScore: 676 },

  // MMC Chennai
  { id: "cut_20", collegeId: "coll_08", collegeName: "Madras Medical College", state: "Tamil Nadu", year: 2024, quota: "State Quota", category: "GEN", seatType: "Government", round: 1, openingRank: 400, closingRank: 1420, openingScore: 698, closingScore: 681 }
];

const defaultQuestions = [
  // BIOLOGY PYQs (NEET, AIIMS, State PMT)
  {
    id: "q_01",
    examType: "NEET",
    subject: "Biology",
    chapter: "Genetics & Evolution",
    topic: "Mendelian Inheritance",
    year: 2023,
    difficulty: "Medium",
    text: "Which of the following statements is correct regarding the law of segregation?",
    options: [
      "Alleles do not show any blending and both characters are recovered as such in F2 generation",
      "Segregation is an active energy-requiring cellular process",
      "It is only applicable to dihybrid crosses and fails in monohybrid crosses",
      "The segregation of one pair of genes is dependent on another separate pair"
    ],
    correctOptionIndex: 0,
    explanation: "According to Mendel's Law of Segregation (also known as the purity of gametes), the alleles do not show any blending. Both traits are recovered in the F2 generation, even though one is not visible in the F1. During gametogenesis, alleles segregate randomly such that a gamete receives only one of the two alleles.",
    bookMapping: {
      bookName: "NCERT Biology Class 12",
      chapter: "Principles of Inheritance and Variation",
      concept: "Law of Segregation",
      pageReference: "Page 76"
    }
  },
  {
    id: "q_02",
    examType: "NEET",
    subject: "Biology",
    chapter: "Human Physiology",
    topic: "Chemical Coordination & Integration",
    year: 2022,
    difficulty: "Easy",
    text: "Which of the following hormones is a steroid hormone?",
    options: [
      "Epinephrine",
      "Thyroxine",
      "Cortisol",
      "Insulin"
    ],
    correctOptionIndex: 2,
    explanation: "Cortisol is a glucocorticoid synthesized by the adrenal cortex, which is derived from cholesterol (making it a steroid hormone). Epinephrine is an amino acid derivative, thyroxine is an iodinated amino acid, and insulin is a peptide hormone.",
    bookMapping: {
      bookName: "NCERT Biology Class 11",
      chapter: "Chemical Coordination and Integration",
      concept: "Mechanism of Hormone Action",
      pageReference: "Page 338"
    }
  },
  {
    id: "q_03",
    examType: "AIIMS",
    subject: "Biology",
    chapter: "Plant Physiology",
    topic: "Photosynthesis in Higher Plants",
    year: 2019,
    difficulty: "Hard",
    text: "Assertion (A): C4 plants are photosynthetically more efficient than C3 plants.\nReason (R): C4 plants lack photorespiration.",
    options: [
      "Both A and R are true and R is the correct explanation of A",
      "Both A and R are true but R is NOT the correct explanation of A",
      "A is true but R is false",
      "Both A and R are false"
    ],
    correctOptionIndex: 0,
    explanation: "C4 plants are highly efficient because they have a specialized Kranz Anatomy. This concentrates CO2 around RuBisCO inside the bundle sheath cells, suppressing photorespiration (which is a wasteful process in C3 plants occurring under high oxygen/temperature conditions). Thus, both assertion and reason are correct and reason explains assertion.",
    bookMapping: {
      bookName: "NCERT Biology Class 11",
      chapter: "Photosynthesis in Higher Plants",
      concept: "C4 Pathway and Photorespiration",
      pageReference: "Page 218"
    }
  },

  // PHYSICS PYQs (NEET, JEE Main)
  {
    id: "q_04",
    examType: "NEET",
    subject: "Physics",
    chapter: "Electrostatics",
    topic: "Electric Charges and Fields",
    year: 2024,
    difficulty: "Medium",
    text: "Two point charges +q and -q are held fixed at coordinates (-d, 0) and (d, 0) respectively. What is the direction of the net electric field at the origin (0,0)?",
    options: [
      "Along the positive x-axis (+i)",
      "Along the negative x-axis (-i)",
      "Along the positive y-axis (+j)",
      "The electric field is zero at the origin"
    ],
    correctOptionIndex: 0,
    explanation: "At the origin (0,0), the field due to the +q charge (at -d) points away from it, which is along the +x-axis (+i). The field due to the -q charge (at +d) points towards it, which is also along the +x-axis (+i). Since both point in the same direction, they add up constructively to point along the positive x-axis (+i).",
    bookMapping: {
      bookName: "Concepts of Physics (HC Verma)",
      chapter: "Electric Field and Potential",
      concept: "Superposition of Electric Fields",
      pageReference: "Page 89"
    }
  },
  {
    id: "q_05",
    examType: "JEE Main",
    subject: "Physics",
    chapter: "Mechanics",
    topic: "Rotational Dynamics",
    year: 2023,
    difficulty: "Hard",
    text: "A solid sphere of mass M and radius R rolls without slipping down an inclined plane of angle θ. The acceleration of the center of mass of the sphere is:",
    options: [
      "g sin(θ)",
      "5/7 g sin(θ)",
      "2/3 g sin(θ)",
      "3/5 g sin(θ)"
    ],
    correctOptionIndex: 1,
    explanation: "For a rolling body, acceleration a = g sin(θ) / (1 + I / MR²). For a solid sphere, moment of inertia I = 2/5 MR². Substituting this yields a = g sin(θ) / (1 + 2/5) = 5/7 g sin(θ).",
    bookMapping: {
      bookName: "Concepts of Physics (HC Verma)",
      chapter: "Rotational Mechanics",
      concept: "Rolling on an Inclined Plane",
      pageReference: "Page 185"
    }
  },
  {
    id: "q_06",
    examType: "NEET",
    subject: "Physics",
    chapter: "Modern Physics",
    topic: "Dual Nature of Matter & Radiation",
    year: 2021,
    difficulty: "Easy",
    text: "If the light of wavelength λ falls on a photoelectric metal of threshold wavelength λ0, photoelectrons are emitted. What is the maximum kinetic energy of the emitted electrons?",
    options: [
      "hc (1/λ - 1/λ0)",
      "hc (λ0 - λ)",
      "hc / (λ + λ0)",
      "hc (1/λ0 - 1/λ)"
    ],
    correctOptionIndex: 0,
    explanation: "According to Einstein's Photoelectric Equation: KE_max = hν - hν0 = hc/λ - hc/λ0 = hc (1/λ - 1/λ0). Emitted photoelectrons will have this maximum kinetic energy.",
    bookMapping: {
      bookName: "NCERT Physics Class 12",
      chapter: "Dual Nature of Radiation and Matter",
      concept: "Einstein's Photoelectric Equation",
      pageReference: "Page 392"
    }
  },

  // CHEMISTRY PYQs (NEET, JEE Main, State PMT)
  {
    id: "q_07",
    examType: "NEET",
    subject: "Chemistry",
    chapter: "Organic Chemistry",
    topic: "Hydrocarbons",
    year: 2024,
    difficulty: "Medium",
    text: "An organic compound on treatment with Br2/water gives a white precipitate. The compound is likely to be:",
    options: [
      "Benzene",
      "Aniline",
      "Phenol",
      "Both Aniline and Phenol"
    ],
    correctOptionIndex: 3,
    explanation: "Both Phenol and Aniline are highly activating aromatic compounds. They undergo electrophilic aromatic substitution rapidly with bromine water even in the absence of a Lewis acid catalyst, yielding 2,4,6-tribromophenol (white ppt) and 2,4,6-tribromoaniline (white ppt) respectively.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 12",
      chapter: "Amines / Phenols",
      concept: "Bromination of Phenol and Aniline",
      pageReference: "Page 334"
    }
  },
  {
    id: "q_08",
    examType: "NEET",
    subject: "Chemistry",
    chapter: "Inorganic Chemistry",
    topic: "Chemical Bonding",
    year: 2022,
    difficulty: "Easy",
    text: "Which of the following molecules has a linear shape according to VSEPR theory?",
    options: [
      "H2O",
      "CO2",
      "SO2",
      "O3"
    ],
    correctOptionIndex: 1,
    explanation: "CO2 has a central Carbon double-bonded to two Oxygens (O=C=O). With 2 bond pairs and 0 lone pairs on the central carbon, the geometry and shape are linear (180°). H2O is bent, SO2 is bent, and O3 is bent/angular.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 11",
      chapter: "Chemical Bonding and Molecular Structure",
      concept: "VSEPR Theory",
      pageReference: "Page 112"
    }
  },
  {
    id: "q_09",
    examType: "JEE Main",
    subject: "Chemistry",
    chapter: "Physical Chemistry",
    topic: "Chemical Kinetics",
    year: 2024,
    difficulty: "Hard",
    text: "For a first-order reaction, the time required for 99.9% completion is approximately how many times the half-life (t_1/2) of the reaction?",
    options: [
      "5 times",
      "10 times",
      "3 times",
      "15 times"
    ],
    correctOptionIndex: 1,
    explanation: "For a first order reaction, t = (2.303 / k) * log(100 / (100 - % completion)). For 99.9% completion, t_99.9 = (2.303/k) * log(1000) = 3 * (2.303/k). The half-life is t_1/2 = 0.693 / k = (2.303 / k) * log(2) ≈ (2.303/k) * 0.301. Thus, t_99.9 / t_1/2 = 3 / 0.301 ≈ 10. Hence, it takes roughly 10 times the half-life.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 12",
      chapter: "Chemical Kinetics",
      concept: "First Order Integrated Rate Equations",
      pageReference: "Page 108"
    }
  },
  {
    id: "q_10",
    examType: "State PMT",
    subject: "Biology",
    chapter: "Genetics & Evolution",
    topic: "Molecular Basis of Inheritance",
    year: 2015,
    difficulty: "Medium",
    text: "In a DNA strand, the nucleotides are linked together by which of the following bonds?",
    options: [
      "Glycosidic bonds",
      "Phosphodiester bonds",
      "Hydrogen bonds",
      "Peptide bonds"
    ],
    correctOptionIndex: 1,
    explanation: "Nucleotides in a single strand of DNA or RNA are held together by 3'-5' phosphodiester bonds, linking the 3' carbon of one pentose sugar to the 5' carbon of the adjacent sugar. Hydrogen bonds link base pairs between complementary strands, and glycosidic bonds connect the nitrogenous base to the pentose sugar.",
    bookMapping: {
      bookName: "NCERT Biology Class 12",
      chapter: "Molecular Basis of Inheritance",
      concept: "Structure of Polynucleotide Chain",
      pageReference: "Page 96"
    }
  },
  // ADDITIONAL PRECISE TARGETED COLUMN QUESTIONS (JEE MAIN, AIIMS+JIPMER, STATE PMT MULTI-YEAR)
  {
    id: "q_11",
    examType: "JEE Main",
    subject: "Physics",
    chapter: "Electrostatics",
    topic: "Capacitance & Dielectrics",
    year: 2024,
    difficulty: "Medium",
    text: "A parallel plate capacitor is charged and then disconnected from the battery. If a dielectric slab is now inserted between the plates, what happens to the energy stored and the potential difference respectively?",
    options: [
      "Both energy and potential difference increase",
      "Energy decreases and potential difference increases",
      "Energy increases and potential difference decreases",
      "Both energy and potential difference decrease"
    ],
    correctOptionIndex: 3,
    explanation: "Since the battery is disconnected, the charge Q remains constant. When a dielectric of constant K is inserted, the capacitance increases to C' = KC. The potential difference becomes V' = V/K (decreases). The stored energy becomes U' = Q² / 2C' = Q² / 2KC = U/K (decreases). Hence, both decrease.",
    bookMapping: {
      bookName: "Concepts of Physics (HC Verma)",
      chapter: "Capacitors",
      concept: "Effect of Dielectric slab",
      pageReference: "Page 142"
    }
  },
  {
    id: "q_12",
    examType: "Chemistry",
    subject: "Chemistry",
    chapter: "Physical Chemistry",
    topic: "Chemical Thermodynamics",
    year: 2023,
    difficulty: "Hard",
    text: "For a reaction to be spontaneous at all temperatures, what are the necessary criteria for enthalpy change (ΔH) and entropy change (ΔS) respectively?",
    options: [
      "ΔH > 0, ΔS > 0",
      "ΔH < 0, ΔS > 0",
      "ΔH < 0, ΔS < 0",
      "ΔH > 0, ΔS < 0"
    ],
    correctOptionIndex: 1,
    explanation: "According to the Gibbs-Helmholtz equation, ΔG = ΔH - TΔS. For spontaneity, ΔG must be negative. If ΔH is negative (exothermic, < 0) and ΔS is positive (increased randomness, > 0), the term -TΔS is always negative, making ΔG negative at all absolute temperatures.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 11",
      chapter: "Thermodynamics",
      concept: "Gibbs Energy and Spontaneity",
      pageReference: "Page 182"
    }
  },
  {
    id: "q_13",
    examType: "JEE Main",
    subject: "Physics",
    chapter: "Mechanics",
    topic: "Motion in a Plane",
    year: 2022,
    difficulty: "Easy",
    text: "A projectile is thrown with an initial velocity u at an angle θ with the horizontal. At the highest point of its trajectory, what is its velocity and acceleration?",
    options: [
      "Velocity is zero, acceleration is g",
      "Velocity is u cos(θ), acceleration is zero",
      "Velocity is u cos(θ), acceleration is g (downwards)",
      "Velocity is u, acceleration is g"
    ],
    correctOptionIndex: 2,
    explanation: "At the highest point of a projectile's trajectory, the vertical component of velocity becomes zero, while the horizontal component remains unchanged as u cos(θ). The only acceleration acting on the projectile is gravity (g) pointing vertically downwards.",
    bookMapping: {
      bookName: "NCERT Physics Class 11",
      chapter: "Motion in a Plane",
      concept: "Projectile Trajectory Mechanics",
      pageReference: "Page 78"
    }
  },
  {
    id: "q_14",
    examType: "AIIMS",
    subject: "Biology",
    chapter: "Genetics & Evolution",
    topic: "Principles of Inheritance (JIPMER)",
    year: 2018,
    difficulty: "Medium",
    text: "A person with blood group AB marries a person with blood group O. What are the possible blood groups of their biological offspring?",
    options: [
      "Only AB and O",
      "Only A and B",
      "A, B, AB, and O",
      "Only AB"
    ],
    correctOptionIndex: 1,
    explanation: "A person with blood group AB has genotype I^A I^B, and O group has genotype ii. The cross (I^A I^B × ii) yields progeny with genotypes I^A i (Blood Group A) and I^B i (Blood Group B). Therefore, the offspring can only be of blood groups A or B.",
    bookMapping: {
      bookName: "NCERT Biology Class 12",
      chapter: "Principles of Inheritance and Variation",
      concept: "ABO Blood Group Inheritance",
      pageReference: "Page 77"
    }
  },
  {
    id: "q_15",
    examType: "AIIMS",
    subject: "Physics",
    chapter: "Ray Optics",
    topic: "Total Internal Reflection (JIPMER)",
    year: 2017,
    difficulty: "Hard",
    text: "Assertion (A): Critical angle for light traveling from glass to water is greater than that from glass to air.\nReason (R): Refractive index of water is greater than that of air.",
    options: [
      "Both A and R are true and R is the correct explanation of A",
      "Both A and R are true but R is NOT the correct explanation of A",
      "A is true but R is false",
      "Both A and R are false"
    ],
    correctOptionIndex: 0,
    explanation: "The critical angle θc is given by sin(θc) = n_rare / n_dense. For glass (n=1.5) to air (n=1), sin(θc1) = 1/1.5 = 0.67. For glass (n=1.5) to water (n=1.33), sin(θc2) = 1.33/1.5 = 0.88. Since 0.88 > 0.67, critical angle is larger for glass-to-water. Thus, Assertion is true. Refractive index of water (1.33) is indeed larger than air (1.0), so Reason is true and correctly explains why n_rare/n_dense is larger.",
    bookMapping: {
      bookName: "NCERT Physics Class 12",
      chapter: "Ray Optics and Optical Instruments",
      concept: "Total Internal Reflection Conditions",
      pageReference: "Page 320"
    }
  },
  {
    id: "q_16",
    examType: "AIIMS",
    subject: "Chemistry",
    chapter: "Inorganic Chemistry",
    topic: "Coordination Compounds",
    year: 2019,
    difficulty: "Hard",
    text: "The spin-only magnetic moment of [Fe(CN)6]4- and [Fe(H2O)6]2+ respectively are:",
    options: [
      "0 BM and 4.90 BM",
      "4.90 BM and 0 BM",
      "5.92 BM and 4.90 BM",
      "0 BM and 0 BM"
    ],
    correctOptionIndex: 0,
    explanation: "In both complex ions, Fe is in +2 oxidation state (d6 configuration). For [Fe(CN)6]4-, CN- is a strong-field ligand causing pairing of electrons (t2g^6 eg^0, 0 unpaired electrons), so spin-only magnetic moment μ = 0 BM. For [Fe(H2O)6]2+, H2O is a weak-field ligand, no pairing occurs (t2g^4 eg^2, 4 unpaired electrons). Spin-only magnetic moment μ = √[4(4+2)] = √24 ≈ 4.90 BM.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 12",
      chapter: "Coordination Compounds",
      concept: "Valence Bond & Crystal Field Theory",
      pageReference: "Page 250"
    }
  },
  {
    id: "q_17",
    examType: "AIIMS",
    subject: "Biology",
    chapter: "Human Physiology",
    topic: "Neural Control & Coordination",
    year: 2020,
    difficulty: "Medium",
    text: "During the transmission of a nerve impulse, the action potential is generated by the rapid influx of which of the following ions?",
    options: [
      "Potassium ions (K+)",
      "Sodium ions (Na+)",
      "Calcium ions (Ca2+)",
      "Chloride ions (Cl-)"
    ],
    correctOptionIndex: 1,
    explanation: "Depolarization of the nerve membrane occurs when voltage-gated Sodium channels open rapidly, allowing a massive influx of Na+ ions into the intracellular fluid down their electrochemical gradient. This generates the action potential.",
    bookMapping: {
      bookName: "NCERT Biology Class 11",
      chapter: "Neural Control and Coordination",
      concept: "Generation and Conduction of Nerve Impulse",
      pageReference: "Page 317"
    }
  },
  {
    id: "q_18",
    examType: "State PMT",
    subject: "Biology",
    chapter: "Plant Diversity",
    topic: "Plant Kingdom (DPMT 2012)",
    year: 2012,
    difficulty: "Easy",
    text: "In which of the following groups of plants is the sporophyte dominant, vascular, and independent of the gametophyte?",
    options: [
      "Bryophytes",
      "Pteridophytes",
      "Gymnosperms",
      "Pteridophytes, Gymnosperms, and Angiosperms"
    ],
    correctOptionIndex: 3,
    explanation: "In Bryophytes, the gametophyte is the dominant independent phase. In Pteridophytes, Gymnosperms, and Angiosperms (collectively vascular plants or Tracheophytes), the sporophyte is the dominant, vascularized, and completely independent generation of the life cycle.",
    bookMapping: {
      bookName: "NCERT Biology Class 11",
      chapter: "Plant Kingdom",
      concept: "Plant Life Cycles and Alternation of Generations",
      pageReference: "Page 42"
    }
  },
  {
    id: "q_19",
    examType: "State PMT",
    subject: "Chemistry",
    chapter: "Inorganic Chemistry",
    topic: "Chemical Bonding (BHU PMT 2014)",
    year: 2014,
    difficulty: "Medium",
    text: "Why is the dipole moment of Ammonia (NH3) significantly larger than that of Nitrogen Trifluoride (NF3), despite Fluorine being far more electronegative than Hydrogen?",
    options: [
      "In NH3, the orbital dipole due to the lone pair and the bond dipoles point in opposite directions",
      "In NH3, the orbital dipole due to the lone pair and the bond dipoles point in the same direction, whereas in NF3 they oppose each other",
      "Fluorine atoms repel each other, reducing the bond angle in NF3",
      "Ammonia forms intermolecular hydrogen bonding while NF3 does not"
    ],
    correctOptionIndex: 1,
    explanation: "In both NH3 and NF3, nitrogen has a lone pair. In NH3, Nitrogen is more electronegative than Hydrogen, so bond dipoles point from H to N (towards the lone pair), reinforcing the lone pair's orbital dipole. In NF3, Fluorine is more electronegative than Nitrogen, so the N-F bond dipoles point away from N, opposing and partially canceling the lone pair's orbital dipole.",
    bookMapping: {
      bookName: "NCERT Chemistry Class 11",
      chapter: "Chemical Bonding and Molecular Structure",
      concept: "Dipole Moment of Polar Molecules",
      pageReference: "Page 105"
    }
  },
  {
    id: "q_20",
    examType: "State PMT",
    subject: "Biology",
    chapter: "Cell Structure & Function",
    topic: "Cell Cycle & Division (AFMC 2011)",
    year: 2011,
    difficulty: "Medium",
    text: "Crossing over, which results in genetic recombination in diploid organisms, occurs during which stage of Prophase I in Meiosis?",
    options: [
      "Zygotene",
      "Pachytene",
      "Diplotene",
      "Leptotene"
    ],
    correctOptionIndex: 1,
    explanation: "During Meiosis I (Prophase I), homologous chromosomes pair up in Zygotene (synapsis). Crossing over occurs during the Pachytene stage, mediated by the recombinase enzyme, where exchange of genetic material takes place between non-sister chromatids.",
    bookMapping: {
      bookName: "NCERT Biology Class 11",
      chapter: "Cell Cycle and Cell Division",
      concept: "Meiosis I Prophase Stages",
      pageReference: "Page 168"
    }
  },
  {
    id: "q_21",
    examType: "State PMT",
    subject: "Physics",
    chapter: "Modern Physics",
    topic: "Nuclei & Radioactivity (CPMT 2013)",
    year: 2013,
    difficulty: "Easy",
    text: "A radioactive sample has a half-life of 10 days. What fraction of the original radioactive nuclei will remain undecayed after 40 days?",
    options: [
      "1/4",
      "1/8",
      "1/16",
      "1/32"
    ],
    correctOptionIndex: 2,
    explanation: "The number of half-lives elapsed is n = t / t_1/2 = 40 days / 10 days = 4. The remaining fraction of radioactive nuclei is N/N0 = (1/2)^n = (1/2)^4 = 1/16 of the initial concentration.",
    bookMapping: {
      bookName: "NCERT Physics Class 12",
      chapter: "Nuclei",
      concept: "Law of Radioactive Decay",
      pageReference: "Page 446"
    }
  }
];

const defaultMockTests = [
  {
    id: "mock_01",
    title: "NEET High-Yield Biology Mock (Full Syllabus)",
    description: "A comprehensive mock covering all major high-weightage chapters in Botany & Zoology. Focuses deeply on Genetics, Human Physiology, and Ecology.",
    subject: "Biology",
    durationMinutes: 30,
    totalQuestions: 5,
    questions: [
      defaultQuestions[0], // Mendel segregation
      defaultQuestions[1], // Steroid hormones
      defaultQuestions[2], // C4 assertion
      defaultQuestions[9], // DNA link bond
      {
        id: "q_extra_1",
        examType: "NEET",
        subject: "Biology",
        chapter: "Ecology",
        topic: "Biodiversity & Conservation",
        year: 2023,
        difficulty: "Easy",
        text: "Which of the following is an ex-situ conservation method for endangered species?",
        options: [
          "National Park",
          "Biosphere Reserve",
          "Zoological Park / Seed Bank",
          "Sacred Groves"
        ],
        correctOptionIndex: 2,
        explanation: "Ex-situ conservation involves taking threatened organisms out of their natural habitats and placing them in special care, e.g. Botanical Gardens, Zoological Parks, and cryopreservation Seed Banks. National Parks, Biosphere Reserves, and Sacred Groves are In-situ (on-site) methods.",
        bookMapping: {
          bookName: "NCERT Biology Class 12",
          chapter: "Biodiversity and Conservation",
          concept: "Biodiversity Conservation",
          pageReference: "Page 267"
        }
      }
    ]
  },
  {
    id: "mock_02",
    title: "NEET Physics & Chemistry Quick-Fire Mock",
    description: "Test your formula speed in key physical science concepts like Electrostatics, Rotational Mechanics, and Organic chemical reagents.",
    durationMinutes: 20,
    totalQuestions: 5,
    questions: [
      defaultQuestions[3], // Charges field
      defaultQuestions[4], // Solid sphere roll
      defaultQuestions[5], // Photoelectric max energy
      defaultQuestions[6], // Organic compound phenol aniline
      defaultQuestions[7]  // Chemical bonding CO2 linear
    ]
  }
];

const defaultMnemonics = [
  {
    id: "mn_01",
    subject: "Biology",
    chapter: "Diversity in Living Organisms",
    title: "Taxonomic Hierarchy Sequence",
    phrase: "Dear King Philip Came Over For Good Soup",
    meaning: "Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species",
    trick: "Helps you remember the sequence of taxonomical ranks from broadest to narrowest."
  },
  {
    id: "mn_02",
    subject: "Biology",
    chapter: "Cell: Structure & Function",
    title: "Stages of Mitosis in Sequence",
    phrase: "I Propose Men Are Together",
    meaning: "Interphase, Prophase, Metaphase, Anaphase, Telophase",
    trick: "Standard cell division sequence memory aid."
  },
  {
    id: "mn_03",
    subject: "Chemistry",
    chapter: "Inorganic Chemistry",
    title: "Reactivity Series of Metals (Top to Bottom)",
    phrase: "Please Stop Calling Me A Careless Zebra, Instead Try Learning How Copper Saves Gold",
    meaning: "Potassium, Sodium, Calcium, Magnesium, Aluminium, Carbon, Zinc, Iron, Tin, Lead, Hydrogen, Copper, Silver, Gold",
    trick: "Essential for Electrochemistry and Metallurgy problems."
  },
  {
    id: "mn_04",
    subject: "Physics",
    chapter: "Modern Physics",
    title: "Electromagnetic Spectrum (Decreasing Wavelength)",
    phrase: "Raging Martians Invaded Venus Using X-ray Guns",
    meaning: "Radio waves, Microwaves, Infrared, Visible, Ultraviolet, X-rays, Gamma rays",
    trick: "Order of EM waves from highest wavelength (lowest frequency) to lowest wavelength (highest frequency)."
  }
];

const defaultFlashcards = [
  {
    id: "fc_01",
    subject: "Biology",
    chapter: "Biomolecules",
    question: "What type of bonds stabilize the secondary structure (alpha-helix / beta-pleated sheets) of proteins?",
    answer: "Hydrogen bonds",
    explanation: "Intramolecular or intermolecular hydrogen bonds between the C=O group of one amino acid residue and the N-H group of another stabilize these shapes."
  },
  {
    id: "fc_02",
    subject: "Biology",
    chapter: "Ecology",
    question: "According to Lindeman's trophic efficiency rule, what percentage of energy is transferred to the next trophic level?",
    answer: "10%",
    explanation: "Only 10% of the organic matter energy is stored as flesh at each level, the other 90% is lost as respiration, heat, or metabolic waste."
  },
  {
    id: "fc_03",
    subject: "Chemistry",
    chapter: "Physical Chemistry",
    question: "Write the equation representing the relationship between Gibb's Free Energy Change and Equilibrium Constant.",
    answer: "ΔG° = -RT ln(K)",
    explanation: "ΔG° = -2.303 RT log(K). When ΔG° is negative, the reaction is spontaneous and K is greater than 1."
  },
  {
    id: "fc_04",
    subject: "Chemistry",
    chapter: "Inorganic Chemistry",
    question: "Why does Nitrogen have a higher first ionization enthalpy than Oxygen, despite having a lower atomic number?",
    answer: "Stable half-filled 2p subshell",
    explanation: "Nitrogen has electronic configuration 1s² 2s² 2p³ (half-filled p subshell, which is extra stable). Oxygen has 1s² 2s² 2p⁴, making it easier to lose one electron to reach a half-filled p³ state."
  },
  {
    id: "fc_05",
    subject: "Physics",
    chapter: "Optics",
    question: "What is Brewster's Law for polarization of light?",
    answer: "μ = tan(i_p)",
    explanation: "When light is incident at the polarizing angle (i_p), the reflected light is completely polarized, and the refractive index μ of the medium equals the tangent of the polarizing angle."
  }
];

const defaultBooks = [
  { id: "bk_01", title: "NCERT Biology Class 11 & 12", author: "NCERT Publications", subject: "Biology", chapter: "All Chapters", sequenceOrder: 1, difficulty: "Essential", priority: "High", description: "The Bible for NEET. Over 90% of Biology questions are directly framed from lines, summaries, or diagrams of NCERT." },
  { id: "bk_02", title: "Concepts of Physics", author: "Dr. H.C. Verma", subject: "Physics", chapter: "Mechanics, Electromagnetism", sequenceOrder: 2, difficulty: "Recommended", priority: "High", description: "Masterful book to clear base physics concepts. Essential for practicing descriptive numeric and conceptual mechanics." },
  { id: "bk_03", title: "MTG NCERT at your Fingertips", author: "MTG Editorial Board", subject: "Biology", chapter: "All Chapters", sequenceOrder: 2, difficulty: "Recommended", priority: "High", description: "Excellent objective question bank mapping NCERT line-by-line. Highly useful for active recall." },
  { id: "bk_04", title: "Objective Physics for NEET", author: "D.C. Pandey", subject: "Physics", chapter: "All Chapters", sequenceOrder: 3, difficulty: "Recommended", priority: "Medium", description: "Packed with categorized NEET level questions, previous year state PMTs, and interactive examples." },
  { id: "bk_05", title: "Modern Approach to Chemical Calculations", author: "R.C. Mukherjee", subject: "Chemistry", chapter: "Physical Chemistry", sequenceOrder: 3, difficulty: "Advanced", priority: "Medium", description: "Invaluable for building deep mathematical numerical solving skills in physical chemistry kinetics, thermodynamics, and equilibrium." }
];

const defaultCounselling = [
  { id: "cg_01", type: "MCC", title: "Registration on MCC Portal", stepNumber: 1, description: "Register on mcc.nic.in for All India Quota (15% seats), Central Universities, AIIMS, and Deemed University seats.", checklist: ["NEET Admit Card", "NEET Rank Card / Score Card", "Class 10 & 12 Marksheet", "Category Certificate (if applicable)", "Identity Proof (Aadhaar/PAN)"] },
  { id: "cg_02", type: "MCC", title: "Security Deposit & Fee Payment", stepNumber: 2, description: "Pay refundable security deposit and non-refundable registration fee based on College quota selections (Govt vs Deemed).", checklist: ["Netbanking/Debit/Credit Card with high transaction limit", "Check fee details carefully: Deemed security deposit is ₹2 Lakhs."] },
  { id: "cg_03", type: "MCC", title: "Choice Filling & Locking", stepNumber: 3, description: "Arrange preferred colleges in descending order of choice. Highly critical step - choices must be strategically placed based on rank trends.", checklist: ["Create a checklist of preferred colleges first", "Verify last year cutoffs for safety", "Lock choices before deadline (auto-lock triggers if missed)"] },
  { id: "cg_04", type: "State", stateName: "Maharashtra", title: "DMER State Counselling Registration", stepNumber: 1, description: "Apply on cetcell.mahacet.org for 85% State Quota seats in Maharashtra Government and Private colleges.", checklist: ["Domicile Certificate of Maharashtra State", "NEET UG Scorecard", "HSC & SSC Marksheets", "Caste / Validity certificates (if applicable)"] }
];

// Helper to load/save database
function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Error loading database file. Initializing default empty state.", err);
  }
  
  // Default Database Structure
  const initialDb = {
    users: defaultUsers,
    colleges: defaultColleges,
    cutoffs: defaultCutoffs,
    questions: defaultQuestions,
    mockTests: defaultMockTests,
    mnemonics: defaultMnemonics,
    flashcards: defaultFlashcards,
    books: defaultBooks,
    counselling: defaultCounselling,
    testAttempts: [],
    studyLogs: [],
    userStreaks: {}, // userId -> { lastDate, currentStreak }
  };
  
  saveDatabase(initialDb);
  return initialDb;
}

function saveDatabase(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save database state to disk", err);
  }
}

// Instantiate Database
const DB = loadDatabase();

// AUTHENTICATION ENDPOINTS
app.post("/api/auth/login", (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = DB.users.find(
    (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  if (role && user.role !== role) {
    return res.status(403).json({ message: `Access denied. Selected role '${role}' does not match registered profile.` });
  }

  // Simple token generation (UUID representation)
  const token = `token_session_${user.id}_${Date.now()}`;
  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      state: user.state,
      category: user.category,
      targetYear: user.targetYear,
      targetScore: user.targetScore,
      streak: user.streak,
      lastStudyDate: user.lastStudyDate,
      totalStudyMinutes: user.totalStudyMinutes,
      joinedAt: user.joinedAt,
    },
    token,
  });
});

app.post("/api/auth/signup", (req, res) => {
  const { name, email, password, role, state, category, targetYear, targetScore } = req.body;
  
  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "Name, email, password, and role are required." });
  }

  const exists = DB.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ message: "Email is already registered." });
  }

  const newUser = {
    id: `user_${Date.now()}`,
    name,
    email,
    password,
    role,
    state: state || "Delhi",
    category: category || "GEN",
    targetYear: Number(targetYear) || 2027,
    targetScore: Number(targetScore) || 650,
    streak: 0,
    lastStudyDate: null,
    totalStudyMinutes: 0,
    joinedAt: new Date().toISOString(),
  };

  DB.users.push(newUser);
  saveDatabase(DB);

  const token = `token_session_${newUser.id}_${Date.now()}`;
  res.status(201).json({
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      state: newUser.state,
      category: newUser.category,
      targetYear: newUser.targetYear,
      targetScore: newUser.targetScore,
      streak: newUser.streak,
      lastStudyDate: newUser.lastStudyDate,
      totalStudyMinutes: newUser.totalStudyMinutes,
      joinedAt: newUser.joinedAt,
    },
    token,
  });
});

app.post("/api/auth/profile/update", (req, res) => {
  const { userId, name, state, category, targetScore, targetYear } = req.body;
  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const userIdx = DB.users.findIndex((u: any) => u.id === userId);
  if (userIdx === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const user = DB.users[userIdx];
  if (name) user.name = name;
  if (state) user.state = state;
  if (category) user.category = category;
  if (targetScore) user.targetScore = Number(targetScore);
  if (targetYear) user.targetYear = Number(targetYear);

  DB.users[userIdx] = user;
  saveDatabase(DB);

  res.json({
    message: "Profile updated successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      state: user.state,
      category: user.category,
      targetYear: user.targetYear,
      targetScore: user.targetScore,
      streak: user.streak,
      lastStudyDate: user.lastStudyDate,
      totalStudyMinutes: user.totalStudyMinutes,
      joinedAt: user.joinedAt,
    }
  });
});

// COLLEGES & CUTOFFS ENDPOINTS (Counselling + Predictors)
app.get("/api/colleges", (req, res) => {
  const { state, type, search } = req.query;
  let results = [...DB.colleges];

  if (state) {
    results = results.filter(c => c.state.toLowerCase() === (state as string).toLowerCase());
  }
  if (type) {
    results = results.filter(c => c.type.toLowerCase() === (type as string).toLowerCase());
  }
  if (search) {
    const q = (search as string).toLowerCase();
    results = results.filter(c => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
  }

  res.json(results);
});

app.get("/api/cutoffs", (req, res) => {
  const { collegeId, year, quota, category, round } = req.query;
  let results = [...DB.cutoffs];

  if (collegeId) {
    results = results.filter(c => c.collegeId === collegeId);
  }
  if (year) {
    results = results.filter(c => c.year === Number(year));
  }
  if (quota) {
    results = results.filter(c => c.quota === quota);
  }
  if (category) {
    results = results.filter(c => c.category === category);
  }
  if (round) {
    results = results.filter(c => c.round === Number(round));
  }

  res.json(results);
});

// COLLEGE PREDICTOR ENGINE
app.post("/api/predict/colleges", (req, res) => {
  const { score, rank, state, category, quota, seatType } = req.body;
  
  if (!score && !rank) {
    return res.status(400).json({ message: "Either NEET Score or Rank is required." });
  }

  // Rough estimation of rank from score if only score provided, or vice versa based on 2024 trends
  let inputRank = Number(rank);
  let inputScore = Number(score);

  if (!inputRank && inputScore) {
    // Predict rank from score (highly competitive 2024 metric)
    if (inputScore >= 715) inputRank = Math.max(1, Math.round((720 - inputScore) * 10) + 1);
    else if (inputScore >= 700) inputRank = Math.round((715 - inputScore) * 120) + 50;
    else if (inputScore >= 680) inputRank = Math.round((700 - inputScore) * 350) + 2000;
    else if (inputScore >= 650) inputRank = Math.round((680 - inputScore) * 600) + 9000;
    else if (inputScore >= 600) inputRank = Math.round((650 - inputScore) * 1000) + 27000;
    else if (inputScore >= 500) inputRank = Math.round((600 - inputScore) * 1500) + 77000;
    else inputRank = Math.round((500 - inputScore) * 3000) + 227000;
  } else if (inputRank && !inputScore) {
    // Predict score from rank
    if (inputRank <= 50) inputScore = 718;
    else if (inputRank <= 2000) inputScore = Math.max(685, Math.round(715 - (inputRank - 50) / 120));
    else if (inputRank <= 9000) inputScore = Math.max(650, Math.round(700 - (inputRank - 2000) / 350));
    else if (inputRank <= 27000) inputScore = Math.max(600, Math.round(680 - (inputRank - 9000) / 600));
    else if (inputRank <= 77000) inputScore = Math.max(500, Math.round(650 - (inputRank - 27000) / 1000));
    else inputScore = Math.max(200, Math.round(500 - (inputRank - 77000) / 1500));
  }

  // Find matches based on cutoffs
  const matchingCutoffs = DB.cutoffs.filter((cut: any) => {
    // Filter out categories that don't match
    if (category && cut.category !== category) return false;
    
    // Filter by Quota
    if (quota && cut.quota !== quota) return false;
    if (quota === "State Quota" && state && cut.state.toLowerCase() !== state.toLowerCase()) return false;
    
    // Filter by Seat Type (Govt / Private)
    if (seatType && cut.seatType !== seatType) return false;

    return true;
  });

  // Calculate prediction percentages
  const predictions = matchingCutoffs.map((cut: any) => {
    const college = DB.colleges.find(c => c.id === cut.collegeId);
    
    // Safety score calculation: how safe is this score/rank compared to closing cutoff?
    // Closing rank in 2024 represents upper boundary. If user rank <= closing rank, it's highly probable.
    let probability = 0;
    if (inputRank <= cut.closingRank) {
      const margin = (cut.closingRank - inputRank) / cut.closingRank;
      probability = Math.min(100, Math.round(70 + margin * 30));
    } else {
      const margin = (inputRank - cut.closingRank) / cut.closingRank;
      probability = Math.max(0, Math.round(70 - margin * 150));
    }

    return {
      collegeId: cut.collegeId,
      collegeName: cut.collegeName,
      state: cut.state,
      quota: cut.quota,
      category: cut.category,
      round: cut.round,
      closingRank: cut.closingRank,
      closingScore: cut.closingScore,
      probability,
      status: probability >= 80 ? "High Chance" : probability >= 50 ? "Moderate" : probability >= 20 ? "Low Chance" : "Unlikely",
      feePerAnnum: college ? college.feePerAnnum : 0,
      hostelAvailable: college ? college.hostelAvailable : false,
      collegeType: college ? college.type : "Government"
    };
  });

  // Sort by highest probability
  predictions.sort((a, b) => b.probability - a.probability);

  res.json({
    predictedRank: inputRank,
    predictedScore: inputScore,
    predictions: predictions.slice(0, 15) // Limit top matches
  });
});

// QUESTIONS & PYQS ENDPOINTS
app.get("/api/questions", (req, res) => {
  const { examType, subject, chapter, difficulty } = req.query;
  let results = [...DB.questions];

  if (examType) results = results.filter(q => q.examType === examType);
  if (subject) results = results.filter(q => q.subject === subject);
  if (chapter) results = results.filter(q => q.chapter.toLowerCase() === (chapter as string).toLowerCase() || q.chapter.toLowerCase().includes((chapter as string).toLowerCase()));
  if (difficulty) results = results.filter(q => q.difficulty === difficulty);

  res.json(results);
});

// MOCK TESTS ENDPOINTS
app.get("/api/mock-tests", (req, res) => {
  res.json(DB.mockTests);
});

app.post("/api/mock-tests/submit", (req, res) => {
  const { userId, testId, answers, timeTakenSeconds } = req.body;
  if (!userId || !testId || !answers) {
    return res.status(400).json({ message: "userId, testId and answers are required." });
  }

  const test = DB.mockTests.find((t: any) => t.id === testId);
  if (!test) return res.status(404).json({ message: "Mock test not found" });

  let correctAnswers = 0;
  let wrongAnswers = 0;
  let unattempted = 0;

  test.questions.forEach((q: any) => {
    const chosen = answers[q.id];
    if (chosen === undefined || chosen === null || chosen === -1) {
      unattempted++;
    } else if (chosen === q.correctOptionIndex) {
      correctAnswers++;
    } else {
      wrongAnswers++;
    }
  });

  // NEET Marking: +4 for correct, -1 for wrong, 0 for unattempted
  const score = (correctAnswers * 4) - (wrongAnswers * 1);

  const newAttempt = {
    id: `attempt_${Date.now()}`,
    userId,
    testId,
    testTitle: test.title,
    score,
    totalQuestions: test.totalQuestions,
    correctAnswers,
    wrongAnswers,
    unattempted,
    timeTakenSeconds,
    completedAt: new Date().toISOString(),
    answers
  };

  DB.testAttempts.push(newAttempt);

  // Update user total study minutes and log this test as 15-30 study minutes
  const userIdx = DB.users.findIndex((u: any) => u.id === userId);
  if (userIdx !== -1) {
    DB.users[userIdx].totalStudyMinutes += Math.round(timeTakenSeconds / 60) || 15;
    
    // Simple streak counter
    const todayStr = new Date().toISOString().split("T")[0];
    if (DB.users[userIdx].lastStudyDate !== todayStr) {
      // Check if studied yesterday to continue streak, or reset
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      
      if (DB.users[userIdx].lastStudyDate === yesterdayStr || DB.users[userIdx].lastStudyDate === null) {
        DB.users[userIdx].streak += 1;
      } else {
        DB.users[userIdx].streak = 1;
      }
      DB.users[userIdx].lastStudyDate = todayStr;
    }
  }

  saveDatabase(DB);

  res.status(201).json({
    message: "Test submitted successfully",
    attempt: newAttempt
  });
});

app.get("/api/mock-tests/history", (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ message: "userId is required" });
  
  const userAttempts = DB.testAttempts.filter((a: any) => a.userId === userId);
  res.json(userAttempts);
});

// STUDY TRACKER & POMODORO
app.post("/api/study/log", (req, res) => {
  const { userId, minutes, activityName } = req.body;
  if (!userId || !minutes) {
    return res.status(400).json({ message: "userId and minutes are required." });
  }

  const log = {
    id: `log_${Date.now()}`,
    userId,
    minutes: Number(minutes),
    activityName: activityName || "Pomodoro Session",
    loggedAt: new Date().toISOString()
  };

  DB.studyLogs.push(log);

  // Update study streak and stats
  const userIdx = DB.users.findIndex((u: any) => u.id === userId);
  if (userIdx !== -1) {
    DB.users[userIdx].totalStudyMinutes += Number(minutes);
    
    const todayStr = new Date().toISOString().split("T")[0];
    if (DB.users[userIdx].lastStudyDate !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      
      if (DB.users[userIdx].lastStudyDate === yesterdayStr || DB.users[userIdx].lastStudyDate === null) {
        DB.users[userIdx].streak += 1;
      } else {
        DB.users[userIdx].streak = 1;
      }
      DB.users[userIdx].lastStudyDate = todayStr;
    }
  }

  saveDatabase(DB);
  res.json({
    message: "Study hours logged successfully.",
    log,
    user: userIdx !== -1 ? {
      streak: DB.users[userIdx].streak,
      totalStudyMinutes: DB.users[userIdx].totalStudyMinutes
    } : null
  });
});

app.get("/api/study/logs", (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ message: "userId is required" });
  const logs = DB.studyLogs.filter((l: any) => l.userId === userId);
  res.json(logs);
});

// MEMORY AIDS, BOOKS, COUNSELLING RULES
app.get("/api/mnemonics", (req, res) => {
  const { subject } = req.query;
  let results = [...DB.mnemonics];
  if (subject) results = results.filter(m => m.subject === subject);
  res.json(results);
});

app.get("/api/flashcards", (req, res) => {
  const { subject } = req.query;
  let results = [...DB.flashcards];
  if (subject) results = results.filter(f => f.subject === subject);
  res.json(results);
});

app.get("/api/books", (req, res) => {
  const { subject } = req.query;
  let results = [...DB.books];
  if (subject) results = results.filter(b => b.subject === subject);
  res.json(results);
});

app.get("/api/counselling", (req, res) => {
  res.json(DB.counselling);
});

// ADMIN PANEL ENDPOINTS
app.get("/api/admin/analytics", (req, res) => {
  const totalUsers = DB.users.length;
  const totalTestsSubmitted = DB.testAttempts.length;
  const totalQuestionsCount = DB.questions.length;
  const totalCollegesCount = DB.colleges.length;
  
  // Calculate average test scores
  const averageScore = totalTestsSubmitted > 0
    ? Math.round(DB.testAttempts.reduce((acc: number, item: any) => acc + item.score, 0) / totalTestsSubmitted)
    : 0;

  // Breakdown of user roles
  const rolesBreakdown = DB.users.reduce((acc: any, item: any) => {
    acc[item.role] = (acc[item.role] || 0) + 1;
    return acc;
  }, {});

  // Popular states
  const statesBreakdown = DB.users.reduce((acc: any, item: any) => {
    acc[item.state] = (acc[item.state] || 0) + 1;
    return acc;
  }, {});

  res.json({
    totalUsers,
    totalTestsSubmitted,
    totalQuestionsCount,
    totalCollegesCount,
    averageScore,
    rolesBreakdown,
    statesBreakdown,
    recentAttempts: DB.testAttempts.slice(-5).reverse(),
    recentUsers: DB.users.slice(-5).reverse().map((u: any) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      joinedAt: u.joinedAt
    }))
  });
});

app.post("/api/admin/questions", (req, res) => {
  const { examType, subject, chapter, topic, year, difficulty, text, options, correctOptionIndex, explanation, bookMapping } = req.body;
  if (!text || !options || correctOptionIndex === undefined) {
    return res.status(400).json({ message: "text, options, and correctOptionIndex are required." });
  }

  const newQ = {
    id: `q_${Date.now()}`,
    examType: examType || "NEET",
    subject: subject || "Biology",
    chapter: chapter || "General",
    topic: topic || "General",
    year: Number(year) || new Date().getFullYear(),
    difficulty: difficulty || "Medium",
    text,
    options,
    correctOptionIndex: Number(correctOptionIndex),
    explanation: explanation || "No explanation provided.",
    bookMapping
  };

  DB.questions.push(newQ);
  saveDatabase(DB);
  res.status(201).json({ message: "Question created successfully", question: newQ });
});

app.post("/api/admin/colleges", (req, res) => {
  const { name, state, city, type, totalSeats, established, feePerAnnum, hostelAvailable, rating, description } = req.body;
  if (!name || !state || !city) {
    return res.status(400).json({ message: "name, state and city are required." });
  }

  const newColl = {
    id: `coll_${Date.now()}`,
    name,
    state,
    city,
    type: type || "Government",
    totalSeats: Number(totalSeats) || 100,
    established: Number(established) || 2020,
    feePerAnnum: Number(feePerAnnum) || 50000,
    hostelAvailable: hostelAvailable !== undefined ? Boolean(hostelAvailable) : true,
    rating: Number(rating) || 4.0,
    description: description || ""
  };

  DB.colleges.push(newColl);
  saveDatabase(DB);
  res.status(201).json({ message: "College created successfully", college: newColl });
});

app.post("/api/admin/cutoffs", (req, res) => {
  const { collegeId, year, quota, category, seatType, round, openingRank, closingRank, openingScore, closingScore } = req.body;
  if (!collegeId || !category || !closingRank || !closingScore) {
    return res.status(400).json({ message: "collegeId, category, closingRank, and closingScore are required." });
  }

  const college = DB.colleges.find(c => c.id === collegeId);
  if (!college) return res.status(404).json({ message: "College not found" });

  const newCut = {
    id: `cut_${Date.now()}`,
    collegeId,
    collegeName: college.name,
    state: college.state,
    year: Number(year) || 2024,
    quota: quota || "All India Quota",
    category,
    seatType: seatType || "Government",
    round: Number(round) || 1,
    openingRank: Number(openingRank) || 1,
    closingRank: Number(closingRank),
    openingScore: Number(openingScore) || 720,
    closingScore: Number(closingScore)
  };

  DB.cutoffs.push(newCut);
  saveDatabase(DB);
  res.status(201).json({ message: "Cutoff created successfully", cutoff: newCut });
});


// GEMINI AI DOUBT SOLVER & STUDY PLANNER
app.post("/api/ai/doubt-solver", async (req, res) => {
  const { questionText, subject, topic } = req.body;
  if (!questionText) {
    return res.status(400).json({ message: "Question text is required." });
  }

  const client = getGeminiClient();

  if (!client) {
    // Return mock pedagogical simulation
    console.log("No Gemini key. Simulating doubt solver response.");
    const simulatedResponse = `### NEET Study Assistant - Pedagogical Solution

**Subject:** ${subject || "Biology / Chemistry / Physics"}
**Topic:** ${topic || "Selected Concept"}

#### 1. Core Concepts Involved:
Every problem begins with understanding the core fundamental physical, chemical, or biological rules.
- **Fundamental Law:** A precise relationship between the properties involved. For instance, in Biology, the mechanism of DNA synthesis; in Chemistry, the activation energy of first-order reactions; in Physics, the superposition principle of electromagnetic vector forces.
- **Key Equation/Formula:** Any equations that govern these properties.

#### 2. Step-by-Step Analytical Breakdown:
1. **Analyze the Given Parameters:** Extract all variables or qualitative statements provided in your question text: "${questionText}".
2. **Apply the Core Formula/Principle:** Stating variables, we analyze how they interact under the rule.
3. **Calculate or Deduce:** Deduce the correct outcome. For instance, half-lives occur exponentially, or genetic markers segregate in 3:1 phenotypes.

#### 3. High-Yield Practice Recommendation:
*To lock in this concept, try solving questions mapping directly to standard materials (e.g. NCERT Concepts).*`;
    return res.json({ solution: simulatedResponse });
  }

  try {
    const prompt = `You are an elite, highly empathetic NEET/JEE national-level educator. 
Your goal is to solve the following academic student doubt in an extremely structured, clear, and pedagogical manner.
Do not just give the final answer. Break it down into sections so the student understands the underlying concepts.

Question / Doubt:
"${questionText}"

Subject: ${subject || "Not Specified"}
Topic: ${topic || "Not Specified"}

Please structure your answer with:
1. **Core Concept Explanation**: Explain the physics, chemistry, or biology theory behind this question simply. If there is an exception or high-yield trick, highlight it.
2. **Step-by-Step Analytical Solution**: Solve the doubt or question sequentially, explaining the reason for each step.
3. **Important Formulas or Mnemonics**: Highlight relevant equations or memory tricks that apply.
4. **Similar Practice Tip**: Give a short advice or similar scenario standard edtech books ask.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ solution: response.text });
  } catch (error: any) {
    console.error("Gemini API error in doubt solver:", error);
    res.status(500).json({ message: "AI Assistant is currently overloaded. Please try again in a moment.", error: error.message });
  }
});

app.post("/api/ai/study-plan", async (req, res) => {
  const { dailyHours, weakAreas, targetScore, currentPhase } = req.body;
  const client = getGeminiClient();

  if (!client) {
    const simulatedPlan = `### NEET Compass - 7-Day Personalized Study Schedule

*Optimized for a target score of ${targetScore || 650}+ with ${dailyHours || 6} study hours daily, focusing heavily on ${weakAreas || "revision"}.*

| Day | Focus Subject & Chapter | Hours | High-Yield Activity | Revision Tip |
| :--- | :--- | :---: | :--- | :--- |
| **Day 1** | Physics: Mechanics / Electromagnetics | 4 hrs | Solve 30 chapter-wise PYQs on Rotational rolling dynamics | Revise HC Verma formulas |
| **Day 2** | Chemistry: Organic Reactions | 4 hrs | Practice phenol bromination white ppt reaction mechanics | NCERT Amines, pg 334 |
| **Day 3** | Biology: Genetics & Inheritance | 4 hrs | Revise Mendelian laws of segregation, dihybrid ratios | Review 10-year actual papers |
| **Day 4** | Physical Chemistry & Biology | 5 hrs | Practice Kinetics integrated first order rate half-life numericals | NCERT pg 108 exception |
| **Day 5** | Cumulative Mini-Mock Test | 3 hrs | Take a full 1-hour Mock Test in NEET Compass, inspect negative marks | Revise weak areas immediately |
| **Day 6** | Physics: Modern Photoelectric | 4 hrs | Solve photo-electron work function wavelength threshold calculations | NCERT modern physics highlights |
| **Day 7** | Strategy & Memory Recall | 3 hrs | Active recall with flashcards, revise taxonomic mnemonics | Relax & plan the upcoming week |`;
    return res.json({ plan: simulatedPlan });
  }

  try {
    const prompt = `You are India's leading NEET coaching academic director.
Create a high-impact, custom study plan for a student based on these inputs:
- Daily Study Budget: ${dailyHours || 6} hours
- Focus/Weak Chapters: ${weakAreas || "General revision"}
- Target NEET Score: ${targetScore || 650} / 720
- Target Phase: ${currentPhase || "Class 12 / Dropper"}

Output a structured, highly scannable edtech study plan using Markdown tables outlining day-by-day actions for a 7-day sprint. Include high-yield NCERT mapped page tips and specific practices.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ plan: response.text });
  } catch (error: any) {
    console.error("Gemini API error in study-plan:", error);
    res.status(500).json({ message: "AI Study Planner is currently offline. Using pre-optimized tracker instead.", error: error.message });
  }
});


// Serve React app in production, or mount Vite dev server
if (process.env.NODE_ENV !== "production") {
  import("vite").then(async (vite) => {
    const viteServer = await vite.createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(viteServer.middlewares);
    console.log("Vite dev middleware mounted successfully.");
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`[NEET Compass Express Server] Running in ${process.env.NODE_ENV || "development"} mode on http://0.0.0.0:${PORT}`);
});
