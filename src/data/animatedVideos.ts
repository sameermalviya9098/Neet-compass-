import { Subject } from "../types";

export interface AnimatedVideo {
  id: string;
  title: string;
  subject: Subject;
  chapter: string;
  concept: string;
  youtubeId: string;
  duration: string;
  creator: string;
  description: string;
}

export const animatedVideos: AnimatedVideo[] = [
  // =========================================================================
  // BIOLOGY - GENETICS & CELL DIVISION (15 VIDEOS)
  // =========================================================================
  {
    id: "b_01",
    title: "DNA Replication (Amoeba Sisters)",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Semi-conservative Replication",
    youtubeId: "5qSrmeiWsuc",
    duration: "8:12",
    creator: "Amoeba Sisters",
    description: "Witness the leading and lagging strand synthesis in high-definition animations. Explains how Helicase, Primase, DNA Polymerase, and Ligase perform semiconservative replication."
  },
  {
    id: "b_02",
    title: "Transcription and Translation - Protein Synthesis",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Central Dogma of Molecular Biology",
    youtubeId: "h5mJbP23Buo",
    duration: "8:47",
    creator: "Amoeba Sisters",
    description: "Detailed visualization showing RNA Polymerase transcribing DNA to mRNA, and ribosomes translating mRNA into polypeptide chains using tRNAs."
  },
  {
    id: "b_03",
    title: "Mitosis: The Stages of Cell Division",
    subject: Subject.BIOLOGY,
    chapter: "Cell Cycle & Division",
    concept: "Mitosis & Chromatid Separation",
    youtubeId: "gwcwSZIfKlM",
    duration: "8:27",
    creator: "Amoeba Sisters",
    description: "Observe the active process of nuclear division. Explains the phase transitions: Prophase, Metaphase, Anaphase, Telophase, and Cytokinesis."
  },
  {
    id: "b_04",
    title: "Meiosis: Crossing Over and Gametogenesis",
    subject: Subject.BIOLOGY,
    chapter: "Cell Cycle & Division",
    concept: "Crossing over & Meiosis Stages",
    youtubeId: "toWK0pIYb9Q",
    duration: "7:44",
    creator: "Amoeba Sisters",
    description: "An animated study of how homologous chromosomes pair, exchange genetic information (crossing over), and separate into distinct haploid gametes."
  },
  {
    id: "b_05",
    title: "The Lac Operon Regulation Model",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Lac Operon Regulation Mechanism",
    youtubeId: "h_1QLtU8As0",
    duration: "8:01",
    creator: "Amoeba Sisters",
    description: "An animated walkthrough of the Lac Operon inducible system in E. coli. Explains the roles of lactose, the promoter, operator, repressor, and structural genes."
  },
  {
    id: "b_06",
    title: "DNA Structure and Classical Packaging",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "DNA Packaging & Nucleosome Structure",
    youtubeId: "8kK2zwjRV0M",
    duration: "8:29",
    creator: "Amoeba Sisters",
    description: "Learn about DNA structure, nucleotides, base pairs, and how the massive double-helix molecule is tightly wound and organized inside cells."
  },
  {
    id: "b_07",
    title: "Griffith's and Hershey-Chase Experiments",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Hershey-Chase Bacteriophage Experiment",
    youtubeId: "XQitFzZasQA",
    duration: "9:02",
    creator: "Amoeba Sisters",
    description: "Visualizes the famous historical experiments proving DNA, not protein, is the hereditary material. Shows S and R bacterial strains, and radioactive bacteriophage labeling."
  },
  {
    id: "b_08",
    title: "Mendelian Genetics: Monohybrid Punnett Squares",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Mendelian Dihybrid Cross & Law of Independent Assortment",
    youtubeId: "i-0rSv6oxSY",
    duration: "8:03",
    creator: "Amoeba Sisters",
    description: "Learn Mendelian inheritance ratios, monohybrid crosses, genotype vs phenotype, alleles, and Punnett square probability analysis."
  },
  {
    id: "b_09",
    title: "Incomplete Dominance, Codominance & Multiple Alleles",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Incomplete Dominance vs Co-dominance",
    youtubeId: "YJHGfbW55l0",
    duration: "7:10",
    creator: "Amoeba Sisters",
    description: "An elegant look at non-Mendelian inheritance patterns. Explains blood types (codominance) and flower hybridization (incomplete dominance)."
  },
  {
    id: "b_10",
    title: "Pedigree Chart Analysis and Solving Genetics Problems",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Sex-linked Mendelian Disorders",
    youtubeId: "Gd09VspHas4",
    duration: "9:18",
    creator: "Amoeba Sisters",
    description: "Learn how to read pedigree family trees, trace recessive/dominant conditions, and identify sex-linked X-chromosome inheritance patterns."
  },
  {
    id: "b_11",
    title: "Chromosomal Abnormalities and Nondisjunction",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Chromosomal Disorders & Nondisjunction",
    youtubeId: "3S4_3_u0XpM",
    duration: "6:54",
    creator: "Amoeba Sisters",
    description: "Explains how errors in meiosis lead to aneuploidy, resulting in syndromes like Down's (Trisomy 21), Klinefelter's (XXY), and Turner's (XO)."
  },
  {
    id: "b_12",
    title: "Eukaryotic Gene Regulation & RNA Splicing",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Eukaryotic RNA Processing & Splicing",
    youtubeId: "T_6f8gZ5O5c",
    duration: "6:11",
    creator: "Amoeba Sisters",
    description: "Excellent animation showing how eukaryotic organisms regulate their genes. Discusses transcription factors, promoters, introns, exons, and spliceosomes."
  },
  {
    id: "b_13",
    title: "Polymerase Chain Reaction (PCR) - Amplifying DNA",
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "DNA Fingerprinting & VNTR Analysis",
    youtubeId: "yY_mB8Gis2c",
    duration: "6:33",
    creator: "Amoeba Sisters",
    description: "An animated guide to the PCR temperature cycle: Denaturation, Annealing, and Extension. Learn how Taq Polymerase amplifies genes."
  },
  {
    id: "b_14",
    title: "Cellular Respiration and Mitochondria",
    subject: Subject.BIOLOGY,
    chapter: "Cell Cycle & Division",
    concept: "Central Dogma of Molecular Biology",
    youtubeId: "4Eo7JtRA7lg",
    duration: "13:12",
    creator: "Amoeba Sisters",
    description: "Excellent animation mapping Glycolysis, Krebs Cycle, and the active pumping of hydrogen ions in the inner mitochondrial membrane during the Electron Transport Chain."
  },
  {
    id: "b_15",
    title: "Photosynthesis: Light and Dark Reactions",
    subject: Subject.BIOLOGY,
    chapter: "Cell Cycle & Division",
    concept: "Central Dogma of Molecular Biology",
    youtubeId: "sQK3Yr4Sc_k",
    duration: "12:19",
    creator: "Amoeba Sisters",
    description: "Track photons as they strike photosystems in the thylakoid membrane, split water molecules, produce ATP/NADPH, and drive the Calvin Cycle (dark reactions)."
  },

  // =========================================================================
  // BIOLOGY - HUMAN PHYSIOLOGY (15 VIDEOS)
  // =========================================================================
  {
    id: "b_16",
    title: "Muscle Contraction: Sliding Filament Theory",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Sliding Filament Theory of Muscle Contraction",
    youtubeId: "0kS5W5S-p0A",
    duration: "10:14",
    creator: "Professor Dave Explains",
    description: "Watch a muscle contraction occur at the sarcomere level. Explains how Calcium exposes actin binding sites, allowing myosin heads to pull the Z-lines closer."
  },
  {
    id: "b_17",
    title: "The Cardiac Cycle & Heart Pumping Dynamics",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Cardiac Cycle & Stroke Volume Dynamics",
    youtubeId: "gY_E1tXzX5I",
    duration: "11:08",
    creator: "CrashCourse",
    description: "Traces blood flow and pressure fluctuations through the four chambers of the heart. Synchronizes electrical impulses from the SA node with mechanical pumping."
  },
  {
    id: "b_18",
    title: "Nerve Impulse: Action Potential Propagation",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Nerve Impulse Generation & Action Potential",
    youtubeId: "YD3pI0vTzU0",
    duration: "10:56",
    creator: "CrashCourse",
    description: "Demonstrates polarization, depolarization, repolarization, and hyperpolarization along an axon using voltage-gated Na+ and K+ channels."
  },
  {
    id: "b_19",
    title: "How the Nephron Filters Blood and Produces Urine",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Counter-Current Mechanism of Urine Concentration",
    youtubeId: "l128tW1H5a8",
    duration: "10:18",
    creator: "CrashCourse",
    description: "Detailed analysis of Glomerular Filtration, Selective Reabsorption at the PCT, Loop of Henle, and DCT to regulate blood osmolarity and urine volume."
  },
  {
    id: "b_20",
    title: "Gas Exchange in Alveoli & Oxygen Transport",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Oxygen-Hemoglobin Dissociation Curve",
    youtubeId: "bHZsvBdfe2I",
    duration: "10:22",
    creator: "CrashCourse",
    description: "See how oxygen molecules bind to heme groups in hemoglobin at the lungs and dissociate in acidic tissue environments during gas transport."
  },
  {
    id: "b_21",
    title: "The Human Endocrine System & Hormone Pathways",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Hormone Action Mechanisms (Peptide vs Steroid)",
    youtubeId: "eWHH9je2zG4",
    duration: "10:14",
    creator: "CrashCourse",
    description: "Traces the major endocrine glands (Pituitary, Thyroid, Adrenal, Pancreas) and explains how hormones stimulate cellular changes via feedback loops."
  },
  {
    id: "b_22",
    title: "Electrocardiogram (ECG / EKG) Waves and Rhythms",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Electrocardiogram (ECG) Wave Interpretations",
    youtubeId: "RYZ4daFwMa8",
    duration: "11:03",
    creator: "MedCram",
    description: "An animated walkthrough correlating the P, QRS, and T waves of an ECG strip with the depolarization and repolarization of the heart."
  },
  {
    id: "b_23",
    title: "Digestive System: Nutrients & Digestion",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Digestion and Absorption of Dietary Lipids",
    youtubeId: "yIoTRGZ8nSM",
    duration: "10:57",
    creator: "CrashCourse",
    description: "Explains mechanical vs chemical digestion, how digestive enzymes break down lipids, carbohydrates, and proteins inside the GI tract."
  },
  {
    id: "b_24",
    title: "The Human Reflex Arc: Nervous Pathways",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "The Reflex Arc Pathways",
    youtubeId: "wLhMsS36_9g",
    duration: "4:06",
    creator: "Cognito",
    description: "Follows a painful stimulus from skin receptors, through sensory neurons to the spinal cord, and back via motor neurons to trigger instant muscle reflexes."
  },
  {
    id: "b_25",
    title: "Immune Response: Humoral & Cell-Mediated Defense",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "The Reflex Arc Pathways",
    youtubeId: "gZDZtK_D3H0",
    duration: "8:55",
    creator: "Amoeba Sisters",
    description: "A fast-paced guide to the immune system. Learn how Macrophages, Helper T Cells, Cytotoxic T Cells, and B Cells coordinate to destroy pathogens."
  },
  {
    id: "b_26",
    title: "Mechanisms of Hearing and Balance",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "The Reflex Arc Pathways",
    youtubeId: "Ie2j7GpC4GU",
    duration: "10:33",
    creator: "CrashCourse",
    description: "Follow sound waves down the auditory canal, watch the ossicles amplify them, and see the cochlear hair cells convert fluid motion into nerve impulses."
  },
  {
    id: "b_27",
    title: "Mechanism of Vision: Rods, Cones, and Photoreceptors",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "The Reflex Arc Pathways",
    youtubeId: "o0DYP-u1GZg",
    duration: "10:31",
    creator: "CrashCourse",
    description: "Shows how light is focused onto the retina, triggers biochemical changes in photopigments of rods and cones, and generates optic nerve impulses."
  },
  {
    id: "b_28",
    title: "RAAS Pathway: Renal Blood Pressure Regulation",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Renin-Angiotensin-Aldosterone System (RAAS)",
    youtubeId: "M0_S59_u0W0",
    duration: "4:15",
    creator: "Cognito",
    description: "How your kidneys regulate systemic blood pressure. Learn the role of Renin, Angiotensinogen, ACE, and Aldosterone inside the tubules."
  },
  {
    id: "b_29",
    title: "Synapses: Chemical Transmission and Receptors",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Synaptic Transmission & Neurotransmitters",
    youtubeId: "Sh76tAnV1_o",
    duration: "4:24",
    creator: "Cognito",
    description: "Observe neurotransmitters being packed inside vesicles, released into the synaptic cleft, and binding to post-synaptic receptors."
  },
  {
    id: "b_30",
    title: "Blood Clotting & Coagulation Pathways",
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Cardiac Cycle & Stroke Volume Dynamics",
    youtubeId: "HFNW-vL_IA8",
    duration: "6:05",
    creator: "Professor Dave Explains",
    description: "Understand the biochemical steps of platelet plug formation and how the clotting cascade converts fibrinogen into a sticky fibrin mesh."
  },

  // =========================================================================
  // BIOLOGY - PLANT REPRODUCTION & DIVERSITY (5 VIDEOS)
  // =========================================================================
  {
    id: "b_31",
    title: "Angiosperm Sexual Reproduction & Double Fertilization",
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Double Fertilization in Angiosperms",
    youtubeId: "mUuSgU9Z474",
    duration: "10:25",
    creator: "Amoeba Sisters",
    description: "See the pollen grain germinate, travel down the style, and release two sperms: one fertilizing the egg, and the other joining polar nuclei for endosperm."
  },
  {
    id: "b_32",
    title: "Plant Life Cycles and Alternation of Generations",
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Alternation of Generations in Plant Groups",
    youtubeId: "ExaQ8shhdw8",
    duration: "10:59",
    creator: "CrashCourse Biology",
    description: "Traces haploid gametophyte and diploid sporophyte generations across the plant kingdom, highlighting specialized reproductive structures."
  },
  {
    id: "b_33",
    title: "Xylem and Phloem Transport in Plants",
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Pollen Grain Wall Structure & Sporopollenin",
    youtubeId: "xGCnuXxbZGE",
    duration: "7:44",
    creator: "Amoeba Sisters",
    description: "Detailed look at plant vascular tissue: how xylem vessels transport water and nutrients, and phloem moves glucose via translocation."
  },
  {
    id: "b_34",
    title: "Outbreeding Devices in Flowering Plants",
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Angiosperm Outbreeding Devices",
    youtubeId: "77EuxW_W1pI",
    duration: "5:20",
    creator: "Khan Academy India",
    description: "Shows how plants prevent self-pollination. Features dichogamy, herkogamy, self-incompatibility, and unisexual flower placements."
  },
  {
    id: "b_35",
    title: "Plant Kingdom Classification: Algae to Angiosperms",
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Pteridophyte Heterospory & Seed Habit Precursor",
    youtubeId: "ExaQ8shhdw8",
    duration: "10:59",
    creator: "CrashCourse Biology",
    description: "An incredibly comprehensive tour of the plant kingdom. Learn key anatomical traits of Algae, Bryophytes, Pteridophytes, and Gymnosperms."
  },

  // =========================================================================
  // CHEMISTRY - INORGANIC & ORGANIC & PHYSICAL (13 VIDEOS)
  // =========================================================================
  {
    id: "c_01",
    title: "VSEPR Theory & Molecular Geometry",
    subject: Subject.CHEMISTRY,
    chapter: "Chemical Bonding",
    concept: "VSEPR Theory",
    youtubeId: "nxeeSp6878Y",
    duration: "11:42",
    creator: "Tyler DeWitt",
    description: "An incredible visual tutorial on predicting molecular shapes using valence shell electron pair repulsion theory. Interactive 3D molecular structures."
  },
  {
    id: "c_02",
    title: "Orbital Hybridization: sp, sp2, and sp3 Explained",
    subject: Subject.CHEMISTRY,
    chapter: "Chemical Bonding",
    concept: "VSEPR Theory",
    youtubeId: "pdJeQuuDpG4",
    duration: "10:05",
    creator: "Tyler DeWitt",
    description: "Why do atomic orbitals mix? Learn how s and p orbitals undergo linear combination to form directional hybrid orbitals like tetrahedral sp3."
  },
  {
    id: "c_03",
    title: "SN1 vs SN2 Reaction Mechanism Dynamics",
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Nucleophilic Substitution Kinetics: SN1 vs SN2",
    youtubeId: "J9_F1h9I3xI",
    duration: "8:15",
    creator: "Professor Dave Explains",
    description: "A highly visual step-by-step mechanism showing why SN1 is unimolecular (forming carbocations) and SN2 is bimolecular (backside attack with inversion)."
  },
  {
    id: "c_04",
    title: "Electrophilic Aromatic Substitution Mechanisms",
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Electrophilic Aromatic Substitutions & Directive Influences",
    youtubeId: "Ua92m_G21V0",
    duration: "11:15",
    creator: "Professor Dave Explains",
    description: "Learn how Benzene undergoes Nitration, Sulfonation, and Halogenation. Explains the sigma complex intermediate and ring activation."
  },
  {
    id: "c_05",
    title: "The Aldol Condensation Reaction Mechanism",
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Aldol Condensation vs Cannizzaro Reaction",
    youtubeId: "v-lG_9m0R_Q",
    duration: "9:45",
    creator: "Professor Dave Explains",
    description: "Step-by-step organic mechanism showing how enolates attack other carbonyl groups, producing beta-hydroxy aldehydes and dehydrating."
  },
  {
    id: "c_06",
    title: "Enthalpy, Entropy, and Gibbs Free Energy",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "huC-U_M6G9s",
    duration: "10:30",
    creator: "CrashCourse Chemistry",
    description: "Learn the core mathematical thermodynamic equations that define spontaneity (G = H - TS). Deep dive into thermal dynamics."
  },
  {
    id: "c_07",
    title: "Chemical Equilibrium: Le Chatelier's Principle",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "7zuUV0mRCIY",
    duration: "10:12",
    creator: "CrashCourse Chemistry",
    description: "See how dynamic chemical systems adjust in response to changes in temperature, pressure, and reactant concentration."
  },
  {
    id: "c_08",
    title: "Electrolysis, Galvanic Cells, and Nernst Equation",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "IV4IUsholjg",
    duration: "11:35",
    creator: "CrashCourse Chemistry",
    description: "Watch standard redox chemistry inside electrochemical cells. Explains anode/cathode reactions and Nernst potential calculations."
  },
  {
    id: "c_09",
    title: "Chemical Kinetics: Rate Laws & Collision Theory",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "7qOFKy_FdyQ",
    duration: "9:50",
    creator: "Professor Dave Explains",
    description: "How fast do reactions occur? Learn why temperature, orientation, activation energy, and transition states determine kinetics."
  },
  {
    id: "c_10",
    title: "Cannizzaro Reaction Mechanism Walkthrough",
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Aldol Condensation vs Cannizzaro Reaction",
    youtubeId: "6g78p_2Z6pY",
    duration: "6:15",
    creator: "Professor Dave Explains",
    description: "A very clear explanation of how non-enolizable aldehydes undergo self-oxidation/reduction under strong basic conditions."
  },
  {
    id: "c_11",
    title: "Coordination Compounds: Crystal Field Theory (CFT)",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Electrophilic Aromatic Substitutions & Directive Influences",
    youtubeId: "Mh8fO7M0v9g",
    duration: "12:14",
    creator: "Professor Dave Explains",
    description: "Explains how transition metals bind ligands, causing the splitting of d-orbitals into eg and t2g levels. Highly useful for magnetic property questions."
  },
  {
    id: "c_12",
    title: "Acid-Base Titration Curves & Buffers",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "g8U-oF4b03g",
    duration: "10:15",
    creator: "Tyler DeWitt",
    description: "Learn how weak acids are titrated against strong bases, why equivalence points shift, and how Henderson-Hasselbalch buffers resist pH shifts."
  },
  {
    id: "c_13",
    title: "Ideal Gas Law & Kinetic Molecular Theory",
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Organic Core",
    concept: "Gibbs Free Energy & Spontaneity",
    youtubeId: "3bZg4Z-90Ww",
    duration: "9:25",
    creator: "Tyler DeWitt",
    description: "Deep dive into PV = nRT. Explains Dalton's partial pressures, molecular velocities, and deviations of real gases under extreme conditions."
  },

  // =========================================================================
  // PHYSICS - MECHANICAL & ELECTRICAL & MODERN (12 VIDEOS)
  // =========================================================================
  {
    id: "p_01",
    title: "Gauss's Law & Electric Flux Mechanics",
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Gauss's Law & Electrostatic Applications",
    youtubeId: "V6W_64f_644",
    duration: "8:56",
    creator: "Khan Academy",
    description: "Visualizes electric field lines passing through symmetrical closed surfaces. Explains flux, charge density, and shell applications."
  },
  {
    id: "p_02",
    title: "Electric Dipoles: Fields, Torque, and Potential",
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Electric Dipole: Fields, Torque, and Energy",
    youtubeId: "t-t-t-0wXqM",
    duration: "10:20",
    creator: "Professor Dave Explains",
    description: "Learn how positive/negative charges react to external fields, produce dipole moments, experience rotational torque, and store potential energy."
  },
  {
    id: "p_03",
    title: "Capacitance and Parallel Plate Dielectrics",
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Parallel Plate Capacitor & Dielectrics",
    youtubeId: "u-jega8Wf7w",
    duration: "9:18",
    creator: "Professor Dave Explains",
    description: "Explains how parallel plate conductors accumulate charge, store electrostatic potential, and how dielectric materials polarize."
  },
  {
    id: "p_04",
    title: "Biot-Savart Law and Magnetic Field Lines",
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Biot-Savart Law & Magnetic Fields",
    youtubeId: "txmKr69jGBk",
    duration: "8:42",
    creator: "Khan Academy",
    description: "How electric current generates vector magnetic fields. Features right-hand rules, wire derivations, and circular loops."
  },
  {
    id: "p_05",
    title: "Moment of Inertia and Rotational Kinetic Energy",
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Theorems of Moment of Inertia (MI)",
    youtubeId: "bD_MvP578GQ",
    duration: "9:25",
    creator: "CrashCourse Physics",
    description: "Excellent mechanical animations exploring torque, rotational equilibrium, angular momentum, and radius of gyration."
  },
  {
    id: "p_06",
    title: "Rolling Motion without Slipping Dynamics",
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Rolling Motion Dynamics & Energy Distribution",
    youtubeId: "m_Y3X99oVqE",
    duration: "11:15",
    creator: "Khan Academy",
    description: "Explains why pure rolling requires static friction. Traces center-of-mass velocity and the splitting of translational vs rotational energies."
  },
  {
    id: "p_07",
    title: "Einstein's Photoelectric Effect Mechanism",
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Einstein's Photoelectric Equation",
    youtubeId: "0qK5G9P9WfI",
    duration: "10:14",
    creator: "Professor Dave Explains",
    description: "Watch how photons release electrons from metal. Understand why light frequency, not intensity, drives photoelectron emission."
  },
  {
    id: "p_08",
    title: "Bohr Model of the Hydrogen Atom",
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Bohr's Atomic Hydrogen Model Postulates",
    youtubeId: "hC3_N6Zg_mQ",
    duration: "9:50",
    creator: "Professor Dave Explains",
    description: "Animated overview of energy quantization, angular momentum, stable electron shell orbits, and atomic absorption lines."
  },
  {
    id: "p_09",
    title: "Semiconductors: P-N Junction Diode Biasing",
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "P-N Junction Barrier & Biasing Conditions",
    youtubeId: "39X0G9P_8Vk",
    duration: "8:35",
    creator: "Cognito",
    description: "Walkthrough of silicon doping, depletion barrier growth, forward bias current flow, and reverse bias blockage."
  },
  {
    id: "p_10",
    title: "Young's Double Slit Wave Interference",
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Young's Double Slit Experiment (YDSE) Interference",
    youtubeId: "Iuv6hY6z00Y",
    duration: "7:45",
    creator: "CrashCourse Physics",
    description: "An animated demonstration of classical light wave interference. Features path differences, bright fringes, and dark bands."
  },
  {
    id: "p_11",
    title: "Doppler Effect: Frequency Shift of Sound",
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Doppler Effect in Acoustic Waves",
    youtubeId: "h4OnBYrbCjY",
    duration: "6:20",
    creator: "Ted-Ed",
    description: "An engaging animated explanation of why sound waves compress as sources approach, and stretch as they move away."
  },
  {
    id: "p_12",
    title: "Logic Gates: AND, OR, NOT, NAND, NOR",
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Logic Gates & Truth Table Computations",
    youtubeId: "gI-qXk70vTo",
    duration: "10:12",
    creator: "CrashCourse Computer Science",
    description: "Visualizes electrical transistors forming logic gates. Learn truth tables, binary algebra, and universal NAND/NOR logic structures."
  }
];
