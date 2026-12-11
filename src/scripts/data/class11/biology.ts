import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_BIOLOGY: SeedSubjectSpec = {
  name: "Biology",
  description:
    "NCERT Class 11 Biology (Rationalized 19-Chapter Syllabus) — Complete CBSE & NEET foundation across Diversity of Life, Plant & Animal Morphology/Anatomy, Cell Biology & Biomolecules, Plant Physiology, and Human Physiology.",
  books: [
    {
      title: "Class 11 Biology — Complete NCERT & NEET High-Yield Revision Compendium",
      author: "EduPulse Biology Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering Whittaker's five kingdoms, plant/animal phyla tables, floral formulas, cell organelles, enzyme kinetics, C3/C4/Krebs cycles, respiratory volumes, ECG, nephron counter-current, sarcomere contraction, and endocrine hormones.",
      fileName: "class11-biology-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units I & II: Diversity of Living Organisms & Structural Organisation (Ch. 1 - 7)",
          lines: [
            "1. Living World: Binomial nomenclature (Linnaeus): Genus (capital) + species (lowercase), italicized. Hierarchy: Kingdom -> Phylum/Division -> Class -> Order -> Family -> Genus -> Species.",
            "2. Biological Classification: Monera (prokaryotic, peptidoglycan), Protista (unicellular eukaryotes), Fungi (chitin cell wall, dikaryon in Ascomycetes/Basidiomycetes), Viruses & Viroids.",
            "3. Plant Kingdom: Algae (Chlorophyceae, Phaeophyceae, Rhodophyceae), Bryophytes (amphibians, dominant gametophyte), Pteridophytes (first vascular), Gymnosperms (naked seeds).",
            "4. Animal Kingdom: Porifera -> Cnidaria -> Ctenophora -> Platyhelminthes -> Aschelminthes -> Annelida -> Arthropoda -> Mollusca -> Echinodermata -> Hemichordata -> Chordata.",
            "5-7. Morphology, Anatomy & Frog: Placentation types, vascular bundles (open vs closed, radial vs conjoint), Rana tigrina organ systems.",
          ],
        },
        {
          heading: "Units III & IV: Cell Biology, Biomolecules & Plant Physiology (Ch. 8 - 13)",
          lines: [
            "8. Cell: Fluid mosaic model (Singer & Nicolson), 70S vs 80S ribosomes, semi-autonomous mitochondria & chloroplasts.",
            "9. Biomolecules: Amino acid zwitterion, peptide/glycosidic/phosphodiester bonds, Michaelis-Menten Km, competitive inhibition.",
            "10. Cell Cycle: G1 -> S (DNA doubles 2C->4C, chromosome no. 2n unchanged) -> G2 -> M. Meiosis I Prophase I: Leptotene, Zygotene, Pachytene (crossing over), Diplotene (chiasmata), Diakinesis.",
            "11-13. Plant Physiology: Z-scheme, Calvin cycle (3 CO2 -> 9 ATP + 6 NADPH), C4 Kranz anatomy; Glycolysis (net 2 ATP + 2 NADH), Krebs (2 turns/glucose), ETS (O2 terminal acceptor); Auxin, GA, Cytokinin, Ethylene, ABA.",
          ],
        },
        {
          heading: "Unit V: Human Physiology (Ch. 14 - 19)",
          lines: [
            "14. Breathing: TV = 500 mL, IRV = 2500-3000 mL, ERV = 1000-1100 mL, RV = 1100-1200 mL; VC = TV+IRV+ERV. Oxyhaemoglobin dissociation curve (sigmoid, Bohr effect).",
            "15. Circulation: Cardiac cycle 0.8 s, SV = 70 mL, CO ~ 5040 mL/min. ECG: P (atrial depol), QRS (ventricular depol), T (ventricular repol).",
            "16. Excretion: GFR = 125 mL/min (180 L/day); Counter-current mechanism (Loop of Henle + Vasa recta); RAAS & ANF.",
            "17. Locomotion: Sarcomere (Z to Z), Actin + Myosin sliding filament theory, Ca2+ binds Troponin.",
            "18-19. Neural & Chemical Control: Resting potential -70 mV (Na+/K+ ATPase), synaptic transmission; Hypothalamus-Pituitary axis, Thyroid, Adrenal, Pancreas.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Biology — Diversity & Structural Organisation Unit Exam",
      description:
        "Comprehensive NEET-oriented unit exam covering Units I & II (Chapters 1 to 7): Living World, Classification, Plant & Animal Kingdoms, Morphology, Anatomy, and Frog Organisation.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Living World",
        "Biological Classification",
        "Plant Kingdom",
        "Animal Kingdom",
        "Morphology of Flowering Plants",
        "Anatomy of Flowering Plants",
        "Structural Organisation in Animals",
      ],
    },
    {
      title: "Class 11 Biology — Cell Biology & Plant Physiology Unit Exam",
      description:
        "NEET-aligned exam covering Units III & IV (Chapters 8 to 13): Cell Structure, Biomolecules, Cell Cycle & Meiosis, Photosynthesis, Respiration, and PGRs.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Cell: The Unit of Life",
        "Biomolecules",
        "Cell Cycle and Cell Division",
        "Photosynthesis in Higher Plants",
        "Respiration in Plants",
        "Plant Growth and Development",
      ],
    },
    {
      title: "Class 11 Biology — Human Physiology Unit Exam",
      description:
        "Comprehensive Unit V exam covering Breathing, Circulation, Excretion, Locomotion, Neural Control, and Endocrine Integration (Chapters 14 to 19).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Breathing and Exchange of Gases",
        "Body Fluids and Circulation",
        "Excretory Products and their Elimination",
        "Locomotion and Movement",
        "Neural Control and Coordination",
        "Chemical Coordination and Integration",
      ],
    },
  ],
  chapters: [
    {
      title: "The Living World",
      description:
        "Unit I, Ch. 1 — Defining features of life, ICBN/ICZN binomial nomenclature rules, and seven obligatory taxonomic categories.",
      htmlContent: `
        <h2>1. Learning Objectives & Biodiversity</h2>
        <p>Earth hosts 1.7–1.8 million known species. Systematics organizes this vast diversity through identification, nomenclature, and classification based on evolutionary relationships.</p>
        <ul>
          <li>Distinguish defining features of living organisms (metabolism, cellular organization, consciousness) from non-defining ones (growth, reproduction).</li>
          <li>Apply ICBN/ICZN rules of binomial nomenclature (<span class="note-formula">Mangifera indica</span> Linn.).</li>
          <li>Arrange the seven obligate taxonomic categories from Species to Kingdom.</li>
        </ul>

        <h2>2. Binomial Nomenclature & Taxonomic Hierarchy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Rules of Binomial Nomenclature (Carolus Linnaeus)</span>
          <ul>
            <li>Names are Latinized and italicized (or underlined separately when handwritten).</li>
            <li>First word = <strong>Genus</strong> (starts with a capital letter); second word = <strong>specific epithet</strong> (starts with a lowercase letter), e.g., <em>Homo sapiens</em>.</li>
            <li>Author's abbreviated name appears in Roman script at the end, e.g., <em>Mangifera indica</em> Linn.</li>
          </ul>
        </div>
        <table>
          <thead>
            <tr>
              <th>Organism</th>
              <th>Genus</th>
              <th>Family</th>
              <th>Order</th>
              <th>Class</th>
              <th>Phylum / Division</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Human (<em>Homo sapiens</em>)</td>
              <td><em>Homo</em></td>
              <td>Hominidae</td>
              <td>Primata</td>
              <td>Mammalia</td>
              <td>Chordata</td>
            </tr>
            <tr>
              <td>Housefly (<em>Musca domestica</em>)</td>
              <td><em>Musca</em></td>
              <td>Muscidae</td>
              <td>Diptera</td>
              <td>Insecta</td>
              <td>Arthropoda</td>
            </tr>
            <tr>
              <td>Mango (<em>Mangifera indica</em>)</td>
              <td><em>Mangifera</em></td>
              <td>Anacardiaceae</td>
              <td>Sapindales</td>
              <td>Dicotyledonae</td>
              <td>Angiospermae</td>
            </tr>
            <tr>
              <td>Wheat (<em>Triticum aestivum</em>)</td>
              <td><em>Triticum</em></td>
              <td>Poaceae</td>
              <td>Poales</td>
              <td>Monocotyledonae</td>
              <td>Angiospermae</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Conceptual & NCERT Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why are Growth & Reproduction NOT Defining Properties?</span>
          <p>Non-living objects like mountains or sand dunes also grow by external accumulation (accretion), whereas living growth is internal. Similarly, sterile organisms (mules, worker bees, infertile couples) are unmistakably alive yet cannot reproduce. However, <strong>metabolism</strong> (inside cells), <strong>cellular organization</strong>, and <strong>consciousness</strong> have zero exceptions in living beings.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 2 — Similarity Trend in Taxonomic Hierarchy</span>
          <p>Moving <strong>upward</strong> from Species to Kingdom, the number of shared common characteristics <em>decreases</em> while the difficulty of determining relationships with other taxa at the same level <em>increases</em>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Suffixes in Plant Taxonomy</span>
          <p>In plant classification (ICBN), families typically end in <strong>-aceae</strong> (e.g., Solanaceae, Poaceae) and orders in <strong>-ales</strong> (e.g., Polymoniales, Sapindales).</p>
        </div>

        <h2>4. Common Misconceptions & NEET Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">NEET Traps</span>
          <ul>
            <li><em>Self-consciousness</em> is unique to humans, whereas <em>consciousness</em> (sensing and responding to stimuli) is a defining property of ALL living organisms.</li>
            <li>Isolated metabolic reactions in a test tube are "living reactions", NOT "living things" (they lack cellular organization).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following are DEFINING features of all living organisms without any exception?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cellular organization" },
            { id: "b", text: "Metabolism" },
            { id: "c", text: "Reproduction" },
            { id: "d", text: "Consciousness" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Cellular organization, metabolism, and consciousness are present in every living organism with no exceptions. Sterile organisms like mules and worker bees do not reproduce (c false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following correctly follows ICBN rules for printing the scientific name of mango?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mangifera Indica" },
            { id: "b", text: "mangifera indica" },
            { id: "c", text: "Mangifera indica Linn." },
            { id: "d", text: "Mangifera indica linn." },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Genus starts with capital (Mangifera), specific epithet with lowercase (indica), and author abbreviation (Linn.) starts with a capital letter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the NCERT taxonomic table, Housefly belongs to which Order and Class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Order Primata, Class Mammalia" },
            { id: "b", text: "Order Diptera, Class Insecta" },
            { id: "c", text: "Order Poales, Class Insecta" },
            { id: "d", text: "Order Muscidae, Class Arthropoda" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Musca domestica belongs to Family Muscidae, Order Diptera, Class Insecta, Phylum Arthropoda.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: As we go higher from Species to Kingdom, the number of common characteristics shared by members increases.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Shared common characteristics decrease as we ascend the taxonomic hierarchy toward Kingdom.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biological Classification",
      description:
        "Unit I, Ch. 2 — Whittaker's Five-Kingdom system, Archaebacteria & Eubacteria, Protista (chrysophytes, dinoflagellates, euglenoids, slime moulds, protozoans), Fungi classes, Viruses, Viroids, Prions & Lichens.",
      htmlContent: `
        <h2>1. Learning Objectives & Five-Kingdom System</h2>
        <p>R.H. Whittaker (1969) classified all living organisms into <strong>Monera, Protista, Fungi, Plantae, and Animalia</strong> based on cell structure, body organization, mode of nutrition, reproduction, and phylogenetic relationships.</p>

        <h2>2. Whittaker Five-Kingdom Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Kingdom</th>
              <th>Cell Type &amp; Wall</th>
              <th>Nutrition</th>
              <th>Key Representatives</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monera</td>
              <td>Prokaryotic; Peptidoglycan (non-cellulosic)</td>
              <td>Autotrophic / Heterotrophic</td>
              <td>Archaebacteria, Cyanobacteria, <em>Mycoplasma</em> (no cell wall!)</td>
            </tr>
            <tr>
              <td>Protista</td>
              <td>Eukaryotic unicellular</td>
              <td>Photosynthetic / Heterotrophic</td>
              <td>Diatoms (silica wall), Dinoflagellates (<em>Gonyaulax</em>), <em>Euglena</em>, Slime moulds</td>
            </tr>
            <tr>
              <td>Fungi</td>
              <td>Eukaryotic; Chitin + polysaccharides</td>
              <td>Absorptive heterotroph (saprophytic/parasitic)</td>
              <td>Phycomycetes, Ascomycetes, Basidiomycetes, Deuteromycetes</td>
            </tr>
            <tr>
              <td>Plantae</td>
              <td>Eukaryotic; Cellulose</td>
              <td>Autotrophic (photosynthetic)</td>
              <td>Algae to Angiosperms</td>
            </tr>
            <tr>
              <td>Animalia</td>
              <td>Eukaryotic; No cell wall</td>
              <td>Holozoic heterotroph</td>
              <td>Sponges to Mammals</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Classes of Fungi (Key NCERT Distinctions)</span>
          <ul>
            <li><strong>Phycomycetes:</strong> Aseptate, coenocytic mycelium (<em>Rhizopus, Mucor, Albugo</em>).</li>
            <li><strong>Ascomycetes (Sac fungi):</strong> Branched septate mycelium; conidia (exogenous), ascospores (endogenous in ascus); <em>Neurospora</em> (genetics), <em>Penicillium</em>, <em>Saccharomyces</em> (yeast).</li>
            <li><strong>Basidiomycetes (Club fungi):</strong> Septate mycelium, dikaryophase prolonged, NO asexual spores normally; basidiospores exogenous (<em>Agaricus</em>, <em>Puccinia</em>, <em>Ustilago</em>).</li>
            <li><strong>Deuteromycetes (Fungi imperfecti):</strong> Only asexual/vegetative stages known (<em>Alternaria, Colletotrichum, Trichoderma</em>).</li>
          </ul>
        </div>

        <h2>3. Acellular Agents & Solved NCERT Questions</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Viruses, Viroids, Prions & Lichens</span>
          <ul>
            <li><strong>Viruses:</strong> Nucleoprotein (either DNA OR RNA, never both!). Plant viruses usually ssRNA (TMV); bacteriophages usually dsDNA.</li>
            <li><strong>Viroids (T.O. Diener, 1971):</strong> Free low-MW infectious RNA WITHOUT a protein coat (causes Potato Spindle Tuber Disease).</li>
            <li><strong>Prions:</strong> Abnormally folded infectious proteins causing BSE (mad cow) &amp; CJD.</li>
            <li><strong>Lichens:</strong> Symbiotic association of Phycobiont (algae, makes food) + Mycobiont (fungi, shelter/water); excellent SO<sub>2</sub> pollution indicators.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Diatomaceous Earth & Red Tides</span>
          <p>Diatoms (Chrysophytes) have indestructible silica-embedded cell walls resembling soap-boxes; their fossilized deposits form gritty <em>diatomaceous earth</em> used in polishing and filtration. Red dinoflagellates (<em>Gonyaulax</em>) multiply rapidly to cause red tides and release toxins fatal to marine fish.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Facts</span>
          <ul>
            <li><strong>Mycoplasma</strong> are the smallest known living cells, completely lack a cell wall, and survive without oxygen.</li>
            <li><strong>Archaebacteria</strong> (methanogens, halophiles, thermoacidophiles) survive extreme habitats because of a unique <em>branched-chain lipid cell membrane</em> and non-peptidoglycan wall.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following organisms completely lack a cell wall and can survive without oxygen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nostoc" },
            { id: "b", text: "Mycoplasma" },
            { id: "c", text: "Methanogens" },
            { id: "d", text: "Diatoms" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mycoplasma are the smallest living cells, completely devoid of a cell wall, and are facultative/obligate anaerobes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements correctly distinguish Viroids from Viruses?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Viroids lack a protein capsid coat" },
            { id: "b", text: "Viroids consist of low molecular weight free RNA" },
            { id: "c", text: "Viroids were discovered by T.O. Diener in 1971" },
            { id: "d", text: "Viroids contain double-stranded DNA" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "T.O. Diener discovered viroids as free low-MW infectious RNA particles lacking any protein coat (causing potato spindle tuber disease). They do not contain DNA (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aseptate, coenocytic mycelium is the characteristic feature of which fungal class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ascomycetes" },
            { id: "b", text: "Basidiomycetes" },
            { id: "c", text: "Phycomycetes" },
            { id: "d", text: "Deuteromycetes" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Phycomycetes (e.g., Mucor, Rhizopus, Albugo) possess continuous multinucleate (coenocytic), aseptate hyphae.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Lichens thrive abundantly in cities with heavy sulfur dioxide (SO2) air pollution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Lichens are extremely sensitive to SO2 and do not grow in polluted areas, making them bio-indicators of clean air.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Plant Kingdom",
      description:
        "Unit I, Ch. 3 — Algae (Chlorophyceae, Phaeophyceae, Rhodophyceae), Bryophytes (liverworts & mosses), Pteridophytes (homosporous vs heterosporous), and Gymnosperms.",
      htmlContent: `
        <h2>1. Learning Objectives & Plant Evolution</h2>
        <p>Tracing plant evolution from aquatic algae to land-colonizing bryophytes, vascular pteridophytes, and seed-bearing gymnosperms reveals progressive reduction of the gametophyte and increasing dominance of the diploid sporophyte.</p>

        <h2>2. Classification of Algae (Master Table)</h2>
        <table>
          <thead>
            <tr>
              <th>Class</th>
              <th>Major Pigments</th>
              <th>Stored Food</th>
              <th>Cell Wall &amp; Flagella</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chlorophyceae (Green)</td>
              <td>Chl a, b</td>
              <td>Starch</td>
              <td>Cellulose + Pectose; 2–8 equal apical</td>
              <td><em>Chlamydomonas, Volvox, Spirogyra, Chara</em></td>
            </tr>
            <tr>
              <td>Phaeophyceae (Brown)</td>
              <td>Chl a, c, Fucoxanthin</td>
              <td>Mannitol, Laminarin</td>
              <td>Cellulose + Algin; 2 unequal lateral</td>
              <td><em>Ectocarpus, Laminaria, Sargassum, Fucus</em></td>
            </tr>
            <tr>
              <td>Rhodophyceae (Red)</td>
              <td>Chl a, d, Phycoerythrin</td>
              <td>Floridean starch</td>
              <td>Cellulose, Pectin &amp; Polysulfate esters; <strong>Flagella ABSENT</strong></td>
              <td><em>Polysiphonia, Porphyra, Gracilaria, Gelidium</em></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Bryophytes vs Pteridophytes vs Gymnosperms</span>
          <ul>
            <li><strong>Bryophytes ("Amphibians of Plant Kingdom"):</strong> Need external water for motile antherozoids. Dominant haploid <strong>gametophyte</strong>; sporophyte is attached &amp; nutritionally dependent on gametophyte. Mosses (<em>Funaria, Polytrichum, Sphagnum</em>) have a creeping <em>protonema</em> stage.</li>
            <li><strong>Pteridophytes:</strong> First terrestrial plants with xylem &amp; phloem. Dominant diploid <strong>sporophyte</strong>. Mostly homosporous, except <em>Selaginella</em> and <em>Salvinia</em> (<strong>heterosporous</strong>—precursor to seed habit!).</li>
            <li><strong>Gymnosperms:</strong> Naked ovules (no ovary wall). <em>Cycas</em> has coralloid roots (N<sub>2</sub>-fixing cyanobacteria); <em>Pinus</em> has mycorrhiza. Endosperm is <strong>haploid (n)</strong> formed before fertilization!</li>
          </ul>
        </div>

        <h2>3. Solved NCERT/NEET Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Agar, Algin & Carrageen Sources</span>
          <p><strong>Agar</strong> (used in microbiology culture media &amp; ice-creams) comes from red algae <em>Gelidium</em> and <em>Gracilaria</em>. <strong>Algin</strong> comes from brown algae, while <strong>Carrageen</strong> comes from red algae.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why is Heterospory Evolutionarily Significant?</span>
          <p>In heterosporous pteridophytes (<em>Selaginella, Salvinia</em>), retention of the female gametophyte inside the megaspore on the parent sporophyte led directly to embryo development inside the ovule—the evolutionary origin of the <strong>seed habit</strong>.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Distinctions</span>
          <ul>
            <li>Red algae (Rhodophyceae) have <strong>NO motile flagellated stages</strong> anywhere in their life cycle!</li>
            <li>In Gymnosperms, both male and female gametophytes do NOT have an independent free-living existence.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Floridean starch is the characteristic stored food in which group of algae?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chlorophyceae" },
            { id: "b", text: "Phaeophyceae" },
            { id: "c", text: "Rhodophyceae" },
            { id: "d", text: "Cyanophyceae" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Rhodophyceae (red algae) store food as Floridean starch, structurally very similar to amylopectin and glycogen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following pteridophytes are heterosporous (producing both microspores and megaspores)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Selaginella" },
            { id: "b", text: "Salvinia" },
            { id: "c", text: "Dryopteris" },
            { id: "d", text: "Equisetum" },
          ],
          correctAnswers: ["a", "b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Genera like Selaginella and Salvinia are heterosporous, whereas ferns like Dryopteris and Equisetum are homosporous.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Gymnosperms such as Pinus, the ploidy of the endosperm is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Haploid (n)" },
            { id: "b", text: "Diploid (2n)" },
            { id: "c", text: "Triploid (3n)" },
            { id: "d", text: "Tetraploid (4n)" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Gymnosperm endosperm represents female gametophyte tissue formed BEFORE fertilization, so it is haploid (n)—unlike triploid (3n) angiosperm endosperm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In mosses like Funaria, the main leafy plant body is a diploid sporophyte.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. In all bryophytes (including mosses), the dominant leafy plant body is the haploid gametophyte; the sporophyte (foot, seta, capsule) grows attached to it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Animal Kingdom",
      description:
        "Unit I, Ch. 4 — Basis of classification (symmetry, germ layers, coelom, segmentation, notochord), 11 major animal phyla from Porifera to Chordata, and vertebrate classes.",
      htmlContent: `
        <h2>1. Learning Objectives & Body Plans</h2>
        <p>Animal phyla are classified by level of organization, body symmetry, embryonic germ layers (diploblastic vs triploblastic), coelom type (acoelomate, pseudocoelomate, eucoelomate), segmentation, and presence of a notochord.</p>

        <h2>2. Animal Phyla Comparative Master Table</h2>
        <table>
          <thead>
            <tr>
              <th>Phylum</th>
              <th>Symmetry &amp; Coelom</th>
              <th>Signature Feature &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Porifera</td>
              <td>Asymmetrical; Cellular</td>
              <td>Water canal system, choanocytes (collar cells), ostia/osculum (<em>Sycon, Spongilla</em>)</td>
            </tr>
            <tr>
              <td>Cnidaria (Coelenterata)</td>
              <td>Radial; Diploblastic</td>
              <td>Cnidoblasts (stinging), gastrovascular cavity, polyp &amp; medusa metagenesis (<em>Obelia, Physalia</em>)</td>
            </tr>
            <tr>
              <td>Ctenophora</td>
              <td>Radial; Diploblastic</td>
              <td>8 ciliated comb plates, bioluminescence, exclusively marine (<em>Pleurobrachia</em>)</td>
            </tr>
            <tr>
              <td>Platyhelminthes</td>
              <td>Bilateral; Acoelomate</td>
              <td>Flame cells (osmoregulation/excretion), hooks/suckers (<em>Taenia, Fasciola, Planaria</em>)</td>
            </tr>
            <tr>
              <td>Aschelminthes</td>
              <td>Bilateral; Pseudocoelomate</td>
              <td>Muscular pharynx, sexual dimorphism (<em>Ascaris, Wuchereria</em>)</td>
            </tr>
            <tr>
              <td>Annelida</td>
              <td>Bilateral; Eucoelomate</td>
              <td>Metameric segmentation, nephridia, parapodia in <em>Nereis</em> (<em>Pheretima, Hirudinaria</em>)</td>
            </tr>
            <tr>
              <td>Arthropoda</td>
              <td>Bilateral; Eucoelomate</td>
              <td>Largest phylum! Chitinous exoskeleton, jointed appendages, Malpighian tubules (<em>Apis, Limulus</em>)</td>
            </tr>
            <tr>
              <td>Mollusca</td>
              <td>Bilateral; Eucoelomate</td>
              <td>2nd largest! Mantle, calcareous shell, radula rasping organ (<em>Pila, Octopus</em>)</td>
            </tr>
            <tr>
              <td>Echinodermata</td>
              <td>Adult Radial / Larva Bilateral</td>
              <td>Water vascular system (tube feet), calcareous endoskeleton (<em>Asterias</em>)</td>
            </tr>
            <tr>
              <td>Chordata</td>
              <td>Bilateral; Eucoelomate</td>
              <td>Notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Vertebrate Classes Quick Highlight</span>
          <ul>
            <li><strong>Chondrichthyes vs Osteichthyes:</strong> Cartilaginous fishes have placoid scales, no air bladder (swim continuously), ventral mouth, claspers. Bony fishes have cycloid/ctenoid scales, operculum, and swim bladder.</li>
            <li><strong>Amphibia &amp; Reptilia:</strong> 3-chambered heart (except <strong>Crocodile = 4-chambered</strong>!).</li>
            <li><strong>Aves &amp; Mammalia:</strong> Warm-blooded (homoiothermous), 4-chambered heart; Aves have pneumatic bones &amp; oil gland; Mammals have mammary glands &amp; diaphragm (<em>Ornithorhynchus</em> is oviparous!).</li>
          </ul>
        </div>

        <h2>3. Solved NEET Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question — Water Canal System vs Water Vascular System</span>
          <p><strong>Water Canal System</strong> (ostia &rarr; spongocoel &rarr; osculum) is found in <strong>Porifera</strong> (sponges), whereas <strong>Water Vascular System</strong> (madreporite &amp; tube feet for locomotion/feeding) is unique to <strong>Echinodermata</strong>.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Frequency Exceptions</span>
          <ul>
            <li><em>Limulus</em> (King crab) is a living fossil Arthropod; <em>Balanoglossus</em> belongs to Hemichordata (stomochord, not true notochord).</li>
            <li><em>Petromyzon</em> (Lamprey) and <em>Myxine</em> (Hagfish) belong to Cyclostomata (jawless vertebrates, 6–15 pairs of gill slits).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which phylum is characterized by the presence of a water vascular system with tube feet and radial symmetry in adults (bilateral in larvae)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Porifera" },
            { id: "b", text: "Cnidaria" },
            { id: "c", text: "Echinodermata" },
            { id: "d", text: "Mollusca" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Echinodermata possess a calcareous endoskeleton, water vascular system with tube feet, bilateral larvae, and pentamerous radial adults.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are the four fundamental diagnostic characters of Phylum Chordata?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Presence of a notochord" },
            { id: "b", text: "Dorsal hollow single nerve cord" },
            { id: "c", text: "Paired pharyngeal gill slits" },
            { id: "d", text: "Ventral solid double nerve cord" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Chordates possess a notochord, dorsal hollow nerve cord, paired pharyngeal gill slits, and post-anal tail. Ventral solid double nerve cord is characteristic of non-chordates (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which reptile is an exception in possessing a completely four-chambered heart?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chelone (Turtle)" },
            { id: "b", text: "Crocodilus (Crocodile)" },
            { id: "c", text: "Chameleon" },
            { id: "d", text: "Naja (Cobra)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Most reptiles have a 3-chambered heart, but crocodiles possess a 4-chambered heart.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Cartilaginous fishes (Chondrichthyes) possess an air bladder to prevent sinking when they stop swimming.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Chondrichthyes lack an air bladder and must swim constantly to avoid sinking (only Osteichthyes possess an air/swim bladder).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Morphology of Flowering Plants",
      description:
        "Unit II, Ch. 5 — Root/stem/leaf modifications, inflorescence (racemose vs cymose), flower symmetry & ovary position, aestivation, placentation, fruit, seed, and Solanaceae floral formula.",
      htmlContent: `
        <h2>1. Learning Objectives & Angiosperm Morphology</h2>
        <p>Morphology examines external plant organs—root, stem, leaf, inflorescence, flower, fruit, and seed—using standardized floral diagrams and floral formulas.</p>

        <h2>2. Flower Parts, Aestivation & Placentation Table</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Types &amp; Description</th>
              <th>Key NCERT Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ovary Position</td>
              <td>Hypogynous (superior) / Perigynous (half-inf) / Epigynous (inferior)</td>
              <td>Mustard, brinjal / Plum, rose, peach / Guava, cucumber, ray florets of sunflower</td>
            </tr>
            <tr>
              <td>Aestivation</td>
              <td>Valvate (no overlap) / Twisted / Imbricate / Vexillary (papilionaceous)</td>
              <td><em>Calotropis</em> / China rose, cotton / <em>Cassia</em>, gulmohur / Pea, bean</td>
            </tr>
            <tr>
              <td>Placentation</td>
              <td>Marginal / Axile / Parietal / Free central / Basal</td>
              <td>Pea / Tomato, lemon / Mustard, <em>Argemone</em> / <em>Dianthus</em>, Primrose / Sunflower, marigold</td>
            </tr>
            <tr>
              <td>Stamen Fusion</td>
              <td>Epipetalous / Monoadelphous / Diadelphous / Polyadelphous</td>
              <td>Brinjal / China rose / Pea / Citrus</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Floral Formula Decoding (Rationalized Focus: Family Solanaceae)</span>
          <p><strong>Solanaceae (Potato, Tomato, Brinjal, Chilli, <em>Atropa belladonna</em>, <em>Ashwagandha</em>):</strong></p>
          <p><span class="note-formula">&oplus; &#9893; K<sub>(5)</sub> C&#770;<sub>(5)</sub> A<sub>5</sub> G&#818;<sub>(2)</sub></span> (Actinomorphic, Bisexual, 5 fused sepals persistent, 5 fused petals, 5 epipetalous stamens, bicarpellary syncarpous superior ovary with oblique septum and swollen placenta, axile placentation).</p>
        </div>

        <h2>3. Solved Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Monocot Seed (Maize) vs Dicot Seed (Gram)</span>
          <p>Monocot seeds are generally endospermic (except orchids). The outer covering of endosperm is a proteinaceous <strong>aleurone layer</strong>; the single large shield-shaped cotyledon is the <strong>scutellum</strong>; plumule is enclosed in <strong>coleoptile</strong> and radicle in <strong>coleorhiza</strong>.</p>
        </div>

        <h2>4. NEET Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>In coconut and mango (<strong>drupe</strong>), the pericarp is differentiated into epicarp, mesocarp (edible in mango, fibrous in coconut), and stony endocarp.</li>
            <li>In Parietal placentation (mustard), the ovary is initially unilocular but becomes two-chambered via a false septum called <em>replum</em>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Free-central placentation, where ovules are borne on a central axis and septa are absent, is found in:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "China rose and Tomato" },
            { id: "b", text: "Dianthus and Primrose" },
            { id: "c", text: "Mustard and Argemone" },
            { id: "d", text: "Sunflower and Marigold" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Free-central placentation occurs in Dianthus and Primrose. China rose/tomato are axile, mustard/Argemone are parietal, and sunflower/marigold are basal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which floral characteristics belong to Family Solanaceae?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Epipetalous stamens (attached to petals)" },
            { id: "b", text: "Bicarpellary, syncarpous, superior ovary with axile placentation" },
            { id: "c", text: "Persistent calyx" },
            { id: "d", text: "Vexillary aestivation of corolla" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Solanaceae exhibits persistent calyx, epipetalous stamens, and bicarpellary syncarpous superior ovary with axile placentation (swollen placenta). Vexillary aestivation belongs to Fabaceae (pea) (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An epigynous flower with an inferior ovary is seen in:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mustard and Brinjal" },
            { id: "b", text: "Rose and Peach" },
            { id: "c", text: "Guava and Cucumber" },
            { id: "d", text: "China rose" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In epigynous flowers (guava, cucumber, ray florets of sunflower), the thalamus encloses and fuses with the ovary, making the ovary inferior.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a monocotyledonous maize grain, the single large shield-shaped cotyledon is called the coleoptile.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The single shield-shaped cotyledon is the scutellum; coleoptile is the sheath enclosing the plumule.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Anatomy of Flowering Plants",
      description:
        "Unit II, Ch. 6 — Tissue systems (epidermal, ground, vascular), stomatal apparatus, vascular bundle types, and internal anatomy of dicot vs monocot root, stem, and leaf.",
      htmlContent: `
        <h2>1. Learning Objectives & Plant Tissue Systems</h2>
        <p>In the rationalized NCERT Class 11 syllabus, Plant Anatomy focuses on the three tissue systems (<strong>Epidermal, Ground, Vascular</strong>) and comparing internal cross-sections of Dicot vs Monocot roots, stems, and leaves.</p>

        <h2>2. Dicot vs Monocot Anatomy Master Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Organ</th>
              <th>Dicot Features</th>
              <th>Monocot Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Root</td>
              <td>2–4 xylem/phloem patches (radial, exarch), small/inconspicuous pith, secondary growth occurs</td>
              <td>Polyarch (&gt;6 xylem bundles), large well-developed pith, no secondary growth</td>
            </tr>
            <tr>
              <td>Stem</td>
              <td>Conjoint, collateral, <strong>open</strong> (cambium present) vascular bundles arranged in a <strong>ring</strong>; endarch; distinct cortex &amp; pith</td>
              <td>Conjoint, <strong>closed</strong> (no cambium) vascular bundles <strong>scattered</strong> in ground tissue; sclerenchymatous bundle sheath; water-containing cavities</td>
            </tr>
            <tr>
              <td>Leaf</td>
              <td>Dorsiventral: distinct palisade (upper) &amp; spongy parenchyma; more stomata on lower surface; reticulate venation</td>
              <td>Isobilateral: undifferentiated mesophyll; equal stomata on both surfaces; <strong>bulliform cells</strong> (curl leaves in water stress)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Tissue Systems & Guard Cells</span>
          <ul>
            <li><strong>Epidermal System:</strong> Cuticle (absent in roots!), stomata (bean-shaped guard cells in dicots; <strong>dumb-bell shaped</strong> in grasses/monocots), unicellular root hairs vs multicellular stem trichomes.</li>
            <li><strong>Casparian Strips:</strong> Suberin-impervious waxy bands on radial and tangential walls of root <strong>endodermis</strong> forcing symplastic water transport.</li>
            <li><strong>Vascular Bundles:</strong> Root = Radial (alternate radii); Stem/Leaf = Conjoint (same radius); Open = cambium present (dicot stem); Closed = cambium absent (monocot stem).</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Exarch vs Endarch Protoxylem</span>
          <p>In <strong>roots</strong>, protoxylem lies toward the periphery and metaxylem toward the centre (<strong>exarch</strong>). In <strong>stems</strong>, protoxylem lies toward the centre (pith) and metaxylem toward the periphery (<strong>endarch</strong>).</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Diagram Identification Clues</span>
          <ul>
            <li>See a ring of wedge-shaped bundles with a strip of cambium? <strong>Dicot stem</strong>. Scattered skull-shaped bundles with bundle sheath? <strong>Monocot stem</strong>.</li>
            <li>See large empty colourless adaxial epidermal cells in a grass leaf section? Those are <strong>bulliform cells</strong> minimizing transpiration loss!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Dumb-bell shaped guard cells in the stomatal apparatus are characteristic of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dicot leaves" },
            { id: "b", text: "Grasses (Monocots)" },
            { id: "c", text: "Dicot stems" },
            { id: "d", text: "Gymnosperm roots" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Grasses (monocots) have dumb-bell shaped guard cells, whereas most dicots have kidney/bean-shaped guard cells.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which anatomical features distinguish a Monocot root from a Dicot root?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Presence of usually more than six (polyarch) xylem bundles" },
            { id: "b", text: "Large and well-developed pith" },
            { id: "c", text: "Absence of secondary growth" },
            { id: "d", text: "Endarch arrangement of protoxylem" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Monocot roots have polyarch xylem (>6), a large pith, and lack secondary growth. All roots (both monocot and dicot) have EXARCH protoxylem, not endarch (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Casparian strips made of waxy suberin are located in the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Epidermis of stem" },
            { id: "b", text: "Endodermis of root" },
            { id: "c", text: "Pericycle of leaf" },
            { id: "d", text: "Hypodermis of monocot stem" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Tangential and radial walls of root endodermal cells contain suberin deposits forming water-impermeable Casparian strips.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Conjoint, closed vascular bundles scattered in ground tissue are typical of a dicot stem.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Scattered closed vascular bundles characterize a MONOCOT stem; dicot stems have open bundles arranged in a ring.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Structural Organisation in Animals",
      description:
        "Unit II, Ch. 7 — Animal tissues overview and comprehensive Morphology & Anatomy of Frog (Rana tigrina): skin, digestive, respiratory, circulatory, excretory, nervous & reproductive systems.",
      htmlContent: `
        <h2>1. Learning Objectives & Organ-System Biology of Frog</h2>
        <p>In the rationalized NCERT Class 11 syllabus, this chapter centers on <strong>Frog (<em>Rana tigrina</em>)</strong> as a model vertebrate, covering its external morphology, camouflage, aestivation/hibernation, and complete internal organ systems (alongside core epithelial/connective/muscular/neural tissue concepts).</p>

        <h2>2. Organ Systems of <em>Rana tigrina</em></h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Key Anatomical Structures &amp; Physiology</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>External &amp; Skin</td>
              <td>Smooth, moist, mucus-coated skin (no scales); dorsal olive-green with dark spots, ventral pale yellow. Hibernation (winter sleep) &amp; Aestivation (summer sleep).</td>
            </tr>
            <tr>
              <td>Respiration</td>
              <td><strong>Cutaneous</strong> (skin, in water &amp; hibernation), <strong>Buccopharyngeal</strong> (buccal cavity), <strong>Pulmonary</strong> (pair of pink lungs on land).</td>
            </tr>
            <tr>
              <td>Circulation</td>
              <td>Closed; <strong>3-chambered heart</strong> (2 atria + 1 ventricle); Sinus venosus (joins right atrium) &amp; Conus arteriosus (ventral side of ventricle); <strong>nucleated RBCs</strong>; Hepatic &amp; Renal portal systems.</td>
            </tr>
            <tr>
              <td>Excretion</td>
              <td><strong>Ureotelic</strong> (excretes urea); pair of mesonephric kidneys with ureters opening into the <strong>cloaca</strong>.</td>
            </tr>
            <tr>
              <td>Nervous &amp; Sensory</td>
              <td>10 pairs of cranial nerves; Tympanum (ear, no external pinna); Forebrain, Midbrain (optic lobes), Hindbrain.</td>
            </tr>
            <tr>
              <td>Reproduction</td>
              <td>External fertilization in water; 10–12 vasa efferentia enter kidneys and open into <strong>Bidder's canal</strong>; female lays 2500–3000 ova; tadpole larva metamorphosis.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Sexual Dimorphism in Frogs</span>
          <p>Male frogs are uniquely identified by two features absent in females: (1) <strong>Sound-producing vocal sacs</strong> and (2) a <strong>copulatory (nuptial) pad</strong> on the first digit of the forelimbs.</p>
        </div>

        <h2>3. Solved NCERT/NEET Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Path of Sperm in Male Frog</span>
          <p>Testes &rarr; <strong>Vasa efferentia</strong> (10–12) &rarr; Kidneys &rarr; <strong>Bidder's canal</strong> &rarr; Collecting tubules &rarr; <strong>Urinogenital duct</strong> (shared ureter) &rarr; <strong>Cloaca</strong>. (In females, oviducts open separately into the cloaca without kidney connection.)</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Frog vs Human Contrasts</span>
          <ul>
            <li>Frog RBCs are <strong>oval, biconvex, and nucleated</strong> (containing haemoglobin), whereas mature human RBCs are enucleated.</li>
            <li>Frogs have <strong>10 pairs</strong> of cranial nerves (humans/amniotes have 12 pairs).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a male frog (Rana tigrina), Bidder's canal is located inside the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Testes" },
            { id: "b", text: "Kidneys" },
            { id: "c", text: "Cloaca" },
            { id: "d", text: "Liver" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In male frogs, 10-12 vasa efferentia arise from the testes, enter the kidneys, and open into Bidder's canal inside the kidney before draining via the urinogenital duct.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following characteristics are TRUE for Rana tigrina?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Heart is three-chambered with a sinus venosus and conus arteriosus" },
            { id: "b", text: "RBCs are nucleated and contain haemoglobin" },
            { id: "c", text: "Excretion is primarily ureotelic" },
            { id: "d", text: "Males possess 12 pairs of cranial nerves" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are key anatomical facts of Rana tigrina. Amphibians possess 10 pairs of cranial nerves, not 12 (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which structure distinguishes a male frog externally from a female frog?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Presence of tympanum" },
            { id: "b", text: "Webbed hindlimbs" },
            { id: "c", text: "Copulatory pad on the first digit of forelimbs and vocal sacs" },
            { id: "d", text: "Nictitating membrane over eyes" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Male frogs display sexual dimorphism via sound-producing vocal sacs and a copulatory pad on the first digit of the forelimbs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: During hibernation and aestivation, frogs respire exclusively through their lungs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. During hibernation and aestivation (burrowed in soil), gaseous exchange occurs through the moist skin (cutaneous respiration).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Cell: The Unit of Life",
      description:
        "Unit III, Ch. 8 — Cell theory, prokaryotic vs eukaryotic cells, Fluid Mosaic plasma membrane, endomembrane system (ER, Golgi, lysosomes, vacuoles), mitochondria, plastids, cytoskeleton & nucleus.",
      htmlContent: `
        <h2>1. Learning Objectives & Cellular Architecture</h2>
        <p>The cell is the fundamental structural and functional unit of all living organisms (Schleiden, Schwann &amp; Virchow: <em>Omnis cellula-e cellula</em>). Here we compare prokaryotic and eukaryotic ultrastructure down to the molecular level.</p>

        <h2>2. Endomembrane System & Semi-Autonomous Organelles</h2>
        <table>
          <thead>
            <tr>
              <th>Organelle</th>
              <th>Membranes</th>
              <th>Primary Function &amp; Key Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Endoplasmic Reticulum</td>
              <td>Single</td>
              <td><strong>RER</strong> (ribosomes): protein synthesis/secretion; <strong>SER</strong>: lipid &amp; steroidal hormone synthesis</td>
            </tr>
            <tr>
              <td>Golgi Apparatus</td>
              <td>Single</td>
              <td>Cis (forming) &rarr; Trans (maturing) face; packaging, <strong>glycoprotein &amp; glycolipid</strong> synthesis</td>
            </tr>
            <tr>
              <td>Lysosomes</td>
              <td>Single</td>
              <td>Hydrolytic enzymes (lipases, proteases, carbohydrases) active at <strong>acidic pH</strong></td>
            </tr>
            <tr>
              <td>Mitochondria</td>
              <td>Double</td>
              <td>Aerobic respiration (ATP); cristae; <strong>circular dsDNA + 70S ribosomes</strong>; divide by fission</td>
            </tr>
            <tr>
              <td>Chloroplasts</td>
              <td>Double</td>
              <td>Photosynthesis; thylakoids/grana + stroma (Rubisco); <strong>circular dsDNA + 70S ribosomes</strong></td>
            </tr>
            <tr>
              <td>Ribosomes (Palade)</td>
              <td>Non-membranous</td>
              <td>Prokaryotic <strong>70S</strong> (50S + 30S); Eukaryotic <strong>80S</strong> (60S + 40S)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Fluid Mosaic Model (Singer &amp; Nicolson, 1972)</span>
          <p>Cell membrane is a phospholipid bilayer (polar hydrophilic heads outside, nonpolar hydrophobic tails inside) with integral and peripheral proteins. The <strong>quasi-fluid nature</strong> of lipids enables lateral movement of proteins—measured as fluidity—crucial for cell growth, endocytosis, and division. Active transport (<span class="note-formula">Na<sup>+</sup>/K<sup>+</sup> pump</span>) uses ATP.</p>
        </div>

        <h2>3. Solved Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Are Mitochondria &amp; Plastids NOT Part of the Endomembrane System?</span>
          <p>The endomembrane system comprises ER, Golgi, lysosomes, and vacuoles because their functions are tightly coordinated. Mitochondria, chloroplasts, and peroxisomes are excluded because their functions are independent of this secretory pathway.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Axoneme Microtubule Arrangement</span>
          <p>Eukaryotic cilia and flagella have a <strong>9 + 2</strong> microtubule axoneme (9 peripheral doublets + 2 central singlets), whereas basal bodies and centrioles show a <strong>9 + 0</strong> cartwheel arrangement of triplets!</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Distinctions</span>
          <ul>
            <li><strong>Mesosomes</strong> in bacteria are plasma membrane infoldings assisting cell wall formation, DNA replication, and respiration.</li>
            <li><strong>Chromosomes by centromere position:</strong> Metacentric (middle, equal arms), Sub-metacentric (slightly off-centre), Acrocentric (near end), Telocentric (terminal).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which group of organelles constitutes the coordinated endomembrane system of a eukaryotic cell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ER, Mitochondria, Chloroplast, Lysosome" },
            { id: "b", text: "ER, Golgi apparatus, Lysosomes, Vacuoles" },
            { id: "c", text: "Golgi, Peroxisome, Ribosome, Nucleus" },
            { id: "d", text: "ER, Centriole, Vacuole, Plastid" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "ER, Golgi complex, lysosomes, and vacuoles coordinate their membranous functions and form the endomembrane system.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which features are shared by BOTH Mitochondria and Chloroplasts?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Double membrane envelope" },
            { id: "b", text: "Single circular DNA molecule" },
            { id: "c", text: "70S ribosomes" },
            { id: "d", text: "Thylakoid stacks called grana" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Both are semi-autonomous double-membrane organelles with circular DNA and 70S ribosomes (endosymbiotic origin). Grana/thylakoids are unique to chloroplasts (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the primary site of synthesis of glycoproteins and glycolipids in a eukaryotic cell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nucleolus" },
            { id: "b", text: "Golgi apparatus" },
            { id: "c", text: "Lysosome" },
            { id: "d", text: "Peroxisome" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "The Golgi apparatus is the important site of formation of glycoproteins and glycolipids.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Eukaryotic flagella and centrioles both exhibit a 9 + 2 microtubule arrangement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Eukaryotic cilia/flagella axonemes have a 9 + 2 array, whereas centrioles and basal bodies have a 9 + 0 triplet array.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Biomolecules",
      description:
        "Unit III, Ch. 9 — Primary & secondary metabolites, amino acids & zwitterions, protein structures (1 to 4 deg), polysaccharides, nucleic acids, and enzyme kinetics (Km, inhibition, cofactors).",
      htmlContent: `
        <h2>1. Learning Objectives & Chemical Basis of Life</h2>
        <p>Living cells are built from carbon-rich organic molecules sorted by acid-insoluble macromolecular fractions (proteins, nucleic acids, polysaccharides) plus membrane lipids (MW &lt; 800 Da yet caught in the macromolecular fraction because vesicles are insoluble!).</p>

        <h2>2. Macromolecules, Bonds & Enzymes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Biomolecule</th>
              <th>Monomer / Building Block</th>
              <th>Covalent Linkage</th>
              <th>Key NCERT Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Proteins</td>
              <td>20 Amino acids (zwitterions)</td>
              <td><strong>Peptide bond</strong> (<span class="note-formula">-CO-NH-</span>)</td>
              <td>Collagen (most abundant animal protein), <strong>RuBisCO</strong> (most abundant in biosphere!)</td>
            </tr>
            <tr>
              <td>Polysaccharides</td>
              <td>Monosaccharides</td>
              <td><strong>Glycosidic bond</strong></td>
              <td>Starch (iodine blue, helical), Cellulose (no helix, no I<sub>2</sub> trap), Glycogen, Inulin (fructose polymer), Chitin (N-acetylglucosamine)</td>
            </tr>
            <tr>
              <td>Nucleic Acids</td>
              <td>Nucleotides (Sugar + Base + Phosphate)</td>
              <td><strong>Phosphodiester bond</strong> (3'–5')</td>
              <td>B-DNA (3.4 &Aring;/bp, 10 bp/turn = 34 &Aring; pitch); A=T (2 H-bonds), G&equiv;C (3 H-bonds)</td>
            </tr>
            <tr>
              <td>Lipids</td>
              <td>Fatty acids + Glycerol</td>
              <td>Ester bond</td>
              <td>Lecithin (phospholipid in membranes), Arachidonic acid (20C)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Enzymes, Activation Energy & Inhibition</span>
          <ul>
            <li>Enzymes lower <strong>activation energy</strong> without altering equilibrium (<span class="note-formula">&Delta;G</span>).</li>
            <li><strong><span class="note-formula">K<sub>m</sub></span> (Michaelis Constant):</strong> Substrate concentration at which reaction velocity reaches <span class="note-formula">V<sub>max</sub>/2</span> (lower <span class="note-formula">K<sub>m</sub></span> = higher affinity).</li>
            <li><strong>Competitive Inhibition:</strong> Inhibitor resembles substrate (e.g., <strong>Malonate inhibits Succinate dehydrogenase</strong>). <span class="note-formula">V<sub>max</sub></span> stays unchanged, <span class="note-formula">K<sub>m</sub></span> increases.</li>
            <li><strong>Cofactors (bind Apoenzyme &rarr; Holoenzyme):</strong> Prosthetic groups (tightly bound organic, e.g., Haem in catalase), Coenzymes (transient organic, NAD/NADP with niacin), Metal ions (<span class="note-formula">Zn<sup>2+</sup></span> for carboxypeptidase).</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Protein Structure Levels</span>
          <p><strong>Primary:</strong> Amino acid sequence (N-terminal left, C-terminal right). <strong>Secondary:</strong> <span class="note-formula">&alpha;</span>-helix (right-handed) or <span class="note-formula">&beta;</span>-pleated sheet via H-bonds. <strong>Tertiary:</strong> 3D folding needed for biological enzyme activity. <strong>Quaternary:</strong> Multiple polypeptide subunits (Haemoglobin = 2<span class="note-formula">&alpha;</span> + 2<span class="note-formula">&beta;</span> chains).</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Facts</span>
          <ul>
            <li>Not all enzymes are proteins: <strong>Ribozymes</strong> are catalytic RNAs!</li>
            <li>Cellulose is a homopolymer of glucose, and Chitin is a complex homopolymer of N-acetylglucosamine (exoskeleton of arthropods).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which is the MOST abundant protein in the whole biosphere and the most abundant protein in the animal world respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Collagen and RuBisCO" },
            { id: "b", text: "RuBisCO and Collagen" },
            { id: "c", text: "Haemoglobin and RuBisCO" },
            { id: "d", text: "Keratin and Insulin" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "RuBisCO (Ribulose bisphosphate carboxylase-oxygenase) is the most abundant protein in the biosphere, while Collagen is the most abundant protein in the animal world.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements regarding Enzyme Kinetics and Cofactors are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Malonate acts as a competitive inhibitor of succinate dehydrogenase" },
            { id: "b", text: "Zn2+ is an essential metal-ion cofactor for carboxypeptidase" },
            { id: "c", text: "Haem is a tightly bound prosthetic group in peroxidase and catalase" },
            { id: "d", text: "Enzymes increase the equilibrium yield of products by changing Delta G" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are direct NCERT biochemistry facts. Enzymes lower activation energy to reach equilibrium faster without altering Delta G or final equilibrium yield (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In B-DNA, one full helical turn spans 34 A and contains how many base pairs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 bp" },
            { id: "b", text: "10 bp" },
            { id: "c", text: "12 bp" },
            { id: "d", text: "20 bp" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In Watson-Crick B-DNA, each step rises by 3.4 A (36 deg turn), so 10 base pairs complete one 34 A helical pitch.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Inulin is a polymer of glucose that turns blue with iodine solution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Inulin is a polymer of fructose (whereas starch is a helical glucose polymer that holds I2 molecules and turns blue).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Cell Cycle and Cell Division",
      description:
        "Unit III, Ch. 10 — Interphase (G1, S, G2, G0), Mitosis (equational division), Meiosis I (Prophase I sub-stages: Leptotene to Diakinesis) & Meiosis II, and significance.",
      htmlContent: `
        <h2>1. Learning Objectives & Cell Reproduction</h2>
        <p>Every sexually reproducing organism starts as a single zygote. <strong>Mitosis</strong> ensures exact genetic cloning for growth and repair, while <strong>Meiosis</strong> halves chromosome number (<span class="note-formula">2n &rarr; n</span>) and generates genetic recombination in gametes.</p>

        <h2>2. Cell Cycle Phases & DNA/Chromosome Math</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Interphase Tracking (Crucial for NEET Numericals!)</span>
          <ul>
            <li><strong>G<sub>1</sub> Phase:</strong> Metabolically active, cell grows, organelles duplicate; DNA = <span class="note-formula">2C</span>, Chromosomes = <span class="note-formula">2n</span>.</li>
            <li><strong>S Phase (Synthesis):</strong> DNA replicates (<span class="note-formula">2C &rarr; 4C</span>) and centrioles duplicate in animal cytoplasm, yet <strong>chromosome number stays <span class="note-formula">2n</span></strong>!</li>
            <li><strong>G<sub>2</sub> Phase:</strong> Tubulin proteins synthesized for spindle; DNA = <span class="note-formula">4C</span>, Chromosomes = <span class="note-formula">2n</span>.</li>
            <li><strong>G<sub>0</sub> (Quiescent):</strong> Heart cells exit G<sub>1</sub> into metabolically active non-dividing G<sub>0</sub>.</li>
          </ul>
        </div>

        <h2>3. Five Sub-stages of Prophase I (Meiosis I)</h2>
        <table>
          <thead>
            <tr>
              <th>Sub-stage</th>
              <th>Key Cytological Event</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Leptotene</td>
              <td>Chromosomes condense and become visible as thin threads</td>
            </tr>
            <tr>
              <td>2. Zygotene</td>
              <td><strong>Synapsis</strong> of homologous chromosomes forming synaptonemal complex &amp; bivalents/tetrads</td>
            </tr>
            <tr>
              <td>3. Pachytene</td>
              <td><strong>Crossing over</strong> between non-sister chromatids of homologous chromosomes via <strong>Recombinase</strong></td>
            </tr>
            <tr>
              <td>4. Diplotene</td>
              <td>Dissolution of synaptonemal complex; X-shaped <strong>chiasmata</strong> visible</td>
            </tr>
            <tr>
              <td>5. Diakinesis</td>
              <td><strong>Terminalisation of chiasmata</strong>; nucleolus &amp; nuclear envelope disappear</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Numerical & Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Counting Chromosomes & DNA in Mitosis vs Meiosis</span>
          <p><strong>Problem:</strong> A diploid root-tip cell has <span class="note-formula">2n = 16</span> chromosomes and <span class="note-formula">2C = 20 pg</span> DNA in G<sub>1</sub>. Find chromosome number and DNA content at (i) G<sub>2</sub>, (ii) Mitotic Anaphase, and (iii) End of Meiosis I.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(i) G<sub>2</sub>: <span class="note-formula">16</span> chromosomes, <span class="note-formula">40 pg</span> (<span class="note-formula">4C</span>) DNA.</li>
            <li>(ii) Mitotic Anaphase (centromeres split!): <span class="note-formula">32</span> chromatid-chromosomes in the dividing cell, <span class="note-formula">40 pg</span> total DNA.</li>
            <li>(iii) End of Meiosis I (homologs separate, centromeres stay intact): <span class="note-formula">8</span> chromosomes (<span class="note-formula">n</span>), <span class="note-formula">20 pg</span> (<span class="note-formula">2C</span>) DNA per daughter cell!</li>
          </ul>
        </div>

        <h2>5. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Phase Distinctions</span>
          <ul>
            <li><strong>Mitotic Anaphase / Meiosis II Anaphase:</strong> Centromeres split and sister chromatids separate.</li>
            <li><strong>Meiosis I Anaphase:</strong> Homologous chromosomes separate while centromeres do <strong>NOT</strong> split!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "During which sub-stage of Prophase I does crossing over mediated by the enzyme recombinase take place?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zygotene" },
            { id: "b", text: "Pachytene" },
            { id: "c", text: "Diplotene" },
            { id: "d", text: "Diakinesis" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Crossing over between non-sister chromatids of homologous chromosomes occurs at recombination nodules during Pachytene.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If an organism has 2n = 14 chromosomes and 2C DNA content in G1 phase, what will be the chromosome number and DNA content at G2 phase?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "28 chromosomes, 4C DNA" },
            { id: "b", text: "14 chromosomes, 4C DNA" },
            { id: "c", text: "14 chromosomes, 2C DNA" },
            { id: "d", text: "7 chromosomes, 4C DNA" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "During S phase, DNA content doubles from 2C to 4C, while the number of centromeres/chromosomes remains unchanged at 2n = 14.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which events occur during Mitosis (M-phase)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Chromosomes align at the equatorial plate in Metaphase" },
            { id: "b", text: "Centromeres split and sister chromatids separate in Anaphase" },
            { id: "c", text: "Synapsis of homologous chromosomes occurs in Prophase" },
            { id: "d", text: "Nuclear envelope reassembles around chromosome clusters in Telophase" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Metaphase alignment (a), Anaphase centromere splitting (b), and Telophase nuclear reassembly (d) occur in mitosis. Synapsis is unique to Meiosis I Zygotene (c false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: During Anaphase I of Meiosis, centromeres split and sister chromatids move to opposite poles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. In Anaphase I, homologous chromosomes separate while sister chromatids remain joined at their centromeres (centromeres split in Anaphase II).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Photosynthesis in Higher Plants",
      description:
        "Unit IV, Ch. 11 — Photosynthetic pigments, Light reaction (PS II & PS I Z-scheme, chemiosmotic ATP synthesis), Calvin C3 cycle, C4 Hatch-Slack Kranz anatomy, and Photorespiration.",
      htmlContent: `
        <h2>1. Learning Objectives & Solar Energy Capture</h2>
        <p>Photosynthesis converts light energy into chemical bond energy (<span class="note-formula">6CO<sub>2</sub> + 12H<sub>2</sub>O &rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6H<sub>2</sub>O + 6O<sub>2</sub></span>). Oxygen evolved comes strictly from the photolysis of <strong>water</strong> (proved by Ruben &amp; Kamen using <sup>18</sup>O).</p>

        <h2>2. Light Reaction & Chemiosmosis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Non-Cyclic vs Cyclic Photophosphorylation</span>
          <ul>
            <li><strong>Non-Cyclic (Z-Scheme):</strong> Involves BOTH PS II (P680) and PS I (P700) in grana lamellae; splits <span class="note-formula">H<sub>2</sub>O</span>, releases <span class="note-formula">O<sub>2</sub></span>, and produces BOTH <strong>ATP and NADPH</strong>.</li>
            <li><strong>Cyclic:</strong> Involves ONLY PS I (P700) in stroma lamellae (lacks PS II and NADP reductase); produces <strong>ONLY ATP</strong> (no O<sub>2</sub>, no NADPH).</li>
            <li><strong>Chemiosmotic Proton Gradient:</strong> Protons accumulate inside the <strong>thylakoid lumen</strong> (via water splitting, PQ proton pumping, and stromal NADP<sup>+</sup> reduction) and flow out through CF<sub>0</sub>–CF<sub>1</sub> ATP synthase to make ATP.</li>
          </ul>
        </div>

        <h2>3. C<sub>3</sub> vs C<sub>4</sub> Pathways Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>C<sub>3</sub> Plants (Wheat, Rice)</th>
              <th>C<sub>4</sub> Plants (Maize, Sugarcane, Sorghum)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Leaf Anatomy</td>
              <td>Normal mesophyll</td>
              <td><strong>Kranz anatomy</strong> (bundle sheath wreath + mesophyll)</td>
            </tr>
            <tr>
              <td>Primary CO<sub>2</sub> Acceptor &amp; Enzyme</td>
              <td>5C RuBP; RuBisCO</td>
              <td>3C PEP (mesophyll); PEPcase (no oxygenase!)</td>
            </tr>
            <tr>
              <td>First Stable Product</td>
              <td>3C PGA (3-phosphoglycerate)</td>
              <td>4C OAA (Oxaloacetic acid)</td>
            </tr>
            <tr>
              <td>Photorespiration (C<sub>2</sub> cycle)</td>
              <td>Present (wasteful at high O<sub>2</sub>/temp)</td>
              <td><strong>Negligible/Absent</strong> (high CO<sub>2</sub> pumped into bundle sheath)</td>
            </tr>
            <tr>
              <td>Energy per 1 Glucose (6 CO<sub>2</sub>)</td>
              <td>18 ATP + 12 NADPH</td>
              <td><strong>30 ATP</strong> + 12 NADPH</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Numerical & Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — ATP & NADPH Budget for 1 Glucose</span>
          <p>Each turn of the Calvin cycle fixes 1 CO<sub>2</sub> using <strong>3 ATP and 2 NADPH</strong> (2 ATP + 2 NADPH in reduction, 1 ATP in RuBP regeneration). For 1 glucose (6 CO<sub>2</sub>), C<sub>3</sub> plants need <strong>18 ATP + 12 NADPH</strong>. C<sub>4</sub> plants spend 2 extra ATP per CO<sub>2</sub> to regenerate PEP, totalling <strong>30 ATP + 12 NADPH</strong>.</p>
        </div>

        <h2>5. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Blackman's Law of Limiting Factors</span>
          <p>At current atmospheric CO<sub>2</sub> (~0.04%), CO<sub>2</sub> is the major limiting factor for C<sub>3</sub> plants (saturation only beyond 450 &mu;L/L), whereas C<sub>4</sub> plants saturate around 360 &mu;L/L.</p>
        </div>
      `,
      questions: [
        {
          text: "How many ATP and NADPH molecules are required in the Calvin cycle (C3 pathway) to synthesize ONE molecule of glucose?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 ATP and 12 NADPH" },
            { id: "b", text: "18 ATP and 12 NADPH" },
            { id: "c", text: "30 ATP and 12 NADPH" },
            { id: "d", text: "18 ATP and 18 NADPH" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Fixing 1 CO2 in the C3 Calvin cycle requires 3 ATP and 2 NADPH. For 6 CO2 (1 glucose), it requires 18 ATP and 12 NADPH.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe C4 plants such as Maize and Sugarcane?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They exhibit Kranz anatomy with large bundle sheath cells around vascular bundles" },
            { id: "b", text: "Primary CO2 fixation in mesophyll is catalyzed by PEP carboxylase" },
            { id: "c", text: "Bundle sheath cells are rich in RuBisCO and lack PEPcase" },
            { id: "d", text: "Photorespiration losses are higher in C4 plants than in C3 plants" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "C4 plants have Kranz anatomy (a), mesophyll PEPcase fixing CO2 into OAA (b), and bundle sheath RuBisCO (c). High local CO2 in bundle sheath suppresses photorespiration (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During chemiosmotic ATP synthesis in chloroplasts, protons (H+) accumulate at high concentration inside the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chloroplast stroma" },
            { id: "b", text: "Thylakoid lumen" },
            { id: "c", text: "Intermembrane space" },
            { id: "d", text: "Cytoplasm" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Unlike mitochondria (intermembrane space), chloroplasts build the proton gradient inside the thylakoid lumen.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Cyclic photophosphorylation produces both ATP and NADPH + H+ along with oxygen evolution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Cyclic photophosphorylation involves only PS I and produces ONLY ATP (no NADPH, no water splitting, no O2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Respiration in Plants",
      description:
        "Unit IV, Ch. 12 — Glycolysis (EMP pathway), anaerobic fermentation, Link reaction, Krebs TCA cycle, Electron Transport System (Complexes I-V), net ATP balance, and Respiratory Quotient (RQ).",
      htmlContent: `
        <h2>1. Learning Objectives & Cellular Energy Extraction</h2>
        <p>Cellular respiration oxidizes organic substrates step-by-step to trap free energy in ATP. Even plants respire continuously in all living cells, exchanging O<sub>2</sub> and CO<sub>2</sub> through stomata and lenticels.</p>

        <h2>2. Four Stages of Aerobic Respiration (Per 1 Glucose)</h2>
        <table>
          <thead>
            <tr>
              <th>Stage &amp; Location</th>
              <th>Substrate &rarr; Product</th>
              <th>Direct ATP / Reducing Equivalents</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Glycolysis (Cytoplasm)</td>
              <td>Glucose (6C) &rarr; 2 Pyruvate (3C)</td>
              <td>Net <strong>2 ATP</strong> (4 made - 2 used) + <strong>2 NADH</strong></td>
            </tr>
            <tr>
              <td>2. Link Reaction (Mito. Matrix)</td>
              <td>2 Pyruvate &rarr; 2 Acetyl-CoA (2C) + 2 CO<sub>2</sub></td>
              <td><strong>2 NADH</strong> (Pyruvate dehydrogenase)</td>
            </tr>
            <tr>
              <td>3. Krebs TCA Cycle (Matrix, 2 turns)</td>
              <td>2 Acetyl-CoA &rarr; 4 CO<sub>2</sub></td>
              <td><strong>2 GTP/ATP</strong> + <strong>6 NADH</strong> + <strong>2 FADH<sub>2</sub></strong></td>
            </tr>
            <tr>
              <td>4. ETS &amp; Ox. Phos. (Inner Membrane)</td>
              <td>NADH/FADH<sub>2</sub> oxidized; O<sub>2</sub> &rarr; H<sub>2</sub>O</td>
              <td>1 NADH &rarr; 3 ATP; 1 FADH<sub>2</sub> &rarr; 2 ATP (NCERT total = <strong>38 ATP</strong>)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">ETS Complexes & Respiratory Quotient (RQ)</span>
          <ul>
            <li><strong>Complexes I–V:</strong> I (NADH dehydrogenase), II (Succinate dehydrogenase), III (Cytochrome bc<sub>1</sub>), IV (Cytochrome c oxidase—Cu centres, <em>terminal electron transfer to O<sub>2</sub></em>), V (ATP synthase).</li>
            <li><strong>RQ = Volume of CO<sub>2</sub> evolved / Volume of O<sub>2</sub> consumed:</strong> Carbohydrates = <strong>1.0</strong>; Fats (tripalmitin) = <strong>0.7</strong>; Proteins = <strong>0.9</strong>; Organic acids &gt; 1; Anaerobic = <strong>&infin;</strong>.</li>
          </ul>
        </div>

        <h2>3. Solved Numerical & Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Calculating Net ATP & Anaerobic Yield</span>
          <p>In glycolysis, ATP is consumed at Hexokinase and PFK (2 ATP), and generated via substrate-level phosphorylation at 1,3-BPG &rarr; 3-PGA (2 ATP) and PEP &rarr; Pyruvate (2 ATP), giving net <strong>2 ATP + 2 NADH</strong>. Under anaerobic fermentation (yeast alcohol or muscle lactic acid), NADH is reoxidized back to NAD<sup>+</sup>, yielding ONLY <strong>2 ATP</strong> per glucose (&lt;7% of glucose energy!).</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Amphibolic Pathway</span>
          <p>Respiration is <strong>amphibolic</strong> (both catabolic and anabolic) because intermediates like Acetyl-CoA (fatty acid synthesis) and <span class="note-formula">&alpha;</span>-ketoglutarate (amino acid synthesis) are withdrawn for biosynthesis!</p>
        </div>
      `,
      questions: [
        {
          text: "Which step in the Krebs (TCA) cycle directly produces GTP/ATP via substrate-level phosphorylation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Citrate to Isocitrate" },
            { id: "b", text: "Succinyl-CoA to Succinic acid" },
            { id: "c", text: "Fumarate to Malate" },
            { id: "d", text: "Malate to Oxaloacetic acid" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Conversion of Succinyl-CoA to Succinic acid yields one molecule of GTP (coupled to ATP synthesis) per turn of the TCA cycle.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE regarding Glycolysis (EMP pathway)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It takes place in the cytoplasm of all living cells" },
            { id: "b", text: "Oxygen is not required for its reactions" },
            { id: "c", text: "One glucose yields a net gain of 2 ATP and 2 NADH + H+" },
            { id: "d", text: "CO2 is released during the conversion of glucose to pyruvate" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Glycolysis is cytoplasmic (a), anaerobic (b), and nets 2 ATP + 2 NADH (c). Zero CO2 is released during glycolysis (CO2 evolves in Link reaction & Krebs cycle; d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the Respiratory Quotient (RQ) when fats like tripalmitin are used as the respiratory substrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1.0" },
            { id: "b", text: "0.7" },
            { id: "c", text: "0.9" },
            { id: "d", text: "1.3" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For tripalmitin: 102 CO2 / 145 O2 = 0.7 (< 1 because fats are oxygen-poor and need more O2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the mitochondrial Electron Transport System, Complex IV (cytochrome c oxidase) transfers electrons directly to molecular oxygen (O2).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Oxygen acts as the final hydrogen/electron acceptor at Complex IV, forming metabolic water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Plant Growth and Development",
      description:
        "Unit IV, Ch. 13 — Arithmetic vs geometric growth curves, differentiation/dedifferentiation/redifferentiation, plasticity, and the five Plant Growth Regulators (Auxin, Gibberellins, Cytokinins, Ethylene, ABA).",
      htmlContent: `
        <h2>1. Learning Objectives & Growth Kinetics</h2>
        <p>Plant growth is indeterminate due to open meristems. In the rationalized NCERT chapter, you study quantitative growth curves, developmental plasticity (heterophylly in cotton/buttercup), and the five classic phytohormones.</p>

        <h2>2. Five Plant Growth Regulators (PGRs) Master Table</h2>
        <table>
          <thead>
            <tr>
              <th>PGR (Chemical Nature)</th>
              <th>Discovery / Source</th>
              <th>Key Physiological Roles</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Auxin</strong> (IAA, NAA, 2,4-D)</td>
              <td>F.W. Went (oat coleoptile)</td>
              <td>Apical dominance, rooting in stem cuttings, parthenocarpy (tomatoes), 2,4-D dicot weedicide, xylem differentiation</td>
            </tr>
            <tr>
              <td><strong>Gibberellins</strong> (GA<sub>3</sub>)</td>
              <td>Kurosawa (<em>Gibberella fujikuroi</em>)</td>
              <td><strong>Bolting</strong> (cabbage/beet), internode elongation (sugarcane), delays senescence, increases grape stalk length</td>
            </tr>
            <tr>
              <td><strong>Cytokinins</strong> (Kinetin, Zeatin)</td>
              <td>Skoog &amp; Miller (herring sperm)</td>
              <td>Overcomes apical dominance, delays leaf senescence (Richmond-Lang), stimulates chloroplast &amp; lateral shoot growth</td>
            </tr>
            <tr>
              <td><strong>Ethylene</strong> (Gaseous C<sub>2</sub>H<sub>4</sub>)</td>
              <td>Cousins (ripened oranges)</td>
              <td>Fruit ripening &amp; respiratory climactic, triple response, female flowers in cucumber, <strong>Ethephon</strong> abscission/thinning</td>
            </tr>
            <tr>
              <td><strong>Abscisic Acid (ABA)</strong></td>
              <td>Inhibitor-B / Dormin</td>
              <td><strong>Stress hormone</strong>: closes stomata in drought, induces seed dormancy (antagonistic to GA!), promotes abscission</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Arithmetic vs Geometric Growth Formulas</span>
          <ul>
            <li><strong>Arithmetic Growth:</strong> Only one daughter cell keeps dividing (e.g., root elongation): <span class="note-formula">L<sub>t</sub> = L<sub>0</sub> + r t</span> (linear curve).</li>
            <li><strong>Geometric Growth:</strong> Both daughters divide (lag &rarr; log/exponential &rarr; stationary sigmoid curve): <span class="note-formula">W<sub>1</sub> = W<sub>0</sub> e<sup>rt</sup></span>.</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Antagonistic & Synergistic Hormone Pairs</span>
          <p><strong>Antagonistic:</strong> Auxin promotes apical dominance while Cytokinin promotes lateral bud growth; Gibberellin breaks seed dormancy while ABA induces it. <strong>Differentiation path:</strong> Meristem &rarr; Differentiated parenchyma &rarr; <em>Dedifferentiation</em> (interfascicular cambium) &rarr; <em>Redifferentiation</em> (secondary xylem/phloem).</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Facts</span>
          <ul>
            <li><strong>2,4-D</strong> selectively kills broad-leaved dicot weeds without harming monocot cereal crops/lawns.</li>
            <li><strong>Ethephon</strong> is an aqueous solution slowly releasing ethylene gas, used to hasten fruit ripening in tomatoes/apples and promote female flowers in cucumbers!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which plant hormone is known as the 'stress hormone' because it stimulates stomatal closure during water scarcity and promotes seed dormancy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Auxin" },
            { id: "b", text: "Gibberellic acid (GA3)" },
            { id: "c", text: "Abscisic acid (ABA)" },
            { id: "d", text: "Cytokinin" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Abscisic acid (ABA) increases plant tolerance to stress by closing stomata and inducing seed dormancy (acting antagonistically to gibberellins).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which physiological effects are mediated by Gibberellins (GA3)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bolting (internode elongation prior to flowering) in rosette plants like cabbage" },
            { id: "b", text: "Increasing sugarcane stem length and sugar yield" },
            { id: "c", text: "Speeding up the malting process in the brewing industry" },
            { id: "d", text: "Inducing apical dominance by suppressing lateral buds" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Gibberellins promote bolting (a), sugarcane stem elongation (b), and alpha-amylase synthesis for malting (c). Apical dominance is caused by Auxins (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which gaseous PGR enhances the respiration rate during fruit ripening (respiratory climactic)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kinetin" },
            { id: "b", text: "Ethylene" },
            { id: "c", text: "NAA" },
            { id: "d", text: "ABA" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Ethylene is the gaseous PGR responsible for fruit ripening and the accompanying rise in respiration rate (respiratory climactic).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Removing the shoot apex stimulates lateral bud growth because the apical source of auxin is removed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Decapitation removes apical dominance (used in tea plantations and hedge-making).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Breathing and Exchange of Gases",
      description:
        "Unit V, Ch. 14 — Human respiratory tract & alveoli, breathing mechanism, spirometric respiratory volumes & capacities, partial pressure gradients, O2/CO2 transport (Bohr effect), and respiratory disorders.",
      htmlContent: `
        <h2>1. Learning Objectives & Respiratory Mechanics</h2>
        <p>Breathing (pulmonary ventilation) relies on pressure gradients created by the <strong>diaphragm</strong> and <strong>external intercostal muscles</strong>. Gas exchange at alveoli and tissues occurs strictly by passive diffusion down partial pressure gradients.</p>

        <h2>2. Spirometric Volumes & Capacities Table</h2>
        <table>
          <thead>
            <tr>
              <th>Volume / Capacity</th>
              <th>Normal Value (mL)</th>
              <th>Definition / Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tidal Volume (TV)</td>
              <td>~500 mL</td>
              <td>Air inspired/expired during normal quiet breathing (~6000–8000 mL/min)</td>
            </tr>
            <tr>
              <td>Inspiratory Reserve Volume (IRV)</td>
              <td>2500 – 3000 mL</td>
              <td>Extra air inspired forcibly beyond normal TV</td>
            </tr>
            <tr>
              <td>Expiratory Reserve Volume (ERV)</td>
              <td>1000 – 1100 mL</td>
              <td>Extra air expired forcibly beyond normal TV</td>
            </tr>
            <tr>
              <td>Residual Volume (RV)</td>
              <td>1100 – 1200 mL</td>
              <td>Air remaining in lungs even after forcible expiration (cannot be measured by simple spirometer!)</td>
            </tr>
            <tr>
              <td>Vital Capacity (VC)</td>
              <td>~4000 – 4600 mL</td>
              <td><span class="note-formula">VC = TV + IRV + ERV</span></td>
            </tr>
            <tr>
              <td>Functional Residual Capacity (FRC)</td>
              <td>~2100 – 2300 mL</td>
              <td><span class="note-formula">FRC = ERV + RV</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Gas Transport & Oxygen-Haemoglobin Dissociation Curve</span>
          <ul>
            <li><strong>O<sub>2</sub> Transport:</strong> 97% as <strong>oxyhaemoglobin</strong> (max 4 O<sub>2</sub>/Hb); 3% dissolved in plasma.</li>
            <li><strong>Sigmoid Curve Shifts Right (Unloading favoured in tissues):</strong> Low <span class="note-formula">pO<sub>2</sub></span>, <strong>high <span class="note-formula">pCO<sub>2</sub></span>, high <span class="note-formula">H<sup>+</sup></span> (low pH), high temperature</strong> (Bohr effect).</li>
            <li><strong>CO<sub>2</sub> Transport:</strong> ~70% as <strong>bicarbonate (<span class="note-formula">HCO<sub>3</sub><sup>-</sup></span>)</strong> via RBC <em>carbonic anhydrase</em> (chloride shift/Hamburger phenomenon); 20–25% as carbamino-haemoglobin; 7% dissolved.</li>
          </ul>
        </div>

        <h2>3. Solved Numerical & Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Partial Pressure Gradient & Total Lung Capacity</span>
          <p><strong>Partial Pressures (mm Hg):</strong> Alveoli (<span class="note-formula">pO<sub>2</sub>=104, pCO<sub>2</sub>=40</span>) &rarr; Oxygenated blood (<span class="note-formula">95, 40</span>) &rarr; Tissues (<span class="note-formula">40, 45</span>) &rarr; Deoxygenated blood (<span class="note-formula">40, 45</span>). Every 100 mL oxygenated blood delivers ~<strong>5 mL O<sub>2</sub></strong> to tissues under normal conditions; 100 mL deoxygenated blood delivers ~<strong>4 mL CO<sub>2</sub></strong> to alveoli.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Regulation & Disorders</span>
          <ul>
            <li>The <strong>Medulla Respiratory Rhythm Centre</strong> (and nearby chemosensitive area) responds primarily to rises in <strong>CO<sub>2</sub> and H<sup>+</sup></strong>, NOT low O<sub>2</sub>! Pneumotaxic centre in <strong>Pons</strong> moderates inspiration duration.</li>
            <li><strong>Emphysema:</strong> Alveolar walls damaged (cigarette smoking) &rarr; respiratory surface decreases.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which combination correctly represents Vital Capacity (VC) of human lungs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "IRV + ERV" },
            { id: "b", text: "TV + IRV + ERV" },
            { id: "c", text: "ERV + RV" },
            { id: "d", text: "TV + IRV + ERV + RV" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Vital Capacity (VC = TV + IRV + ERV) is the maximum air a person can breathe in after forced expiration (or out after forced inspiration). Adding RV gives Total Lung Capacity (TLC).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factors shift the Oxygen-Haemoglobin dissociation curve to the RIGHT (promoting O2 unloading at active tissues)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "High pCO2" },
            { id: "b", text: "High H+ concentration (lower pH)" },
            { id: "c", text: "Higher temperature" },
            { id: "d", text: "High pO2 and low temperature" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "High pCO2, high H+ (acidic pH), high temperature, and low pO2 promote oxyhaemoglobin dissociation (right shift, Bohr effect). Conditions in (d) shift it left (binding in lungs).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Approximately what percentage of CO2 is transported in human blood as bicarbonate ions (HCO3-)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7%" },
            { id: "b", text: "20-25%" },
            { id: "c", text: "70%" },
            { id: "d", text: "97%" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "About 70% of CO2 is carried as bicarbonate (catalyzed by carbonic anhydrase in RBCs), 20-25% as carbamino-haemoglobin, and 7% dissolved in plasma.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The chemosensitive area adjacent to the medullary rhythm centre is primarily sensitive to changes in blood O2 concentration rather than CO2 or H+.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The central chemosensitive area is highly sensitive to CO2 and H+ ions; oxygen's role in regulating respiratory rhythm is quite insignificant.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Body Fluids and Circulation",
      description:
        "Unit V, Ch. 15 — Blood plasma & formed elements, ABO & Rh incompatibility (erythroblastosis foetalis), coagulation cascade, lymph, cardiac cycle (0.8 s), ECG waves (P-QRS-T), and double circulation.",
      htmlContent: `
        <h2>1. Learning Objectives & Cardiovascular Physiology</h2>
        <p>Blood and lymph circulate nutrients, gases, and hormones via a myogenic four-chambered pump. Understanding blood grouping, clotting, cardiac cycle mechanics, and ECG waveforms is vital for physiology and medicine.</p>

        <h2>2. Blood Cells, Grouping & ECG Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Component / Wave</th>
              <th>Count / Duration</th>
              <th>Key Physiological Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>RBCs (Erythrocytes)</td>
              <td>5–5.5 million/mm<sup>3</sup></td>
              <td>12–16 g Hb/100 mL; biconcave, enucleated; 120-day lifespan (spleen graveyard)</td>
            </tr>
            <tr>
              <td>WBCs (Leucocytes)</td>
              <td>6000–8000/mm<sup>3</sup></td>
              <td>Neutrophils (60–65%, phagocytic) &gt; Lymphocytes (20–25%) &gt; Monocytes (6–8%) &gt; Eosinophils (2–3%) &gt; Basophils (0.5–1%, histamine)</td>
            </tr>
            <tr>
              <td>Platelets (Thrombocytes)</td>
              <td>1.5–3.5 lakh/mm<sup>3</sup></td>
              <td>From megakaryocytes; release clotting factors (<span class="note-formula">Ca<sup>2+</sup></span> essential!)</td>
            </tr>
            <tr>
              <td>ECG <strong>P-wave</strong></td>
              <td>Atrial Depolarization</td>
              <td>Triggers contraction of both atria</td>
            </tr>
            <tr>
              <td>ECG <strong>QRS complex</strong></td>
              <td>Ventricular Depolarization</td>
              <td>Triggers ventricular systole (number of QRS/min = heart rate!)</td>
            </tr>
            <tr>
              <td>ECG <strong>T-wave</strong></td>
              <td>Ventricular Repolarization</td>
              <td>Marks return of ventricles to resting state (end of systole)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Cardiac Cycle (0.8 s at 72 bpm) & Heart Sounds</span>
          <ul>
            <li><strong>Atrial Systole (0.1 s):</strong> Boosts ventricular filling by ~30%.</li>
            <li><strong>Ventricular Systole (0.3 s):</strong> Semilunar valves open; AV valves (tricuspid &amp; bicuspid/mitral) snap shut &rarr; <strong>1st sound "LUB"</strong>.</li>
            <li><strong>Joint Diastole (0.4 s):</strong> Semilunar valves close &rarr; <strong>2nd sound "DUB"</strong>.</li>
            <li><strong>Cardiac Output:</strong> <span class="note-formula">CO = Stroke Volume (70 mL) &times; Heart Rate (72/min) &approx; 5040 mL/min (~5 L/min)</span>.</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Erythroblastosis Foetalis</span>
          <p>Occurs when an <strong>Rh-negative mother</strong> carries a second <strong>Rh-positive foetus</strong>. During the first delivery, Rh+ foetal blood sensitizes the mother to build anti-Rh IgG antibodies, which cross the placenta in the second pregnancy and destroy foetal RBCs. Prevented by administering <strong>anti-Rh antibodies (RhoGAM)</strong> immediately after the first birth.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Universal Donor & Pacemaker</span>
          <ul>
            <li><strong>O-negative</strong> is true universal RBC donor (no A, B, or Rh antigens); <strong>AB-positive</strong> is universal recipient (no anti-A, anti-B, or anti-Rh antibodies).</li>
            <li><strong>SAN (Sino-Atrial Node)</strong> in right upper corner of right atrium generates 70–75 impulses/min—the natural <em>pacemaker</em>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a standard electrocardiogram (ECG), what does the QRS complex represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Depolarisation of atria" },
            { id: "b", text: "Repolarisation of atria" },
            { id: "c", text: "Depolarisation of ventricles" },
            { id: "d", text: "Repolarisation of ventricles" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "P-wave = atrial depolarisation, QRS complex = ventricular depolarisation (initiating ventricular systole), and T-wave = ventricular repolarisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements correctly describe human blood components and clotting?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neutrophils are the most abundant WBCs (60-65%) and are phagocytic" },
            { id: "b", text: "Calcium ions (Ca2+) play a crucial role in blood coagulation" },
            { id: "c", text: "Fibrinogen is converted to insoluble fibrin by thrombin" },
            { id: "d", text: "Persons with AB blood group carry both anti-A and anti-B antibodies in plasma" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Neutrophils are 60-65% of WBCs (a), Ca2+ is essential for clotting (b), and thrombin converts fibrinogen to fibrin (c). AB individuals have NEITHER anti-A nor anti-B antibodies in plasma (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The second heart sound ('DUB') is produced by the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Closure of tricuspid and bicuspid valves" },
            { id: "b", text: "Closure of semilunar valves" },
            { id: "c", text: "Opening of semilunar valves" },
            { id: "d", text: "Contraction of the left atrium" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "First heart sound (LUB) comes from closure of AV (tricuspid & bicuspid) valves; second sound (DUB) comes from closure of semilunar valves at the onset of ventricular diastole.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Erythroblastosis foetalis occurs when an Rh-positive mother carries an Rh-negative foetus.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. It occurs when an Rh-NEGATIVE mother carries a subsequent Rh-POSITIVE foetus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Excretory Products and their Elimination",
      description:
        "Unit V, Ch. 16 — Ammonotelism/Ureotelism/Uricotelism, nephron structure (cortical vs juxtamedullary), urine formation, counter-current mechanism, and hormonal regulation (ADH, RAAS, ANF).",
      htmlContent: `
        <h2>1. Learning Objectives & Osmoregulation</h2>
        <p>Eliminating nitrogenous wastes while conserving water and electrolytes is vital for homeostasis. Vertebrates excrete ammonia (aquatic, highest toxicity/water), urea (mammals/amphibians, moderate), or uric acid (birds/reptiles/insects, least toxic pellet).</p>

        <h2>2. Nephron Segments & Urine Formation</h2>
        <table>
          <thead>
            <tr>
              <th>Nephron Part</th>
              <th>Permeability / Transport</th>
              <th>Primary Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Glomerulus + Bowman's</td>
              <td>Non-selective ultrafiltration (3 layers)</td>
              <td>GFR = <strong>125 mL/min</strong> (180 L/day); retains proteins!</td>
            </tr>
            <tr>
              <td>PCT (Cuboidal brush border)</td>
              <td>Maximal reabsorption (70–80% electrolytes &amp; water)</td>
              <td>100% glucose &amp; amino acids reabsorbed; secretes H<sup>+</sup>, NH<sub>3</sub>, K<sup>+</sup></td>
            </tr>
            <tr>
              <td>Loop of Henle (Descending)</td>
              <td>Permeable to <strong>H<sub>2</sub>O</strong>, impermeable to electrolytes</td>
              <td>Concentrates filtrate downward</td>
            </tr>
            <tr>
              <td>Loop of Henle (Ascending)</td>
              <td>Impermeable to H<sub>2</sub>O; transports <strong>NaCl</strong> out</td>
              <td>Dilutes filtrate upward (maintains medullary gradient 300 &rarr; 1200 mOsmol/L)</td>
            </tr>
            <tr>
              <td>DCT &amp; Collecting Duct</td>
              <td>Conditional Na<sup>+</sup> &amp; H<sub>2</sub>O reabsorption</td>
              <td>Regulated by <strong>Aldosterone</strong> (Na<sup>+</sup>/H<sub>2</sub>O) &amp; <strong>ADH</strong> (H<sub>2</sub>O)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Counter-Current Mechanism & Hormonal Control</span>
          <ul>
            <li><strong>Counter-Current:</strong> Opposite flows in the two limbs of Henle's loop and the two limbs of the <strong>vasa recta</strong> (only in juxtamedullary nephrons!) build a 4&times; concentrated urine (up to 1200 mOsmol/L) with help from urea recycling.</li>
            <li><strong>ADH (Vasopressin):</strong> Released from posterior pituitary on dehydration; prevents diuresis.</li>
            <li><strong>RAAS (JGA Renin):</strong> Low GFR triggers Renin &rarr; Angiotensinogen &rarr; Angiotensin II (vasoconstrictor) &rarr; Aldosterone (raises BP &amp; GFR).</li>
            <li><strong>ANF (Atrial Natriuretic Factor):</strong> Released by heart atria on high BP; causes vasodilation (acts as check on RAAS!).</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Reabsorption Volume Calculation</span>
          <p>Normal GFR is <span class="note-formula">180 L/day</span>, whereas daily urine output is only ~<span class="note-formula">1.5 L/day</span>—meaning nearly <strong>99% of the filtrate</strong> is reabsorbed by the renal tubules!</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Contrasts</span>
          <ul>
            <li><strong>Cortical nephrons</strong> (85%) have short loops of Henle and almost no vasa recta; <strong>Juxtamedullary nephrons</strong> (15%) have long loops dipping deep into the medulla for urine concentration.</li>
            <li><strong>Glycosuria</strong> (glucose in urine) and <strong>Ketonuria</strong> indicate Diabetes mellitus.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which segment of the nephron is lined by simple cuboidal brush-border epithelium and reabsorbs 70-80% of electrolytes and water along with nearly all glucose?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bowman's capsule" },
            { id: "b", text: "Proximal Convoluted Tubule (PCT)" },
            { id: "c", text: "Descending limb of Loop of Henle" },
            { id: "d", text: "Distal Convoluted Tubule (DCT)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "PCT's microvilli (brush border) vastly expand surface area to reabsorb almost all essential nutrients and 70-80% of electrolytes and water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements regarding the Loop of Henle and Counter-Current Mechanism are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The descending limb is permeable to water but almost impermeable to electrolytes" },
            { id: "b", text: "The ascending limb is impermeable to water but allows NaCl transport" },
            { id: "c", text: "Medullary osmolarity increases from 300 mOsmol/L in cortex to 1200 mOsmol/L in inner medulla" },
            { id: "d", text: "Cortical nephrons possess a well-developed vasa recta" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) describe the counter-current multiplier system accurately. Vasa recta is absent or highly reduced in cortical nephrons (it accompanies juxtamedullary nephrons; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which hormone acts as a vasodilatory check on the Renin-Angiotensin mechanism when blood pressure rises?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ADH (Vasopressin)" },
            { id: "b", text: "Aldosterone" },
            { id: "c", text: "ANF (Atrial Natriuretic Factor)" },
            { id: "d", text: "Erythropoietin" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Increased blood flow to the heart's atria stimulates ANF release, which causes vasodilation and reduces blood pressure, opposing RAAS.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Birds and land snails are ureotelic organisms that excrete nitrogenous waste primarily as urea.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Reptiles, birds, land snails, and insects are URICOTELIC (excreting uric acid pellets with minimal water loss).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Locomotion and Movement",
      description:
        "Unit V, Ch. 17 — Types of movement, skeletal muscle & sarcomere ultrastructure, Sliding Filament Theory, red vs white muscle fibres, axial/appendicular skeleton (206 bones), and joint types.",
      htmlContent: `
        <h2>1. Learning Objectives & Musculoskeletal System</h2>
        <p>Movement is driven by muscle contraction paired with skeletal levers. Here you learn the molecular cross-bridge cycle of the <strong>sarcomere</strong>, human bone inventory (<strong>206 bones</strong>), and synovial joints.</p>

        <h2>2. Sarcomere Anatomy & Sliding Filament Theory</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bands & Changes During Contraction</span>
          <ul>
            <li><strong>Sarcomere:</strong> Functional contractile unit between two successive <strong>Z-lines</strong> (bisecting isotropic <strong>I-bands</strong> of thin Actin filaments).</li>
            <li><strong>A-band (Anisotropic):</strong> Full length of thick <strong>Myosin</strong> filaments (overlapped partially by actin).</li>
            <li><strong>H-zone:</strong> Central part of A-band not overlapped by actin at rest (bisected by M-line).</li>
            <li><strong>On Contraction:</strong> Thin actin slides inward over myosin &rArr; <strong>I-band shortens, H-zone narrows/disappears, Z-lines pull closer</strong>, while <strong>A-band length stays CONSTANT</strong>!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Molecular Trigger (Role of Ca<sup>2+</sup> & ATP)</span>
          <p>Motor neuron releases <strong>Acetylcholine (ACh)</strong> &rarr; Action potential triggers Sarcoplasmic Reticulum to release <strong>Ca<sup>2+</sup></strong> &rarr; Ca<sup>2+</sup> binds <strong>Troponin (TpC)</strong>, shifting <strong>Tropomyosin</strong> to unmask active binding sites on Actin &rarr; Myosin heads hydrolyze ATP to pull actin inward; fresh ATP binding breaks the cross-bridge (lack of ATP causes <em>rigor mortis</em>).</p>
        </div>

        <h2>3. Human Skeleton (206 Bones) & Joints Table</h2>
        <table>
          <thead>
            <tr>
              <th>Division / Joint</th>
              <th>Bone Count / Types</th>
              <th>Key Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Axial Skeleton (80)</td>
              <td>Skull (22 + 6 ear ossicles + 1 hyoid = 29), Vertebral column (26), Sternum (1), Ribs (24 = 12 pairs)</td>
              <td>Ribs: 1–7 True, 8–10 False (vertebrochondral), 11–12 Floating</td>
            </tr>
            <tr>
              <td>Appendicular (126)</td>
              <td>Limbs (30 &times; 4 = 120) + Pectoral girdle (4) + Pelvic girdle (2 coxal bones)</td>
              <td>Glenoid cavity (humerus); Acetabulum (femur)</td>
            </tr>
            <tr>
              <td>Synovial Joints (Freely movable)</td>
              <td>Ball &amp; socket, Hinge, Pivot, Gliding, Saddle</td>
              <td>Shoulder/Hip; Knee/Elbow; Atlas-Axis; Carpals; Thumb carpal-metacarpal</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Conceptual & NEET Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Muscle Disorders</span>
          <p><strong>Myasthenia gravis:</strong> Autoimmune disorder attacking neuromuscular junction receptors (fatigue/paralysis). <strong>Muscular dystrophy:</strong> Genetic progressive degeneration of skeletal muscle. <strong>Tetany:</strong> Rapid spasms due to low <span class="note-formula">Ca<sup>2+</sup></span> in body fluids.</p>
        </div>

        <h2>5. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Fact</span>
          <p><strong>Red Muscle Fibres</strong> (high myoglobin &amp; mitochondria) carry out sustained aerobic work; <strong>White Muscle Fibres</strong> (high sarcoplasmic reticulum, low myoglobin) rely on anaerobic glycolysis for rapid bursts.</p>
        </div>
      `,
      questions: [
        {
          text: "During skeletal muscle contraction, which region of the sarcomere retains its EXACT original length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "I-band" },
            { id: "b", text: "H-zone" },
            { id: "c", text: "A-band" },
            { id: "d", text: "Distance between two Z-lines" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Actin filaments slide past myosin without either filament shortening. Thus the I-band, H-zone, and sarcomere shorten, while the A-band (length of myosin) remains constant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match the synovial joint type with its anatomical location?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pivot joint — between atlas and axis vertebrae" },
            { id: "b", text: "Saddle joint — between carpal and metacarpal of thumb" },
            { id: "c", text: "Ball and socket joint — between humerus and pectoral girdle (glenoid cavity)" },
            { id: "d", text: "Hinge joint — between skull bones (sutures)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Atlas-axis is pivot (a), thumb is saddle (b), and shoulder is ball-and-socket (c). Skull sutures are immovable FIBROUS joints, not hinge joints (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Calcium ions released from the sarcoplasmic reticulum bind directly to which regulatory protein on thin filaments to initiate contraction?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Myosin head" },
            { id: "b", text: "Troponin" },
            { id: "c", text: "Actin active site" },
            { id: "d", text: "M-line protein" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Ca2+ binds to a subunit of troponin on actin filaments, causing a conformational shift that moves tropomyosin off the myosin-binding sites on actin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The 8th, 9th, and 10th pairs of human ribs are called floating ribs because they do not connect to the sternum at all.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Pairs 8-10 are FALSE (vertebrochondral) ribs that join the 7th rib via hyaline cartilage; pairs 11 and 12 are the floating ribs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Neural Control and Coordination",
      description:
        "Unit V, Ch. 18 — Neuron structure, resting membrane potential (-70 mV) & Na+/K+ pump, action potential propagation, electrical vs chemical synapses, and central nervous system (brain regions).",
      htmlContent: `
        <h2>1. Learning Objectives & Rapid Neural Signalling</h2>
        <p>In the rationalized NCERT Class 11 syllabus, Neural Control focuses on neuron physiology, nerve impulse generation and conduction, synaptic transmission, and the structural-functional organization of the human brain (Forebrain, Midbrain, Hindbrain).</p>

        <h2>2. Nerve Impulse & Synaptic Transmission</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Resting, Depolarization & Repolarization Mechanics</span>
          <ul>
            <li><strong>Resting Potential (~ -70 mV):</strong> Axon membrane is more permeable to <span class="note-formula">K<sup>+</sup></span> and nearly impermeable to <span class="note-formula">Na<sup>+</sup></span> and negatively charged intracellular proteins. The <strong>Na<sup>+</sup>/K<sup>+</sup> ATPase pump</strong> actively exports <strong>3 Na<sup>+</sup> out for every 2 K<sup>+</sup> in</strong>.</li>
            <li><strong>Depolarization (Action Potential):</strong> Threshold stimulus opens voltage-gated <strong>Na<sup>+</sup> channels</strong> &rarr; rapid influx of Na<sup>+</sup> reverses polarity (inside becomes positive!).</li>
            <li><strong>Repolarization:</strong> Na<sup>+</sup> channels close and <strong>K<sup>+</sup> channels</strong> open &rarr; K<sup>+</sup> efflux restores negative resting potential.</li>
            <li><strong>Saltatory Conduction:</strong> In myelinated axons (Schwann cells), impulses jump between <strong>Nodes of Ranvier</strong> at very high speeds.</li>
          </ul>
        </div>

        <h2>3. Regions of the Human Brain</h2>
        <table>
          <thead>
            <tr>
              <th>Division</th>
              <th>Structures</th>
              <th>Major Functions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Forebrain</td>
              <td>Cerebrum, Thalamus, Hypothalamus</td>
              <td>Cerebral cortex (memory, speech, association areas), Limbic system (emotions, sexual behaviour), Thalamus (sensory/motor relay), <strong>Hypothalamus</strong> (thermoregulation, hunger, thirst, endocrine control!)</td>
            </tr>
            <tr>
              <td>Midbrain</td>
              <td>Corpora quadrigemina, Cerebral aqueduct</td>
              <td>Visual and auditory reflex coordination</td>
            </tr>
            <tr>
              <td>Hindbrain</td>
              <td>Pons, Cerebellum, Medulla oblongata</td>
              <td>Cerebellum (posture &amp; balance), Medulla (respiration, cardiovascular reflexes, gastric secretions)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Conceptual Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Chemical vs Electrical Synapses</span>
          <p><strong>Electrical synapses</strong> have membranes very close with gap junctions allowing direct current flow (faster, rare in humans). <strong>Chemical synapses</strong> have a fluid-filled synaptic cleft; arriving impulse opens presynaptic <strong>Ca<sup>2+</sup></strong> channels, triggering vesicle exocytosis of neurotransmitters (e.g., ACh) onto postsynaptic receptors (always unidirectional!).</p>
        </div>

        <h2>5. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Brain Stem</span>
          <p>The <strong>Brain Stem</strong> consists of <strong>Midbrain + Pons + Medulla oblongata</strong> (forming the connection between brain and spinal cord)—Cerebellum is NOT part of the brain stem!</p>
        </div>
      `,
      questions: [
        {
          text: "To maintain the resting membrane potential of a neuron, the sodium-potassium (Na+/K+) pump actively transports:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 Na+ outwards for 3 K+ into the cell" },
            { id: "b", text: "3 Na+ outwards for 2 K+ into the cell" },
            { id: "c", text: "3 Na+ into the cell for 2 K+ outwards" },
            { id: "d", text: "Equal numbers of Na+ and K+ passively" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "The Na+/K+ ATPase pump expels 3 Na+ ions out of the axoplasm for every 2 K+ ions pumped in per ATP hydrolyzed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which brain structures together constitute the Human Brain Stem?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Midbrain" },
            { id: "b", text: "Pons" },
            { id: "c", text: "Medulla oblongata" },
            { id: "d", text: "Cerebellum" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "The brain stem comprises the midbrain, pons, and medulla oblongata. The cerebellum is part of the hindbrain but is not included in the brain stem.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which part of the human forebrain contains the centres controlling body temperature, urge for eating, and drinking?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thalamus" },
            { id: "b", text: "Hypothalamus" },
            { id: "c", text: "Cerebellum" },
            { id: "d", text: "Corpora quadrigemina" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "The hypothalamus lies at the base of the thalamus and houses thermoregulation, hunger, and thirst centres, plus neurosecretory cells regulating the pituitary.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Depolarisation of an axonal membrane during an action potential is caused by rapid influx of K+ ions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Rapid influx of Na+ ions causes depolarisation; K+ efflux causes subsequent repolarisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Chemical Coordination and Integration",
      description:
        "Unit V, Ch. 19 — Human endocrine glands (Hypothalamus, Pituitary, Pineal, Thyroid, Parathyroid, Thymus, Adrenal, Pancreas, Gonads), hormone disorders, and intracellular vs membrane receptor mechanisms.",
      htmlContent: `
        <h2>1. Learning Objectives & Endocrine System</h2>
        <p>While nerves deliver rapid point-to-point signals, <strong>hormones</strong> (non-nutrient intercellular messengers secreted in trace amounts into blood) provide sustained whole-body metabolic and developmental coordination.</p>

        <h2>2. Human Endocrine Glands & Disorders Master Table</h2>
        <table>
          <thead>
            <tr>
              <th>Gland</th>
              <th>Key Hormones</th>
              <th>Primary Action &amp; Disorders</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Anterior Pituitary (Adenohypophysis)</td>
              <td>GH, PRL, TSH, ACTH, LH, FSH</td>
              <td>GH excess: Gigantism (child) / Acromegaly (adult); deficiency: Pituitary dwarfism</td>
            </tr>
            <tr>
              <td>Posterior Pituitary (stores Hypothalamic hormones)</td>
              <td>Oxytocin, ADH (Vasopressin)</td>
              <td>Oxytocin: uterine contraction &amp; milk ejection; ADH deficiency: <strong>Diabetes insipidus</strong> (watery urine, no glucose!)</td>
            </tr>
            <tr>
              <td>Pineal Gland</td>
              <td>Melatonin</td>
              <td>24-hour diurnal (sleep-wake) rhythm, pigmentation, menstrual cycle</td>
            </tr>
            <tr>
              <td>Thyroid &amp; Parathyroid</td>
              <td>T<sub>3</sub>, T<sub>4</sub>, TCT (Thyrocalcitonin); PTH</td>
              <td>BMR regulation; Iodine deficiency &rarr; Goitre/Cretinism; Hyperthyroidism &rarr; Exophthalmic goitre (Graves'). <strong>PTH raises blood Ca<sup>2+</sup></strong>, TCT lowers it!</td>
            </tr>
            <tr>
              <td>Adrenal Cortex &amp; Medulla</td>
              <td>Cortisol (zona fasciculata), Aldosterone (glomerulosa), Adrenaline</td>
              <td>Addison's disease (hyposecretion of cortex); Emergency fight-or-flight catecholamines</td>
            </tr>
            <tr>
              <td>Pancreas (Islets of Langerhans)</td>
              <td>Glucagon (<span class="note-formula">&alpha;</span>-cells), Insulin (<span class="note-formula">&beta;</span>-cells)</td>
              <td>Glucagon = hyperglycemic; Insulin = hypoglycemic (deficiency &rarr; <strong>Diabetes mellitus</strong>)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Mechanisms of Hormone Action</span>
          <ul>
            <li><strong>Membrane-Bound Receptors (Peptides, Proteins, Catecholamines):</strong> Hormone does NOT enter target cell; generates <strong>second messengers</strong> (<span class="note-formula">cAMP, IP<sub>3</sub>, Ca<sup>2+</sup></span>), e.g., FSH, Insulin, Epinephrine.</li>
            <li><strong>Intracellular / Nuclear Receptors (Steroids &amp; Iodothyronines):</strong> Lipid-soluble hormones enter cell and bind nuclear receptors to regulate gene expression directly (e.g., Cortisol, Estrogen, Testosterone, T<sub>3</sub>/T<sub>4</sub>).</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Calcium Homeostasis Pair</span>
          <p>Blood calcium (<span class="note-formula">Ca<sup>2+</sup></span>) is tightly regulated by an antagonistic pair: <strong>Parathyroid Hormone (PTH)</strong> is <em>hypercalcemic</em> (stimulates bone resorption, renal Ca<sup>2+</sup> reabsorption, and gut absorption), whereas <strong>Thyrocalcitonin (TCT)</strong> from thyroid parafollicular cells is <em>hypocalcemic</em>.</p>
        </div>

        <h2>4. NEET Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Non-Endocrine Tissues Secreting Hormones</span>
          <ul>
            <li>Heart atria: <strong>ANF</strong> (lowers BP); Kidney JGA: <strong>Erythropoietin</strong> (stimulates RBC formation); GI tract: <strong>Gastrin, Secretin, CCK, GIP</strong>.</li>
            <li><strong>Thymus</strong> degenerates in old age, leading to decreased thymosin and weakened immunity in the elderly!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which hormones act via intracellular/nuclear receptors to directly regulate gene expression rather than using second messengers like cAMP?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cortisol" },
            { id: "b", text: "Thyroxine (T4)" },
            { id: "c", text: "Testosterone" },
            { id: "d", text: "Follicle Stimulating Hormone (FSH)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Steroid hormones (cortisol, testosterone, estrogen, progesterone) and iodothyronines (thyroid hormones) cross the lipid bilayer to bind intracellular receptors. Peptide/glycoprotein hormones like FSH bind membrane receptors and generate second messengers (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Hyposecretion of ADH (Vasopressin) from the neurohypophysis leads to excessive loss of dilute water in urine without glycosuria. This condition is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Diabetes mellitus" },
            { id: "b", text: "Diabetes insipidus" },
            { id: "c", text: "Addison's disease" },
            { id: "d", text: "Acromegaly" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Impaired synthesis/release of ADH causes Diabetes insipidus (diuresis without elevated blood glucose), whereas insulin deficiency causes Diabetes mellitus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair of hormones exerts ANTAGONISTIC effects on blood calcium (Ca2+) levels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Insulin and Glucagon" },
            { id: "b", text: "Parathyroid hormone (PTH) and Thyrocalcitonin (TCT)" },
            { id: "c", text: "Adrenaline and Noradrenaline" },
            { id: "d", text: "LH and FSH" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "PTH raises blood Ca2+ (hypercalcemic), while TCT lowers blood Ca2+ (hypocalcemic). (Insulin/glucagon regulate blood glucose.)",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Oxytocin and Vasopressin are synthesized inside the posterior pituitary (neurohypophysis) itself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Both oxytocin and vasopressin are synthesized by neurosecretory cells of the HYPOTHALAMUS and merely transported axonally to the posterior pituitary for storage and release.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
