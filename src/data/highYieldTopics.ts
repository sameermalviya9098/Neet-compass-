import { Subject } from "../types";

export interface HighYieldTopic {
  subject: Subject;
  chapter: string;
  concept: string;
  mappingYear: string;
  weightage: "Critical" | "High" | "Medium";
  summary: string;
}

export const syllabusHighlights: HighYieldTopic[] = [
  // =========================================================================
  // BIOLOGY - GENETICS & MOLECULAR BASIS
  // =========================================================================
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Semi-conservative Replication",
    mappingYear: "NEET 2024, 2022, 2018",
    weightage: "High",
    summary: "Meselson and Stahl's experiment in 1958 proved DNA replicates semi-conservatively using heavy Nitrogen (15N) isotope in E. coli. Semiconservative replication means each new DNA molecule consists of one parental strand and one newly synthesized strand. Synthesis occurs strictly in the 5' to 3' direction, leading to a continuous leading strand and a discontinuous lagging strand (synthesized as Okazaki fragments, joined by DNA Ligase)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Griffith's Transforming Principle",
    mappingYear: "NEET 2023, 2021, 2017",
    weightage: "High",
    summary: "Frederick Griffith (1928) experimented with Streptococcus pneumoniae in mice. He demonstrated that heat-killed virulent S-strain (smooth, polysaccharide capsule) could transform living non-virulent R-strain (rough, non-capsulated) bacteria into virulent S-strain bacteria. This proved a 'transforming principle' was transferred from the dead S-strain to the living R-strain."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Hershey-Chase Bacteriophage Experiment",
    mappingYear: "NEET 2022, 2019, 2015",
    weightage: "Critical",
    summary: "Alfred Hershey and Martha Chase (1952) provided unequivocal proof that DNA is the genetic material. They used bacteriophage T2 labeled with radioactive Phosphorus (32P, labeling DNA) and radioactive Sulfur (35S, labeling protein coat). After infection, blending, and centrifugation of E. coli, radioactive 32P was found inside bacterial cells, while 35S remained in the supernatant, proving DNA enters the host."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "DNA Packaging & Nucleosome Structure",
    mappingYear: "NEET 2024, 2020, 2016",
    weightage: "High",
    summary: "In eukaryotes, negatively charged DNA (due to phosphate groups) is wrapped around a positively charged histone octamer (two molecules each of H2A, H2B, H3, H4) to form a nucleosome. Histones are rich in basic amino acid residues Lysine and Arginine. A typical nucleosome contains 200 base pairs of DNA. Linker DNA is associated with H1 histone. Chromatin condenses further to form chromosomes."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Lac Operon Regulation Mechanism",
    mappingYear: "NEET 2023, 2020, 2019",
    weightage: "Critical",
    summary: "An inducible operon system in E. coli described by Jacob and Monod. It consists of a regulator gene (i), promoter (p), operator (o), and structural genes (z, y, a). The 'i' gene codes for a repressor protein that binds the operator in the absence of lactose (inducer). When lactose is present, it binds the repressor, inactivating it. Lactose can then be metabolized using enzyme products: z (beta-galactosidase), y (permease), and a (transacetylase)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Mendelian Dihybrid Cross & Law of Independent Assortment",
    mappingYear: "NEET 2022, 2018, 2014",
    weightage: "High",
    summary: "Law of Independent Assortment states that when two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair. In a dihybrid cross of round-yellow (RRYY) and wrinkled-green (rryy) seeds, the F2 generation shows a phenotypic ratio of 9:3:3:1 (Round-Yellow : Round-Green : Wrinkled-Yellow : Wrinkled-Green) and 9 different genotypes."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Incomplete Dominance vs Co-dominance",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "High",
    summary: "Incomplete Dominance occurs when the F1 phenotype is intermediate between the two homozygous parents (e.g., pink flowers in Mirabilis jalapa or Antirrhinum majus when crossing red and white). Co-dominance occurs when both alleles express themselves fully in the heterozygote (e.g., IAIB genotype in human ABO blood grouping, which shows both A and B antigens on RBC membranes)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Sex-linked Mendelian Disorders",
    mappingYear: "NEET 2023, 2019, 2016",
    weightage: "High",
    summary: "Mendelian disorders transmitted primarily on sex chromosomes. Examples include Hemophilia (defect in blood clotting protein, X-linked recessive, showing criss-cross inheritance from carrier female to male progeny) and Color Blindness (defect in red/green cone cells, X-linked recessive, affecting ~8% of males and only ~0.4% of females because females require two copies of defective allele)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Chromosomal Disorders & Nondisjunction",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "Critical",
    summary: "Caused by the excess, absence, or abnormal arrangement of one or more chromosomes due to meiotic nondisjunction. Down's Syndrome is trisomy of chromosome 21 (45+XX or 45+XY). Klinefelter's Syndrome is caused by an extra X chromosome in males (47, XXY), resulting in sterile individuals with feminine characters. Turner's Syndrome is the absence of an X chromosome in females (45, XO), causing sterile females with rudimentary ovaries."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Central Dogma of Molecular Biology",
    mappingYear: "NEET 2021, 2018, 2015",
    weightage: "Medium",
    summary: "Proposed by Francis Crick, it represents the unidirectional flow of genetic information: DNA -> RNA -> Protein. Transcription is the process of copying genetic information from DNA to RNA. Translation is the synthesis of proteins using the mRNA template. In retroviruses (e.g., HIV), information flows backward from RNA to DNA via Reverse Transcription (discovered by Temin and Baltimore)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "Eukaryotic RNA Processing & Splicing",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "High",
    summary: "Primary eukaryotic transcripts (hnRNA) are non-functional and contain both coding sequences (exons) and non-coding sequences (introns). Processing involves: 1) Splicing (removal of introns and joining of exons in a defined order by spliceosomes), 2) Capping (addition of methyl guanosine triphosphate at the 5'-end), and 3) Tailing (addition of polyadenylate residues, 200-300 adenylates, at the 3'-end)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Genetics & Molecular Basis",
    concept: "DNA Fingerprinting & VNTR Analysis",
    mappingYear: "NEET 2024, 2019, 2016",
    weightage: "High",
    summary: "A forensic technique developed by Alec Jeffreys. It relies on polymorphisms in satellite DNA (repetitive non-coding sequences). Variable Number of Tandem Repeats (VNTRs) serve as highly specific genetic markers. Steps: DNA isolation, digestion by restriction endonucleases, separation of fragments by gel electrophoresis, Southern blotting onto synthetic membrane, hybridization with labeled VNTR probe, and detection using autoradiography."
  },

  // =========================================================================
  // BIOLOGY - HUMAN PHYSIOLOGY
  // =========================================================================
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Cardiac Cycle & Stroke Volume Dynamics",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "The sequential events in the heart that recur cyclically. Total duration is 0.8 seconds (atrial systole: 0.1s, ventricular systole: 0.3s, joint diastole: 0.4s). Stroke Volume (SV) is the volume of blood pumped by each ventricle per beat (~70 mL). Cardiac Output (CO) = Stroke Volume x Heart Rate = 70 mL x 72 beats/min ≈ 5000 mL (5 Liters). First heart sound (Lubb) is the closure of tricuspid/bicuspid valves; second sound (Dupp) is the closure of semilunar valves."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Mechanism of Breathing & Volumetric Changes",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "High",
    summary: "Inspiration is active; it occurs when intrapulmonary pressure is lower than atmospheric pressure (negative pressure breathing). Contraction of the diaphragm and external intercostal muscles increases thoracic cavity volume, lowering pressure. Expiration is passive; relaxation of these muscles decreases thoracic volume, increasing pressure above atmospheric levels. Forced expiration utilizes abdominal and internal intercostal muscles."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Oxygen-Hemoglobin Dissociation Curve",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "Critical",
    summary: "A sigmoid curve showing the relationship between partial pressure of oxygen (pO2) and percent saturation of hemoglobin. In alveoli, high pO2, low pCO2, low H+ concentration (high pH), and low temperature favor oxyhemoglobin formation. In tissues, low pO2, high pCO2, high H+ (low pH), and high temperature favor dissociation, causing a rightward shift in the curve (Bohr Effect)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Counter-Current Mechanism of Urine Concentration",
    mappingYear: "NEET 2023, 2019, 2017",
    weightage: "Critical",
    summary: "Operated by Henle's Loop and Vasa Recta to maintain a hyperosmotic medullary interstitium (gradient increases from 300 mOsm/L in cortex to 1200 mOsm/L in inner medulla). The flow of filtrate in Henle's loop and blood flow in vasa recta follow opposite directions (counter-current). Active transport of NaCl from the thick ascending limb and diffusion of urea from the collecting duct into the interstitium drive water reabsorption from the descending limb and collecting duct."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Nerve Impulse Generation & Action Potential",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "Resting membrane potential (-70 mV) is maintained by the Na+/K+ ATPase pump (3 Na+ out, 2 K+ in) and selective K+ leakiness. Upon stimulus, voltage-gated Na+ channels open, leading to rapid Na+ influx and depolarization (+30 mV). Repolarization occurs as Na+ channels close and voltage-gated K+ channels open, allowing K+ efflux. Hyperpolarization occurs briefly before returning to resting state."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Synaptic Transmission & Neurotransmitters",
    mappingYear: "NEET 2022, 2020, 2017",
    weightage: "High",
    summary: "When action potential reaches the axon terminal, it triggers calcium (Ca2+) influx. Ca2+ causes synaptic vesicles to fuse with the pre-synaptic membrane, releasing neurotransmitters (e.g., Acetylcholine) into the synaptic cleft. Neurotransmitters bind to specific receptors on the post-synaptic membrane, opening ligand-gated ion channels and generating an Excitatory (EPSP) or Inhibitory (IPSP) post-synaptic potential."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Sliding Filament Theory of Muscle Contraction",
    mappingYear: "NEET 2023, 2021, 2019",
    weightage: "High",
    summary: "Initiated by a signal at the neuromuscular junction releasing Acetylcholine, which triggers an action potential in the sarcolemma and releases Ca2+ from the sarcoplasmic reticulum. Ca2+ binds to Troponin on actin filaments, sliding Tropomyosin away to expose active myosin-binding sites. Myosin heads hydrolyze ATP to form cross-bridges, rotating and sliding actin filaments inward toward the H-zone (shortening the sarcomere)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Hormone Action Mechanisms (Peptide vs Steroid)",
    mappingYear: "NEET 2024, 2020, 2018",
    weightage: "High",
    summary: "Hormones are categorized into: 1) Water-soluble (peptide/protein, e.g., Insulin, FSH) which cannot cross cell membranes. They bind membrane-bound receptors, generating second messengers (cAMP, IP3, Ca2+) to alter cellular metabolism. 2) Lipid-soluble (steroid/thyroid, e.g., Estrogen, Testosterone, Cortisol) which diffuse through membranes. They bind intracellular/nuclear receptors to form hormone-receptor complexes that directly regulate gene transcription."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Electrocardiogram (ECG) Wave Interpretations",
    mappingYear: "NEET 2023, 2021, 2016",
    weightage: "Critical",
    summary: "A clinical recording of the electrical activity of the heart. P-wave represents atrial depolarization (atrial contraction). QRS-complex represents ventricular depolarization (ventricular contraction); counting QRS complexes determines heart rate. T-wave represents ventricular repolarization (return to resting state). Deviations in the wave sizes or intervals indicate specific cardiac anomalies (e.g., elevated ST segment indicates myocardial infarction)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Digestion and Absorption of Dietary Lipids",
    mappingYear: "NEET 2022, 2018, 2015",
    weightage: "Medium",
    summary: "Lipids are hydrophobic and require specialized processing. Bile salts emulsify large fat globules into tiny droplets. Pancreatic lipases break them into monoglycerides and fatty acids. These associate with bile salts to form water-soluble Micelles. Micelles move into intestinal enterocytes, where fats are re-esterified into protein-coated droplets called Chylomicrons. Chylomicrons exit via exocytosis into lymphatic lacteals, eventually entering the bloodstream."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "The Reflex Arc Pathways",
    mappingYear: "NEET 2021, 2017, 2014",
    weightage: "Medium",
    summary: "A neural pathway that controls an immediate, involuntary reflex response. Components in order: 1) Sensory Receptor (detects stimulus), 2) Afferent / Sensory Neuron (transmits impulse to central nervous system), 3) Interneuron / Integration Center (located in spinal cord gray matter, processes signal), 4) Efferent / Motor Neuron (conducts signal to effector), 5) Effector Organ (muscle or gland executing response). Does not require cerebral involvement."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Human Physiology",
    concept: "Renin-Angiotensin-Aldosterone System (RAAS)",
    mappingYear: "NEET 2024, 2022, 2019",
    weightage: "Critical",
    summary: "A feedback system regulating blood pressure and GFR. A drop in blood pressure, volume, or GFR stimulates Juxtaglomerular (JG) cells to release Renin. Renin converts plasma Angiotensinogen to Angiotensin I. Angiotensin-Converting Enzyme (ACE) in lungs converts Angiotensin I to Angiotensin II (a powerful vasoconstrictor). Angiotensin II also stimulates the adrenal cortex to secrete Aldosterone, which increases Na+ and water reabsorption in the DCT."
  },

  // =========================================================================
  // BIOLOGY - PLANT DIVERSITY & REPRODUCTION
  // =========================================================================
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Double Fertilization in Angiosperms",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "Critical",
    summary: "A unique angiosperm mechanism discovered by Nawaschin. A pollen tube discharges two male gametes into a synergid. 1) Syngamy: One male gamete fuses with the egg cell (n) to form a diploid Zygote (2n), which develops into the embryo. 2) Triple Fusion: The second male gamete fuses with two polar nuclei (or diploid secondary nucleus, 2n) to form a triploid Primary Endosperm Nucleus (PEN, 3n), which provides embryonic nutrition."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Taxonomic Hierarchy Rules & Binomial Nomenclature",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "Medium",
    summary: "System introduced by Carolus Linnaeus. Rules: 1) Scientific names are in Latin and written in italics (or underlined separately when handwritten). 2) First word is Genus (starts with capital), second is Specific Epithet (starts with lowercase). 3) Author name is in abbreviated form at the end (e.g., Mangifera indica Linn.). Hierarchy in ascending order: Species -> Genus -> Family -> Order -> Class -> Phylum/Division -> Kingdom."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Alternation of Generations in Plant Groups",
    mappingYear: "NEET 2022, 2019, 2015",
    weightage: "High",
    summary: "Plants alternate between a haploid, spore-producing gametophyte and a diploid, gamete-producing sporophyte. 1) Haplontic: Dominant haploid gametophyte phase, diploid is only zygote (most Algae). 2) Diplontic: Dominant diploid sporophyte, gametophyte is highly reduced (Gymnosperms, Angiosperms, Fucus). 3) Haplo-diplontic: Both phases are multicellular and prominent (Bryophytes - gametophyte dominant; Pteridophytes - sporophyte dominant)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Pteridophyte Heterospory & Seed Habit Precursor",
    mappingYear: "NEET 2024, 2021, 2017",
    weightage: "High",
    summary: "While most pteridophytes are homosporous (produce one type of spore), genera like Selaginella and Salvinia are heterosporous. They produce two kinds of spores: large megaspores (which develop into female gametophytes) and small microspores (which develop into male gametophytes). The female gametophyte is retained on the parent sporophyte for variable periods. This retention is a crucial evolutionary precursor to the seed habit."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Angiosperm 7-Celled, 8-Nucleate Embryo Sac",
    mappingYear: "NEET 2023, 2021, 2018",
    weightage: "Critical",
    summary: "The functional megaspore undergoes three sequential mitotic nuclear divisions without immediate cytokinesis, producing 8 nuclei. Cell wall formation subsequently divides the embryo sac into 7 cells: 3 micropylar cells (Egg Apparatus: 1 egg cell + 2 synergids with filiform apparatus), 3 chalazal cells (Antipodals), and 1 large Central Cell containing 2 polar nuclei."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Apomixis & Polyembryony Mechanisms",
    mappingYear: "NEET 2024, 2020, 2019",
    weightage: "High",
    summary: "Apomixis is a form of asexual reproduction that mimics sexual reproduction, where seeds are produced without fertilization (e.g., in Asteraceae and grasses). It often occurs when a diploid egg cell is formed without reduction division. Polyembryony is the occurrence of more than one embryo in a seed (common in Citrus and Mango). Nucellar cells surrounding the embryo sac protrude and develop into extra embryos."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Angiosperm Pollination Agents & Adaptations",
    mappingYear: "NEET 2022, 2018, 2016",
    weightage: "Medium",
    summary: "Adaptations for pollen transfer: 1) Anemophily (Wind): Light, non-sticky pollen, well-exposed stamens, feathery stigma (e.g., corn cob). 2) Hydrophily (Water): Long, ribbon-like pollen protected by a mucilaginous sheath (e.g., Vallisneria, Zostera). 3) Entomophily (Insects): Large, colorful, fragrant, nectar-rich flowers; sticky pollen and stigmatic surfaces to adhere to visiting insect bodies."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Gymnosperm Xerophytic Adaptations",
    mappingYear: "NEET 2023, 2019, 2015",
    weightage: "High",
    summary: "Gymnosperms are well-adapted to withstand extremes of temperature, humidity, and wind. In conifers, needle-like leaves reduce surface area, limiting transpiration. Other specialized adaptations include a very thick waxy cuticle on the epidermis and sunken stomata (stomata recessed below the leaf surface) which trap humid air, significantly lowering water loss."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Taxonomic Keys & Key Construction",
    mappingYear: "NEET 2021, 2018, 2014",
    weightage: "Medium",
    summary: "A taxonomic aid used for identifying plants and animals based on similarities and dissimilarities. Keys are constructed using contrasting characters, typically in pairs called a Couplet. Each statement in the key is called a Lead. Two separate choices must be evaluated; accepting one means rejecting the other. Taxonomic keys are highly analytical in nature."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Lichen Symbiotic Association",
    mappingYear: "NEET 2022, 2017, 2013",
    weightage: "Medium",
    summary: "A highly integrated mutualistic association between an alga (Phycobiont, typically green algae or cyanobacteria) and a fungus (Mycobiont, mostly ascomycetes). The autotrophic phycobiont synthesizes organic food via photosynthesis, while the heterotrophic mycobiont provides structural anchorage, absorbs water and mineral nutrients, and protects the alga. Lichens are extremely sensitive indicators of air pollution (especially SO2)."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Pollen Grain Wall Structure & Sporopollenin",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "Pollen grains have a highly resistant two-layered wall: 1) Exine: Outer tough layer made of Sporopollenin, one of the most resistant organic materials known (withstands high temperatures, strong acids, and alkalis; no known enzyme degrades it). Exine has prominent apertures called Germ Pores where sporopollenin is absent. 2) Intine: Inner thin, continuous layer made of cellulose and pectin."
  },
  {
    subject: Subject.BIOLOGY,
    chapter: "Plant Diversity & Reproduction",
    concept: "Angiosperm Outbreeding Devices",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "High",
    summary: "Mechanisms developed by hermaphrodite flowers to discourage self-pollination (which leads to inbreeding depression) and encourage cross-pollination. Major devices: 1) Dichogamy (pollen release and stigma receptivity are not synchronized), 2) Herkogamy (anther and stigma are placed at different positions), 3) Self-Incompatibility (a genetic barrier that prevents self-pollen from germinating), and 4) Production of unisexual flowers (Dioecy)."
  },

  // =========================================================================
  // PHYSICS - ELECTROSTATICS & MAGNETISM
  // =========================================================================
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Gauss's Law & Electrostatic Applications",
    mappingYear: "NEET 2023, 2021, 2020",
    weightage: "Critical",
    summary: "Gauss's Law states that total electric flux (Φ) through any closed surface is 1/ε₀ times the net enclosed charge: ∮ E · dA = Q_enclosed / ε₀. Key derivations: \n1) Infinite line of charge: E = λ / (2πε₀r) \n2) Infinite thin plane sheet: E = σ / (2ε₀) \n3) Thin spherical shell of radius R: E = Q / (4πε₀r²) for outer region (r > R), and E = 0 inside the shell (r < R)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Electric Dipole: Fields, Torque, and Energy",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "High",
    summary: "An electric dipole consists of two equal and opposite charges (+q, -q) separated by distance 2a. Dipole moment p = q(2a) pointing from - to +. \n- Axial Field (r >> a): E_axial ≈ 2p / (4πε₀r³)\n- Equatorial Field (r >> a): E_equatorial ≈ -p / (4πε₀r³)\n- Torque in external field: τ = p x E (Magnitude: pE sinθ)\n- Potential Energy: U = -p · E = -pE cosθ."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Parallel Plate Capacitor & Dielectrics",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "High",
    summary: "Capacitance of a vacuum parallel plate capacitor: C₀ = ε₀A / d. When a dielectric of constant K is fully inserted: C = KC₀. \n- If connected to battery: V remains constant, charge increases (Q = KQ₀), energy increases (U = KU₀).\n- If disconnected from battery before insertion: Q remains constant, V decreases (V = V₀/K), E decreases (E = E₀/K), capacitance increases (C = KC₀), energy decreases (U = U₀/K)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Biot-Savart Law & Magnetic Fields",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "Critical",
    summary: "Expresses magnetic field due to current element: dB = (μ₀/4π) * (I dl x r) / r³. \n- Field at center of circular loop of N turns: B = μ₀NI / (2R)\n- Field on axis of circular loop at distance x: B = μ₀NIR² / [2(R² + x²)^(3/2)]\n- Field due to straight wire of infinite length at distance r: B = μ₀I / (2πr)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Ampere's Circuital Law & Solenoid/Toroid",
    mappingYear: "NEET 2023, 2021, 2019",
    weightage: "High",
    summary: "Ampere's Law states ∮ B · dl = μ₀ I_enclosed. \n- Solenoid: Inside a long solenoid with n turns per unit length, the magnetic field is uniform: B = μ₀nI. At the ends of the solenoid: B_end = 1/2 μ₀nI. \n- Toroid: Inside the hollow core of a toroid with N total turns and mean radius r, the magnetic field is B = μ₀NI / (2πr). Outside and in the center cavity, B = 0."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Earth's Magnetic Elements & Parameters",
    mappingYear: "NEET 2022, 2019, 2017",
    weightage: "Medium",
    summary: "The magnetic state of earth is described by three elements: \n1) Magnetic Declination (θ): Angle between magnetic meridian and geographic meridian.\n2) Angle of Dip or Inclination (δ): Angle made by earth's total magnetic field Be with the horizontal. At magnetic poles, δ = 90°; at magnetic equator, δ = 0°.\n3) Horizontal Component (Bh): Bh = Be cosδ. Vertical Component: Bv = Be sinδ. Thus, tanδ = Bv / Bh and Be = √(Bh² + Bv²)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Equipotential Surfaces & Field Lines",
    mappingYear: "NEET 2024, 2022, 2018",
    weightage: "Medium",
    summary: "An equipotential surface has the same electrostatic potential at all points. Properties: \n1) No work is done in moving a test charge along an equipotential surface (W = qΔV = 0).\n2) Electric field lines are always perpendicular (normal) to the equipotential surface at every point. \n3) Equipotential surfaces are closer together in regions of strong electric fields and farther apart in weak fields (since E = -dV/dr)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Motion of Charge in Magnetic Field & Cyclotron",
    mappingYear: "NEET 2023, 2021, 2018",
    weightage: "High",
    summary: "Magnetic force F = q(v x B). Force is perpendicular to v, so no work is done and kinetic energy is constant. \n- Perpendicular entrance (v ⊥ B): Circular path with radius r = mv / (qB). Frequency f = qB / (2πm) is independent of speed and radius. \n- Oblique entrance (angle θ): Helical path. Pitch of helix: p = v_parallel * T = (v cosθ) * (2πm / qB)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Classification of Magnetic Materials",
    mappingYear: "NEET 2022, 2020, 2016",
    weightage: "High",
    summary: "1) Diamagnetic: Weakly magnetized opposite to external field. Magnetic susceptibility χ is small and negative. Relative permeability μr < 1 (e.g., Water, Bismuth).\n2) Paramagnetic: Weakly magnetized along external field. χ is small and positive. χ ∝ 1/T (Curie's Law) (e.g., Aluminum, Oxygen).\n3) Ferromagnetic: Strongly magnetized along external field. χ is very large and positive. Material transitions to paramagnetic above Curie Temperature Tc."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Van de Graaff Generator Electrostatics",
    mappingYear: "NEET 2021, 2017, 2013",
    weightage: "Medium",
    summary: "A high-voltage electrostatic generator based on: 1) Discharging action of sharp points (Corona discharge), and 2) If a charged conductor is placed inside a hollow conductor and connected electrically, all its charge flows to the outer surface, regardless of the outer conductor's existing potential. High potential differences (~millions of volts) are built up to accelerate charged particles."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Force Between Two Parallel Current-Carrying Wires",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "High",
    summary: "Two infinitely long straight parallel conductors carrying currents I₁ and I₂ separated by distance d exert forces on each other. Force per unit length: F / L = μ₀ I₁ I₂ / (2πd). \n- Parallel currents (flowing in same direction) attract each other. \n- Antiparallel currents (flowing in opposite directions) repel each other. One Ampere is defined as the current which produces a force of 2 x 10^-7 N/m when placed 1 meter apart in vacuum."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Electrostatics & Magnetism",
    concept: "Electrostatic Shielding & Cavities",
    mappingYear: "NEET 2023, 2020, 2015",
    weightage: "Medium",
    summary: "The phenomenon of protecting a certain region of space from external electric fields. It is based on the fact that the electric field inside a hollow cavity of a conductor is zero under all electrostatic conditions, even if the conductor is placed in a very strong external field or has charges on its outer surface. During lightning, it is safer to remain inside a car since its metal body acts as an electrostatic shield."
  },

  // =========================================================================
  // PHYSICS - MECHANICS & LAWS OF MOTION
  // =========================================================================
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "2D Projectile Motion Kinematic Equations",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "High",
    summary: "A particle launched with velocity u at angle θ to the horizontal. Neglecting air resistance: \n- Time of Flight: T = 2u sinθ / g \n- Maximum Height: H = u² sin²θ / (2g) \n- Horizontal Range: R = u² sin(2θ) / g. Range is maximum when θ = 45° (R_max = u²/g). Equal ranges occur for complementary angles: θ and (90° - θ).\n- Trajectory Equation: y = x tanθ - g x² / (2 u² cos²θ) (parabolic path)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Frictional Forces & Banking of Road Curves",
    mappingYear: "NEET 2023, 2021, 2020",
    weightage: "Critical",
    summary: "Friction is self-adjusting. Static friction: fs ≤ μs N. Kinetic friction: fk = μk N (where μk < μs). \n- Level Road: Maximum safe speed to avoid skidding: v_max = √(μs g R).\n- Banked Road (angle θ, friction μs): Maximum safe speed: v_max = √[ g R * (tanθ + μs) / (1 - μs tanθ) ]. For zero friction wear (optimum banking speed): v = √(g R tanθ)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Work-Energy Theorem & Spring Potential Energy",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "High",
    summary: "Work-Energy Theorem states that the net work done by all forces (conservative, non-conservative, internal) on a particle equals the change in its kinetic energy: W_net = ΔK = K_final - K_initial. \n- Conservative force: F = -dU/dx.\n- Spring Force: F = -kx (restoring force). Elastic potential energy stored in a spring compressed or stretched by distance x: U = 1/2 kx²."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Collisions in One and Two Dimensions",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "High",
    summary: "Linear momentum is conserved in all collisions. \n1) Elastic Collision: Kinetic energy is also conserved. Coefficient of restitution e = 1. Relative velocity of separation = relative velocity of approach: (v₂ - v₁) = (u₁ - u₂).\n2) Inelastic Collision: Kinetic energy is not conserved. Coefficient of restitution 0 ≤ e < 1. For perfectly inelastic collision, e = 0, bodies stick together: v = (m₁u₁ + m₂u₂) / (m₁ + m₂)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Theorems of Moment of Inertia (MI)",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "1) Theorem of Parallel Axes: MI of a body about any axis is I = I_cm + Md², where I_cm is the MI about a parallel axis passing through the center of mass, and d is the distance between the axes.\n2) Theorem of Perpendicular Axes: Applicable to planar laminas. MI about an axis perpendicular to the plane is the sum of MIs about two mutually perpendicular axes in its plane intersecting at the point: Iz = Ix + Iy."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Rolling Motion Dynamics & Energy Distribution",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "Critical",
    summary: "Pure rolling (rolling without slipping) consists of combined translation and rotation. Velocity of center of mass: v_cm = ωR. \n- Total Kinetic Energy: K_total = K_translation + K_rotation = 1/2 m v_cm² + 1/2 I ω² = 1/2 m v_cm² * [ 1 + K²/R² ], where K is the radius of gyration. \n- For solid sphere, K²/R² = 2/5; for disc, K²/R² = 1/2; for hollow sphere, K²/R² = 2/3; for ring, K²/R² = 1."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Kepler's Laws of Planetary Motion",
    mappingYear: "NEET 2022, 2019, 2016",
    weightage: "Medium",
    summary: "1) Law of Orbits: All planets move in elliptical orbits with the Sun at one of the foci.\n2) Law of Areas: The line joining a planet to the Sun sweeps out equal areas in equal intervals of time (Areal velocity dA/dt = L / 2m = constant). This is a consequence of conservation of angular momentum.\n3) Law of Periods: The square of the time period of revolution T is proportional to the cube of the semi-major axis a: T² ∝ a³."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Escape Velocity & Orbital Velocity Relations",
    mappingYear: "NEET 2024, 2022, 2019",
    weightage: "High",
    summary: "- Escape Velocity (ve): Minimum speed needed for a body to escape earth's gravitational pull. ve = √(2GM / R) = √(2gR) ≈ 11.2 km/s (independent of mass or angle of projection).\n- Orbital Velocity (v₀): Speed of a satellite orbiting close to earth's surface. v₀ = √(GM / R) = √(gR) ≈ 7.92 km/s. \n- Relation: ve = √2 * v₀ ≈ 1.414 v₀. Satellite escapes if kinetic energy is doubled."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Elastic Behavior of Solids & Hooke's Law",
    mappingYear: "NEET 2023, 2021, 2017",
    weightage: "Medium",
    summary: "Within the elastic limit, stress is directly proportional to strain (Hooke's Law): Stress / Strain = Modulus of Elasticity.\n- Young's Modulus (Y): Y = Longitudinal Stress / Longitudinal Strain = (F / A) / (ΔL / L).\n- Bulk Modulus (B): B = Volume Stress / Volume Strain = -ΔP / (ΔV / V). Compressibility = 1/B.\n- Shear Modulus (G): G = Shearing Stress / Shearing Strain. Poisson's ratio (σ) is lateral strain / longitudinal strain."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Bernoulli's Theorem & Stokes' Law of Viscosity",
    mappingYear: "NEET 2022, 2019, 2015",
    weightage: "High",
    summary: "- Bernoulli's Theorem: For an incompressible, non-viscous, streamline fluid flow, the sum of pressure, kinetic, and potential energy per unit volume is constant: P + 1/2 ρv² + ρgh = constant.\n- Stokes' Law: Viscous drag on a sphere of radius r moving with velocity v through a fluid of viscosity η is F = 6πηrv. \n- Terminal Velocity: Constant maximum speed attained by the falling sphere: v_t = 2r²(ρ_sphere - ρ_fluid)g / (9η)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Simple Harmonic Motion (SHM) State Variables",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "In SHM, restoring force is F = -kx, leading to acceleration a = -ω²x, where ω = √(k/m). \n- Displacement: x = A sin(ωt + φ)\n- Velocity: v = dx/dt = ω√(A² - x²). Maximum at equilibrium (x=0): v_max = ωA.\n- Acceleration: a = -ω²x. Maximum at amplitudes (x=±A): a_max = ω²A.\n- Time Period: Spring Pendulum T = 2π√(m/k). Simple Pendulum T = 2π√(L/g) (for small angles)."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Mechanics & Laws of Motion",
    concept: "Doppler Effect in Acoustic Waves",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "Medium",
    summary: "The apparent change in frequency of sound heard by an observer due to relative motion between the source and the observer. General Formula: f' = f * [ (v ± v_observer) / (v ∓ v_source) ], where f' is observed frequency, f is emitted frequency, v is velocity of sound in medium, v_observer is speed of observer, and v_source is speed of source. Upper signs apply when moving toward each other (frequency increases)."
  },

  // =========================================================================
  // PHYSICS - MODERN PHYSICS & OPTICS
  // =========================================================================
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Einstein's Photoelectric Equation",
    mappingYear: "NEET 2024, 2021, 2020",
    weightage: "Critical",
    summary: "When a photon of frequency ν strikes a metal surface with work function φ₀, energy conservation states: hν = φ₀ + K_max, where K_max is the maximum kinetic energy of ejected photoelectrons. \n- Since K_max = eVs (where Vs is stopping potential), eVs = hν - φ₀.\n- Threshold Frequency (ν₀): Minimum frequency required to eject electrons (φ₀ = hν₀). If ν < ν₀, no photoemission occurs, regardless of light intensity."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Bohr's Atomic Hydrogen Model Postulates",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "Critical",
    summary: "1) Electrons revolve in stable non-radiating orbits. Angular momentum is quantized: mvr = nh / (2π), where n is principal quantum number.\n2) Energy is emitted/absorbed only when transitioning orbits: ΔE = E_initial - E_final = hν.\n- Orbital Radius: rn = r₀ * n²/Z (where r₀ = 0.529 Å).\n- Energy of Orbit: En = -13.6 * Z²/n² eV. Kinetic Energy K = -En, Potential Energy U = 2En."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Radioactive Decay Law & Half-Life Parameters",
    mappingYear: "NEET 2024, 2022, 2019",
    weightage: "High",
    summary: "Decay rate (dN/dt) is proportional to active nuclei N present: dN/dt = -λN. \n- Integrated Law: N(t) = N₀ e^(-λt) and Activity A(t) = A₀ e^(-λt).\n- Decay Constant (λ): Probability of decay per unit time.\n- Half-Life (T1/2): Time for half the nuclei to decay. T1/2 = ln(2) / λ ≈ 0.693 / λ.\n- Mean-Life (τ): Average lifespan of a nucleus. τ = 1 / λ ≈ 1.44 * T1/2."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Nuclear Binding Energy Curve & Mass Defect",
    mappingYear: "NEET 2023, 2021, 2017",
    weightage: "High",
    summary: "Rest mass of a nucleus is always less than the sum of the rest masses of its constituent protons and neutrons. Mass Defect: Δm = [ Zmp + (A - Z)mn ] - M_nucleus. \n- Binding Energy: Eb = Δm * c² (or Δm in amu * 931.5 MeV).\n- Binding Energy per Nucleon (Eb/A) measures nuclear stability. It peaks at Iron-56 (Eb/A ≈ 8.8 MeV). Light nuclei undergo fusion and heavy nuclei undergo fission to reach higher Eb/A regions."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "P-N Junction Barrier & Biasing Conditions",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "Diffusion of holes and electrons across the junction forms a Depletion Layer depleted of mobile charges, creating a built-in potential barrier Vb. \n1) Forward Bias (P to +, N to -): External field opposes Vb. Depletion width decreases, resistance drops, substantial diffusion current flows. \n2) Reverse Bias (P to -, N to +): External field reinforces Vb. Depletion width increases, resistance rises, only a tiny minority leakage current flows until breakdown."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Logic Gates & Truth Table Computations",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "Critical",
    summary: "Basic gates: OR (Y = A+B), AND (Y = A·B), NOT (Y = A̅).\n- NAND Gate (Y = AB̅) and NOR Gate (Y = A+B̅) are universal gates; any logical operation can be built using them alone.\n- XOR Gate (Y = A̅B + AB̅): High output only when inputs differ.\n- De Morgan's Theorems: \n1) A+B̅ = A̅ · B̅ \n2) A·B̅ = A̅ + B̅. These are crucial for simplifying digital circuit outputs."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Lens Maker's Formula & Thin Lens Power",
    mappingYear: "NEET 2024, 2022, 2019",
    weightage: "High",
    summary: "Lens Maker's Formula: 1 / f = (n_lens/n_medium - 1) * (1/R₁ - 1/R₂), where R₁ and R₂ are radii of curvature of the lens surfaces (follow Cartesian sign convention).\n- Thin Lens Formula: 1/f = 1/v - 1/u.\n- Power of a Lens: P = 1 / f (in meters) (unit: Diopter, D). \n- Lenses in Contact: Equivalent focal length 1/f_eq = 1/f₁ + 1/f₂ + ... and total power P_eq = P₁ + P₂ + ... with magnification m = m₁ * m₂ * ..."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Total Internal Reflection (TIR) Criteria",
    mappingYear: "NEET 2023, 2021, 2018",
    weightage: "High",
    summary: "TIR occurs when light traveling from a optically denser medium to a rarer medium is fully reflected back into the denser medium. Conditions: \n1) Light must travel from denser to rarer medium. \n2) Angle of incidence (i) must exceed the Critical Angle (θc).\n- Critical Angle relation: sin(θc) = n_rarer / n_denser. Applications: Sparkle of diamonds, mirages in deserts, and lossless light transmission in Optical Fibers."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Young's Double Slit Experiment (YDSE) Interference",
    mappingYear: "NEET 2024, 2021, 2017",
    weightage: "Critical",
    summary: "Demonstrates wave nature of light using coherent sources. Path difference at point y on screen: Δx = xd / D. \n- Bright Fringes (Constructive): Δx = nλ (y = nλD / d).\n- Dark Fringes (Destructive): Δx = (2n-1)λ / 2 (y = (2n-1)λD / 2d).\n- Fringe Width (β): Distance between two consecutive bright or dark fringes: β = λD / d. If YDSE setup is immersed in a liquid of refractive index n, fringe width decreases: β' = β / n."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Diffraction at Single Slit & Resolving Limits",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "High",
    summary: "Bending of light waves around sharp edges of an aperture of size 'a'. \n- Minima conditions: a sinθ = nλ.\n- Secondary Maxima conditions: a sinθ = (2n+1)λ / 2.\n- Angular width of central maximum: 2θ = 2λ / a. Linear width: 2y = 2λD / a.\n- Resolving Power of Telescope: RP = D / (1.22λ) where D is aperture diameter.\n- Resolving Power of Microscope: RP = 2n sinβ / (1.22λ) where n sinβ is numerical aperture."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "De Broglie Wavelength & Dual Nature",
    mappingYear: "NEET 2022, 2019, 2015",
    weightage: "High",
    summary: "De Broglie hypothesized that moving material particles exhibit wave-like properties. Wavelength of matter wave: λ = h / p = h / (mv).\n- In terms of Kinetic Energy (K): λ = h / √(2mK).\n- For an Electron accelerated through potential V volts: K = eV, so λ = h / √(2meV) = 12.27 / √V Ångströms. This provides the fundamental principles underlying electron microscopes."
  },
  {
    subject: Subject.PHYSICS,
    chapter: "Modern Physics & Optics",
    concept: "Wave Polarization & Brewster's Law",
    mappingYear: "NEET 2024, 2021, 2016",
    weightage: "Medium",
    summary: "Polarization restricts light vector oscillations to a single plane (proves light is transverse). \n- Malus's Law: When completely polarized light of intensity I₀ is incident on an analyzer, the transmitted intensity is I = I₀ cos²θ, where θ is the angle between polarizer and analyzer axes.\n- Brewster's Law: When unpolarized light is incident at polarization angle ip, the reflected light is completely polarized and perpendicular to refracted light. Brewster's relation: refractive index n = tan(ip)."
  },

  // =========================================================================
  // CHEMISTRY - ORGANIC CHEMISTRY CORE
  // =========================================================================
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Electrophilic Aromatic Substitutions & Directive Influences",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "Critical",
    summary: "Benzene undergoes substitution by electrophiles. Activators with lone pairs (e.g., -OH, -NH2, -OCH3) are ortho/para-directing through +M resonance, increasing ring electron density. Exception: Halogens (-Cl, -Br) are deactivating due to strong -I effect but remain ortho/para-directing due to +M resonance. Strong deactivators (e.g., -NO2, -CN, -CHO, -COOH) are meta-directing due to -M resonance, which withdraws charge from ortho/para positions."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Aldol Condensation vs Cannizzaro Reaction",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "- Aldol Condensation: Occurs in aldehydes or ketones with at least one α-hydrogen under dilute alkali (NaOH, Na2CO3). Nucleophilic enolate adds to another carbonyl, forming a β-hydroxycarbonyl which dehydrates to an α,β-unsaturated compound.\n- Cannizzaro Reaction: Non-enolizable aldehydes (no α-H, e.g., HCHO, C6H5CHO) undergo self-redox (disproportionation) under concentrated alkali (50% NaOH), yielding one molecule of alcohol and one of carboxylic acid salt."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Nucleophilic Substitution Kinetics: SN1 vs SN2",
    mappingYear: "NEET 2023, 2021, 2020",
    weightage: "Critical",
    summary: "1) SN1 (Substitution Nucleophilic Unimolecular): Two-step mechanism via carbocation intermediate. Rate = k[R-X]. Reactivity: 3° > 2° > 1°. Favored by polar protic solvents (H2O, EtOH). Leads to racemization.\n2) SN2 (Substitution Nucleophilic Bimolecular): One-step concerted mechanism with a transition state. Rate = k[R-X][Nu-]. Reactivity: 1° > 2° > 3° (due to steric hindrance). Favored by polar aprotic solvents (acetone, DMSO). Leads to Walden Inversion."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Grignard Reagents: Synthesis & Synthesis of Alcohols",
    mappingYear: "NEET 2024, 2022, 2020",
    weightage: "High",
    summary: "Organomagnesium halides (RMgX) have a highly polarized nucleophilic carbon-magnesium bond (Rδ- - Mgδ+ X). They react with carbonyls to form an adduct which hydrolyzes to form alcohols: \n1) Formaldehyde (HCHO) + RMgX -> Primary (1°) Alcohol.\n2) Other Aldehydes (R'CHO) + RMgX -> Secondary (2°) Alcohol.\n3) Ketones (R'COR'') + RMgX -> Tertiary (3°) Alcohol. They react instantly with active acidic hydrogen (H2O, ROH, NH3) to produce alkanes."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Hoffmann Bromamide Degradation of Amides",
    mappingYear: "NEET 2023, 2020, 2018",
    weightage: "Critical",
    summary: "An elegant method for preparing primary aliphatic or aromatic amines with one less carbon atom than the starting amide. Reactants: Acid amide (R-CONH2) + Bromine (Br2) + 4 moles of strong base (NaOH or KOH). Product: R-NH2 + Na2CO3 + 2NaBr + 2H2O. Mechanism proceeds via a highly reactive Isocyanate (R-N=C=Y) intermediate which undergoes basic hydrolysis."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Gabriel Phthalimide Synthesis of Primary Amines",
    mappingYear: "NEET 2022, 2019, 2016",
    weightage: "High",
    summary: "Used selectively for preparing pure primary aliphatic amines. Phthalimide is reacted with ethanolic KOH to form potassium phthalimide. This salt undergoes SN2 alkylation with an alkyl halide (RX) to produce N-alkylphthalimide. Basic hydrolysis with aqueous NaOH then yields the primary aliphatic amine and sodium phthalate. Note: Aniline cannot be prepared this way because aryl halides do not undergo SN2 substitution."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Friedel-Crafts Reactions & Lewis Acid Catalysts",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "1) Alkylation: Benzene reacts with alkyl halide in the presence of anhydrous AlCl3 (a strong Lewis acid catalyst) to form alkylbenzenes. Highly prone to carbocation rearrangements.\n2) Acylation: Benzene reacts with acid chloride (R-COCl) or acid anhydride under anhydrous AlCl3 to form acylbenzenes (ketones). It is free from rearrangement because the acylium ion (R-C⁺=O) is resonance-stabilized."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Ozonolysis of Alkenes: Structure Determination",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "High",
    summary: "An analytical tool used to locate the position of double bonds. Alkene reacts with ozone (O3) to form a cyclic ozonide. \n1) Reductive Ozonolysis: Cleaving ozonide with Zinc dust and water (Zn/H2O) or dimethyl sulfide (Me2S) prevents further oxidation, yielding aldehydes or ketones. \n2) Oxidative Ozonolysis: Cleaving with H2O2 oxidizes aldehyde products to carboxylic acids (ketones remain unaffected)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Carbohydrates: Glycosidic Linkages & Reducing Sugars",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Medium",
    summary: "Carbohydrates with free hemiacetal/hemiketal groups are Reducing Sugars (reduce Fehling's or Tollens' reagent; e.g., all monosaccharides, maltose, lactose). Sucrose is non-reducing because the glycosidic linkage involves the anomeric carbons of both glucose (C1) and fructose (C2). Starch consists of Amylose (linear, α-1,4-linkage) and Amylopectin (branched, α-1,4- and α-1,6-linkages). Cellulose contains β-1,4-linkages."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Amino Acids, Peptide Bonds & Zwitterions",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "High",
    summary: "Amino acids contain both basic amino (-NH2) and acidic carboxylic (-COOH) groups. In aqueous solution, the proton from the carboxyl group transfers to the amino group, forming a dipolar ion called a Zwitterion. At its Isoelectric Point (pI), the net charge is zero, and it does not migrate in an electric field. Peptide bonds (-CO-NH-) form via condensation between carboxyl and amino groups of adjacent amino acids."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Acidity of Phenols & Carboxylic Acids: Substituent Effects",
    mappingYear: "NEET 2022, 2019, 2016",
    weightage: "High",
    summary: "Phenols are acidic because the phenoxide ion is resonance-stabilized. Carboxylic acids are more acidic because the negative charge is delocalized over two highly electronegative oxygen atoms. \n- Electron-Withdrawing Groups (EWGs, e.g., -NO2, -Cl, -CN) stabilize the conjugate base via -I/-M effects, increasing acidity. Picric acid is extremely acidic.\n- Electron-Donating Groups (EDGs, e.g., -CH3, -OCH3) destabilize the base via +I/+M effects, lowering acidity."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Organic Chemistry Core",
    concept: "Markovnikov and Anti-Markovnikov Addition to Alkenes",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "- Markovnikov's Rule: In electrophilic addition of an unsymmetrical reagent (e.g., H-Cl, H-Br) to an unsymmetrical alkene, the negative part adds to the carbon with fewer hydrogens (proceeds via the more stable carbocation intermediate).\n- Anti-Markovnikov's Rule (Peroxide Effect): Occurs only with H-Br in the presence of organic peroxides. The bromine atom adds to the carbon with more hydrogens via a free radical mechanism."
  },

  // =========================================================================
  // CHEMISTRY - INORGANIC & COORDINATION
  // =========================================================================
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Valence Bond & Crystal Field Theories (VBT & CFT)",
    mappingYear: "NEET 2024, 2022, 2021",
    weightage: "Critical",
    summary: "Coordination bonding models: \n- VBT: Describes hybridization. Strong field ligands (e.g., CN-, CO) cause pairing of d-electrons to form inner orbital complexes (d²sp³, low spin), while weak field ligands form outer orbital complexes (sp³d², high spin).\n- CFT: Describes electrostatic splitting of d-orbitals into t2g and eg. Crystal Field Splitting Energy (Δ₀) determines pairing: if Δ₀ > P (pairing energy), electrons pair up (low-spin); if Δ₀ < P, electrons remain unpaired (high-spin)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Isomerism in Coordination Complexes",
    mappingYear: "NEET 2023, 2021, 2019",
    weightage: "High",
    summary: "Isomerism is divided into: \n1) Structural: Linkage (ambidentate ligands like NO2-, SCN-), Ionization (exchange of ions inside/outside coordination sphere), Hydrate/Solvate, and Coordination isomerism. \n2) Stereoisomerism: Geometrical (cis/trans in [Ma2b2] square planar or [Ma4b2] octahedral complexes; facial/meridional in [Ma3b3] octahedral complexes) and Optical (non-superimposable mirror images; common in bidentate chelate complexes like [Co(en)3]3+)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "VSEPR Theory & Molecular Geometries",
    mappingYear: "NEET 2024, 2020, 2018",
    weightage: "Critical",
    summary: "Valence Shell Electron Pair Repulsion theory predicts molecular shapes. Order of repulsion: lone pair-lone pair > lone pair-bond pair > bond pair-bond pair. Key shapes: \n- SF4: 4 bond pairs + 1 lone pair = See-saw geometry (sp³d hybridization).\n- XeF4: 4 bond pairs + 2 lone pairs = Square Planar (sp³d²).\n- ClF3: 3 bond pairs + 2 lone pairs = T-shaped (sp³d).\n- I3-: 2 bond pairs + 3 lone pairs = Linear geometry (sp³d)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Lanthanoid Contraction & Chemical Consequences",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "High",
    summary: "The steady decrease in atomic and ionic radii of lanthanoid elements (Z=58 to 71) with increasing atomic number. Cause: Extremely poor shielding effect of 4f electrons, which fails to offset the increasing nuclear charge, pulling the outer shells closer. Consequences: 1) Almost identical atomic radii of 4d and 5d transition series (e.g., Zr/Hf and Nb/Ta), and 2) Regular decrease in basic strength of lanthanoid hydroxides from La(OH)3 to Lu(OH)3."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Metallurgical Concentration and Refining Processes",
    mappingYear: "NEET 2022, 2018, 2014",
    weightage: "Medium",
    summary: "Metal purification methods: \n- Froth Floatation: Concentrates sulfide ores based on differential wetting (pine oil wets ore, water wets gangue).\n- Mond Process: Refining Nickel by forming volatile nickel carbonyl: Ni + 4CO -> Ni(CO)4 (at 350K), which decomposes to pure Ni at 450K.\n- Van Arkel Process: Refining Zr or Ti using Iodine to form a volatile iodide, decomposed on a hot tungsten filament.\n- Zone Refining: Based on fractional crystallization; impurities are more soluble in the melt."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Interhalogen Compounds: Reactivity & Bonding",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "Compounds formed by the reaction of two different halogens (e.g., XX', XX'_3, XX'_5, XX'_7). Properties: 1) Interhalogens are covalent, diamagnetic, and generally more reactive than pure halogens (except Fluorine) because the X-X' polar covalent bond is weaker than the X-X homonuclear bond. 2) Hydrolysis always yields a halide ion from the smaller, more electronegative halogen and a halate/hypohalite ion from the larger halogen."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Hydrogen Bonding Criteria & Physical Consequences",
    mappingYear: "NEET 2023, 2020, 2015",
    weightage: "Medium",
    summary: "A dipole-dipole attraction when Hydrogen is covalently bound to highly electronegative elements: Fluorine, Oxygen, or Nitrogen (F, O, N). \n- Intermolecular H-bonding: Occurs between separate molecules (e.g., H2O, HF, Ethanol). It increases boiling points, viscosity, and solubility in water. Ice is less dense than water because H-bonding forms an open cage-like crystal structure.\n- Intramolecular H-bonding: Occurs within the same molecule (e.g., o-nitrophenol), lowering its boiling point relative to its para-isomer."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Oxoacids of Phosphorus & Sulfur: Bonding & Redox",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "High",
    summary: "- Oxoacids of Phosphorus: 1) H3PO3 (Phosphorous acid) is dibasic (contains two P-OH and one reducing P-H bond), 2) H3PO2 (Hypophosphorous acid) is monobasic and a powerful reducing agent due to two P-H bonds.\n- Oxoacids of Sulfur: 1) H2SO4 (Sulfuric acid), 2) H2S2O7 (Pyrosulfuric/Oleum), and 3) H2S2O8 (Peroxodisulfuric/Marshall's acid containing a peroxide -O-O- linkage with Sulfur in its maximum +6 oxidation state)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Diagonal Relationships in Periodic Table",
    mappingYear: "NEET 2022, 2019, 2014",
    weightage: "Medium",
    summary: "The similarity in chemical properties between certain light elements of the second period and the diagonally adjacent elements of the third period (e.g., Li/Mg, Be/Al, B/Si). Cause: They have highly similar ionic potential (ionic charge/size ratio) and electronegativities. For instance, both Li and Mg form monoxides (not peroxides), form covalent halides that are soluble in organic solvents, and form unstable carbonates that decompose on heating."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Werner's Coordination Theory Postulates",
    mappingYear: "NEET 2023, 2018, 2013",
    weightage: "Medium",
    summary: "Proposed by Alfred Werner. Metals exhibit two types of valency: \n1) Primary Valency: Ionizable, non-directional, corresponds to the oxidation state of the metal. Satisfied only by negative ions.\n2) Secondary Valency: Non-ionizable, highly directional in space, corresponds to the coordination number. Satisfied by neutral molecules or negative ions. Secondary valency dictates the spatial geometry of the complex (e.g., octahedral, tetrahedral, square planar)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Magnetic Behaviors of Transition Metal Complexes",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "Magnetic properties arise from unpaired d-electrons. Calculated using the spin-only formula: μ = √[n(n+2)] Bohr Magnetons (B.M.), where n is the number of unpaired electrons. \n- If n=1, μ ≈ 1.73 B.M.; n=2, μ ≈ 2.83 B.M.; n=3, μ ≈ 3.87 B.M.; n=4, μ ≈ 4.90 B.M.; n=5, μ ≈ 5.92 B.M. \n- Complexes with unpaired electrons are Paramagnetic and colored due to d-d electronic transitions. Complexes with all paired electrons are Diamagnetic and colorless."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Inorganic & Coordination Compounds",
    concept: "Silicates & Zeolites: Structure & Applications",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "Medium",
    summary: "Silicates are constructed of tetrahedral [SiO4]4- units. Classifications: Orthosilicates (discrete tetrahedra), Pyrosilicates (two tetrahedra sharing one oxygen), Cyclic/Chain (sharing two oxygens), Sheet (sharing three oxygens), and 3D Silicates (sharing all four oxygens, e.g., Quartz). Zeolites are aluminosilicates with a porous 3D structure. They act as shape-selective catalysts (e.g., ZSM-5, which converts alcohols directly into gasoline)."
  },

  // =========================================================================
  // CHEMISTRY - PHYSICAL CHEMISTRY & KINETICS
  // =========================================================================
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Spontaneity Criteria & Gibbs Free Energy",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "Critical",
    summary: "Spontaneity is dictated by the Second Law of Thermodynamics. Gibbs Free Energy: ΔG = ΔH - TΔS. \n- Spontaneous: ΔG < 0 (negative). Non-spontaneous: ΔG > 0 (positive). Equilibrium: ΔG = 0.\n- Temperature dependency: If ΔH is negative and ΔS is positive, ΔG is always negative (spontaneous at all temperatures). If ΔH is positive and ΔS is negative, ΔG is always positive (never spontaneous). If both are positive, reaction becomes spontaneous only at high temperatures."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Chemical Kinetics: First Order Reactions",
    mappingYear: "NEET 2024, 2022, 2021",
    weightage: "Critical",
    summary: "For a first-order reaction, rate ∝ [A]. \n- Integrated Rate Law: k = (2.303 / t) * log( [A]₀ / [A]t ), where [A]₀ is initial concentration, and [A]t is concentration at time t. \n- Half-Life (t1/2): Time for concentration to drop to half. t1/2 = ln(2)/k = 0.693 / k. Notably, t1/2 is independent of initial concentration [A]₀. Linear plot: log[A] vs time yields slope = -k / 2.303."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Nernst Equation & Cell Potentials",
    mappingYear: "NEET 2023, 2021, 2020",
    weightage: "Critical",
    summary: "Allows calculation of electrode or cell potential under non-standard concentrations: E_cell = E°_cell - (RT/nF) ln(Q). At 298 K, this simplifies to: E_cell = E°_cell - (0.0591 / n) * log(Q), where n is moles of electrons transferred, and Q is the reaction quotient. \n- Relation to Thermodynamics: ΔG = -nFE_cell and standard state ΔG° = -nFE°_cell.\n- At equilibrium: E_cell = 0, so E°_cell = (0.0591 / n) * log(K_eq)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Colligative Properties & Van 't Hoff Factor",
    mappingYear: "NEET 2024, 2021, 2019",
    weightage: "Critical",
    summary: "Properties that depend solely on the number of solute particles. Formulas incorporating the Van 't Hoff factor (i): \n1) Relative lowering of vapor pressure: ΔP / P° = i * X_solute\n2) Elevation of Boiling Point: ΔTb = i * Kb * m\n3) Depression of Freezing Point: ΔTf = i * Kf * m\n4) Osmotic Pressure: π = i * CRT. \n- Electrolytes associate (i < 1) or dissociate (i > 1, e.g., for NaCl, i ≈ 2; for BaCl2, i ≈ 3). i = 1 for non-electrolytes."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Hess's Law of Constant Heat Summation",
    mappingYear: "NEET 2023, 2020, 2016",
    weightage: "Medium",
    summary: "Hess's Law states that the total enthalpy change of a chemical reaction is the same whether the reaction takes place in one step or in several steps. Enthalpy is a state function; ΔH is independent of the path. This permits treating thermochemical equations algebraically. For example, the enthalpy of combustion of carbon to carbon dioxide can be computed by summing the enthalpies of carbon to carbon monoxide and carbon monoxide to carbon dioxide."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Le Chatelier's Principle & Equilibrium Shifts",
    mappingYear: "NEET 2024, 2021, 2017",
    weightage: "High",
    summary: "If a system at equilibrium is subjected to a change in concentration, temperature, or pressure, the system shifts to counteract the effect of the constraint. \n- Concentration: Adding reactant shifts equilibrium to products.\n- Pressure: Increasing pressure shifts equilibrium toward the side with fewer gas moles.\n- Temperature: Heating favors endothermic reactions; cooling favors exothermic reactions.\n- Inert Gas: At constant volume, no shift; at constant pressure, shifts toward more gas moles."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Buffer Solutions & Henderson-Hasselbalch Equation",
    mappingYear: "NEET 2023, 2019, 2015",
    weightage: "High",
    summary: "Buffers resist pH changes upon adding small amounts of acid or base. \n- Acidic Buffer (weak acid + conjugate salt, e.g., CH3COOH + CH3COONa): pH = pKa + log( [Salt] / [Acid] ).\n- Basic Buffer (weak base + conjugate salt, e.g., NH4OH + NH4Cl): pOH = pKb + log( [Salt] / [Base] ), where pH = 14 - pOH. Buffer capacity is maximum when [Salt] = [Acid] or [Base] (pH = pKa)."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Solubility Product (Ksp) & Common Ion Effect",
    mappingYear: "NEET 2022, 2018, 2015",
    weightage: "Critical",
    summary: "For a sparingly soluble salt AxBy: AxBy (s) ⇌ xA^(y+) (aq) + yB^(x-) (aq). solubility product constant Ksp = [A^(y+)]^x * [B^(x-)]^y. \n- Precipitation Criteria: If Ionic Product Qsp > Ksp, precipitation occurs; if Qsp < Ksp, solution is unsaturated; if Qsp = Ksp, solution is saturated. \n- Common Ion Effect: Solubility of a sparingly soluble salt is dramatically decreased when a strong electrolyte sharing a common ion is added."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Faraday's Laws of Electrolysis",
    mappingYear: "NEET 2024, 2021, 2018",
    weightage: "High",
    summary: "1) First Law: Mass (w) of substance deposited at any electrode is proportional to charge passed: w = Z * Q = Z * I * t, where Z is the electrochemical equivalent. \n2) Second Law: When the same quantity of electricity is passed through different electrolytes, the masses deposited are proportional to their chemical equivalent weights: w₁/w₂ = E₁/E₂. One Faraday (96500 Coulombs) is the charge of 1 mole of electrons."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Arrhenius Equation & Reaction Activation Energy",
    mappingYear: "NEET 2023, 2020, 2017",
    weightage: "Critical",
    summary: "Models the temperature dependence of rate constants: k = A * e^(-Ea / RT), where A is the pre-exponential factor, Ea is activation energy, R is gas constant, and T is absolute temperature. \n- Logarithmic form: ln(k) = ln(A) - Ea/RT. \n- Comparing two temperatures: log(k₂/k₁) = (Ea / 2.303R) * [ (T₂ - T₁) / (T₁T₂) ]. Adding a catalyst provides an alternative pathway with a lower Ea, exponentially accelerating the reaction rate."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Ideal vs Non-Ideal Solutions & Azeotropes",
    mappingYear: "NEET 2024, 2022, 2019",
    weightage: "High",
    summary: "Ideal solutions obey Raoult's Law (ΔH_mix=0, ΔV_mix=0). Non-ideal solutions show: \n1) Positive Deviation (A-B interactions are weaker than A-A/B-B; e.g., Ethanol + Acetone). They form Minimum Boiling Azeotropes.\n2) Negative Deviation (A-B interactions are stronger, such as H-bonding; e.g., Chloroform + Acetone, HNO3 + H2O). They form Maximum Boiling Azeotropes. Azeotropes are constant boiling mixtures that distill without changes in composition."
  },
  {
    subject: Subject.CHEMISTRY,
    chapter: "Physical Chemistry & Thermodynamics",
    concept: "Thermodynamic State Functions vs Path Functions",
    mappingYear: "NEET 2023, 2021, 2015",
    weightage: "Medium",
    summary: "- State Functions: Properties whose values depend solely on the current state of the system, not on how that state was reached (path-independent). Examples include Temperature (T), Pressure (P), Volume (V), Internal Energy (U), Enthalpy (H), Entropy (S), and Gibbs Free Energy (G).\n- Path Functions: Properties whose values depend on the transition path between states. Examples include Heat (q) and Work (w). Their cyclic integrals are non-zero."
  }
];
