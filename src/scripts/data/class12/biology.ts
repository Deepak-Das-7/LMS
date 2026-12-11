import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_BIOLOGY: SeedSubjectSpec = {
  name: "Biology",
  description:
    "Rationalized NCERT Class 12 Biology (2026–27) — Reproduction, Mendelian & Molecular Genetics, Evolution, Human Health, Microbes, Biotechnology, and Ecology with diagrams/tables, NEET/board solved problems, and practice quizzes.",
  books: [
    {
      title: "Class 12 Biology — NCERT Concepts, Genetics, Biotech & Ecology Compendium",
      author: "EduPulse Biology Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete downloadable revision handbook covering all 13 rationalized NCERT Class 12 Biology chapters: angiosperm double fertilization, human gametogenesis, Mendelian ratios & pedigree, DNA replication/transcription/Lac Operon, Hardy-Weinberg, immunology, rDNA/PCR, and ecological pyramids.",
      fileName: "class12-biology-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit VI: Reproduction (Ch. 1 - 3)",
          lines: [
            "1. Flowering Plants: Microsporogenesis (tapetum nourishes pollen), 7-celled 8-nucleate embryo sac, double fertilization (syngamy + triple fusion -> 3n PEN), apomixis & polyembryony.",
            "2. Human Reproduction: Spermatogenesis (1 primary spermatocyte -> 4 sperm) vs Oogenesis (1 primary oocyte -> 1 ovum + polar bodies). Menstrual hormones (LH surge -> ovulation; corpus luteum -> progesterone).",
            "3. Reproductive Health: Contraceptives (barrier, Copper-T & LNG-20 IUDs, OCPs), MTP, ART (IVF-ET, ZIFT, GIFT, ICSI).",
          ],
        },
        {
          heading: "Unit VII: Genetics & Evolution (Ch. 4 - 6)",
          lines: [
            "4. Inheritance: Monohybrid 3:1 (1:2:1), Incomplete dominance 1:2:1, Dihybrid 9:3:3:1, Linkage/recombination (Morgan), Pleiotropy & Polygenic inheritance, Sex determination (XX-XY, ZZ-ZW, haplodiploidy), Pedigree disorders.",
            "5. Molecular Basis: DNA packaging (nucleosome = 200 bp + histone octamer), Hershey-Chase experiment, Meselson-Stahl semiconservative replication, Central Dogma, genetic code (61 sense + 3 stop), Lac Operon, HGP, DNA fingerprinting (VNTRs).",
            "6. Evolution: Miller-Urey, Homologous (divergent) vs Analogous (convergent), Hardy-Weinberg p^2 + 2pq + q^2 = 1.",
          ],
        },
        {
          heading: "Units VIII - X: Health, Microbes, Biotech & Ecology (Ch. 7 - 13)",
          lines: [
            "7-8. Health & Microbes: Malaria (Plasmodium sporozoite), Innate vs Acquired (B/T cells), IgA/IgE/IgG, ELISA for AIDS, Cancer contact inhibition. Bioactive microbes: Aspergillus niger, Trichoderma, Monascus purpureus, BOD & sewage treatment.",
            "9-10. Biotechnology: Restriction palindromes (EcoRI: 5'-GAATTC-3'), pBR322, Gel electrophoresis, PCR (Denaturation 94C, Annealing, Extension Taq), Bt cotton (Cry1Ac/Cry2Ab), RNAi, ADA gene therapy, Rosie.",
            "11-13. Ecology: Logistic growth dN/dt = rN((K-N)/K), Pyramid of energy ALWAYS upright, 10% Lindeman law, Species-Area log S = log C + Z log A, Evil Quartet, In-situ vs Ex-situ conservation.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Biology — Reproduction, Genetics & Evolution Unit Test",
      description:
        "Covers Chapters 1 to 6: Plant & Human Reproduction, Reproductive Health, Mendelian & Molecular Genetics, and Evolution.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Sexual Reproduction in Flowering Plants",
        "Human Reproduction",
        "Reproductive Health",
        "Principles of Inheritance and Variation",
        "Molecular Basis of Inheritance",
        "Evolution",
      ],
    },
    {
      title: "Class 12 Biology — Health, Biotechnology & Ecology Unit Test",
      description:
        "Covers Chapters 7 to 13: Human Health, Microbes, Biotechnology Principles & Applications, Populations, Ecosystem, and Biodiversity.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Human Health and Disease",
        "Microbes in Human Welfare",
        "Biotechnology: Principles and Processes",
        "Biotechnology and its Applications",
        "Organisms and Populations",
        "Ecosystem",
        "Biodiversity and Conservation",
      ],
    },
  ],
  chapters: [
    {
      title: "Sexual Reproduction in Flowering Plants",
      description:
        "NCERT Ch. 1 — Stamen & anther layers (tapetum), pollen grain, ovule & 7-celled 8-nucleate embryo sac, pollination & outbreeding devices, double fertilization, seed/fruit development, apomixis.",
      htmlContent: `
        <h2>1. Learning Objectives & Pre-Fertilisation Structures</h2>
        <p>Angiosperms achieve sexual reproduction through flowers, producing haploid male gametophytes (pollen grains) in anthers and female gametophytes (embryo sacs) inside ovules, uniting via the hallmark process of <strong>double fertilization</strong>.</p>
        <ul>
          <li>Identify anther wall layers and the nutritive role of polyploid <strong>tapetum</strong>.</li>
          <li>Trace monosporic embryo sac development (<strong>7-celled, 8-nucleate</strong> Polygonum type).</li>
          <li>Explain pollination adaptations, outbreeding devices, pollen-pistil interaction, and double fertilization.</li>
        </ul>

        <h2>2. Microsporogenesis, Megasporogenesis & Double Fertilization</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Structural & Developmental Facts</span>
          <ul>
            <li><strong>Anther Wall Layers (Outer to Inner):</strong> Epidermis, Endothecium (dehiscence), Middle layers, and <strong>Tapetum</strong> (dense cytoplasm, binucleate/polyploid; nourishes developing pollen and secretes <em>sporopollenin</em>).</li>
            <li><strong>Pollen Grain:</strong> Exine has resistant <strong>sporopollenin</strong> with germ pores; intine has cellulose + pectin. Shed at 2-celled (vegetative + generative) stage in ~60% angiosperms, 3-celled in 40%.</li>
            <li><strong>Embryo Sac (Female Gametophyte):</strong> 1 functional megaspore undergoes 3 mitotic divisions &rarr; <strong>8 nuclei in 7 cells</strong>: 1 egg + 2 synergids (with <em>filiform apparatus</em> guiding pollen tube) at micropylar end, 3 antipodals at chalazal end, and 1 central cell with 2 polar nuclei.</li>
            <li><strong>Double Fertilization:</strong> Male gamete 1 (<span class="note-formula">n</span>) + Egg (<span class="note-formula">n</span>) &rarr; <strong>Zygote (<span class="note-formula">2n</span>)</strong> [Syngamy]; Male gamete 2 (<span class="note-formula">n</span>) + 2 Polar nuclei (<span class="note-formula">n + n</span>) &rarr; <strong>Primary Endosperm Nucleus (PEN, <span class="note-formula">3n</span>)</strong> [Triple fusion].</li>
          </ul>
        </div>

        <h2>3. Outbreeding Devices, Seeds & Special Modes</h2>
        <table>
          <thead>
            <tr>
              <th>Term / Mechanism</th>
              <th>Biological Meaning</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Autogamy vs Geitonogamy vs Xenogamy</td>
              <td>Same flower vs different flower on same plant (genetically autogamy) vs different plant</td>
              <td>Viola/Oxalis/Commelina (chasmogamous + cleistogamous flowers)</td>
            </tr>
            <tr>
              <td>Outbreeding Devices</td>
              <td>Discourage self-pollination &amp; inbreeding depression</td>
              <td>Dichogamy, heterostyly, self-incompatibility, unisexuality (papaya)</td>
            </tr>
            <tr>
              <td>Albuminous vs Non-albuminous Seed</td>
              <td>Retains residual endosperm vs endosperm completely consumed</td>
              <td>Albuminous: Wheat, Maize, Castor; Non-albuminous: Pea, Groundnut</td>
            </tr>
            <tr>
              <td>True, False &amp; Parthenocarpic Fruits</td>
              <td>From ovary only vs thalamus involved vs without fertilization</td>
              <td>False: Apple, Strawberry, Cashew; Parthenocarpic: Banana</td>
            </tr>
            <tr>
              <td>Apomixis &amp; Polyembryony</td>
              <td>Seed formation without fertilization; multiple embryos per seed</td>
              <td>Asteraceae/grasses (apomixis); Citrus &amp; Mango (polyembryony)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board & NEET Conceptual Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Ploidy & Cell Count Calculations</span>
          <p><strong>Problem:</strong> A flowering plant has <span class="note-formula">2n = 24</span> chromosomes. Find the chromosome number in its: (a) Microspore mother cell, (b) Pollen grain, (c) Endosperm, and (d) Synergid. Also how many meiotic divisions produce 100 pollen grains?</p>
          <p><strong>Solution:</strong> (a) MMC = <span class="note-formula">2n = 24</span>; (b) Pollen = <span class="note-formula">n = 12</span>; (c) Endosperm = <span class="note-formula">3n = 36</span>; (d) Synergid = <span class="note-formula">n = 12</span>. Since 1 meiotic division yields 4 microspores (pollen grains), 100 pollen grains require <span class="note-formula">100 / 4 = 25</span> meiotic divisions (whereas 100 female eggs/seeds require 100 meioses because 3 megaspores degenerate!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Artificial Hybridization Steps</span>
          <p><strong>Problem:</strong> Why are <em>emasculation</em> and <em>bagging</em> performed in crop breeding, and when is emasculation skipped?</p>
          <p><strong>Solution:</strong> Emasculation (removing anthers before dehiscence) prevents self-pollination in bisexual flowers, while bagging protects the stigma from unwanted foreign pollen until controlled dusting. If the female parent bears <strong>unisexual (pistillate) flowers</strong>, emasculation is unnecessary—only bagging is done.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Endosperm Precedes Embryo</span>
          <p><strong>Problem:</strong> Why does Primary Endosperm Cell (PEC) divide immediately after triple fusion while the zygote rests briefly?</p>
          <p><strong>Solution:</strong> Early endosperm proliferation builds a guaranteed reserve of nutrition before the embryo begins active division and differentiation.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cleistogamy vs Geitonogamy</span>
          <p>Cleistogamous flowers (never open) assure 100% seed set even without pollinators, but show zero genetic variation. Geitonogamy is functionally cross-pollination (uses a vector) yet genetically identical to autogamy.</p>
        </div>
      `,
      questions: [
        {
          text: "A typical mature angiosperm embryo sac at the time of fertilization is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8-celled and 7-nucleate" },
            { id: "b", text: "7-celled and 8-nucleate" },
            { id: "c", text: "7-celled and 7-nucleate" },
            { id: "d", text: "8-celled and 8-nucleate" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "It has 3 antipodals, 2 synergids, 1 egg cell, and 1 large central cell containing 2 polar nuclei (total 7 cells, 8 nuclei).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a diploid angiosperm plant has 2n = 18 chromosomes, how many chromosomes will be present in its Primary Endosperm Nucleus (PEN)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "18" },
            { id: "c", text: "27" },
            { id: "d", text: "36" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Triple fusion unites one haploid male gamete (n = 9) with two haploid polar nuclei (9 + 9), making PEN triploid (3n = 27).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about angiosperm reproduction are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tapetum provides nourishment to developing microspores" },
            { id: "b", text: "Exine of pollen is made of sporopollenin, resistant to acids and high temperature" },
            { id: "c", text: "Filiform apparatus is located inside antipodal cells" },
            { id: "d", text: "In apple and strawberry, the thalamus contributes to fruit formation (false fruit)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The filiform apparatus is located in the SYNERGIDS at the micropylar end to guide the pollen tube, not in antipodals.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Emasculation is essential even when the female parent bears strictly unisexual pistillate flowers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unisexual female (pistillate) flowers have no stamens, so emasculation is not needed—only bagging is performed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Human Reproduction",
      description:
        "NCERT Ch. 2 — Male & female reproductive anatomy, spermatogenesis vs oogenesis, menstrual cycle & hormonal regulation, fertilization, cleavage, implantation, placenta, and parturition/lactation.",
      htmlContent: `
        <h2>1. Learning Objectives & Gametogenesis</h2>
        <p>Human reproduction relies on tightly synchronized hypothalamic-pituitary-gonadal hormone feedback loops that coordinate gamete formation, ovulation, uterine preparation, pregnancy, and childbirth.</p>
        <ul>
          <li>Identify roles of Sertoli cells, Leydig cells, accessory glands, and uterine/ovarian structures.</li>
          <li>Contrast <strong>Spermatogenesis</strong> (continuous from puberty) with <strong>Oogenesis</strong> (initiated in foetal life, arrested twice).</li>
          <li>Trace hormones across the 4 phases of the <strong>Menstrual Cycle</strong> and early embryonic development up to parturition.</li>
        </ul>

        <h2>2. Spermatogenesis vs Oogenesis & Hormonal Control</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Spermatogenesis</th>
              <th>Oogenesis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Site &amp; Onset</td>
              <td>Seminiferous tubules; starts at <strong>puberty</strong></td>
              <td>Ovary; starts during <strong>embryonic (foetal) stage</strong></td>
            </tr>
            <tr>
              <td>Meiotic Arrests</td>
              <td>Continuous without arrest</td>
              <td>Arrested at Prophase-I until puberty; Metaphase-II until fertilization!</td>
            </tr>
            <tr>
              <td>Yield per Primary Germ Cell</td>
              <td>1 primary spermatocyte (<span class="note-formula">2n</span>) &rarr; <strong>4 functional spermatozoa (<span class="note-formula">n</span>)</strong></td>
              <td>1 primary oocyte (<span class="note-formula">2n</span>) &rarr; <strong>1 ovum (<span class="note-formula">n</span>)</strong> + polar bodies</td>
            </tr>
            <tr>
              <td>Key Hormone Control</td>
              <td>GnRH &rarr; LH (Leydig cells &rarr; testosterone) &amp; FSH (Sertoli cells &rarr; spermiogenesis factors)</td>
              <td>FSH (follicular growth &amp; estrogen); <strong>LH surge</strong> (Day 14 ovulation); Corpus luteum &rarr; Progesterone</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Fertilization, Implantation & Placental Hormones</span>
          <ul>
            <li><strong>Fertilization Site:</strong> Ampullary region of the fallopian tube. Sperm acrosome releases enzymes (hyaluronidase) to penetrate <em>zona pellucida</em>, triggering cortical reaction that blocks polyspermy.</li>
            <li><strong>Cleavage &amp; Implantation:</strong> Zygote &rarr; Morula (8-16 blastomeres) &rarr; <strong>Blastocyst</strong> (outer <em>trophoblast</em> attaches to endometrium; inner cell mass forms embryo with stem cells).</li>
            <li><strong>Placental Endocrine Role:</strong> Secretes <strong>hCG, hPL, estrogens, and progestogens</strong> (plus <em>relaxin</em> from ovary in late pregnancy).</li>
            <li><strong>Parturition:</strong> Foetal ejection reflex signals maternal posterior pituitary to release <strong>oxytocin</strong>, driving stronger uterine contractions. First milk (<strong>colostrum</strong>) is rich in <strong>IgA antibodies</strong>.</li>
          </ul>
        </div>

        <h2>3. Solved Board & Conceptual Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Gamete & Meiosis Math</span>
          <p><strong>Problem:</strong> How many spermatozoa are produced from 50 primary spermatocytes and 50 secondary spermatocytes? How many ova come from 50 primary oocytes?</p>
          <p><strong>Solution:</strong> 1 primary spermatocyte &rarr; 4 sperm, so 50 give <strong>200</strong>. 1 secondary spermatocyte &rarr; 2 sperm, so 50 give <strong>100</strong>. 1 primary oocyte &rarr; 1 ovum, so 50 give <strong>50 ova</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Luteal Phase & Progesterone</span>
          <p><strong>Problem:</strong> What happens to the corpus luteum and progesterone levels if fertilization (a) occurs vs (b) does not occur?</p>
          <p><strong>Solution:</strong> (a) If fertilization occurs, embryonic <strong>hCG</strong> rescues the corpus luteum, sustaining high progesterone to maintain the secretory endometrium. (b) Without fertilization, the corpus luteum degenerates into <em>corpus albicans</em>, progesterone drops sharply, and the endometrium sheds as menstrual flow.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Scrotal Temperature</span>
          <p><strong>Problem:</strong> Why are human testes situated outside the abdominal cavity inside the scrotum?</p>
          <p><strong>Solution:</strong> Normal spermatogenesis requires a temperature <span class="note-formula">2&ndash;2.5&deg;C</span> lower than internal body temperature (<span class="note-formula">37&deg;C</span>), which the scrotum maintains.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Spermiogenesis vs Spermiation</span>
          <p><strong>Spermiogenesis</strong> is the transformation of round spermatids into motile spermatozoa; <strong>spermiation</strong> is the release of mature sperm heads from Sertoli cells into the seminiferous tubule lumen.</p>
        </div>
      `,
      questions: [
        {
          text: "Which pituitary hormone reaches a sharp peak ('surge') around Day 14 of a 28-day menstrual cycle to trigger ovulation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Progesterone" },
            { id: "b", text: "Luteinizing Hormone (LH)" },
            { id: "c", text: "Oxytocin" },
            { id: "d", text: "Prolactin" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rapid secretion of LH leading to its maximum level during mid-cycle (LH surge) induces rupture of the Graafian follicle and release of the secondary oocyte.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which hormones are produced ONLY during pregnancy in humans?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Human chorionic gonadotropin (hCG)" },
            { id: "b", text: "Human placental lactogen (hPL)" },
            { id: "c", text: "Relaxin" },
            { id: "d", text: "Follicle Stimulating Hormone (FSH)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "hCG, hPL (from placenta), and relaxin (from ovary) are produced exclusively during pregnancy, whereas FSH is secreted throughout reproductive life.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In humans, the second meiotic division of the secondary oocyte is completed:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Before birth in the foetal ovary" },
            { id: "b", text: "Just before ovulation inside the Graafian follicle" },
            { id: "c", text: "Only upon entry of the sperm into the cytoplasm of the secondary oocyte" },
            { id: "d", text: "During implantation of the blastocyst" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The secondary oocyte arrests at Metaphase-II and completes Meiosis-II only after sperm penetration triggers activation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Leydig (interstitial) cells synthesize and secrete testicular hormones called androgens (testosterone).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Leydig cells lie in the interstitial spaces outside seminiferous tubules and secrete testosterone under LH stimulation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Reproductive Health",
      description:
        "NCERT Ch. 3 — Population stabilization, contraceptive methods (natural, barriers, IUDs, pills, implants, sterilization), MTP, STIs, and Assisted Reproductive Technologies (IVF, ZIFT, GIFT, ICSI).",
      htmlContent: `
        <h2>1. Learning Objectives & Contraception</h2>
        <p>Reproductive health encompasses physical, emotional, behavioural, and social well-being. Evidence-based contraception, STI prevention, and assisted reproductive technologies empower healthy family planning and infertility treatment.</p>
        <ul>
          <li>Classify contraceptives and match each method (Copper-T, LNG-20, Saheli, Vasectomy) to its exact mechanism of action.</li>
          <li>State legal provisions and safe window for Medical Termination of Pregnancy (MTP) and risks of amniocentesis misuse.</li>
          <li>Select the appropriate Assisted Reproductive Technology (<strong>ZIFT, IUT, GIFT, ICSI, AI</strong>) for given infertility causes.</li>
        </ul>

        <h2>2. Contraceptives & Assisted Reproductive Technologies (ART)</h2>
        <table>
          <thead>
            <tr>
              <th>Category / Method</th>
              <th>Examples</th>
              <th>Mechanism of Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Natural Methods</td>
              <td>Periodic abstinence (Days 10–17), Coitus interruptus, Lactational amenorrhea (up to 6 months)</td>
              <td>Avoids sperm-ovum meeting without drugs/devices (high failure rate)</td>
            </tr>
            <tr>
              <td>Barrier Methods</td>
              <td>Condoms, Diaphragms, Cervical caps, Vaults</td>
              <td>Physical barrier; condoms also protect against STIs/HIV</td>
            </tr>
            <tr>
              <td>IUDs (Intra-Uterine Devices)</td>
              <td>Lippes loop (non-medicated)<br/>CuT, Cu7, Multiload 375 (Cu-releasing)<br/>Progestasert, LNG-20 (Hormone-releasing)</td>
              <td>Phagocytosis of sperm; Cu&sup2;&#8314; suppresses sperm motility &amp; fertilizing capacity; Hormone IUDs make uterus hostile &amp; cervix thick</td>
            </tr>
            <tr>
              <td>Oral Pills</td>
              <td>Progestogen / Estrogen-Progestogen pills; <strong>Saheli</strong> (once-a-week non-steroidal, CDRI Lucknow)</td>
              <td>Inhibit ovulation &amp; implantation; alter cervical mucus</td>
            </tr>
            <tr>
              <td>Surgical Sterilization</td>
              <td>Vasectomy (male) / Tubectomy (female)</td>
              <td>Blocks gamete transport; highly effective, poor reversibility</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">ART Decision Guide (Board Favourite!)</span>
          <ul>
            <li><strong>ZIFT (Zygote Intra-Fallopian Transfer):</strong> Zygote / early embryo (up to <strong>8 blastomeres</strong>) transferred into fallopian tube after IVF.</li>
            <li><strong>IUT (Intra-Uterine Transfer):</strong> Embryo with <strong>&gt; 8 blastomeres</strong> transferred directly into the uterus.</li>
            <li><strong>GIFT (Gamete Intra-Fallopian Transfer):</strong> Donor ovum transferred into the fallopian tube of a woman who cannot produce ova, but provides a suitable environment for fertilization &amp; development.</li>
            <li><strong>ICSI (Intra-Cytoplasmic Sperm Injection):</strong> Single sperm injected directly into ovum in lab (severe male infertility / very low sperm count).</li>
          </ul>
        </div>

        <h2>3. Solved Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Choosing the Right ART</span>
          <p><strong>Problem:</strong> A woman cannot produce viable ova, though her fallopian tubes and uterus are completely normal. Which ART technique is best suited?</p>
          <p><strong>Solution:</strong> <strong>GIFT (Gamete Intra-Fallopian Transfer)</strong>—an ovum from a healthy donor is transferred into her fallopian tube where natural fertilization occurs.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Why Copper IUDs Work</span>
          <p><strong>Problem:</strong> How does Multiload 375 prevent pregnancy?</p>
          <p><strong>Solution:</strong> It increases phagocytosis of sperms within the uterus, and the released <span class="note-formula">Cu&sup2;&#8314;</span> ions suppress sperm motility and fertilizing capacity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Amniocentesis Ethics</span>
          <p><strong>Problem:</strong> What is the intended medical purpose of amniocentesis, and why is it legally banned for sex determination?</p>
          <p><strong>Solution:</strong> It analyses foetal chromosomes in amniotic fluid to detect genetic disorders (e.g., Down syndrome, haemophilia, sickle-cell anaemia). Statutory ban prevents female foeticide.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">STI Curability Rule</span>
          <p>Bacterial STIs (gonorrhoea, syphilis, chlamydiasis) are curable if treated early, whereas <strong>Hepatitis-B, Genital herpes, and HIV/AIDS</strong> are viral STIs that are currently <strong>not completely curable</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which contraceptive method releases copper ions to suppress sperm motility and fertilizing capacity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "LNG-20" },
            { id: "b", text: "Multiload 375" },
            { id: "c", text: "Lippes loop" },
            { id: "d", text: "Saheli" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Multiload 375, CuT, and Cu7 are copper-releasing IUDs. LNG-20 is hormone-releasing, Lippes loop is non-medicated, and Saheli is a non-steroidal oral pill.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In IVF, an embryo with more than 8 blastomeres is transferred into the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fallopian tube (ZIFT)" },
            { id: "b", text: "Uterus (IUT)" },
            { id: "c", text: "Ovary (GIFT)" },
            { id: "d", text: "Cervix (AI)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Up to 8 blastomeres are transferred into the fallopian tube (ZIFT), whereas embryos with >8 blastomeres go directly into the uterus (IUT).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about STIs and contraceptives are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Saheli is a non-steroidal once-a-week contraceptive pill developed in India" },
            { id: "b", text: "Hepatitis-B and HIV can spread through infected needles and blood transfusion" },
            { id: "c", text: "Vasectomy stops testosterone production in males" },
            { id: "d", text: "Condoms provide protection against both unwanted pregnancy and STIs" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Vasectomy only ties/cuts the vas deferens to block sperm transport; Leydig cells still secrete testosterone normally into the bloodstream.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Lactational amenorrhea is effective as a natural contraceptive method for up to 6 months following parturition during intense breastfeeding.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "High prolactin during intense lactation suppresses GnRH/ovulation for up to about 6 months post-delivery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Principles of Inheritance and Variation",
      description:
        "NCERT Ch. 4 — Mendel's laws, test cross, incomplete dominance & codominance (ABO blood groups), chromosomal theory, Morgan's linkage, polygenic & pleiotropy, sex determination, and Mendelian & chromosomal disorders.",
      htmlContent: `
        <h2>1. Learning Objectives & Mendelian Genetics</h2>
        <p>Gregor Mendel uncovered the particulate laws of heredity using garden pea (<em>Pisum sativum</em>), while post-Mendelian discoveries—incomplete dominance, codominance, linkage, and pedigree analysis—expanded genetics to complex human traits and disorders.</p>
        <ul>
          <li>Predict monohybrid, dihybrid, and <strong>test cross</strong> ratios (<span class="note-formula">1:1</span> or <span class="note-formula">1:1:1:1</span>).</li>
          <li>Distinguish <strong>incomplete dominance</strong>, <strong>codominance / multiple alleles (ABO)</strong>, <strong>pleiotropy</strong>, and <strong>polygenic inheritance</strong>.</li>
          <li>Interpret pedigree symbols and classify <strong>Mendelian disorders</strong> (Haemophilia, Sickle-cell, Phenylketonuria, Thalassemia) vs <strong>Chromosomal disorders</strong> (Down, Klinefelter, Turner).</li>
        </ul>

        <h2>2. Mendelian & Post-Mendelian Patterns</h2>
        <table>
          <thead>
            <tr>
              <th>Inheritance Pattern</th>
              <th>F&#8322; Ratio / Mechanism</th>
              <th>Classic NCERT Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monohybrid Dominance</td>
              <td>Phenotype <span class="note-formula">3:1</span>; Genotype <span class="note-formula">1:2:1</span></td>
              <td>Pea height (TT &times; tt)</td>
            </tr>
            <tr>
              <td>Incomplete Dominance</td>
              <td>Phenotype = Genotype = <span class="note-formula">1:2:1</span></td>
              <td>Snapdragon (<em>Antirrhinum</em>) flower colour (Red &times; White &rarr; Pink)</td>
            </tr>
            <tr>
              <td>Codominance &amp; Multiple Alleles</td>
              <td>Both alleles express fully (<span class="note-formula">I^A, I^B</span>)</td>
              <td>Human ABO blood groups (4 phenotypes, 6 genotypes)</td>
            </tr>
            <tr>
              <td>Pleiotropy vs Polygenic</td>
              <td>1 gene &rarr; many traits vs many genes &rarr; 1 quantitative trait</td>
              <td>Pleiotropy: Phenylketonuria (PKU); Polygenic: Human skin colour, height</td>
            </tr>
            <tr>
              <td>Linkage &amp; Recombination (Morgan)</td>
              <td>Genes close on chromosome assort together (fewer recombinants)</td>
              <td><em>Drosophila</em> crosses; Sturtevant gene mapping (1% recomb. = 1 cM)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Genetic Disorders & Sex Determination</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Disorders & Sex-Determination Reference</span>
          <ul>
            <li><strong>Sex Determination:</strong> Humans/<em>Drosophila</em> = XX-XY (male heterogamety); Birds = ZZ-ZW (female heterogamety); Grasshopper = XX-XO; Honeybee = <strong>Haplodiploidy</strong> (females <span class="note-formula">2n=32</span>, drones <span class="note-formula">n=16</span> by parthenogenesis).</li>
            <li><strong>Haemophilia &amp; Colour Blindness:</strong> Sex-linked (X-linked) recessive; criss-cross inheritance from carrier mother to half her sons.</li>
            <li><strong>Sickle-Cell Anaemia:</strong> Autosomal recessive point mutation (<span class="note-formula">GAG &rarr; GUG</span> on <span class="note-formula">&beta;</span>-globin chain, replacing <strong>Glutamic acid</strong> with <strong>Valine</strong> at 6th position).</li>
            <li><strong>Thalassemia:</strong> Quantitative problem (too few globin chains synthesized; <span class="note-formula">&alpha;</span>-thalassemia on Chr 16, <span class="note-formula">&beta;</span>-thalassemia on Chr 11).</li>
            <li><strong>Chromosomal Aneuploidies:</strong> <strong>Down syndrome</strong> (Trisomy 21, 47 chr); <strong>Klinefelter</strong> (47, XXY — tall sterile male with gynaecomastia); <strong>Turner</strong> (45, XO — sterile female with rudimentary ovaries).</li>
          </ul>
        </div>

        <h2>4. Worked Genetics Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — ABO Blood Group Cross</span>
          <p><strong>Problem:</strong> A man with blood group A marries a woman with blood group B. Their first child has blood group O. What are the genotypes of the parents and possible blood groups of future children?</p>
          <p><strong>Solution:</strong> Child O (<span class="note-formula">ii</span>) must receive one <span class="note-formula">i</span> allele from each parent. Thus Father is <span class="note-formula">I^A i</span> and Mother is <span class="note-formula">I^B i</span>. Their children can have <strong>AB (<span class="note-formula">I^A I^B</span>), A (<span class="note-formula">I^A i</span>), B (<span class="note-formula">I^B i</span>), or O (<span class="note-formula">ii</span>)</strong>—all four blood groups!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Pedigree Analysis Rule</span>
          <p><strong>Problem:</strong> Two phenotypically normal parents have an affected daughter and a normal son. Is this trait autosomal recessive or X-linked recessive?</p>
          <p><strong>Solution:</strong> Skipping a generation (normal parents &rarr; affected child) proves the trait is <strong>recessive</strong>. If it were X-linked recessive, an affected daughter (<span class="note-formula">X^a X^a</span>) MUST inherit <span class="note-formula">X^a</span> from her father, making the father affected—contradicting the normal father! Thus it is <strong>autosomal recessive</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Gamete Types</span>
          <p><strong>Problem:</strong> How many genetically different gametes can an organism with genotype <span class="note-formula">AaBbCc</span> produce?</p>
          <p><strong>Solution:</strong> Number of gametes = <span class="note-formula">2^n</span> where <span class="note-formula">n</span> = heterozygous loci = 3 &rarr; <span class="note-formula">2&sup3; = 8</span> distinct gametes.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sickle-Cell vs Thalassemia</span>
          <p>Sickle-cell anaemia is a <strong>qualitative</strong> defect (incorrect amino acid in <span class="note-formula">&beta;</span>-globin), whereas Thalassemia is a <strong>quantitative</strong> defect (reduced synthesis of <span class="note-formula">&alpha;</span> or <span class="note-formula">&beta;</span> globin chains).</p>
        </div>
      `,
      questions: [
        {
          text: "In Snapdragon (Antirrhinum majus), a cross between true-breeding red (RR) and white (rr) flowered plants yields all pink F₁ plants. What is the phenotypic ratio in the F₂ generation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 : 1" },
            { id: "b", text: "1 : 2 : 1" },
            { id: "c", text: "2 : 1" },
            { id: "d", text: "9 : 3 : 3 : 1" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Incomplete dominance gives 1 Red (RR) : 2 Pink (Rr) : 1 White (rr) in F₂, matching the genotypic ratio.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In birds (ZW-ZZ sex determination), which parent produces two different kinds of gametes (heterogametic)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Male (ZZ)" },
            { id: "b", text: "Female (ZW)" },
            { id: "c", text: "Both male and female" },
            { id: "d", text: "Neither" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Birds exhibit female heterogamety: females produce Z and W eggs, while males (ZZ) produce only Z sperm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about human chromosomal and Mendelian disorders are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Down syndrome results from trisomy of chromosome 21 (47 chromosomes)" },
            { id: "b", text: "Klinefelter syndrome has karyotype 47, XXY" },
            { id: "c", text: "Turner syndrome has karyotype 45, XO" },
            { id: "d", text: "Sickle-cell anaemia is caused by replacement of Valine by Glutamic acid" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "In sickle-cell anaemia, Glutamic acid is replaced by Valine at the 6th position of β-globin (not the reverse). Options a, b, and c are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Morgan's Drosophila experiments, tightly linked genes on the same chromosome show very high recombination percentages (> 50%).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Tightly linked genes stay together during meiosis and show very LOW recombination (< 50%), whereas loosely linked or unlinked genes approach 50%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Molecular Basis of Inheritance",
      description:
        "NCERT Ch. 5 — DNA double helix & nucleosome packaging, Griffith/Avery/Hershey-Chase proofs, Meselson-Stahl replication, transcription & splicing, genetic code, Lac Operon, HGP, and DNA fingerprinting.",
      htmlContent: `
        <h2>1. Learning Objectives & DNA as Genetic Material</h2>
        <p>Decades of classic experiments proved DNA—not protein—is the universal hereditary molecule in nearly all organisms. Decoding how DNA replicates, transcribes into mRNA, translates into proteins, and regulates gene expression via operons underpins all modern molecular biology.</p>
        <ul>
          <li>Explain DNA packaging into <strong>nucleosomes</strong> and the experimental proofs by Griffith, Avery, and <strong>Hershey-Chase</strong>.</li>
          <li>Trace <strong>semiconservative DNA replication</strong> (leading vs lagging strand) and prokaryotic vs eukaryotic <strong>transcription</strong> (capping, tailing, splicing).</li>
          <li>Apply properties of the <strong>genetic code</strong>, explain <strong>Lac Operon</strong> negative regulation, and describe <strong>VNTR DNA fingerprinting</strong>.</li>
        </ul>

        <h2>2. Central Dogma, Replication & Transcription</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Molecular Mechanisms & Key Numbers</span>
          <ul>
            <li><strong>Human Diploid DNA:</strong> <span class="note-formula">6.6 &times; 10&#8313; bp</span> (~2.2 m long), packaged using positively charged <strong>histones (Lys, Arg)</strong> into nucleosomes (~200 bp around an octamer + H1).</li>
            <li><strong>Hershey-Chase (1952):</strong> Used radioactive <span class="note-formula">&sup3;&sup2;P</span> (labels DNA) and <span class="note-formula">&sup3;&#8309;S</span> (labels protein coat) in T2 bacteriophage &rarr; only <span class="note-formula">&sup3;&sup2;P</span> entered <em>E. coli</em>!</li>
            <li><strong>Meselson-Stahl (1958):</strong> Heavy <span class="note-formula">&sup1;&#8309;N</span> &rarr; <span class="note-formula">&sup1;&#8308;N</span> in CsCl gradient proved <strong>semiconservative</strong> replication (1st gen = 100% hybrid; 2nd gen = 50% hybrid, 50% light).</li>
            <li><strong>DNA Polymerase III:</strong> Polymerizes strictly in <span class="note-formula">5' &rarr; 3'</span> direction! Leading strand is continuous; lagging strand forms Okazaki fragments joined by <strong>DNA ligase</strong>.</li>
            <li><strong>Eukaryotic RNA Polymerases:</strong> Pol I &rarr; rRNAs (28S, 18S, 5.8S); <strong>Pol II &rarr; hnRNA/mRNA</strong>; Pol III &rarr; tRNA, 5srRNA, snRNAs. Post-transcriptional processing: 5' methyl-G capping, 3' poly-A tailing, and splicing out <strong>introns</strong>.</li>
          </ul>
        </div>

        <h2>3. Genetic Code, Lac Operon & DNA Fingerprinting</h2>
        <table>
          <thead>
            <tr>
              <th>Topic</th>
              <th>Key Mechanism / Rules</th>
              <th>Special Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Genetic Code (64 codons)</td>
              <td>Triplet, unambiguous, <strong>degenerate</strong>, universal, commaless</td>
              <td><strong>AUG</strong> = Start + Methionine; <strong>UAA, UAG, UGA</strong> = Stop codons (61 code amino acids)</td>
            </tr>
            <tr>
              <td>Lac Operon (Jacob &amp; Monod)</td>
              <td><span class="note-formula">i</span> (repressor) + <span class="note-formula">z</span> (<span class="note-formula">&beta;</span>-gal) + <span class="note-formula">y</span> (permease) + <span class="note-formula">a</span> (transacetylase)</td>
              <td>Inducer = <strong>Lactose / Allolactose</strong> binds repressor, turning operon ON (negative regulation)</td>
            </tr>
            <tr>
              <td>Human Genome Project (HGP)</td>
              <td>~3 &times; 10&#8313; bp; ~30,000 genes; <span class="note-formula">&lt;2%</span> codes for proteins</td>
              <td>Chr 1 has most genes (2968); Chr Y has fewest (231); BAC &amp; YAC vectors</td>
            </tr>
            <tr>
              <td>DNA Fingerprinting (Alec Jeffreys)</td>
              <td>Polymorphism in <strong>VNTRs</strong> (mini-satellites); Southern blotting</td>
              <td>Same in identical twins; used in forensics &amp; paternity testing</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Molecular Biology Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Chargaff's Rule & Transcription Sequence</span>
          <p><strong>Problem:</strong> A double-stranded DNA molecule has 22% Cytosine. Find the percentage of Adenine. Also write the mRNA sequence transcribed from template strand <span class="note-formula">3'-TACATGGCGACT-5'</span>.</p>
          <p><strong>Solution:</strong> By Chargaff's rule, <span class="note-formula">G = C = 22%</span> (total 44%). Remaining 56% is split equally: <span class="note-formula">A = T = 28%</span>. For transcription, mRNA is complementary and antiparallel to the <span class="note-formula">3'&rarr;5'</span> template: <strong><span class="note-formula">5'-AUGUACCGCUGA-3'</span></strong> (notice <span class="note-formula">AUG</span> start and <span class="note-formula">UGA</span> stop!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Meselson-Stahl Generations</span>
          <p><strong>Problem:</strong> Heavy <span class="note-formula">&sup1;&#8309;N</span> DNA of <em>E. coli</em> grows in <span class="note-formula">&sup1;&#8308;N</span> medium for 60 minutes (3 generations). What fraction of DNA molecules remain hybrid (<span class="note-formula">&sup1;&#8309;N/&sup1;&#8308;N</span>)?</p>
          <p><strong>Solution:</strong> After 3 generations, total DNA molecules = <span class="note-formula">2&sup3; = 8</span>. Always exactly <strong>2</strong> molecules remain hybrid (holding the original two <span class="note-formula">&sup1;&#8309;N</span> parental strands), while 6 are purely light. Hybrid fraction = <span class="note-formula">2/8 = 25%</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Lac Operon Mutation</span>
          <p><strong>Problem:</strong> What happens if the <span class="note-formula">y</span> gene (permease) is mutated in an <em>E. coli</em> Lac operon?</p>
          <p><strong>Solution:</strong> Without permease, lactose cannot enter the cell efficiently, so the operon fails to get induced and <span class="note-formula">&beta;</span>-galactosidase cannot be synthesized even when lactose is present outside.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Template vs Coding Strand</span>
          <p>The strand with polarity <span class="note-formula">3' &rarr; 5'</span> is the <strong>template strand</strong>. The <span class="note-formula">5' &rarr; 3'</span> strand—which does NOT get transcribed—is confusingly called the <strong>coding strand</strong> because its sequence matches the mRNA (with T instead of U)!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Molecular Basis of Inheritance — Replication & Lac Operon Quick Sheet",
          description: "High-yield revision sheet for Hershey-Chase, Chargaff, RNA Pol I/II/III, and Lac Operon.",
          htmlContent: `
            <h2>Chapter 5 Rapid Revision</h2>
            <ul>
              <li>Chargaff: <span class="note-formula">A = T, G = C</span> (for dsDNA only!)</li>
              <li>Transcription unit: Promoter (5' upstream of coding) &rarr; Structural gene &rarr; Terminator (3' downstream)</li>
              <li>Stop codons: <strong>UAA, UAG, UGA</strong> | Dual-role Start codon: <strong>AUG</strong></li>
              <li>Lac Operon: <span class="note-formula">z</span> = &beta;-galactosidase, <span class="note-formula">y</span> = permease, <span class="note-formula">a</span> = transacetylase</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which isotopes did Hershey and Chase use to prove conclusively that DNA is the genetic material of bacteriophage T2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "¹⁵N and ¹⁴N" },
            { id: "b", text: "³²P and ³⁵S" },
            { id: "c", text: "¹⁴C and ³H" },
            { id: "d", text: "³⁵P and ³²S" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Phosphorus is present in DNA (not proteins), so ³²P labelled DNA; sulfur is in protein cysteine/methionine (not DNA), so ³⁵S labelled the protein coat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the Lac Operon of E. coli, which molecule acts as the true inducer that binds to and inactivates the repressor protein?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Glucose" },
            { id: "b", text: "Allolactose / Lactose" },
            { id: "c", text: "Galactose" },
            { id: "d", text: "RNA polymerase" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Lactose (specifically its isomer allolactose) binds the repressor protein, preventing it from binding the operator and switching transcription ON.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about eukaryotic transcription and the genetic code are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "RNA Polymerase II transcribes hnRNA (precursor of mRNA)" },
            { id: "b", text: "Splicing removes exons and joins introns together" },
            { id: "c", text: "The genetic code is degenerate (multiple codons can specify one amino acid)" },
            { id: "d", text: "UAA, UAG, and UGA are stop (nonsense) codons" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Splicing removes INTRONS (non-coding) and joins EXONS (coding) together, so (b) is reversed. Options a, c, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: During DNA replication, DNA polymerase catalyzes polymerization only in the 5' → 3' direction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "DNA polymerases add dNTPs strictly to the free 3'-OH group, elongating new strands only in the 5' → 3' direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Evolution",
      description:
        "NCERT Ch. 6 — Origin of life (Oparin-Haldane, Miller-Urey), homologous vs analogous organs, adaptive radiation, Darwinian natural selection, Hardy-Weinberg equilibrium, and human evolution.",
      htmlContent: `
        <h2>1. Learning Objectives & Origin of Life</h2>
        <p>Evolution explains Earth's biodiversity through descent with modification. Integrating paleontology, comparative anatomy, population genetics (<strong>Hardy-Weinberg Principle</strong>), and hominin fossils builds a complete picture of life's history.</p>
        <ul>
          <li>Describe Oparin-Haldane chemical evolution and <strong>Miller-Urey's</strong> spark-discharge experiment (<span class="note-formula">CH&#8324;, H&#8322;, NH&#8323;, H&#8322;O</span> at 800&deg;C).</li>
          <li>Distinguish <strong>homologous organs</strong> (divergent evolution) from <strong>analogous organs</strong> (convergent evolution) and <strong>adaptive radiation</strong>.</li>
          <li>Solve allele and genotype frequency problems using the <strong>Hardy-Weinberg Equation</strong>.</li>
        </ul>

        <h2>2. Evidence, Natural Selection & Hardy-Weinberg</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Definition / Mechanism</th>
              <th>Classic NCERT Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Homologous Organs (Divergent)</td>
              <td>Same embryonic/structural origin, different functions</td>
              <td>Forelimbs of whale, bat, cheetah, human; Bougainvillea thorns &amp; Cucurbita tendrils</td>
            </tr>
            <tr>
              <td>Analogous Organs (Convergent)</td>
              <td>Different origin, similar function due to similar habitat</td>
              <td>Wings of butterfly &amp; bird; Eye of octopus &amp; mammal; Sweet potato (root) &amp; Potato (stem)</td>
            </tr>
            <tr>
              <td>Adaptive Radiation</td>
              <td>Diversification from a common ancestor into multiple niches in one geographical area</td>
              <td>Darwin's Finches (Galapagos); Australian Marsupials</td>
            </tr>
            <tr>
              <td>Industrial Melanism</td>
              <td>Directional natural selection favouring dark moths on soot-covered trees</td>
              <td><em>Biston betularia</em> (England, 1850 vs 1920)</td>
            </tr>
            <tr>
              <td>Hardy-Weinberg Equilibrium</td>
              <td><span class="note-formula">p + q = 1</span>; <span class="note-formula">p&sup2; + 2pq + q&sup2; = 1</span></td>
              <td>Disturbed by: Gene migration/flow, Genetic drift (Founder effect), Mutation, Recombination, Natural selection</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Types of Natural Selection & Human Evolution Timeline</span>
          <ul>
            <li><strong>Stabilising Selection:</strong> More individuals acquire mean character value (peak narrows).</li>
            <li><strong>Directional Selection:</strong> Peak shifts toward one extreme (e.g., antibiotic resistance, dark moths).</li>
            <li><strong>Disruptive Selection:</strong> Two peripheral peaks form at both extremes.</li>
            <li><strong>Human Evolution:</strong> <em>Dryopithecus</em> (ape-like) &amp; <em>Ramapithecus</em> (man-like, ~15 mya) &rarr; <em>Australopithecines</em> (~2 mya, East Africa) &rarr; <strong><em>Homo habilis</em></strong> (650–800 cc, tool maker, no meat) &rarr; <strong><em>Homo erectus</em></strong> (900 cc, ate meat, ~1.5 mya) &rarr; <strong>Neanderthal man</strong> (1400 cc, buried dead, hides) &rarr; <strong><em>Homo sapiens</em></strong> (~75,000–10,000 yrs ago).</li>
          </ul>
        </div>

        <h2>3. Worked Board & Competitive Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Hardy-Weinberg Calculation</span>
          <p><strong>Problem:</strong> In a population in Hardy-Weinberg equilibrium, 16% of individuals show a recessive phenotype (<span class="note-formula">aa</span>). Find the frequency of the dominant allele (<span class="note-formula">p</span>) and heterozygous carriers (<span class="note-formula">2pq</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">q&sup2; = 0.16 &rArr; q = &radic;0.16 = 0.4</span>. Thus <span class="note-formula">p = 1 - 0.4 = 0.6</span>. Heterozygous frequency <span class="note-formula">2pq = 2(0.6)(0.4) = 0.48 (48%)</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Miller-Urey Gases</span>
          <p><strong>Problem:</strong> Why was oxygen gas (<span class="note-formula">O&#8322;</span>) absent in S.L. Miller's 1953 simulation flask?</p>
          <p><strong>Solution:</strong> Early Earth had a <strong>reducing atmosphere</strong> (<span class="note-formula">CH&#8324;, H&#8322;, NH&#8323;, H&#8322;O</span>) with no free <span class="note-formula">O&#8322;</span>; free oxygen would have oxidized newly synthesized amino acids immediately.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Darwin vs Hugo de Vries</span>
          <p><strong>Problem:</strong> How did Hugo de Vries' mutation theory differ from Darwin's view of variations?</p>
          <p><strong>Solution:</strong> Darwin proposed evolution is gradual, driven by small, directional heritable variations, whereas de Vries proposed large, sudden, random, directionless <strong>mutations</strong> causing single-step speciation (<strong>saltation</strong>).</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Anthropogenic Evolution</span>
          <p>Excessive use of herbicides, pesticides, and antibiotics rapidly selects resistant strains in months/years—demonstrating that evolution is an ongoing, stochastic process driven by human selection pressures, not a goal-oriented plan.</p>
        </div>
      `,
      questions: [
        {
          text: "Flippers of penguins and dolphins are classic examples of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Homologous organs showing divergent evolution" },
            { id: "b", text: "Analogous organs showing convergent evolution" },
            { id: "c", text: "Vestigial organs" },
            { id: "d", text: "Atavism" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Penguins (birds) and dolphins (mammals) evolved flippers independently for swimming (similar function, different anatomical origin) — convergent evolution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a Hardy-Weinberg population, if the frequency of allele A is 0.7, what is the expected frequency of heterozygous Aa individuals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.49" },
            { id: "b", text: "0.09" },
            { id: "c", text: "0.42" },
            { id: "d", text: "0.21" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "p = 0.7 ⇒ q = 1 - 0.7 = 0.3. Heterozygote frequency = 2pq = 2 × 0.7 × 0.3 = 0.42.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factors can disturb Hardy-Weinberg genetic equilibrium in a population?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Genetic drift (including Founder effect)" },
            { id: "b", text: "Gene migration / gene flow" },
            { id: "c", text: "Natural selection" },
            { id: "d", text: "Random mating in a very large population without mutation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Random mating in an infinitely large population without mutation/selection/migration MAINTAINS Hardy-Weinberg equilibrium. Genetic drift, gene flow, and natural selection alter allele frequencies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the Miller-Urey experiment, amino acids were synthesized from CH₄, H₂, NH₃, and water vapour using electric discharges at 800°C.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "S.L. Miller simulated early Earth's reducing atmosphere and obtained amino acids like glycine, alanine, and aspartic acid.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Human Health and Disease",
      description:
        "NCERT Ch. 7 — Common infectious diseases (typhoid, pneumonia, malaria life cycle, amoebiasis, filariasis), innate & acquired immunity, B/T cells, antibodies, vaccination, allergy, AIDS (HIV replication), cancer, and drug abuse.",
      htmlContent: `
        <h2>1. Learning Objectives & Pathogens</h2>
        <p>Understanding pathogen life cycles and the human immune system explains why vaccines confer lifelong memory, why HIV dismantles immunity, and how normal cells transform into malignant tumours.</p>
        <ul>
          <li>Match bacterial, viral, protozoan, fungal, and helminthic diseases with causative agents, vectors, and diagnostic tests.</li>
          <li>Distinguish <strong>innate vs acquired immunity</strong>, <strong>humoral (B-cell) vs cell-mediated (T-cell)</strong> responses, and active vs passive immunization.</li>
          <li>Trace the retroviral replication cycle of <strong>HIV</strong> and distinguish benign vs malignant cancer tumours.</li>
        </ul>

        <h2>2. Infectious Diseases & Immunity Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Disease</th>
              <th>Causative Pathogen &amp; Vector</th>
              <th>Diagnostic / Key Symptoms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Typhoid</td>
              <td><em>Salmonella typhi</em> (contaminated food/water)</td>
              <td>High fever (39–40&deg;C), intestinal perforation; <strong>Widal Test</strong></td>
            </tr>
            <tr>
              <td>Pneumonia</td>
              <td><em>Streptococcus pneumoniae</em> / <em>Haemophilus influenzae</em></td>
              <td>Fluid-filled alveoli, bluish lips/nails in severe cases</td>
            </tr>
            <tr>
              <td>Malaria</td>
              <td><em>Plasmodium</em> (<em>P. falciparum</em> most malignant); Female <em>Anopheles</em></td>
              <td>Infective stage to human = <strong>Sporozoite</strong>; chills/fever from <strong>haemozoin</strong> upon RBC rupture</td>
            </tr>
            <tr>
              <td>Amoebiasis &amp; Filariasis</td>
              <td><em>Entamoeba histolytica</em> (housefly) / <em>Wuchereria bancrofti</em> (<em>Culex</em>)</td>
              <td>Amoebic dysentery / Elephantiasis (chronic lymphatic swelling)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Immunity, Antibodies, AIDS & Cancer</span>
          <ul>
            <li><strong>Innate Immunity (4 Barriers):</strong> Physical (skin, mucus), Physiological (stomach HCl, saliva lysozyme, tears), Cellular (PMNL-neutrophils, monocytes, NK cells), Cytokine (<strong>interferons</strong> protect neighbouring cells from viruses).</li>
            <li><strong>Antibody Structure (<span class="note-formula">H&#8322;L&#8322;</span>):</strong> 2 heavy + 2 light chains linked by disulphide bonds. <strong>IgA</strong> (colostrum), <strong>IgE</strong> (allergy/mast cell histamine), <strong>IgG</strong> (crosses placenta).</li>
            <li><strong>Active vs Passive Immunity:</strong> Active = host makes own antibodies (infection, vaccines); Passive = ready-made antibodies (colostrum IgA, anti-tetanus serum, snake antivenom).</li>
            <li><strong>AIDS (HIV Retrovirus):</strong> Enters macrophages &amp; <strong>Helper T-lymphocytes (<span class="note-formula">T_H</span>)</strong>; RNA &rarr; DNA via <strong>reverse transcriptase</strong>; progressive T-cell loss; diagnosed by <strong>ELISA</strong>.</li>
            <li><strong>Cancer:</strong> Loss of <strong>contact inhibition</strong>; metastasis (spread via blood/lymph to distant sites); oncogenes activated by physical/chemical carcinogens; treated by surgery, radiation, chemotherapy, and <span class="note-formula">&alpha;</span>-interferon immunotherapy.</li>
          </ul>
        </div>

        <h2>3. Solved Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Organ Transplant Rejection</span>
          <p><strong>Problem:</strong> Why must organ transplant recipients take immunosuppressants like cyclosporin A, and which immune response causes graft rejection?</p>
          <p><strong>Solution:</strong> <strong>Cell-mediated immunity (CMI)</strong> driven by T-lymphocytes distinguishes "self" from "non-self" and attacks mismatched donor tissues; immunosuppressants dampen T-cell rejection.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Allergy Mechanism & Drugs</span>
          <p><strong>Problem:</strong> Explain why antihistamines and adrenaline quickly relieve acute allergic symptoms.</p>
          <p><strong>Solution:</strong> Allergens trigger <strong>IgE</strong>-mediated degranulation of mast cells, releasing <strong>histamine and serotonin</strong> (vasodilation, bronchoconstriction). Antihistamines block histamine receptors, while adrenaline reverses bronchospasm and hypotension.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Plant Sources of Drugs</span>
          <p><strong>Problem:</strong> Match Opioids, Cannabinoids, and Coca alkaloids with their plant sources.</p>
          <p><strong>Solution:</strong> Opioids (morphine, heroin/smack) &rarr; <em>Papaver somniferum</em>; Cannabinoids &rarr; <em>Cannabis sativa</em>; Cocaine &rarr; <em>Erythroxylum coca</em>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Primary vs Secondary Lymphoid Organs</span>
          <p><strong>Primary lymphoid organs</strong> (Bone marrow &amp; Thymus) are where immature lymphocytes differentiate into antigen-sensitive cells; <strong>Secondary organs</strong> (Spleen, Lymph nodes, Tonsils, Peyer's patches, MALT) are where lymphocytes interact with antigens and proliferate.</p>
        </div>
      `,
      questions: [
        {
          text: "Which stage of Plasmodium is injected into the human bloodstream when an infected female Anopheles mosquito bites?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gametocyte" },
            { id: "b", text: "Sporozoite" },
            { id: "c", text: "Merozoite" },
            { id: "d", text: "Ookinete" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sporozoites stored in the mosquito's salivary glands enter human blood during a bite and travel to the liver.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of immunity is responsible for rejecting an incompatible kidney graft?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Humoral immunity (B-cells)" },
            { id: "b", text: "Cell-mediated immunity (T-cells)" },
            { id: "c", text: "Passive immunity" },
            { id: "d", text: "Physiological innate barrier" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "T-lymphocytes drive cell-mediated immunity (CMI), recognizing foreign MHC markers and mediating graft rejection.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements regarding AIDS, Cancer, and Immunity are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "HIV uses reverse transcriptase to synthesize viral DNA inside host cells" },
            { id: "b", text: "Normal cells show contact inhibition, whereas cancer cells lose this property" },
            { id: "c", text: "Colostrum provides active immunity to the newborn infant" },
            { id: "d", text: "IgE antibodies mediate allergic reactions via mast cells" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Colostrum transfers pre-formed maternal IgA antibodies to the infant, which is PASSIVE immunity (not active). Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Widal test is used to confirm Typhoid fever caused by Salmonella typhi.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Widal agglutination test detects antibodies against Salmonella typhi antigens in patient serum.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Microbes in Human Welfare",
      description:
        "NCERT Ch. 8 — Microbes in household products, industrial fermentations (antibiotics, organic acids, enzymes, bioactive cyclosporin A & statins), sewage treatment (primary vs secondary BOD reduction), biogas, biocontrol, and biofertilizers.",
      htmlContent: `
        <h2>1. Learning Objectives & Industrial Microbes</h2>
        <p>Far from being mere pathogens, bacteria, fungi, and viruses sustain human life—fermenting foods, synthesizing life-saving drugs (penicillin, cyclosporin A, statins), purifying municipal sewage, generating methane biogas, and replacing chemical pesticides.</p>
        <ul>
          <li>Match industrial organic acids, enzymes, and bioactive molecules with their exact microbial producers.</li>
          <li>Trace primary (physical) vs secondary (biological, <strong>BOD-reducing</strong>) sewage treatment and biogas production.</li>
          <li>Identify eco-friendly biocontrol agents (<em>Bt</em>, <em>Trichoderma</em>, Baculoviruses) and biofertilizers (<em>Rhizobium</em>, Mycorrhiza, Cyanobacteria).</li>
        </ul>

        <h2>2. High-Yield NCERT Microbial Products Table</h2>
        <table>
          <thead>
            <tr>
              <th>Product / Bioactive Molecule</th>
              <th>Microbial Source</th>
              <th>Type &amp; Medical / Industrial Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Citric acid</td>
              <td><em>Aspergillus niger</em></td>
              <td>Fungus; food &amp; beverage acidulant</td>
            </tr>
            <tr>
              <td>Acetic acid / Butyric acid / Lactic acid</td>
              <td><em>Acetobacter aceti</em> / <em>Clostridium butylicum</em> / <em>Lactobacillus</em></td>
              <td>Bacteria; vinegar, industrial acids, curd (enhances Vit B&#8321;&#8322;)</td>
            </tr>
            <tr>
              <td>Streptokinase ("Clot Buster")</td>
              <td><em>Streptococcus</em> (genetically modified)</td>
              <td>Dissolves blood clots in myocardial infarction patients</td>
            </tr>
            <tr>
              <td><strong>Cyclosporin A</strong></td>
              <td><em>Trichoderma polysporum</em> (fungus)</td>
              <td><strong>Immunosuppressive agent</strong> in organ transplant patients</td>
            </tr>
            <tr>
              <td><strong>Statins</strong></td>
              <td><em>Monascus purpureus</em> (yeast)</td>
              <td><strong>Blood-cholesterol lowering</strong> (competitive inhibitor of cholesterol synthesis enzyme)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Sewage Treatment, Biogas & Biofertilizers</span>
          <ul>
            <li><strong>Primary Sewage Treatment:</strong> Physical removal of floating debris (filtration) and grit/soil (sedimentation) &rarr; primary sludge + supernatant effluent.</li>
            <li><strong>Secondary (Biological) Treatment:</strong> Vigorous aeration grows aerobic <strong>flocs</strong> (bacteria + fungal filaments) that consume organic matter, sharply lowering <strong>BOD (Biochemical Oxygen Demand)</strong>. Settled activated sludge is partly recycled as inoculum and mostly pumped to anaerobic sludge digesters producing <strong>biogas (<span class="note-formula">CH&#8324;, H&#8322;S, CO&#8322;</span>)</strong>.</li>
            <li><strong>Biogas Methanogens:</strong> <em>Methanobacterium</em> inside cattle rumen &amp; gobar gas plants.</li>
            <li><strong>Biocontrol Agents:</strong> <em>Bacillus thuringiensis</em> (butterfly caterpillars), <em>Trichoderma</em> (root fungal pathogens), <strong>Nucleopolyhedrovirus (Baculovirus)</strong> (species-specific narrow-spectrum insecticidal).</li>
            <li><strong>Biofertilizers:</strong> Symbiotic N&#8322; fixer <em>Rhizobium</em>; free-living <em>Azospirillum/Azotobacter</em>; <strong>Mycorrhiza (<em>Glomus</em>)</strong> absorbs phosphorus and confers root pathogen/salinity tolerance; Cyanobacteria (<em>Anabaena, Nostoc, Oscillatoria</em>) in paddy fields.</li>
          </ul>
        </div>

        <h2>3. Solved Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — BOD and Water Pollution</span>
          <p><strong>Problem:</strong> Three water samples A, B, and C have BOD values of <span class="note-formula">20 mg/L</span>, <span class="note-formula">8 mg/L</span>, and <span class="note-formula">400 mg/L</span>. Which sample is most polluted?</p>
          <p><strong>Solution:</strong> Higher BOD indicates greater biodegradable organic waste requiring more dissolved oxygen for microbial breakdown. Thus <strong>Sample C (400 mg/L)</strong> is most polluted, and Sample B (8 mg/L) is cleanest.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Swiss Cheese & Roquefort Cheese</span>
          <p><strong>Problem:</strong> Name the microbes responsible for the large holes in Swiss cheese and the flavour of Roquefort cheese.</p>
          <p><strong>Solution:</strong> Swiss cheese holes are produced by large <span class="note-formula">CO&#8322;</span> bubbles from the bacterium <em>Propionibacterium sharmanii</em>; Roquefort cheese is ripened using a specific fungus.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Integrated Pest Management (IPM)</span>
          <p><strong>Problem:</strong> Why are Baculoviruses (<em>Nucleopolyhedrovirus</em>) ideal for ecologically sensitive IPM areas?</p>
          <p><strong>Solution:</strong> They are species-specific, narrow-spectrum viral insecticides that kill target insect pests with <strong>zero negative impact</strong> on plants, mammals, birds, fish, or non-target beneficial insects.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cyclosporin A vs Statins</span>
          <p>Students frequently swap these two! Remember: <em><strong>T</strong>richoderma</em> &rarr; <em><strong>T</strong>ransplant</em> immunosuppressant (Cyclosporin A); <em><strong>M</strong>onascus</em> &rarr; <strong>M</strong>etabolic cholesterol-lowering Statins.</p>
        </div>
      `,
      questions: [
        {
          text: "Which bioactive molecule is produced by the yeast Monascus purpureus and used to lower blood cholesterol?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cyclosporin A" },
            { id: "b", text: "Streptokinase" },
            { id: "c", text: "Statins" },
            { id: "d", text: "Penicillin" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Statins from Monascus purpureus act by competitively inhibiting the enzyme responsible for cholesterol synthesis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During secondary sewage treatment, what happens to the Biochemical Oxygen Demand (BOD) of the effluent in the aeration tank?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "BOD increases sharply" },
            { id: "b", text: "BOD decreases significantly as aerobic flocs digest organic matter" },
            { id: "c", text: "BOD remains constant" },
            { id: "d", text: "BOD rises because methane is released" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Aerobic microbes (flocs) consume the organic waste in the aeration tank, reducing the polluting potential and BOD dramatically.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following microbes serve as effective biofertilizers in agriculture?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rhizobium in root nodules of legumes" },
            { id: "b", text: "Glomus fungi forming mycorrhiza" },
            { id: "c", text: "Nostoc and Anabaena cyanobacteria in paddy fields" },
            { id: "d", text: "Salmonella typhi in cereal crops" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Rhizobium, Glomus (mycorrhiza), and cyanobacteria (Nostoc, Anabaena) enrich soil nutrients naturally. Salmonella typhi is a human pathogen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Streptokinase acts as a 'clot buster' for removing blood clots from blood vessels of myocardial infarction patients.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Streptokinase, obtained from Streptococcus and modified by genetic engineering, lyses clots in coronary vessels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biotechnology: Principles and Processes",
      description:
        "NCERT Ch. 9 — Recombinant DNA technology tools (restriction endonucleases, EcoRI palindrome, gel electrophoresis, cloning vectors pBR322, selectable markers), competent host, PCR steps, and stirred-tank bioreactors.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Tools of rDNA Technology</h2>
        <p>Genetic engineering alters an organism's phenotype by cutting DNA at exact palindromic sites, stitching foreign genes into plasmid vectors, amplifying copies via <strong>PCR</strong>, and scaling protein expression inside bioreactors.</p>
        <ul>
          <li>Explain restriction endonuclease naming, palindromic recognition sequences (e.g., <strong>EcoRI</strong>), and DNA separation on <strong>agarose gel electrophoresis</strong>.</li>
          <li>Trace features of cloning vector <strong>pBR322</strong> (ori, selectable markers <span class="note-formula">amp^R, tet^R</span>, insertional inactivation via <span class="note-formula">lacZ</span>).</li>
          <li>Describe the three thermal steps of <strong>Polymerase Chain Reaction (PCR)</strong> and downstream processing in bioreactors.</li>
        </ul>

        <h2>2. Molecular Scissors, Vectors & Gel Electrophoresis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">rDNA Toolkit & Mechanism</span>
          <ul>
            <li><strong>EcoRI Recognition Site:</strong> <span class="note-formula">5'-G|AATTC-3'</span> / <span class="note-formula">3'-CTTAA|G-5'</span> (cuts between G and A on both strands, leaving overhanging <strong>sticky ends</strong>).</li>
            <li><strong>Gel Electrophoresis:</strong> Negatively charged DNA migrates toward the <strong>anode (+)</strong> through agarose pores; <strong>smaller fragments travel farther</strong>. Stained with <strong>ethidium bromide</strong> and viewed under UV light as bright orange bands (elution).</li>
            <li><strong>Cloning Vector Features:</strong> (1) <strong>ori</strong> (origin of replication—also controls copy number), (2) <strong>Selectable marker</strong> (<em>amp^R, tet^R</em>, or chromogenic <em>lacZ</em> where recombinants stay <strong>white</strong> while non-recombinants turn <strong>blue</strong> with X-gal), (3) <strong>Unique cloning sites</strong>.</li>
            <li><strong>Host Competence &amp; Delivery:</strong> Divalent <span class="note-formula">Ca&sup2;&#8314;</span> + ice/42&deg;C heat shock (bacteria); Microinjection (animal cells); Biolistics/Gene gun with gold/tungsten particles (plant cells); Disarmed <em>Agrobacterium tumefaciens</em> Ti plasmid (dicot plants) &amp; disarmed retroviruses (animals).</li>
          </ul>
        </div>

        <h2>3. PCR & Bioreactors</h2>
        <table>
          <thead>
            <tr>
              <th>PCR Step</th>
              <th>Temperature</th>
              <th>Molecular Event</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Denaturation</td>
              <td><span class="note-formula">~94&deg;C</span></td>
              <td>Hydrogen bonds break; dsDNA separates into two single-stranded templates</td>
            </tr>
            <tr>
              <td>2. Annealing</td>
              <td><span class="note-formula">~50&ndash;60&deg;C</span></td>
              <td>Two synthetic oligonucleotide primers bind to complementary 3' ends</td>
            </tr>
            <tr>
              <td>3. Extension</td>
              <td><span class="note-formula">~72&deg;C</span></td>
              <td>Thermostable <strong><em>Taq</em> DNA polymerase</strong> (from <em>Thermus aquaticus</em>) synthesizes new DNA (<span class="note-formula">2^n</span> copies after <span class="note-formula">n</span> cycles!)</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Bioreactors (100–1000 L):</strong> Simple stirred-tank vs sparged stirred-tank provide controlled pH, temperature, foam control, and oxygen transfer before <strong>downstream processing</strong> (separation + purification + clinical trials).</p>

        <h2>4. Solved Board & Competitive Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Insertional Inactivation in pBR322</span>
          <p><strong>Problem:</strong> Foreign DNA is ligated into the <em>BamHI</em> site located inside the tetracycline resistance (<span class="note-formula">tet^R</span>) gene of pBR322. How do you distinguish recombinants from non-recombinants?</p>
          <p><strong>Solution:</strong> Plate transformants on <strong>ampicillin</strong> first—both recombinants and non-recombinants grow (eliminating untransformed cells). Then replica-plate onto <strong>tetracycline</strong>: non-recombinants grow on both, whereas <strong>recombinants die on tetracycline</strong> because their <span class="note-formula">tet^R</span> gene was insertionally inactivated!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — PCR Amplification Math</span>
          <p><strong>Problem:</strong> Starting with 1 double-stranded DNA molecule, how many copies exist after 10 PCR cycles? How many after 30 cycles?</p>
          <p><strong>Solution:</strong> Each cycle doubles DNA (<span class="note-formula">2^n</span>): after 10 cycles = <span class="note-formula">2&sup1;&#8304; = 1,024</span> copies; after 30 cycles = <span class="note-formula">2&sup3;&#8304; &approx; 1.07 billion</span> copies!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — DNA Extraction Enzymes</span>
          <p><strong>Problem:</strong> Which enzymes break open bacterial, plant, and fungal cells to release pure DNA, and how is DNA precipitated?</p>
          <p><strong>Solution:</strong> <strong>Lysozyme</strong> (bacteria), <strong>Cellulase</strong> (plants), <strong>Chitinase</strong> (fungi); RNase &amp; protease remove RNA/proteins; <strong>chilled ethanol</strong> precipitates pure DNA threads (spooling).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Same Restriction Enzyme Rule</span>
          <p>To create matching complementary sticky ends that DNA ligase can seal, both the vector DNA and foreign source DNA MUST be cut with the <strong>same restriction enzyme</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "During agarose gel electrophoresis, how are DNA fragments separated and toward which electrode do they migrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Toward the cathode; larger fragments move fastest" },
            { id: "b", text: "Toward the anode; smaller fragments move farthest" },
            { id: "c", text: "Toward the anode; larger fragments move farthest" },
            { id: "d", text: "Toward the cathode; smaller fragments stay near the wells" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "DNA is negatively charged (phosphate backbone) and moves toward the positive anode; agarose sieves smaller fragments farther than larger ones.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct sequence of thermal steps in one cycle of Polymerase Chain Reaction (PCR)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Annealing → Denaturation → Extension" },
            { id: "b", text: "Denaturation → Extension → Annealing" },
            { id: "c", text: "Denaturation → Annealing → Extension" },
            { id: "d", text: "Extension → Annealing → Denaturation" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "First DNA strands separate at ~94°C (Denaturation), primers bind at ~55°C (Annealing), and Taq polymerase extends at 72°C (Extension).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about recombinant DNA tools are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "EcoRI recognizes the palindromic sequence 5'-GAATTC-3'" },
            { id: "b", text: "Taq DNA polymerase remains active during high-temperature denaturation" },
            { id: "c", text: "Chilled ethanol is added to precipitate purified DNA out of solution" },
            { id: "d", text: "Recombinant colonies turn dark blue in the presence of X-gal when lacZ is inactivated" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Insertional inactivation of β-galactosidase (lacZ) prevents X-gal cleavage, so RECOMBINANT colonies remain WHITE while non-recombinants turn blue.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Chitinase is used to digest fungal cell walls when isolating DNA from fungi.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fungal cell walls are made of chitin, which is broken down by chitinase to release genomic DNA.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biotechnology and its Applications",
      description:
        "NCERT Ch. 10 — GM crops & Bt cotton (Cry1Ac/Cry2Ab), RNA interference (RNAi) pest resistance, recombinant human insulin (Humulin), ADA deficiency gene therapy, molecular diagnosis (PCR/ELISA), transgenic animals (Rosie), and biopiracy.",
      htmlContent: `
        <h2>1. Learning Objectives & Agricultural Biotech</h2>
        <p>Biotechnology transforms basic molecular biology into real-world medicine, agriculture, and diagnostics—from pest-resistant Bt cotton and Golden Rice to recombinant human insulin and gene therapy.</p>
        <ul>
          <li>Explain how inactive <strong>Bt protoxin</strong> activates only inside an insect's alkaline gut, and how <strong>RNAi</strong> protects tobacco roots from nematodes.</li>
          <li>Contrast Eli Lilly's recombinant <strong>Humulin</strong> (A &amp; B chains, no C-peptide) with native pro-insulin.</li>
          <li>Describe <strong>ADA gene therapy</strong>, early diagnosis via <strong>PCR/ELISA</strong>, transgenic cow <strong>Rosie</strong>, and <strong>biopiracy</strong> ethics.</li>
        </ul>

        <h2>2. Applications in Agriculture & Medicine</h2>
        <table>
          <thead>
            <tr>
              <th>Application</th>
              <th>Organism / Gene Used</th>
              <th>Exact Mechanism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bt Cotton (Bollworm resistance)</td>
              <td><em>Bacillus thuringiensis</em>: <strong><em>cryIAc</em> &amp; <em>cryIIAb</em></strong> (corn borer: <em>cryIAb</em>)</td>
              <td>Protoxin crystals dissolve &amp; activate in <strong>alkaline insect midgut pH</strong> &rarr; pores swell &amp; lyse epithelial cells</td>
            </tr>
            <tr>
              <td>Pest-Resistant Tobacco (RNAi)</td>
              <td>Nematode <em>Meloidegyne incognitia</em> via <em>Agrobacterium</em></td>
              <td>Produces sense + antisense RNA &rarr; dsRNA triggers <strong>RNA interference</strong> silencing nematode mRNA</td>
            </tr>
            <tr>
              <td>Recombinant Insulin (Humulin)</td>
              <td><em>E. coli</em> plasmids (Eli Lilly, 1983)</td>
              <td>Chains A &amp; B synthesized separately and linked by <strong>disulphide bonds</strong> (pro-insulin's <strong>C-peptide</strong> removed)</td>
            </tr>
            <tr>
              <td>Gene Therapy (1990)</td>
              <td>4-year-old girl with <strong>ADA deficiency</strong> (SCID)</td>
              <td>Retroviral vector delivers functional ADA cDNA into patient's lymphocytes (periodic infusions needed unless introduced at embryonic stage)</td>
            </tr>
            <tr>
              <td>Transgenic Cow "Rosie" (1997)</td>
              <td>Human <strong>&alpha;-lactalbumin</strong> gene</td>
              <td>Milk enriched to 2.4 g/L human protein, nutritionally balanced for human babies</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Molecular Diagnostics & Ethical Safeguards</span>
          <ul>
            <li><strong>PCR Diagnosis:</strong> Detects extremely low pathogen counts (HIV, mutations in suspected cancer patients) long before symptoms appear.</li>
            <li><strong>ELISA:</strong> Based on specific <strong>antigen-antibody</strong> interaction.</li>
            <li><strong>Autoradiography Probe:</strong> Single-stranded radioactive DNA/RNA probe hybridizes with normal gene; mutated gene fails to appear on photographic film!</li>
            <li><strong>GEAC (Genetic Engineering Approval Committee):</strong> Indian regulatory body assessing safety of GMOs.</li>
            <li><strong>Biopiracy:</strong> Unauthorized exploitation of bio-resources/traditional knowledge without compensation (e.g., 1997 US Basmati rice patent controversy; Neem &amp; Turmeric).</li>
          </ul>
        </div>

        <h2>3. Solved Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Why Bt Toxin Does Not Kill Bacillus</span>
          <p><strong>Problem:</strong> Why doesn't the Bt crystal toxin kill the <em>Bacillus thuringiensis</em> bacterium that produces it?</p>
          <p><strong>Solution:</strong> Inside the bacterium, the toxin exists as an <strong>inactive protoxin</strong>; it converts into active toxin only upon solubilization in the <strong>alkaline pH</strong> of the insect's gut.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Mature Insulin vs Pro-insulin</span>
          <p><strong>Problem:</strong> How does mature human insulin differ structurally from pro-insulin, and what challenge did Eli Lilly overcome?</p>
          <p><strong>Solution:</strong> Pro-insulin contains an extra <strong>C-peptide</strong> stretch alongside A and B chains, which is absent in mature insulin. Eli Lilly produced DNA sequences for A and B chains separately in <em>E. coli</em>, extracted them, and joined them via disulphide bridges.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Permanent Cure for ADA Deficiency</span>
          <p><strong>Problem:</strong> Why wasn't lymphocyte infusion a permanent cure for ADA deficiency, and how could a permanent cure be achieved?</p>
          <p><strong>Solution:</strong> Lymphocytes are not immortal, so the patient requires periodic infusions. Introducing the functional ADA gene into marrow cells at an <strong>early embryonic stage</strong> could provide a permanent cure.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cry Gene Matching</span>
          <p>Memorize the exact distinction: <strong><em>cryIAc</em> &amp; <em>cryIIAb</em></strong> control <strong>cotton bollworms</strong>, whereas <strong><em>cryIAb</em></strong> controls the <strong>corn borer</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which Bt toxin genes are introduced into cotton to specifically control cotton bollworms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "cryIAb only" },
            { id: "b", text: "cryIAc and cryIIAb" },
            { id: "c", text: "lacZ and ampR" },
            { id: "d", text: "nif and nod" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Proteins encoded by cryIAc and cryIIAb control cotton bollworms, whereas cryIAb controls the corn borer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the C-peptide absent in mature functional human insulin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is degraded inside E. coli only" },
            { id: "b", text: "It is removed during maturation of pro-insulin into active insulin" },
            { id: "c", text: "Insulin has only one polypeptide chain" },
            { id: "d", text: "C-peptide causes diabetes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Pro-insulin has A, B, and C polypeptides; during physiological maturation, the C-peptide is cleaved out leaving A and B joined by disulphide bonds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about medical and transgenic applications of biotechnology are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "RNA interference (RNAi) silences specific mRNA using complementary double-stranded RNA" },
            { id: "b", text: "Transgenic cow Rosie produced milk enriched with human alpha-lactalbumin" },
            { id: "c", text: "ELISA works on the principle of antigen-antibody interaction" },
            { id: "d", text: "The first clinical gene therapy in 1990 treated sickle-cell anaemia" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The first clinical gene therapy in 1990 was given to a 4-year-old girl with Adenosine Deaminase (ADA) deficiency, not sickle-cell anaemia.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Bt protoxin converts into its active toxic form inside the acidic environment of the insect's gut.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Bt protoxin requires the ALKALINE pH of the insect midgut to solubilize the crystals and become active.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Organisms and Populations",
      description:
        "NCERT Ch. 11 (Rationalized) — Population attributes (age pyramids), population growth models (exponential vs Verhulst-Pearl logistic), and population interactions (mutualism, competition, predation, parasitism, commensalism, amensalism).",
      htmlContent: `
        <h2>1. Learning Objectives & Population Dynamics</h2>
        <p>Population ecology analyses how birth rates, death rates, immigration, and emigration shape population size (<span class="note-formula">N</span>) under unlimited vs resource-limited conditions, and how species interact in communities.</p>
        <ul>
          <li>Interpret expanding, stable, and declining <strong>age pyramids</strong> and calculate population change <span class="note-formula">N_{t+1} = N_t + [(B + I) - (D + E)]</span>.</li>
          <li>Compare <strong>Exponential (J-shaped)</strong> and <strong>Verhulst-Pearl Logistic (S-shaped)</strong> growth equations and carrying capacity <span class="note-formula">K</span>.</li>
          <li>Classify all six major <strong>population interactions</strong> (<span class="note-formula">+, -, 0</span>) with classic ecological examples.</li>
        </ul>

        <h2>2. Population Growth Models</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Exponential vs Logistic Equations</span>
          <ul>
            <li><strong>Exponential Growth (Unlimited Resources):</strong> <span class="note-formula">dN/dt = (b - d)N = rN</span> &rArr; <span class="note-formula">N_t = N&#8320; e^(rt)</span> (J-shaped curve; <span class="note-formula">r</span> = intrinsic rate of natural increase).</li>
            <li><strong>Verhulst-Pearl Logistic Growth (Limited Resources):</strong> <span class="note-formula">dN/dt = rN [ (K - N) / K ]</span> (Sigmoid / S-shaped curve; <span class="note-formula">K</span> = carrying capacity). Growth is fastest when <span class="note-formula">N = K/2</span> and stops (<span class="note-formula">dN/dt = 0</span>) at <span class="note-formula">N = K</span>.</li>
          </ul>
        </div>

        <h2>3. Population Interactions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Interaction</th>
              <th>Species A, B</th>
              <th>Key NCERT Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mutualism</td>
              <td><span class="note-formula">+, +</span></td>
              <td>Lichens, Mycorrhiza, Fig tree &amp; Wasp, <em>Ophrys</em> orchid &amp; bumblebee (sexual deceit)</td>
            </tr>
            <tr>
              <td>Competition</td>
              <td><span class="note-formula">-, -</span></td>
              <td>Flamingoes &amp; fish (zooplankton); Abingdon tortoise &amp; goats; Connell's barnacles; Gause's Exclusion Principle; MacArthur's 5 warblers (<strong>resource partitioning</strong>)</td>
            </tr>
            <tr>
              <td>Predation</td>
              <td><span class="note-formula">+, -</span></td>
              <td>Prickly pear cactus &amp; moth; <em>Pisaster</em> starfish maintaining 10+ invertebrate species; Monarch butterfly &amp; <em>Calotropis</em> cardiac glycosides</td>
            </tr>
            <tr>
              <td>Parasitism</td>
              <td><span class="note-formula">+, -</span></td>
              <td><em>Cuscuta</em> on hedge plants; Liver fluke (2 hosts); Brood parasitism (Koel/Cuckoo laying eggs in Crow's nest)</td>
            </tr>
            <tr>
              <td>Commensalism</td>
              <td><span class="note-formula">+, 0</span></td>
              <td>Orchid on mango branch; Barnacles on whale; Cattle egret &amp; grazing cattle; Sea anemone &amp; clownfish</td>
            </tr>
            <tr>
              <td>Amensalism</td>
              <td><span class="note-formula">-, 0</span></td>
              <td><em>Penicillium</em> secreting penicillin killing surrounding bacteria</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Ecology Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Calculating Logistic Growth Rate</span>
          <p><strong>Problem:</strong> A pond supports carrying capacity <span class="note-formula">K = 500</span> fish with <span class="note-formula">r = 0.2</span> per month. What is the population growth rate <span class="note-formula">dN/dt</span> when <span class="note-formula">N = 250</span> vs <span class="note-formula">N = 450</span>?</p>
          <p><strong>Solution:</strong> At <span class="note-formula">N = 250</span> (<span class="note-formula">K/2</span>): <span class="note-formula">dN/dt = 0.2(250)(500-250)/500 = 25 fish/month</span> (maximum rate). At <span class="note-formula">N = 450</span>: <span class="note-formula">dN/dt = 0.2(450)(50/500) = 9 fish/month</span> (slowing near asymptote).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Birth Rate & Age Pyramids</span>
          <p><strong>Problem:</strong> If a pond had 20 lotus plants last year and 8 new plants are added by reproduction, calculate the birth rate. Also identify a pyramid with a narrow base and wide middle.</p>
          <p><strong>Solution:</strong> Birth rate = <span class="note-formula">8 / 20 = 0.4 offspring per lotus per year</span>. A narrow pre-reproductive base represents a <strong>declining</strong> population.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Resource Partitioning vs Exclusion</span>
          <p><strong>Problem:</strong> How did MacArthur show five closely related warbler species coexisting on the same tree without violating Gause's principle?</p>
          <p><strong>Solution:</strong> They avoided competition via <strong>resource partitioning</strong>—behavioural differences in foraging times and specific tree canopy zones.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Note on Rationalized NCERT</span>
          <p>In the rationalized Class 12 NCERT Biology textbook, the earlier "Organisms and its Environment" (abiotic factors/conformers/regulators) section was moved/trimmed, placing full focus on <strong>Populations</strong> (attributes, growth models, and species interactions).</p>
        </div>
      `,
      questions: [
        {
          text: "In the Verhulst-Pearl logistic growth equation dN/dt = rN[(K - N)/K], what does the term K represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Intrinsic rate of natural increase" },
            { id: "b", text: "Carrying capacity of the habitat" },
            { id: "c", text: "Mortality rate" },
            { id: "d", text: "Initial population density" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "K is the carrying capacity—the maximum population size that a given environment can sustainably support with its limited resources.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An orchid growing as an epiphyte on a mango tree branch without harming or benefiting the mango tree is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mutualism" },
            { id: "b", text: "Parasitism" },
            { id: "c", text: "Commensalism" },
            { id: "d", text: "Amensalism" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Commensalism (+, 0) benefits one species (orchid gains light/support) while the host (mango) is neither harmed nor helped.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about population interactions are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Brood parasitism is observed between koel (cuckoo) and crow" },
            { id: "b", text: "The Mediterranean orchid Ophrys achieves pollination via sexual deceit" },
            { id: "c", text: "In amensalism, one species is harmed and the other benefits" },
            { id: "d", text: "Predators act as conduits for energy transfer and keep prey populations in check" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "In amensalism (-, 0), one species is harmed while the other is UNAFFECTED (not benefited). Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When resources in a habitat are unlimited, a population exhibits a sigmoid (S-shaped) growth curve.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unlimited resources produce an exponential J-shaped growth curve; limited resources produce the sigmoid (S-shaped) logistic curve.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Ecosystem",
      description:
        "NCERT Ch. 12 (Rationalized) — Ecosystem structure, GPP & NPP productivity, decomposition steps (fragmentation, leaching, catabolism, humification, mineralization), 10% energy flow, and ecological pyramids.",
      htmlContent: `
        <h2>1. Learning Objectives & Productivity</h2>
        <p>An ecosystem functions through four interconnected pillars: <strong>productivity, decomposition, energy flow, and nutrient cycling</strong>. Solar energy enters via photosynthesis and flows unidirectionally through trophic levels with ~90% lost as heat at every step.</p>
        <ul>
          <li>Relate Gross Primary Productivity (<strong>GPP</strong>), Respiratory loss (<strong>R</strong>), and Net Primary Productivity (<strong>NPP</strong>).</li>
          <li>Sequence the five steps of <strong>decomposition</strong> and factors speeding/slowing detritus breakdown.</li>
          <li>Construct pyramids of number, biomass, and energy—explaining inverted marine biomass pyramids and why the <strong>pyramid of energy is ALWAYS upright</strong>.</li>
        </ul>

        <h2>2. Productivity, Decomposition & Energy Flow</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Ecosystem Equations & Steps</span>
          <ul>
            <li><strong>Primary Productivity:</strong> <span class="note-formula">NPP = GPP - R</span> (NPP is the biomass available to heterotrophs/decomposers; global ocean NPP is ~55 billion tons out of 170 billion tons total despite 70% surface area).</li>
            <li><strong>Five Steps of Decomposition:</strong>
              <ol>
                <li><strong>Fragmentation:</strong> Detritivores (earthworms) break detritus into smaller particles.</li>
                <li><strong>Leaching:</strong> Water-soluble inorganic nutrients seep down into soil horizons.</li>
                <li><strong>Catabolism:</strong> Bacterial &amp; fungal enzymes degrade detritus into simpler inorganic substances.</li>
                <li><strong>Humification:</strong> Dark, amorphous, nutrient-rich colloidal <strong>humus</strong> accumulates (resists microbial action).</li>
                <li><strong>Mineralization:</strong> Further slow degradation of humus releases inorganic minerals.</li>
              </ol>
            </li>
            <li><strong>Rates of Decomposition:</strong> Faster in <strong>warm, moist, aerobic</strong> soils with nitrogen/sugar-rich detritus; slower in cold, anaerobic conditions or lignin/chitin-rich litter.</li>
            <li><strong>Energy Capture &amp; 10% Law:</strong> Plants capture only <strong>2–10% of PAR</strong> (Photosynthetically Active Radiation, &lt;50% of incident sunlight). By Lindeman's <strong>10% Law</strong>, only ~10% of energy transfers to the next trophic level.</li>
          </ul>
        </div>

        <h2>3. Ecological Pyramids Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Pyramid Type</th>
              <th>Usual Shape</th>
              <th>Notable Exceptions / Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pyramid of Number</td>
              <td>Upright (grassland)</td>
              <td><strong>Inverted / Spindle-shaped</strong> for a single large tree supporting many insects and birds</td>
            </tr>
            <tr>
              <td>Pyramid of Biomass</td>
              <td>Upright (terrestrial)</td>
              <td><strong>Inverted in sea</strong>: tiny phytoplankton biomass supports much larger zooplankton/fish biomass due to rapid turnover</td>
            </tr>
            <tr>
              <td>Pyramid of Energy</td>
              <td><strong>ALWAYS Upright</strong></td>
              <td>Never inverted because heat is lost at every trophic step (2nd Law of Thermodynamics)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Ecology Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — 10% Energy Flow Calculation</span>
          <p><strong>Problem:</strong> If <span class="note-formula">20,000 J</span> of solar energy is incident on grass (and plants capture 1% of incident sunlight as NPP), how much energy reaches the peacock in: Grass &rarr; Grasshopper &rarr; Frog &rarr; Snake &rarr; Peacock?</p>
          <p><strong>Solution:</strong> Grass (T&#8321;) = <span class="note-formula">1% of 20,000 = 200 J</span>. Applying 10% law: Grasshopper (T&#8322;) = <span class="note-formula">20 J</span> &rarr; Frog (T&#8323;) = <span class="note-formula">2 J</span> &rarr; Snake (T&#8324;) = <span class="note-formula">0.2 J</span> &rarr; Peacock (T&#8325;) = <strong><span class="note-formula">0.02 J</span></strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Standing Crop vs Standing State</span>
          <p><strong>Problem:</strong> Differentiate between <em>standing crop</em> and <em>standing state</em>.</p>
          <p><strong>Solution:</strong> <strong>Standing crop</strong> is the mass of living material (biomass or number in unit area) at a trophic level at a given time; <strong>standing state</strong> is the amount of inorganic nutrients (C, N, P, Ca) present in the soil at a given time.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Detritus vs Grazing Food Chain</span>
          <p><strong>Problem:</strong> Which food chain channels the major fraction of energy flow in terrestrial ecosystems vs aquatic ecosystems?</p>
          <p><strong>Solution:</strong> In <strong>aquatic</strong> ecosystems, the Grazing Food Chain (GFC) is the major conduit; in <strong>terrestrial</strong> ecosystems, a much larger fraction flows through the Detritus Food Chain (DFC).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Limitations of Ecological Pyramids</span>
          <p>Pyramids ignore species belonging to multiple trophic levels simultaneously (e.g., sparrow eating seeds and insects), assume simple linear food chains rather than food webs, and exclude <strong>saprophytes (decomposers)</strong> altogether.</p>
        </div>
      `,
      questions: [
        {
          text: "Which ecological pyramid is ALWAYS upright in every natural ecosystem without any exception?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pyramid of numbers" },
            { id: "b", text: "Pyramid of biomass" },
            { id: "c", text: "Pyramid of energy" },
            { id: "d", text: "All three pyramids" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Energy is always lost as heat when transferring from one trophic level to the next, so the energy pyramid can never be inverted.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct relation between Gross Primary Productivity (GPP), Net Primary Productivity (NPP), and Respiration (R)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GPP = NPP - R" },
            { id: "b", text: "NPP = GPP - R" },
            { id: "c", text: "NPP = GPP + R" },
            { id: "d", text: "R = GPP + NPP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NPP is the remaining biomass energy left after producers meet their own respiratory losses: NPP = GPP - R.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe decomposition and inverted biomass pyramids?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Warm and moist environments favour rapid decomposition" },
            { id: "b", text: "Detritus rich in lignin and chitin decomposes very slowly" },
            { id: "c", text: "The pyramid of biomass in the sea is generally inverted" },
            { id: "d", text: "Humification converts humus rapidly into mineral ions" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Humification forms resistant humus; MINERALIZATION (not humification) slowly releases inorganic nutrients from humus.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Plants capture about 2–10% of Photosynthetically Active Radiation (PAR) to sustain the entire living world.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Of incident solar radiation, <50% is PAR, and plants capture only 2–10% of that PAR.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biodiversity and Conservation",
      description:
        "NCERT Ch. 13 (Rationalized) — Levels of biodiversity (genetic, species, ecological), latitudinal gradients, Alexander von Humboldt's Species-Area relationship, Rivet Popper hypothesis, Evil Quartet loss causes, and In-situ vs Ex-situ conservation.",
      htmlContent: `
        <h2>1. Learning Objectives & Biodiversity Patterns</h2>
        <p>Biodiversity spans genetic variation within a single species (<em>Rauwolfia vomitoria</em> reserpine) to global species richness (~1.7–1.8 million described; Robert May estimates ~7 million total). Conserving biodiversity protects ecosystem stability and human survival.</p>
        <ul>
          <li>Distinguish genetic, species, and ecological diversity and explain why tropical latitudes hold richer biodiversity.</li>
          <li>Apply Humboldt's <strong>Species-Area Relationship</strong> (<span class="note-formula">S = C A^Z</span>) and Paul Ehrlich's <strong>Rivet Popper Hypothesis</strong>.</li>
          <li>Analyze the <strong>Evil Quartet</strong> of biodiversity loss and contrast <strong>In-situ</strong> vs <strong>Ex-situ</strong> conservation strategies.</li>
        </ul>

        <h2>2. Species-Area Relationship & Evil Quartet</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Ecological Laws & Numbers</span>
          <ul>
            <li><strong>Latitudinal Gradient:</strong> Species diversity decreases from the equator toward the poles (Colombia ~1400 bird spp., India ~1200, New York 105, Greenland 56) due to: (i) longer uninterrupted evolutionary time, (ii) constant predictable tropical climate, and (iii) higher solar energy &amp; productivity.</li>
            <li><strong>Species-Area Relationship (Humboldt):</strong> <span class="note-formula">S = C A^Z</span> &rArr; <span class="note-formula">log S = log C + Z log A</span> (rectangular hyperbola on normal plot; straight line on log-log plot). Slope <span class="note-formula">Z = 0.1&ndash;0.2</span> for small regions, but rises steeply to <strong><span class="note-formula">0.6&ndash;1.2</span></strong> for entire continents (e.g., <span class="note-formula">1.15</span> for frugivorous birds/mammals in tropical forests).</li>
            <li><strong>Rivet Popper Hypothesis (Paul Ehrlich):</strong> Aeroplane = Ecosystem; Rivets = Species; Wing rivets = <strong>Keystone species</strong> whose loss threatens structural stability far more than seat rivets.</li>
            <li><strong>The Evil Quartet (Causes of Extinction):</strong> (1) <strong>Habitat loss &amp; fragmentation</strong> (most important; Amazon lungs shrinking), (2) <strong>Over-exploitation</strong> (Steller's sea cow, Passenger pigeon), (3) <strong>Alien species invasions</strong> (Nile perch in Lake Victoria wiping out 200 cichlid fish; Water hyacinth, <em>Lantana</em>, <em>Parthenium</em>, African catfish <em>Clarias gariepinus</em>), (4) <strong>Co-extinctions</strong> (host fish &amp; specific parasite; plant &amp; obligate pollinator).</li>
          </ul>
        </div>

        <h2>3. In-Situ vs Ex-Situ Conservation</h2>
        <table>
          <thead>
            <tr>
              <th>Strategy</th>
              <th>Approach</th>
              <th>Indian &amp; Global Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>In-situ</strong> (On-site)</td>
              <td>Protects the entire ecosystem &amp; habitat</td>
              <td><strong>Biodiversity Hotspots</strong> (34 global; 3 in India: <em>Western Ghats &amp; Sri Lanka, Indo-Burma, Himalaya</em>), Biosphere reserves (14), National parks (90), Wildlife sanctuaries (448), <strong>Sacred Groves</strong> (Khasi/Jaintia hills, Aravalli, Western Ghats)</td>
            </tr>
            <tr>
              <td><strong>Ex-situ</strong> (Off-site)</td>
              <td>Urgent rescue of threatened species outside natural habitat</td>
              <td>Zoological parks, Botanical gardens, Wildlife safari parks, <strong>Cryopreservation</strong> (liquid N&#8322; at <span class="note-formula">-196&deg;C</span> for gametes/pollen), Seed banks, Tissue culture</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Ecology Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Interpreting Z in Species-Area Law</span>
          <p><strong>Problem:</strong> Why does the regression coefficient <span class="note-formula">Z</span> jump from <span class="note-formula">0.15</span> in Britain's plants/birds to <span class="note-formula">1.15</span> across tropical forests of different continents?</p>
          <p><strong>Solution:</strong> Across small uniform regions, species accumulate slowly (<span class="note-formula">Z &approx; 0.1&ndash;0.2</span>). Across vast continental scales, distinct biogeographical regions and climates add new species much more steeply (<span class="note-formula">Z &approx; 0.6&ndash;1.2</span>).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Reasons for Conserving Biodiversity</span>
          <p><strong>Problem:</strong> Group the reasons to conserve biodiversity into Narrowly Utilitarian, Broadly Utilitarian, and Ethical arguments.</p>
          <p><strong>Solution:</strong> <strong>Narrowly utilitarian</strong> = direct economic goods (food, timber, >25% medicines, bioprospecting); <strong>Broadly utilitarian</strong> = ecosystem services (Amazon producing ~20% of Earth's O&#8322;, pollination, flood control, aesthetics); <strong>Ethical</strong> = every species has intrinsic moral worth.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Global Summits</span>
          <p><strong>Problem:</strong> Name the two landmark international biodiversity summits and where they were held.</p>
          <p><strong>Solution:</strong> The <strong>Earth Summit</strong> (Rio de Janeiro, <strong>1992</strong>) and the <strong>World Summit on Sustainable Development</strong> (Johannesburg, <strong>2002</strong>, pledging significant reduction in biodiversity loss by 2010).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Hotspots Cover &lt; 2% Land!</span>
          <p>Although all 34 global biodiversity hotspots together cover <strong>less than 2%</strong> of Earth's land area, strictly protecting them could cut ongoing mass extinctions by nearly <strong>30%</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "In Alexander von Humboldt's Species-Area equation log S = log C + Z log A, what is the typical value of slope Z when analysing very large areas like entire continents?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.01 to 0.05" },
            { id: "b", text: "0.1 to 0.2" },
            { id: "c", text: "0.6 to 1.2" },
            { id: "d", text: "2.5 to 4.0" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For small areas Z lies between 0.1 and 0.2, whereas across entire continents the curve is much steeper with Z = 0.6 to 1.2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is the single most important cause driving species extinction in the 'Evil Quartet'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Co-extinctions" },
            { id: "b", text: "Alien species invasions" },
            { id: "c", text: "Habitat loss and fragmentation" },
            { id: "d", text: "Over-exploitation" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Habitat loss and fragmentation (such as clearing tropical rainforests) is the primary driver of biodiversity extinction worldwide.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are examples of Ex-situ conservation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cryopreservation of gametes in liquid nitrogen" },
            { id: "b", text: "Seed banks and botanical gardens" },
            { id: "c", text: "Sacred groves in Meghalaya" },
            { id: "d", text: "Wildlife safari parks and zoological parks" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Sacred groves are In-situ (on-site) traditional conservation patches. Cryopreservation, seed banks, botanical gardens, and safari parks are Ex-situ.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The three biodiversity hotspots covering India's exceptionally high biodiversity regions are the Western Ghats & Sri Lanka, Indo-Burma, and Himalaya.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "India hosts parts of three globally recognized biodiversity hotspots: Western Ghats & Sri Lanka, Indo-Burma, and Himalaya.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
