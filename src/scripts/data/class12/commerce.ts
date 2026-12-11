import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_ACCOUNTANCY: SeedSubjectSpec = {
  name: "Accountancy",
  description:
    "NCERT Class 12 Accountancy (2026–27) — Complete mastery of Partnership Accounting (Fundamentals to Dissolution), Company Accounts (Share Capital & Debentures), Financial Statement Analysis (Schedule III), Accounting Ratios, and Cash Flow Statement (AS-3).",
  books: [
    {
      title: "Class 12 Accountancy — Partnership, Company Accounts & Ratios Formula Compendium",
      author: "EduPulse Commerce Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Complete downloadable PDF covering P&L Appropriation, Goodwill valuation formulas, Revaluation & Realisation entries, Share Forfeiture & Pro-rata, Debentures, Schedule III Balance Sheet, 15 Accounting Ratios, and AS-3 Cash Flow Statement.",
      fileName: "class12-accountancy-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Accounting for Partnership Firms (Ch. 1 - 6)",
          lines: [
            "1. Fundamentals: Without Partnership Deed -> Equal PSR, 6% p.a. on partner loan, NO IOC/IOD/Salary. IOC & Salary = appropriations (max up to available profit).",
            "   IOD shortcut: Regular monthly drawings -> Beginning: 6.5/12; Middle: 6/12; End: 5.5/12. Quarterly -> 7.5/12, 6/12, 4.5/12.",
            "2. Goodwill: Average Profit x YP; Super Profit = Avg Profit - Normal Profit (Cap Employed x NRR%); Capitalisation = (Avg Profit x 100/NRR) - Net Assets.",
            "3-5. Reconstitution: Sacrificing Ratio = Old - New; Gaining Ratio = New - Old. Hidden Goodwill = (New Partner Cap x Reciprocal Share) - Combined Adjusted Capitals.",
            "   Deceased Partner Profit Share: Based on last year's profit or turnover till date of death via P&L Suspense A/c.",
            "6. Dissolution: Realisation A/c closes all non-cash assets & external liabilities at book value; Partner Loan paid separately; Cash/Bank balances at zero.",
          ],
        },
        {
          heading: "Part B: Company Accounts & Financial Analysis (Ch. 7 - 12)",
          lines: [
            "7. Share Capital: Pro-rata allotment; Calls-in-Arrears; Forfeiture (Dr Share Capital with called-up value, Cr Share Forfeited with paid-up capital); Reissue discount <= forfeited amount; surplus -> Capital Reserve.",
            "8. Debentures: Issue at Par/Discount/Premium; Collateral Security; Loss on Issue written off in year 1 from Securities Premium -> Statement of P&L.",
            "9-10. Schedule III Balance Sheet & Comparative/Common-Size Statements (Balance Sheet base = Total Assets = 100%; P&L base = Revenue from Operations = 100%).",
            "11. Accounting Ratios: Current Ratio (2:1), Quick Ratio (1:1), Debt-Equity (<=2:1), Inventory Turnover, Trade Receivables Turnover, GP/NP/Operating/ROI Ratios.",
            "12. Cash Flow Statement (AS-3 Indirect): Operating (NP before Tax + Non-cash/Non-op + WC changes - Tax), Investing (Fixed Assets & Non-current Investments), Financing (Shares, Debentures, Dividends, Interest Paid).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Accountancy — Partnership Firms Unit Exam",
      description:
        "Comprehensive unit test covering Fundamentals, Goodwill Valuation, Change in PSR, Admission, Retirement/Death, and Dissolution (Chapters 1 to 6).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Accounting for Partnership Firms — Fundamentals",
        "Goodwill: Nature and Valuation",
        "Change in Profit-Sharing Ratio Among Existing Partners",
        "Admission of a Partner",
        "Retirement and Death of a Partner",
        "Dissolution of a Partnership Firm",
      ],
    },
    {
      title: "Class 12 Accountancy — Company Accounts & Financial Analysis Unit Exam",
      description:
        "Comprehensive unit test covering Share Capital, Debentures, Schedule III Financial Statements, Comparative/Common-Size Analysis, Ratios, and Cash Flow Statement (Chapters 7 to 12).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Accounting for Share Capital",
        "Issue of Debentures",
        "Financial Statements of a Company",
        "Analysis of Financial Statements",
        "Accounting Ratios",
        "Cash Flow Statement",
      ],
    },
  ],
  chapters: [
    {
      title: "Accounting for Partnership Firms — Fundamentals",
      description:
        "Ch. 1 — Partnership Deed & Indian Partnership Act 1932 rules, P&L Appropriation A/c, Fixed vs Fluctuating Capital, Interest on Drawings/Capital, Past Adjustments, and Guarantee of Profit.",
      htmlContent: `
        <h2>1. Partnership Act 1932 & Rules Without a Deed</h2>
        <p>Under Section 4 of the <strong>Indian Partnership Act, 1932</strong>, partnership is the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all (max <strong>50 partners</strong> per Companies Rules 2014).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Golden Rules in Absence of Partnership Deed</span>
          <ul>
            <li><strong>Profit-Sharing Ratio:</strong> Equal (1:1:1), irrespective of capital contributed.</li>
            <li><strong>Interest on Partner's Loan:</strong> <span class="note-formula">6% p.a.</span> (this is a <em>charge against profit</em>, payable even in loss!).</li>
            <li><strong>Interest on Capital (IOC), Salary, Commission:</strong> <strong>NOT allowed</strong>.</li>
            <li><strong>Interest on Drawings (IOD):</strong> <strong>NOT charged</strong>.</li>
          </ul>
        </div>

        <h2>2. Interest on Drawings (Average Period Method) & Capital Accounts</h2>
        <table>
          <thead><tr><th>Frequency of Uniform Drawings</th><th>Beginning of Period</th><th>Middle of Period</th><th>End of Period</th></tr></thead>
          <tbody>
            <tr><td>Monthly (12 months)</td><td>6.5 months</td><td>6 months</td><td>5.5 months</td></tr>
            <tr><td>Quarterly (4 quarters)</td><td>7.5 months</td><td>6 months</td><td>4.5 months</td></tr>
            <tr><td>Half-yearly (6 months only)</td><td>3.5 months</td><td>3 months</td><td>2.5 months</td></tr>
          </tbody>
        </table>
        <p><span class="note-formula">IOD = Total Drawings &times; (Rate / 100) &times; (Average Months / 12)</span></p>
        <ul>
          <li><strong>Fixed Capital Method:</strong> Two accounts per partner—<em>Capital A/c</em> (changes only on additional capital or permanent withdrawal) &amp; <em>Current A/c</em> (IOC, IOD, Salary, Drawings, Profit share).</li>
          <li><strong>Fluctuating Capital Method:</strong> Single <em>Capital A/c</em> absorbs everything; default if deed is silent.</li>
        </ul>

        <h2>3. Worked Numericals & Journal Entries</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Interest on Drawings & Guarantee of Profit</span>
          <p><strong>Problem:</strong> A and B share profits 3:2 with capitals ₹4,00,000 and ₹3,00,000. C is admitted for 1/5th share with minimum guaranteed profit ₹50,000 (deficiency borne by A &amp; B equally). Firm earns ₹2,00,000. Also, A withdrew ₹4,000 at the end of every month @ 10% p.a. IOD.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>A's IOD = <span class="note-formula">(4,000 &times; 12) &times; 10% &times; (5.5 / 12) = ₹2,200</span>.</li>
            <li>C's normal share from ₹2,00,000 = <span class="note-formula">1/5 &times; 2,00,000 = ₹40,000</span>. Deficiency = <span class="note-formula">50,000 - 40,000 = ₹10,000</span> (borne ₹5,000 each by A and B).</li>
            <li>Remaining ₹1,60,000 split 3:2 &rarr; A gets ₹96,000 &minus; ₹5,000 = <strong>₹91,000</strong>; B gets ₹64,000 &minus; ₹5,000 = <strong>₹59,000</strong>; C gets <strong>₹50,000</strong>.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Past Adjustment (Omission of IOC)</span>
          <p><strong>Problem:</strong> P &amp; Q (equal partners) had fixed capitals ₹2,00,000 &amp; ₹1,00,000. IOC @ 10% p.a. was omitted before distributing ₹90,000 profit.</p>
          <p><strong>Solution:</strong> Credit IOC: P ₹20,000, Q ₹10,000 (Total ₹30,000). Debit excess profit wrongly credited equally: P ₹15,000, Q ₹15,000. Net effect: <strong>Q's Current A/c Dr. ₹5,000 / To P's Current A/c ₹5,000</strong>.</p>
        </div>

        <h2>4. Common Exam Pitfalls</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Charge vs Appropriation</span>
          <p>Rent to partner and Interest on Partner's Loan are <strong>charges against profit</strong> (debited to P&amp;L A/c, NOT P&amp;L Appropriation A/c!). Deduct them from Net Profit before preparing P&amp;L Appropriation A/c. When total appropriations exceed available profit, distribute profit in the <strong>ratio of appropriations</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Partnership Accounting — Master Journal Entry Reference",
          description: "Quick reference of P&L Appropriation, IOC/IOD, Manager Commission, and Past Adjustment entries.",
          htmlContent: `
            <h2>Core Partnership Journal Entries</h2>
            <table>
              <thead><tr><th>Transaction</th><th>Journal Entry</th></tr></thead>
              <tbody>
                <tr><td>Interest on Partner's Loan</td><td>Interest on Partner's Loan A/c Dr. / To Partner's Loan A/c (closed to P&amp;L A/c)</td></tr>
                <tr><td>Interest on Capital (Fluctuating)</td><td>IOC A/c Dr. / To Partner's Capital A/c; then P&amp;L Appropriation A/c Dr. / To IOC A/c</td></tr>
                <tr><td>Interest on Drawings</td><td>Partner's Capital/Current A/c Dr. / To IOD A/c; then IOD A/c Dr. / To P&amp;L Appropriation A/c</td></tr>
                <tr><td>Transfer of Divisible Profit</td><td>P&amp;L Appropriation A/c Dr. / To Partners' Capital/Current A/c (in PSR)</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "In the absence of a Partnership Deed, what rate of interest is payable on a loan advanced by a partner to the firm?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "No interest is allowed" },
            { id: "b", text: "6% per annum (as a charge against profit)" },
            { id: "c", text: "10% per annum (only if there is profit)" },
            { id: "d", text: "12% per annum" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Section 13(d) of the Indian Partnership Act 1932 mandates 6% p.a. on partner's loan, payable even if the firm incurs losses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rohan withdraws ₹5,000 at the BEGINNING of every quarter throughout the year ended 31 March. If interest on drawings is 8% p.a., what is his total IOD?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹800" },
            { id: "b", text: "₹1,000" },
            { id: "c", text: "₹600" },
            { id: "d", text: "₹1,600" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Total Drawings = 5,000 x 4 = ₹20,000. Average period for beginning of each quarter = (12 + 3)/2 = 7.5 months. IOD = 20,000 x 8% x (7.5/12) = ₹1,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which items are treated as 'Charge against Profit' (debited to Profit & Loss A/c rather than P&L Appropriation A/c)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Interest on Partner's Loan" },
            { id: "b", text: "Rent payable to a partner for use of his building" },
            { id: "c", text: "Manager's commission on net profit" },
            { id: "d", text: "Partner's Salary as per the Partnership Deed" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Interest on partner's loan, rent to partner, and manager's commission are charges against profit; Partner's salary is an appropriation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the Fixed Capital Method, Interest on Capital and Drawings are recorded in the Partner's Current Account.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Fixed Capital A/c remains unchanged except for fresh capital introduced or permanent capital withdrawn; all routine adjustments pass through Current A/c.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Goodwill: Nature and Valuation",
      description:
        "Ch. 2 — Meaning & factors affecting goodwill, Purchased vs Self-generated goodwill (AS-26), Average Profit, Weighted Average, Super Profit, and Capitalisation Methods.",
      htmlContent: `
        <h2>1. Nature & Accounting Standard (AS-26)</h2>
        <p><strong>Goodwill</strong> is an intangible fixed asset representing the present value of a firm's anticipated excess future earnings over normal industry returns due to reputation, location, and customer loyalty.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">AS-26 Rule on Goodwill Recognition</span>
          <p>Only <strong>Purchased Goodwill</strong> (where monetary consideration is paid) is recorded in the books. <strong>Self-generated Goodwill</strong> is NEVER recorded as an asset in the Balance Sheet; at reconstitution it is adjusted through Partners' Capital Accounts.</p>
        </div>

        <h2>2. All Four Valuation Formulas</h2>
        <table>
          <thead><tr><th>Method</th><th>Exact Formula</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Average Profit Method</strong></td><td><span class="note-formula">Goodwill = Normalised Average Profit &times; Years' Purchase</span></td></tr>
            <tr><td><strong>2. Weighted Average Profit</strong></td><td>Used when profits show a clear rising/falling trend: <span class="note-formula">WAP = &Sigma;(Profit &times; Weight) / &Sigma;Weight</span>; <span class="note-formula">Goodwill = WAP &times; YP</span></td></tr>
            <tr><td><strong>3. Super Profit Method</strong></td><td><span class="note-formula">Normal Profit = Capital Employed &times; (NRR / 100)</span>; <span class="note-formula">Super Profit = Avg Profit &minus; Normal Profit</span>; <span class="note-formula">Goodwill = Super Profit &times; YP</span></td></tr>
            <tr><td><strong>4a. Capitalisation of Average Profit</strong></td><td><span class="note-formula">Goodwill = (Avg Profit &times; 100 / NRR) &minus; Net Tangible Assets (Capital Employed)</span></td></tr>
            <tr><td><strong>4b. Capitalisation of Super Profit</strong></td><td><span class="note-formula">Goodwill = Super Profit &times; (100 / NRR)</span> (Gives exact same answer as 4a!)</td></tr>
          </tbody>
        </table>

        <h2>3. Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Normalising Past Profits + Super Profit</span>
          <p><strong>Problem:</strong> Capital employed = ₹5,00,000; NRR = 10%. Past 3 years' profits: 2024: ₹70,000 (after abnormal loss by fire ₹10,000); 2025: ₹95,000 (includes lottery/speculative gain ₹15,000); 2026: ₹1,00,000 (closing stock overvalued by ₹10,000). Find Goodwill at 2 years' purchase of Super Profit.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Adjusted profits: 2024 = 70,000 + 10,000 = ₹80,000; 2025 = 95,000 &minus; 15,000 = ₹80,000; 2026 = 1,00,000 &minus; 10,000 = ₹90,000.</li>
            <li>Average Normal Profit = <span class="note-formula">(80,000 + 80,000 + 90,000) / 3 = ₹83,333.33</span>... wait let's check clean numbers: if 2026 = ₹1,10,000 &minus; 10,000 = ₹1,00,000? Let's stick to ₹83,333 or note: let's adjust 2026 to ₹1,00,000 &rarr; Avg = ₹2,50,000 / 3 = ₹83,333.33. Normal Profit = 5,00,000 &times; 10% = ₹50,000. Super Profit = ₹33,333.33 &rarr; Goodwill = <strong>₹66,667</strong>.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Capitalisation of Average Profit</span>
          <p><strong>Problem:</strong> Average Profit = ₹1,20,000; NRR = 12%; Total Assets = ₹11,00,000; Outside Liabilities = ₹3,00,000.</p>
          <p><strong>Solution:</strong> Capitalised Value = <span class="note-formula">1,20,000 &times; (100/12) = ₹10,00,000</span>. Net Assets = <span class="note-formula">11,00,000 &minus; 3,00,000 = ₹8,00,000</span>. Goodwill = <span class="note-formula">10,00,000 &minus; 8,00,000 = ₹2,00,000</span>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Capital Employed — Assets vs Liabilities Approach</span>
          <p>When computing Capital Employed from Assets side: <span class="note-formula">Total Assets (excluding Goodwill, Non-Trade Investments &amp; Fictitious Assets) &minus; Outside Liabilities</span>. Exclude Non-Trade Investments because their income is deducted from business profits!</p>
        </div>
      `,
      questions: [
        {
          text: "A firm earns an average profit of ₹90,000 with Capital Employed ₹6,00,000 and Normal Rate of Return 10%. What is Goodwill by Capitalisation of Super Profit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹30,000" },
            { id: "b", text: "₹3,00,000" },
            { id: "c", text: "₹9,00,000" },
            { id: "d", text: "₹60,000" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Normal Profit = 10% of 6,00,000 = ₹60,000. Super Profit = 90,000 - 60,000 = ₹30,000. Goodwill = 30,000 x (100/10) = ₹3,00,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which adjustments must be made to a past year's net profit to calculate Normal Business Profit for goodwill valuation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Add back abnormal losses (e.g., loss by fire or theft)" },
            { id: "b", text: "Deduct abnormal gains (e.g., profit on sale of fixed asset)" },
            { id: "c", text: "Deduct income from non-trade investments" },
            { id: "d", text: "Add back regular employee salaries" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Abnormal items and non-operating investment income are removed; regular business salaries remain deducted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under AS-26, self-generated goodwill can be recorded in the Balance Sheet whenever partners mutually agree on its value.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. AS-26 strictly prohibits recognizing self-generated goodwill in books; only purchased goodwill is recorded.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What happens if Closing Stock of year 2025 was overvalued by ₹20,000?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2025 profit decreases by ₹20,000 and 2026 profit increases by ₹20,000" },
            { id: "b", text: "Both 2025 and 2026 profits increase by ₹20,000" },
            { id: "c", text: "Only 2025 profit decreases; 2026 is unaffected" },
            { id: "d", text: "2025 profit increases by ₹20,000" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Overvalued closing stock inflated 2025 profit (so deduct ₹20,000) and became overvalued opening stock of 2026 (which depressed 2026 profit, so add ₹20,000 to 2026).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Change in Profit-Sharing Ratio Among Existing Partners",
      description:
        "Ch. 3 — Sacrificing & Gaining Ratio, Goodwill adjustment without raising Goodwill A/c, Accumulated Reserves/Losses (WCR & IFR), and Revaluation Account.",
      htmlContent: `
        <h2>1. Reconstitution Mechanics</h2>
        <p>When existing partners alter their profit-sharing ratio without admitting or retiring anyone, the old partnership ends and a new agreement begins requiring four adjustments:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sacrificing vs Gaining Ratio</span>
          <ul>
            <li><span class="note-formula">Sacrificing Share = Old Share &minus; New Share</span> (Positive &rArr; Sacrifice; Negative &rArr; Gain).</li>
            <li><strong>Goodwill Entry:</strong> <span class="note-formula">Gaining Partner's Capital A/c Dr. / To Sacrificing Partner's Capital A/c</span> (for share of firm's goodwill).</li>
          </ul>
        </div>

        <h2>2. Special Reserves: WCR & IFR Treatment</h2>
        <table>
          <thead><tr><th>Reserve</th><th>Case</th><th>Accounting Treatment</th></tr></thead>
          <tbody>
            <tr><td><strong>Workmen Compensation Reserve (WCR)</strong></td><td>No claim / Claim &lt; WCR / Claim &gt; WCR</td><td>Excess WCR distributed in <strong>Old PSR</strong>. If Claim &gt; WCR, excess debited to <strong>Revaluation A/c</strong>!</td></tr>
            <tr><td><strong>Investment Fluctuation Reserve (IFR)</strong></td><td>Market Value &lt; Book Value</td><td>Fall up to IFR absorbed by IFR; remaining IFR distributed in <strong>Old PSR</strong>. Fall &gt; IFR debited to <strong>Revaluation A/c</strong>.</td></tr>
            <tr><td><strong>General Reserve / P&amp;L Cr.</strong></td><td>Distributed vs Retained</td><td>If distributed: credit Old Partners in Old PSR. If <em>not to be disturbed</em>: pass single Gaining Dr. to Sacrificing Cr. entry on net accumulated effect!</td></tr>
          </tbody>
        </table>

        <h2>3. Worked Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — WCR & Single Adjustment Entry for Reserves</span>
          <p><strong>Problem:</strong> X and Y sharing 3:2 decide to share equally (1:1). Firm's Goodwill = ₹1,00,000; General Reserve (not to be distributed) = ₹40,000; Advertisement Suspense (Dr.) = ₹10,000. Pass single adjustment entry.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>X's Sacrifice = <span class="note-formula">3/5 &minus; 1/2 = +1/10</span> (Sacrifices); Y's Gain = <span class="note-formula">2/5 &minus; 1/2 = &minus;1/10</span> (Gains).</li>
            <li>Net effect = Goodwill ₹1,00,000 + General Reserve ₹40,000 &minus; Adv. Suspense ₹10,000 = <strong>₹1,30,000</strong>.</li>
            <li>Adjustment = <span class="note-formula">1/10 &times; 1,30,000 = ₹13,000</span> &rArr; <strong>Y's Capital A/c Dr. ₹13,000 / To X's Capital A/c ₹13,000</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A, B, and C share profits in 5:3:2. They decide to share profits equally (1:1:1). Which partner(s) gain or sacrifice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A sacrifices 5/30; B and C gain 1/30 and 4/30 respectively" },
            { id: "b", text: "A gains 5/30; B sacrifices 1/30" },
            { id: "c", text: "All three sacrifice equally" },
            { id: "d", text: "A sacrifices 2/10; B sacrifices 1/10" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A: 5/10 - 1/3 = 5/30 (Sacrifice); B: 3/10 - 1/3 = -1/30 (Gain); C: 2/10 - 1/3 = -4/30 (Gain).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Workmen Compensation Reserve in Balance Sheet is ₹40,000 and estimated liability for claim is ₹55,000. What is the correct accounting effect?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "WCR A/c is debited with ₹40,000" },
            { id: "b", text: "Revaluation A/c is debited with ₹15,000" },
            { id: "c", text: "Provision for Workmen Compensation Claim A/c is credited with ₹55,000" },
            { id: "d", text: "Partners' Capital A/cs are credited with ₹15,000" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "When claim exceeds WCR by ₹15,000, the shortfall is debited to Revaluation A/c (loss), and the full ₹55,000 liability is recorded.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Revaluation Account is a Nominal Account; credit balance indicates Revaluation Profit shared in Old PSR.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Increase in assets / decrease in liabilities is credited; decrease in assets / increase in liabilities is debited; net profit/loss goes to existing partners in Old PSR.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If partners decide NOT to alter Balance Sheet book values of assets & liabilities on change in PSR, how is Revaluation Profit ₹60,000 adjusted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Credited to all partners in Old PSR" },
            { id: "b", text: "Gaining Partner's Capital A/c Dr. to Sacrificing Partner's Capital A/c for their gained/sacrificed fraction of ₹60,000" },
            { id: "c", text: "Ignored completely" },
            { id: "d", text: "Credited to Revaluation Reserve" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Memorandum Revaluation profit is adjusted via a single Gaining-to-Sacrificing Capital A/c entry so book values remain unchanged.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Admission of a Partner",
      description:
        "Ch. 4 — New PSR & Sacrificing Ratio calculations, Treatment of Goodwill (Cash, Kind, Not brought, Hidden Goodwill), Revaluation, and Capital Adjustments.",
      htmlContent: `
        <h2>1. Two Rights of an Incoming Partner</h2>
        <p>Under Section 31 of the Indian Partnership Act, a new partner enters only with consent of all existing partners—bringing <strong>Capital</strong> (for right to share assets) and <strong>Premium for Goodwill</strong> (to compensate old partners for sacrificing future profit share).</p>

        <h2>2. All Goodwill Cases on Admission</h2>
        <table>
          <thead><tr><th>Situation</th><th>Journal Entry</th></tr></thead>
          <tbody>
            <tr><td>Existing Goodwill in Balance Sheet</td><td>Always write off first: <strong>Old Partners' Capital A/c Dr. (Old PSR) / To Goodwill A/c</strong></td></tr>
            <tr><td>New partner brings Goodwill in cash</td><td>Cash/Bank Dr. To Premium for Goodwill; then <strong>Premium for Goodwill Dr. To Sacrificing Partners' Capital A/c (Sacrificing Ratio)</strong></td></tr>
            <tr><td>New partner FAILS to bring Goodwill in cash</td><td><strong>New Partner's Current A/c Dr. / To Sacrificing Partners' Capital A/c</strong> (Current A/c preserves fixed capital!)</td></tr>
            <tr><td>Hidden Goodwill</td><td><span class="note-formula">Hidden Goodwill = (New Partner Capital &times; Reciprocal of New Share) &minus; Combined Adjusted Capitals of All Partners</span></td></tr>
          </tbody>
        </table>

        <h2>3. Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Hidden Goodwill</span>
          <p><strong>Problem:</strong> P and Q have capitals ₹1,50,000 and ₹1,00,000 (after all revaluation &amp; reserve adjustments). They admit R for 1/4th share who brings ₹1,20,000 as capital. Find Hidden Goodwill and pass adjustment entry.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Total Implied Capital of Firm = <span class="note-formula">1,20,000 &times; 4 = ₹4,80,000</span>.</li>
            <li>Actual Combined Capital = <span class="note-formula">1,50,000 + 1,00,000 + 1,20,000 = ₹3,70,000</span>.</li>
            <li>Firm's Hidden Goodwill = <span class="note-formula">4,80,000 &minus; 3,70,000 = ₹1,10,000</span>. R's Share = <span class="note-formula">1/4 &times; 1,10,000 = ₹27,500</span>.</li>
            <li>Entry: <strong>R's Current A/c Dr. ₹27,500 / To P's Capital A/c ₹13,750 / To Q's Capital A/c ₹13,750</strong> (assuming equal sacrifice).</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Capital Adjustment on New Partner's Capital</span>
          <p>If Z brings ₹80,000 for 1/5th share and old partners' capitals must match new PSR (say 2:2:1): Total Firm Capital = ₹80,000 &times; 5 = ₹4,00,000 &rarr; X &amp; Y must maintain ₹1,60,000 each (excess/deficit settled via Cash or Current A/c as instructed).</p>
        </div>
      `,
      questions: [
        {
          text: "X and Y share profits 3:2. They admit Z for 1/5th share which Z acquires equally from X and Y. What is the New PSR?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 : 3 : 2" },
            { id: "b", text: "2 : 2 : 1" },
            { id: "c", text: "3 : 2 : 1" },
            { id: "d", text: "11 : 7 : 4" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Z acquires 1/10 from X and 1/10 from Y. X = 3/5 - 1/10 = 5/10; Y = 2/5 - 1/10 = 3/10; Z = 2/10. Ratio = 5:3:2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a newly admitted partner brings ONLY a portion of their goodwill share in cash, how is the unpaid balance recorded?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debited to Goodwill A/c" },
            { id: "b", text: "Debited to New Partner's Current A/c and credited to Sacrificing Partners in Sacrificing Ratio" },
            { id: "c", text: "Ignored until dissolution" },
            { id: "d", text: "Debited to Revaluation A/c" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The cash portion passes via Premium for Goodwill A/c, while the unpaid shortfall is debited to the New Partner's Current A/c.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which items MUST be written off or distributed among Old Partners in Old PSR upon admission of a new partner?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Existing Goodwill appearing on the Assets side of the old Balance Sheet" },
            { id: "b", text: "General Reserve and accumulated Credit balance of P&L A/c" },
            { id: "c", text: "Deferred Revenue Expenditure / Advertisement Suspense A/c" },
            { id: "d", text: "Employees' Provident Fund (EPF)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "EPF is a statutory external liability to employees—NEVER distributed to partners! Goodwill, General Reserve, and Adv. Suspense are closed to old partners.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If a new partner brings Goodwill in cash and old partners withdraw it, cash balance decreases and Sacrificing Partners' Capital A/cs are debited.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Withdrawal entry is Sacrificing Partners' Capital A/c Dr. / To Cash/Bank A/c.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Retirement and Death of a Partner",
      description:
        "Ch. 5 — Gaining Ratio, Goodwill compensation, Settlement via Cash/Loan A/c (Sec 37), Capital Adjustment, and Deceased Partner's Profit Share & Executor's A/c.",
      htmlContent: `
        <h2>1. Core Mechanics on Retirement / Death</h2>
        <p>When a partner retires or passes away, continuing partners compensate the outgoing partner for their sacrificed share of Goodwill using the <strong>Gaining Ratio</strong>:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Formulas & Entries</span>
          <ul>
            <li><span class="note-formula">Gaining Ratio = New Share &minus; Old Share</span></li>
            <li><strong>Goodwill Entry:</strong> <span class="note-formula">Continuing (Gaining) Partners' Capital A/c Dr. (Gaining Ratio) / To Outgoing Partner's Capital A/c</span> (Watch out: if a continuing partner also sacrifices, credit them too!).</li>
            <li><strong>Section 37 Option (Unpaid Settlement):</strong> If outgoing partner's dues remain unpaid, they (or Executor) may choose <strong>6% p.a. interest</strong> OR proportionate share of profit earned using unpaid capital.</li>
          </ul>
        </div>

        <h2>2. Deceased Partner's Interim Profit Share</h2>
        <table>
          <thead><tr><th>Basis</th><th>Formula &amp; Journal Entry (if PSR of remaining partners unchanged)</th></tr></thead>
          <tbody>
            <tr><td><strong>Time Basis (Last Year Profit)</strong></td><td><span class="note-formula">Profit = Last Year Profit &times; (Months/Days alive &divide; 12 or 365) &times; Deceased Share</span></td></tr>
            <tr><td><strong>Turnover / Sales Basis</strong></td><td><span class="note-formula">Profit = (Last Year Profit / Last Year Sales) &times; Sales till Death &times; Deceased Share</span></td></tr>
            <tr><td><strong>Journal Entry</strong></td><td><em>Unchanged PSR:</em> <strong>P&amp;L Suspense A/c Dr. / To Deceased Partner's Capital A/c</strong><br><em>Changed PSR:</em> <strong>Gaining Partners' Capital A/c Dr. / To Deceased Partner's Capital A/c</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Worked Numerical</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Deceased Partner's Share of Profit & Goodwill</span>
          <p><strong>Problem:</strong> A, B, C share 2:2:1. C dies on 30 September 2026 (books close 31 March). Sales for 2025–26 = ₹10,00,000 with Profit = ₹1,50,000. Sales from 1 Apr to 30 Sep 2026 = ₹4,00,000. Firm's Goodwill = ₹2,00,000.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Profit Margin = <span class="note-formula">1,50,000 / 10,00,000 = 15%</span>. Estimated profit till death = <span class="note-formula">15% of 4,00,000 = ₹60,000</span>. C's 1/5th share = <strong>₹12,000</strong> (P&amp;L Suspense A/c Dr. ₹12,000 / To C's Capital A/c ₹12,000).</li>
            <li>C's Goodwill = <span class="note-formula">1/5 &times; 2,00,000 = ₹40,000</span> &rArr; A Dr. ₹20,000, B Dr. ₹20,000 / To C ₹40,000.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "R, S, and T share profits in 5:3:2. S retires and the new PSR between R and T is 3:2. What is the Gaining Ratio?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 2" },
            { id: "b", text: "3 : 2" },
            { id: "c", text: "1 : 1" },
            { id: "d", text: "5 : 2" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "R's Gain = 3/5 - 5/10 = 1/10; T's Gain = 2/5 - 2/10 = 2/10. Gaining Ratio = 1:2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which items are CREDITED to a Deceased Partner's Capital Account before transferring the balance to the Executor's Account?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Share of firm's Goodwill contributed by gaining partners" },
            { id: "b", text: "Interest on Capital and Share of Interim Profit up to date of death" },
            { id: "c", text: "Share of General Reserve and Revaluation Profit" },
            { id: "d", text: "Drawings made by the deceased partner up to date of death" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Goodwill, IOC, interim profit, reserves, and revaluation gain are credited; drawings and interest on drawings are debited.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If remaining partners change their profit-sharing ratio upon death of a partner, the deceased partner's interim profit share is adjusted through P&L Suspense A/c rather than Gaining Partners' Capital A/cs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Per CBSE guidelines, when remaining partners' PSR changes, interim profit is debited to Gaining Partners' Capital A/cs in Gaining Ratio!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Under Section 37 of the Indian Partnership Act 1932, if an outgoing partner's final balance is not settled immediately, what interest rate can they claim?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6% per annum (or proportionate profit share earned from the unpaid amount)" },
            { id: "b", text: "10% per annum fixed" },
            { id: "c", text: "12% per annum fixed" },
            { id: "d", text: "0% interest" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Section 37 entitles the outgoing partner/executor to either 6% p.a. interest or a proportionate profit share attributable to use of their capital.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Dissolution of a Partnership Firm",
      description:
        "Ch. 6 — Dissolution of Partnership vs Dissolution of Firm, Section 48 Settlement Order, Realisation Account, Unrecorded Assets/Liabilities, and Realisation Expenses.",
      htmlContent: `
        <h2>1. Section 48 Settlement Priority & Realisation Rules</h2>
        <p>In <strong>Dissolution of a Firm</strong> (Section 39), business closes down permanently, all assets are sold, and liabilities are paid off in strict Section 48 priority: (1) Realisation Expenses, (2) Outside Creditors/Third-party debts, (3) Partners' Loans, (4) Partners' Capitals, (5) Surplus in PSR.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Realisation Account</span>
          <ul>
            <li><strong>Step 1 (Close Assets at Book Value):</strong> Transfer all assets EXCEPT Cash/Bank, Fictitious Assets, Partner's Loan Dr., and Partner's Capital Dr. Provisions (Provision for Doubtful Debts, Dep. Reserve) go to Cr. side!</li>
            <li><strong>Step 2 (Close External Liabilities at Book Value):</strong> Creditors, Bills Payable, Bank Overdraft, Partner's Spouse Loan, EPF. (Partner's own Loan is NEVER transferred to Realisation A/c!).</li>
            <li><strong>Step 3 (Crucial Silence Rule):</strong> If an <em>intangible/tangible asset</em> has no realisation info, assume realised = <strong>NIL (₹0)</strong>. If an <em>external liability</em> has no payment info, it MUST be paid in <strong>FULL</strong>!</li>
            <li><strong>Step 4 (Creditor Takes Asset):</strong> If a creditor accepts an asset in full settlement, <strong>NO ENTRY</strong> is passed! If partial settlement, pass entry only for the net cash paid/received.</li>
          </ul>
        </div>

        <h2>2. Realisation Expenses Matrix</h2>
        <table>
          <thead><tr><th>Borne By</th><th>Paid By</th><th>Journal Entry</th></tr></thead>
          <tbody>
            <tr><td>Firm</td><td>Firm</td><td>Realisation A/c Dr. / To Cash/Bank A/c</td></tr>
            <tr><td>Firm</td><td>Partner</td><td>Realisation A/c Dr. / To Partner's Capital A/c</td></tr>
            <tr><td>Partner (Fixed Remuneration)</td><td>Partner</td><td><strong>No Entry</strong> (if paid privately by partner, unless agreed otherwise)</td></tr>
            <tr><td>Partner (Agreed to bear)</td><td>Firm</td><td><strong>Partner's Capital A/c Dr. / To Cash/Bank A/c</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Worked Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Creditor Taking Over Stock & Unrecorded Liability</span>
          <p><strong>Problem:</strong> Creditors = ₹80,000; Stock = ₹60,000 (already transferred to Realisation A/c). Creditors worth ₹50,000 take over entire Stock in full settlement of their claim; remaining creditors are paid at 10% discount. Also an unrecorded typewriter realised ₹4,000.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>₹50,000 creditors taking Stock in full settlement &rarr; <strong>No Entry</strong>.</li>
            <li>Remaining ₹30,000 creditors paid at 10% discount = ₹27,000 &rarr; <strong>Realisation A/c Dr. ₹27,000 / To Bank A/c ₹27,000</strong>.</li>
            <li>Unrecorded typewriter &rarr; <strong>Bank A/c Dr. ₹4,000 / To Realisation A/c ₹4,000</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "On dissolution of a firm, if there is no specific mention regarding payment of Trade Creditors appearing at ₹45,000 in the Balance Sheet, how are they treated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ignored and written off as profit" },
            { id: "b", text: "Paid in full (₹45,000) through Realisation A/c" },
            { id: "c", text: "Transferred directly to Partners' Capital A/cs" },
            { id: "d", text: "Paid at 50% only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "External liabilities transferred to Realisation A/c MUST be paid in full even if the question is silent; assets without info realise nil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which accounts are NEVER transferred to the Realisation Account upon dissolution of a firm?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cash and Bank balances" },
            { id: "b", text: "Loan given by a Partner to the firm" },
            { id: "c", text: "General Reserve and Accumulated P&L balance" },
            { id: "d", text: "Provision for Doubtful Debts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Provision for Doubtful Debts IS transferred to the Credit of Realisation A/c (opposite Debtors on Debit). Cash/Bank, Partner's Loan, and Reserves are never transferred to Realisation A/c.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Realisation expenses agreed to be borne by Partner A (₹6,000) but paid by the firm are debited to A's Capital Account and credited to Bank Account.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Because A personally owed the expense and the firm paid on his behalf, Realisation A/c is unaffected; A's Capital A/c is debited.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A creditor of ₹40,000 accepts Machinery (book value ₹50,000, already in Realisation A/c) in full settlement of his claim. What journal entry is passed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Realisation A/c Dr. ₹10,000 / To Creditors A/c" },
            { id: "b", text: "No Journal Entry is required" },
            { id: "c", text: "Creditors A/c Dr. ₹40,000 / To Machinery A/c" },
            { id: "d", text: "Bank A/c Dr. ₹10,000 / To Realisation A/c" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Both the asset and liability are already closed in Realisation A/c; exchanging one for the other in full settlement leaves net cash flow zero, so no entry is passed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Accounting for Share Capital",
      description:
        "Ch. 7 — Types of Share Capital, Issue at Par/Premium (Sec 52), Calls-in-Arrears/Advance (Table F), Pro-rata Allotment, Forfeiture & Reissue, and Capital Reserve.",
      htmlContent: `
        <h2>1. Share Capital Hierarchy & Section 52 (Securities Premium)</h2>
        <p><strong>Authorised &rarr; Issued &rarr; Subscribed</strong> (divided into <em>Subscribed &amp; Fully Paid</em> and <em>Subscribed but not Fully Paid</em> in Schedule III Note to Accounts). Under Section 53 of Companies Act 2013, shares CANNOT be issued at a discount (except Sweat Equity). Under <strong>Section 52(2)</strong>, Securities Premium can be used for: (1) Fully paid bonus shares, (2) Writing off preliminary expenses, (3) Writing off share/debenture issue commission/discount, (4) Premium on redemption of preference shares/debentures, (5) Buy-back of shares.</p>

        <h2>2. Forfeiture & Reissue Master Formula</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Forfeiture & Reissue</span>
          <ul>
            <li><strong>On Forfeiture:</strong> Debit <strong>Share Capital A/c</strong> ONLY with <em>Called-up Face Value</em>! Debit <strong>Securities Premium A/c</strong> ONLY if premium was called AND <strong>NOT received</strong>!</li>
            <li><strong>Credit Share Forfeited A/c:</strong> With actual capital money received (<em>excluding</em> Securities Premium already received).</li>
            <li><strong>Maximum Permissible Discount on Reissue:</strong> Cannot exceed the amount credited to <strong>Share Forfeited A/c</strong> on those reissued shares.</li>
            <li><strong>Transfer to Capital Reserve (ONLY for reissued shares!):</strong><br><span class="note-formula">Capital Reserve = [(Total Forfeited Amt / Total Forfeited Shares) &times; Reissued Shares] &minus; Discount on Reissue</span></li>
          </ul>
        </div>

        <h2>3. Worked Pro-rata & Forfeiture Numerical</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Pro-rata Allotment, Arrears, Forfeiture & Partial Reissue</span>
          <p><strong>Problem:</strong> X Ltd. invited applications for 50,000 shares of ₹10 each (₹3 App, ₹4 Allot incl. ₹2 premium, ₹5 First &amp; Final Call). Applications for 75,000 shares were allotted pro-rata (3:2). Mohan (applied 1,500 shares) failed to pay allotment &amp; call; his shares were forfeited, and 600 shares were reissued at ₹8 per share fully paid-up. Find Capital Reserve.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Mohan's Allotted shares = <span class="note-formula">1,500 &times; (2/3) = 1,000 shares</span>.</li>
            <li>Excess application money = <span class="note-formula">(1,500 &minus; 1,000) &times; 3 = ₹1,500</span>.</li>
            <li>Allotment due = <span class="note-formula">1,000 &times; 4 = ₹4,000</span> (₹2,000 capital + ₹2,000 premium). Adjusted ₹1,500 toward capital &rarr; Unpaid Allotment = ₹2,500 (incl. ₹2,000 unpaid premium!).</li>
            <li><strong>Forfeiture Entry (1,000 shares):</strong> Share Capital Dr. ₹10,000 (1,000&times;10), Securities Premium Dr. ₹2,000 / To Share Forfeited A/c <strong>₹4,500</strong> (1,500&times;3), To Calls-in-Arrears ₹7,500 (2,500 Allot + 5,000 Call).</li>
            <li><strong>Reissue (600 shares @ ₹8):</strong> Bank Dr. ₹4,800, Share Forfeited Dr. ₹1,200 (600&times;2) / To Share Capital ₹6,000.</li>
            <li><strong>Capital Reserve:</strong> Proportionate forfeited on 600 shares = <span class="note-formula">4,500 &times; (600/1,000) = ₹2,700</span>. Less Reissue Discount ₹1,200 = <strong>₹1,500</strong>! (Balance ₹1,800 stays in Share Forfeited A/c for remaining 400 un-reissued shares).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "On forfeiture of 500 shares of ₹10 each (₹8 called up, including ₹2 Securities Premium NOT received), what amount is debited to Share Capital A/c?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹5,000" },
            { id: "b", text: "₹3,000 (500 x ₹6 called-up face value)" },
            { id: "c", text: "₹4,000" },
            { id: "d", text: "₹1,000" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "If ₹8 called-up includes ₹2 premium, called-up face value is ₹6/share -> 500 x 6 = ₹3,000 debited to Share Capital; ₹1,000 debited to Securities Premium.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "400 shares of ₹10 each (₹7 paid-up) are forfeited and 300 of them are reissued at ₹8 per share fully paid-up. What amount is transferred to Capital Reserve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹2,200" },
            { id: "b", text: "₹1,500" },
            { id: "c", text: "₹2,100" },
            { id: "d", text: "₹1,200" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Forfeited amount on 300 reissued shares = 300 x 7 = ₹2,100. Discount on reissue = 300 x (10 - 8) = ₹600. Capital Reserve = 2,100 - 600 = ₹1,500.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Under Section 52(2) of the Companies Act, 2013, for which purposes can Securities Premium be legally utilized?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Issuing fully paid bonus shares to existing members" },
            { id: "b", text: "Writing off preliminary expenses of the company" },
            { id: "c", text: "Providing for premium payable on redemption of debentures" },
            { id: "d", text: "Paying annual cash dividends to equity shareholders" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Securities Premium CANNOT be used to distribute cash dividends; it is restricted to five capital purposes under Sec 52(2).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Per Table F of Companies Act 2013, the maximum interest rate on Calls-in-Arrears is 10% p.a. and on Calls-in-Advance is 12% p.a.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Table F prescribes 10% p.a. max on Calls-in-Arrears and 12% p.a. max on Calls-in-Advance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Issue of Debentures",
      description:
        "Ch. 8 — Debentures vs Shares, Issue for Cash & Consideration Other than Cash, Collateral Security, Six Cases of Issue & Redemption Terms, and Writing Off Loss on Issue.",
      htmlContent: `
        <h2>1. Six Issue & Redemption Scenarios</h2>
        <p>A <strong>Debenture</strong> is a written acknowledgment of debt bearing a fixed coupon rate (charge against profit). Unlike shares, debentures <strong>can be issued at a discount</strong>! Remember the golden rule of <em>Conservatism</em>: <strong>Anticipated loss on redemption (Premium on Redemption) is recorded at the time of issue itself</strong>.</p>
        <table>
          <thead><tr><th>Issue Term &rarr; Redemption Term</th><th>Special Accounts at Issue</th></tr></thead>
          <tbody>
            <tr><td>Issued at Par &rarr; Redeemable at Premium</td><td>Dr. <strong>Loss on Issue of Debentures</strong> | Cr. <strong>Premium on Redemption of Debentures</strong></td></tr>
            <tr><td>Issued at Discount &rarr; Redeemable at Premium</td><td>Combine Discount + Redemption Premium into single debit: <strong>Loss on Issue of Debentures A/c</strong></td></tr>
            <tr><td>Issued at Premium &rarr; Redeemable at Premium</td><td>Cr. <strong>Securities Premium</strong> (issue) AND simultaneously Dr. <strong>Loss on Issue</strong> / Cr. <strong>Premium on Redemption</strong></td></tr>
          </tbody>
        </table>

        <h2>2. Collateral Security & Writing Off Discount/Loss</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Mandatory Rules</span>
          <ul>
            <li><strong>Collateral Security (Secondary Security for Bank Loan):</strong> Method 1 = Note only in Balance Sheet; Method 2 = <strong>Debenture Suspense A/c Dr. / To % Debentures A/c</strong> (shown as deduction from Debentures in Notes to Accounts—zero net effect!).</li>
            <li><strong>Writing off Discount / Loss on Issue (in the VERY SAME YEAR of issue!):</strong> Order: (1) <strong>Securities Premium A/c</strong> first, then (2) <strong>Statement of Profit &amp; Loss (Finance Cost)</strong>.</li>
          </ul>
        </div>

        <h2>3. Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Consideration Other Than Cash</span>
          <p><strong>Problem:</strong> A Ltd. took over Assets ₹9,50,000 and Liabilities ₹1,50,000 of B Ltd. for purchase consideration ₹8,80,000, paid by issuing 9% Debentures of ₹100 each at 10% premium.</p>
          <p><strong>Solution:</strong> Net Assets = 9,50,000 &minus; 1,50,000 = ₹8,00,000. Since Consideration (₹8,80,000) &gt; Net Assets, difference = <strong>Goodwill ₹80,000</strong>. Number of Debentures = <span class="note-formula">8,80,000 / 110 = 8,000 debentures</span> (₹8,00,000 Face Value + ₹80,000 Securities Premium).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Discount + Premium on Redemption Write-Off</span>
          <p>Issued 5,000, 10% Debentures of ₹100 each at 5% discount, redeemable at 10% premium. Existing Securities Premium = ₹30,000. Total Loss on Issue = <span class="note-formula">(5 + 10) &times; 5,000 = ₹75,000</span>. Write-off entry: <strong>Securities Premium A/c Dr. ₹30,000, Statement of P&amp;L Dr. ₹45,000 / To Loss on Issue of Debentures A/c ₹75,000</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Z Ltd. buys machinery worth ₹9,90,000 and pays by issuing 10% Debentures of ₹100 each at a discount of 10%. How many debentures are issued?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9,900 debentures" },
            { id: "b", text: "11,000 debentures" },
            { id: "c", text: "9,000 debentures" },
            { id: "d", text: "10,000 debentures" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Issue price per debenture = 100 - 10 = ₹90. Number of debentures = 9,90,000 / 90 = 11,000 debentures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When 8% Debentures are issued as Collateral Security using Method 2 (journal entry method), which account is debited?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bank A/c" },
            { id: "b", text: "Debenture Suspense A/c" },
            { id: "c", text: "Loss on Issue of Debentures A/c" },
            { id: "d", text: "Bank Loan A/c" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Entry: Debenture Suspense A/c Dr. / To 8% Debentures A/c. No interest is payable on debentures issued as collateral unless loan defaults.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe 'Loss on Issue of Debentures'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is debited at the time of issue for discount allowed plus premium payable on redemption" },
            { id: "b", text: "It must be written off in the very year of issue from Securities Premium first, then Statement of P&L" },
            { id: "c", text: "Premium on Redemption of Debentures is a Liability (Other Non-Current Liability) until redemption" },
            { id: "d", text: "It is carried indefinitely as a fictitious asset on the Balance Sheet" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Per AS-16/Ind-AS and CBSE syllabus, Discount/Loss on Issue of Debentures is written off completely in the year debentures are allotted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Debenture holders are creditors of the company entitled to fixed interest regardless of whether the company makes a profit or loss.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Debenture interest is a charge against profit, unlike equity dividend which is an appropriation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Financial Statements of a Company",
      description:
        "Ch. 9 — Schedule III (Part I & II) of Companies Act 2013: Major Heads & Sub-heads of Company Balance Sheet and Statement of Profit & Loss.",
      htmlContent: `
        <h2>1. Schedule III Vertical Balance Sheet Structure</h2>
        <p>Every Indian company prepares its Balance Sheet in vertical format under <strong>Schedule III, Part I</strong> of the Companies Act, 2013 (and Statement of P&amp;L under <strong>Part II</strong>). CBSE Board exams heavily test classifying items into exact <strong>Major Heads</strong> and <strong>Sub-heads</strong>.</p>
        <table>
          <thead><tr><th>Item</th><th>Major Head</th><th>Sub-Head</th></tr></thead>
          <tbody>
            <tr><td>Calls-in-Arrears</td><td>Shareholders' Funds</td><td>Share Capital (deducted from Subscribed Capital)</td></tr>
            <tr><td>Securities Premium / General Reserve / Surplus</td><td>Shareholders' Funds</td><td>Reserves &amp; Surplus</td></tr>
            <tr><td>10% Debentures / Long-term Bank Loan</td><td>Non-Current Liabilities</td><td>Long-term Borrowings</td></tr>
            <tr><td>Bank Overdraft / Cash Credit</td><td>Current Liabilities</td><td>Short-term Borrowings</td></tr>
            <tr><td>Loose Tools / Stores &amp; Spares</td><td>Current Assets</td><td>Inventories (excluded from Quick Assets!)</td></tr>
            <tr><td>Patents / Goodwill / Software</td><td>Non-Current Assets</td><td>Property, Plant &amp; Equipment and Intangible Assets &rarr; Intangible Assets</td></tr>
            <tr><td>Unclaimed Dividend</td><td>Current Liabilities</td><td>Other Current Liabilities</td></tr>
            <tr><td>Provision for Tax / Proposed Dividend*</td><td>Current Liabilities</td><td>Short-term Provisions (*Proposed Dividend = Contingent Liability in Notes!)</td></tr>
          </tbody>
        </table>

        <h2>2. Statement of Profit & Loss (Part II)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Seven Expenses Heads</span>
          <p>(1) Cost of Materials Consumed, (2) Purchases of Stock-in-Trade, (3) Changes in Inventories (<em>Opening &minus; Closing!</em>), (4) Employee Benefits Expense, (5) Finance Costs (Interest on borrowings/debentures, NOT bank charges!), (6) Depreciation &amp; Amortisation, (7) Other Expenses.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Frequency Board Trap: Proposed Dividend & Operating Cycle</span>
          <p>Per AS-4 (Revised), <strong>Proposed Dividend</strong> for the current year is shown as a <em>Contingent Liability in Notes to Accounts</em> (not inside Balance Sheet until approved in AGM!). Also, if Operating Cycle &gt; 12 months (say 15 months) and expected realisation is 14 months, the asset is <strong>Current</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Under Schedule III of the Companies Act 2013, under which Major Head and Sub-head is 'Bank Overdraft' classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Current Liabilities -> Trade Payables" },
            { id: "b", text: "Current Liabilities -> Short-term Borrowings" },
            { id: "c", text: "Non-Current Liabilities -> Long-term Borrowings" },
            { id: "d", text: "Current Assets -> Cash and Cash Equivalents (negative)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Bank Overdraft and Cash Credit are repayable on demand and classified under Current Liabilities -> Short-term Borrowings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which items belong to the 'Reserves and Surplus' sub-head under Shareholders' Funds?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Capital Redemption Reserve and Debenture Redemption Reserve" },
            { id: "b", text: "Securities Premium" },
            { id: "c", text: "Surplus, i.e., Balance in Statement of Profit & Loss (even if negative/debit)" },
            { id: "d", text: "Share Forfeited Account (added to Paid-up Share Capital under Share Capital!)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Share Forfeited A/c is added to Subscribed Share Capital under the Share Capital sub-head—NOT under Reserves & Surplus.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Under AS-4 (Revised), Proposed Dividend of the current financial year is shown in the Balance Sheet under Short-term Provisions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Current year's Proposed Dividend is disclosed as a Contingent Liability in Notes to Accounts; only Unclaimed Dividend is a Current Liability.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A company's operating cycle is 15 months and Trade Receivables are expected to be realised in 14 months. How are these receivables classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Current Assets" },
            { id: "b", text: "Non-Current Assets" },
            { id: "c", text: "Fictitious Assets" },
            { id: "d", text: "Intangible Assets" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "An asset expected to be realised within 12 months OR within the operating cycle (whichever is longer) is classified as a Current Asset.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Analysis of Financial Statements",
      description:
        "Ch. 10 — Objectives, Users, Intra-firm vs Inter-firm Comparison, Comparative Statements (Horizontal Analysis), and Common-Size Statements (Vertical Analysis).",
      htmlContent: `
        <h2>1. Tools of Financial Analysis</h2>
        <p>Financial Statement Analysis simplifies complex Schedule III statements for decision-making by investors, lenders, management, and regulators. Four core tools are: <strong>Comparative Statements</strong>, <strong>Common-Size Statements</strong>, <strong>Accounting Ratios</strong>, and <strong>Cash Flow Analysis</strong>.</p>

        <h2>2. Comparative vs Common-Size Statements</h2>
        <table>
          <thead><tr><th>Feature</th><th>Comparative Statement (Horizontal)</th><th>Common-Size Statement (Vertical)</th></tr></thead>
          <tbody>
            <tr><td>Comparison Type</td><td>Across two or more years (Trend / Intra-firm)</td><td>Each item expressed as % of a single common base (Inter-firm &amp; Intra-firm)</td></tr>
            <tr><td>Base (100%)</td><td>Previous Year figure = Base for % Change</td><td><strong>Balance Sheet:</strong> Total Assets / Total Equity &amp; Liabilities = 100%<br><strong>P&amp;L:</strong> Revenue from Operations = 100%</td></tr>
            <tr><td>Formula</td><td><span class="note-formula">% Change = (Absolute Change / Previous Year) &times; 100</span></td><td><span class="note-formula">Common-Size % = (Item Value / Common Base) &times; 100</span></td></tr>
          </tbody>
        </table>

        <h2>3. Worked Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Comparative Statement of P&L</span>
          <p><strong>Problem:</strong> 2024–25 Revenue from Operations = ₹10,00,000; 2025–26 = ₹12,50,000. Expenses: 2024–25 = ₹6,00,000; 2025–26 = ₹6,90,000. Tax Rate = 40%.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Revenue Change = +₹2,50,000 &rarr; <span class="note-formula">(2,50,000 / 10,00,000) &times; 100 = +25%</span>.</li>
            <li>Expenses Change = +₹90,000 &rarr; <span class="note-formula">+15%</span>.</li>
            <li>PBT: 2024–25 = ₹4,00,000; 2025–26 = ₹5,60,000 (+₹1,60,000 &rarr; <strong>+40%</strong>). PAT (60% of PBT): ₹2,40,000 &rarr; ₹3,36,000 (<strong>+40%</strong>).</li>
          </ul>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Limitations to Remember</span>
          <p>Financial analysis ignores <strong>qualitative elements</strong> (management integrity, labour morale), suffers from <strong>historical cost bias</strong> (ignores inflation), and can be distorted by <strong>window dressing</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "In a Common-Size Balance Sheet, every asset and liability item is expressed as a percentage of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Revenue from Operations" },
            { id: "b", text: "Total Assets (or Total Equity & Liabilities)" },
            { id: "c", text: "Shareholders' Funds only" },
            { id: "d", text: "Previous Year's Net Profit" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Common-Size Balance Sheet uses Total Assets / Total Equity & Liabilities as 100%; Common-Size P&L uses Revenue from Operations as 100%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which are genuine limitations of Financial Statement Analysis?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ignores price-level changes (inflation)" },
            { id: "b", text: "Ignores qualitative factors like staff skill and customer goodwill" },
            { id: "c", text: "Vulnerable to accounting window-dressing and differing accounting policies" },
            { id: "d", text: "Cannot be used to compare two companies of different sizes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Common-size statements and ratios specifically enable comparing firms of different sizes (so d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Horizontal Analysis compares financial figures across multiple periods (e.g., Comparative Balance Sheet), whereas Vertical Analysis evaluates structural composition within a single period (Common-Size).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Comparative statements are horizontal (time-series); common-size statements are vertical (cross-sectional).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Employee Benefits Expense rose from ₹4,00,000 to ₹5,00,000, what is the Percentage Change in a Comparative Statement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20%" },
            { id: "b", text: "25%" },
            { id: "c", text: "80%" },
            { id: "d", text: "125%" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Percentage Change = (1,00,000 / 4,00,000) x 100 = 25%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Accounting Ratios",
      description:
        "Ch. 11 — Liquidity (Current & Quick), Solvency (Debt-Equity, Total Assets to Debt, Proprietary, ICR), Activity/Turnover, and Profitability Ratios (GP, Operating, NP, ROI).",
      htmlContent: `
        <h2>1. Master Formula Table Across Four Categories</h2>
        <table>
          <thead><tr><th>Category &amp; Ratio</th><th>Formula</th><th>Ideal / Interpretation</th></tr></thead>
          <tbody>
            <tr><td><strong>Current Ratio</strong></td><td>Current Assets / Current Liabilities</td><td><strong>2 : 1</strong> (Short-term solvency)</td></tr>
            <tr><td><strong>Quick (Liquid) Ratio</strong></td><td>Liquid Assets / Current Liabilities<br><em>(Liquid = CA &minus; Inventory &minus; Prepaid Exp)</em></td><td><strong>1 : 1</strong> (Immediate liquidity)</td></tr>
            <tr><td><strong>Debt-Equity Ratio</strong></td><td>Long-term Debt / Shareholders' Funds</td><td><strong>2 : 1</strong> max; lower = safer</td></tr>
            <tr><td><strong>Interest Coverage Ratio (ICR)</strong></td><td>Profit Before Interest &amp; Tax (PBIT) / Interest on Long-term Debt</td><td>Higher = stronger debt servicing</td></tr>
            <tr><td><strong>Inventory Turnover Ratio</strong></td><td>Cost of Revenue from Operations (COGS) / Average Inventory</td><td>Times/year; higher = brisk sales</td></tr>
            <tr><td><strong>Trade Receivables Turnover</strong></td><td>Credit Revenue from Operations / Average Trade Receivables</td><td>Avg Collection Period = 365 / TRTR</td></tr>
            <tr><td><strong>Operating Ratio</strong></td><td>[(COGS + Operating Expenses) / Revenue from Ops] &times; 100</td><td><strong>Operating Ratio + Operating Profit Ratio = 100%</strong></td></tr>
            <tr><td><strong>Return on Investment (ROI)</strong></td><td>(PBIT / Capital Employed) &times; 100</td><td>Capital Employed = Equity + Long-term Debt</td></tr>
          </tbody>
        </table>

        <h2>2. Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Working Capital & Current/Quick Ratios</span>
          <p><strong>Problem:</strong> Current Assets = ₹4,50,000; Inventory = ₹1,00,000; Prepaid Expenses = ₹50,000; Working Capital = ₹3,00,000. Find Current Ratio &amp; Quick Ratio.</p>
          <p><strong>Solution:</strong> Current Liabilities = <span class="note-formula">CA &minus; WC = 4,50,000 &minus; 3,00,000 = ₹1,50,000</span>. Current Ratio = <span class="note-formula">4,50,000 / 1,50,000 = 3 : 1</span>. Liquid Assets = <span class="note-formula">4,50,000 &minus; 1,00,000 &minus; 50,000 = ₹3,00,000</span> &rArr; Quick Ratio = <span class="note-formula">3,00,000 / 1,50,000 = 2 : 1</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Impact Analysis (Increase / Decrease / No Change)</span>
          <p><strong>If Current Ratio = 2:1:</strong> (1) Payment to Creditors: both CA &amp; CL drop equally &rArr; Ratio <strong>Increases</strong>! (2) Purchase of goods on credit: both CA &amp; CL rise equally &rArr; Ratio <strong>Decreases</strong>! (3) Cash collected from Debtors: CA unchanged &rArr; <strong>No Change</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "If Current Ratio of a firm is 2.5 : 1, how does purchasing machinery for cash affect the Current Ratio?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Increases" },
            { id: "b", text: "Decreases (Current Assets decrease while Current Liabilities stay unchanged)" },
            { id: "c", text: "No Change" },
            { id: "d", text: "Becomes 1 : 1" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Cash (Current Asset) decreases while Machinery (Non-Current Asset) increases—reducing the numerator without changing Current Liabilities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Net Profit after Tax is ₹1,20,000; Tax Rate is 40%; 10% Debentures = ₹5,00,000. What is the Interest Coverage Ratio?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2.4 times" },
            { id: "b", text: "5 times" },
            { id: "c", text: "4 times" },
            { id: "d", text: "6 times" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "PAT = 60% of PBT -> PBT = 1,20,000 / 0.60 = ₹2,00,000. Interest = 10% of 5,00,000 = ₹50,000. PBIT = 2,00,000 + 50,000 = ₹2,50,000. ICR = 2,50,000 / 50,000 = 5 times.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which items are EXCLUDED from Current Assets when computing Quick (Liquid) Assets?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Inventories (Stock-in-trade, Loose Tools)" },
            { id: "b", text: "Prepaid Expenses" },
            { id: "c", text: "Advance Tax paid" },
            { id: "d", text: "Marketable Securities and Trade Receivables (net of provision)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Inventories, Prepaid Expenses, and Advance Tax cannot be converted rapidly into cash, so they are excluded from Liquid Assets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Operating Profit Ratio plus Operating Ratio always equals 100%.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Operating Cost + Operating Profit = Revenue from Operations, so their percentages always sum to 100%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Cash Flow Statement",
      description:
        "Ch. 12 — AS-3 (Revised) Indirect Method: Operating, Investing, and Financing Activities, Provision for Tax, Proposed Dividend, and Fixed Asset Accumulated Depreciation adjustments.",
      htmlContent: `
        <h2>1. AS-3 Classification of Cash Flows (Non-Finance Company)</h2>
        <p>Prepared under <strong>Accounting Standard 3 (Revised)</strong>, the Cash Flow Statement reconciles opening and closing <strong>Cash &amp; Cash Equivalents</strong> (Cash, Bank, Marketable Securities / Current Investments) across three activities:</p>
        <table>
          <thead><tr><th>Activity</th><th>Inflows (+)</th><th>Outflows (&minus;)</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Operating (Indirect)</strong></td><td>NP before Tax &amp; Extraordinary Items + Non-cash/Non-op expenses (Dep., Loss on Sale, Interest on Borrowings) + Decrease in CA / Increase in CL</td><td>Non-op incomes (Profit on Sale, Dividend/Interest Received) &minus; Increase in CA / Decrease in CL &minus; <strong>Income Tax Paid</strong></td></tr>
            <tr><td><strong>2. Investing</strong></td><td>Sale of Fixed Assets / Non-current Investments; Interest &amp; Dividend Received</td><td>Purchase of Fixed Assets / Non-current Investments / Goodwill purchased</td></tr>
            <tr><td><strong>3. Financing</strong></td><td>Issue of Equity/Pref Shares &amp; Debentures; Long-term/Short-term Borrowings (incl. Bank Overdraft!)</td><td>Redemption of Debentures/Pref Shares; Repayment of Loans; <strong>Interest Paid</strong>; <strong>Dividend Paid (Previous Year Proposed + Interim!)</strong></td></tr>
          </tbody>
        </table>

        <h2>2. Working Note Rules (Guaranteed Board Marks!)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Golden Working-Note Rules</span>
          <ul>
            <li><strong>1. Net Profit Before Tax:</strong> Difference in Surplus (Statement of P&amp;L) + <em>Proposed Dividend of Previous Year</em> + <em>Interim Dividend</em> + <em>Transfer to General Reserve</em> + <em>Provision for Tax made during current year</em>.</li>
            <li><strong>2. Provision for Tax (if no extra info):</strong> Previous year's balance = <strong>Tax Paid</strong> (deducted at end of Operating); Current year's balance = <strong>Tax Made</strong> (added in NP before Tax).</li>
            <li><strong>3. Accumulated Depreciation A/c:</strong> When Accumulated Dep. is given, prepare Asset A/c at <em>Original Cost</em> and Accum. Dep. A/c separately! Balancing figure on Cr. of Accum. Dep. = <strong>Current Year Depreciation</strong>.</li>
            <li><strong>4. Marketable Securities / Current Investments:</strong> Treated as <strong>Cash &amp; Cash Equivalents</strong>—NEVER put in Investing or Working Capital!</li>
          </ul>
        </div>

        <h2>3. Worked Numerical</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Machinery & Accumulated Depreciation Accounts</span>
          <p><strong>Problem:</strong> Machinery (Cost): Op ₹4,00,000, Cl ₹5,00,000; Accum. Dep.: Op ₹1,00,000, Cl ₹1,40,000. During the year, a machine costing ₹80,000 (accum. dep. ₹30,000) was sold for ₹42,000. Find Operating &amp; Investing effects.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Book value of sold machine = <span class="note-formula">80,000 &minus; 30,000 = ₹50,000</span>. Sold for ₹42,000 &rArr; <strong>Loss on Sale = ₹8,000</strong> (+Operating).</li>
            <li>Accum. Dep. A/c: Op Cr ₹1,00,000; Dr Sold ₹30,000; Cl Dr ₹1,40,000 &rArr; Balancing Cr = <strong>Current Year Dep. = ₹70,000</strong> (+Operating).</li>
            <li>Machinery A/c: Op Dr ₹4,00,000; Cr Sale ₹42,000 + Loss ₹8,000 + Accum Dep ₹30,000 (=₹80,000); Cl Cr ₹5,00,000 &rArr; Balancing Dr = <strong>Purchase of Machinery = ₹1,80,000</strong> (&minus;Investing); Sale proceeds = <strong>+₹42,000</strong> (+Investing).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "For a non-financing manufacturing company, how are 'Interest Paid on Debentures' and 'Dividend Received on Investments' classified in a Cash Flow Statement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both under Operating Activities" },
            { id: "b", text: "Interest Paid -> Financing Activity; Dividend Received -> Investing Activity" },
            { id: "c", text: "Interest Paid -> Investing Activity; Dividend Received -> Financing Activity" },
            { id: "d", text: "Both under Financing Activities" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Interest paid relates to raising debt capital (Financing); dividend/interest received stems from investments (Investing).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which items are ADDED to the change in Surplus (Statement of P&L) to calculate 'Net Profit before Tax and Extraordinary Items'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Previous Year's Proposed Dividend (paid in current year)" },
            { id: "b", text: "Interim Dividend declared and paid during the year" },
            { id: "c", text: "Transfer to General Reserve and Current Year Provision for Tax" },
            { id: "d", text: "Current Year's Proposed Dividend (Contingent Liability)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Current Year's Proposed Dividend is only a Contingent Liability in Notes and is NOT recorded in the Cash Flow Statement!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under AS-3, Marketable Securities (Current Investments) are treated as Cash and Cash Equivalents rather than Investing Activities.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Short-term highly liquid investments readily convertible into known cash amounts are Cash Equivalents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under AS-3 (Revised), an increase in Bank Overdraft from ₹60,000 to ₹90,000 is shown as an inflow under:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Operating Activities (Working Capital)" },
            { id: "b", text: "Investing Activities" },
            { id: "c", text: "Financing Activities (+₹30,000)" },
            { id: "d", text: "Cash and Cash Equivalents" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Per revised CBSE/AS-3 guidelines, Bank Overdraft and Cash Credit are Short-term Borrowings treated as Financing Activities.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS12_BUSINESS_STUDIES: SeedSubjectSpec = {
  name: "Business Studies",
  description:
    "NCERT Class 12 Business Studies (Part I & II, 2026–27) — Complete mastery of Management Principles (Fayol & Taylor), Business Environment, Planning to Controlling, Financial Management, Financial Markets (SEBI), Marketing Mix (4Ps), and Consumer Protection Act 2019 with board case-study analyses.",
  books: [
    {
      title: "Class 12 Business Studies — Management, Finance & Marketing Case-Study Compendium",
      author: "EduPulse Commerce Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Downloadable PDF revision guide covering all 12 NCERT Business Studies chapters: Fayol's 14 Principles, Taylor's Scientific Management, PESTEL Dimensions, Planning/Organising/Staffing/Directing/Controlling processes, Capital Structure & EBIT-EPS, SEBI functions, 4Ps of Marketing, and CPA 2019 redressal tiers.",
      fileName: "class12-business-studies-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Principles and Functions of Management (Ch. 1 - 8)",
          lines: [
            "1. Management: Effectiveness (goal/time) vs Efficiency (cost/resource); Levels (Top, Middle, Supervisory); Coordination as the essence of management.",
            "2. Principles: Taylor (Science not Rule of Thumb, Harmony not Discord, Cooperation not Individualism, Development of Each Person; Functional Foremanship, Differential Piece Wage) vs Fayol (14 Principles).",
            "3. Business Environment: Economic, Social, Technological, Political, Legal (Demonetisation 2016).",
            "4-5. Planning (Premises -> Alternatives -> Follow-up; Single-use vs Standing plans) & Organising (Functional vs Divisional; Delegation vs Decentralisation).",
            "6-8. Staffing (Internal/External recruitment, Selection tests, On/Off-job training), Directing (Maslow's 5 Needs, Autocratic/Democratic/Laissez-faire Leadership, Semantic/Psychological Barriers), Controlling (CPC & Management by Exception).",
          ],
        },
        {
          heading: "Part B: Business Finance and Marketing (Ch. 9 - 12)",
          lines: [
            "9. Financial Management: Wealth maximisation; Financing, Investment (Capital Budgeting), Dividend decisions; Trading on Equity (ROI > Cost of Debt).",
            "10. Financial Markets: Money Market (Treasury Bill, Commercial Paper, Call Money, CD, Commercial Bill) vs Capital Market (Primary/Secondary); SEBI (Protective, Developmental, Regulatory).",
            "11. Marketing Management: Philosophies (Production -> Product -> Selling -> Marketing -> Societal); 4Ps (Product/Branding/Packaging/Labelling, Price, Place, Promotion).",
            "12. Consumer Protection Act 2019: 6 Rights; District (<=1 Cr), State (1-10 Cr), National (>10 Cr) Commissions.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Business Studies — Part A: Management Principles & Functions Unit Exam",
      description:
        "Case-study and conceptual exam covering Chapters 1 to 8: Management Nature, Fayol & Taylor, Business Environment, Planning, Organising, Staffing, Directing, and Controlling.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Nature and Significance of Management",
        "Principles of Management",
        "Business Environment",
        "Planning",
        "Organising",
        "Staffing",
        "Directing",
        "Controlling",
      ],
    },
    {
      title: "Class 12 Business Studies — Part B: Business Finance & Marketing Unit Exam",
      description:
        "Comprehensive unit exam covering Chapters 9 to 12: Financial Management, Financial Markets & SEBI, Marketing Management (4Ps), and Consumer Protection Act 2019.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Financial Management",
        "Financial Markets",
        "Marketing Management",
        "Consumer Protection",
      ],
    },
  ],
  chapters: [
    {
      title: "Nature and Significance of Management",
      description:
        "Ch. 1 — Effectiveness vs Efficiency, Characteristics & Objectives of Management, Management as Art/Science/Profession, Three Levels, and Coordination.",
      htmlContent: `
        <h2>1. Effectiveness vs Efficiency & Core Objectives</h2>
        <p><strong>Management</strong> is the process of getting things done with the aim of achieving goals <em>effectively and efficiently</em>. Balancing both is the hallmark of managerial excellence.</p>
        <table>
          <thead><tr><th>Basis</th><th>Effectiveness</th><th>Efficiency</th></tr></thead>
          <tbody>
            <tr><td>Meaning</td><td>Doing the <strong>right task</strong>, completing activities &amp; achieving goals</td><td>Doing the task <strong>correctly</strong> with <strong>minimum cost</strong> and zero wastage</td></tr>
            <tr><td>Focus</td><td><strong>End result</strong> (on time)</td><td><strong>Cost-benefit</strong> (optimum resource utilisation)</td></tr>
          </tbody>
        </table>

        <h2>2. Three Levels of Management & Nature</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Levels & Art/Science/Profession Status</span>
          <ul>
            <li><strong>Top Level (CEO, MD, Board):</strong> Frame overall goals, policies, survival &amp; welfare of the enterprise.</li>
            <li><strong>Middle Level (Divisional/Plant Heads):</strong> Interpret top-level policies, assign duties to departments, motivate personnel.</li>
            <li><strong>Supervisory / Operational Level (Foremen, Supervisors):</strong> Directly oversee workforce, maintain quality, safety, and discipline.</li>
            <li><strong>Management as Art, Science &amp; Profession:</strong> Full-fledged <strong>Art</strong> (personal skill &amp; practice); <strong>Inexact/Social Science</strong> (human behaviour varies); <strong>Not yet a full Profession</strong> (no mandatory statutory degree or universal enforceable code of conduct yet).</li>
          </ul>
        </div>

        <h2>3. Solved Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study 1 — Effective but Inefficient</span>
          <p><strong>Case:</strong> Target production is 10,000 shirts/month at ₹200/unit. Manager Rohan achieves 10,200 shirts on time by paying double overtime wages, raising cost to ₹245/unit.</p>
          <p><strong>Analysis:</strong> Rohan is <strong>effective</strong> (met target on time) but <strong>inefficient</strong> (excessive cost &amp; resource wastage).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case Study 2 — Coordination: The Essence of Management</span>
          <p>Coordination is NOT a separate function—it is the <strong>force binding all five functions</strong> (Planning through Controlling) across every level, harmonizing departmental conflicts (e.g., Sales wanting high discounts vs Finance restricting credit).</p>
        </div>
      `,
      questions: [
        {
          text: "A factory manager meets the annual output target of 5,000 units on schedule, but overshoots power and overtime budgets by 30%. Which statement describes the manager?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both effective and efficient" },
            { id: "b", text: "Effective but inefficient" },
            { id: "c", text: "Efficient but ineffective" },
            { id: "d", text: "Neither effective nor efficient" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Meeting the target on time demonstrates effectiveness, while incurring excessive cost reflects inefficiency.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is Management NOT yet considered a full-fledged Profession like Medicine or Law?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "There is no restricted entry requiring a compulsory statutory degree (like MBBS or LLB)" },
            { id: "b", text: "Membership in professional associations like AIMA is not legally mandatory" },
            { id: "c", text: "There is no legally binding uniform ethical code of conduct enforced on all managers" },
            { id: "d", text: "Management has no well-defined body of theoretical knowledge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Management DOES have a well-defined body of knowledge (d false), but lacks restricted entry, mandatory association, and enforceable ethical code.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Coordination is a separate sixth function of management performed solely by the CEO.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Coordination is the essence of management—needed across all functions and at all three levels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which level of management is directly responsible for interpreting policies framed by top management and ensuring their department has necessary personnel?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Top Level Management" },
            { id: "b", text: "Middle Level Management" },
            { id: "c", text: "Supervisory / Operational Management" },
            { id: "d", text: "Non-managerial workers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Departmental/Divisional heads (Middle Level) serve as the link between Top and Supervisory levels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Principles of Management",
      description:
        "Ch. 2 — Henri Fayol's 14 Administrative Principles and F.W. Taylor's 4 Scientific Management Principles & Techniques (Functional Foremanship, Standardisation, Time/Motion/Fatigue Studies).",
      htmlContent: `
        <h2>1. Fayol's 14 Principles vs Taylor's Scientific Management</h2>
        <p><strong>Henri Fayol</strong> (Father of General Management) formulated 14 universal administrative principles from a top-management view, whereas <strong>F.W. Taylor</strong> (Father of Scientific Management) focused on shop-floor efficiency and productivity.</p>
        <table>
          <thead><tr><th>Fayol's Key Principle</th><th>Core Rule &amp; Board Trap</th></tr></thead>
          <tbody>
            <tr><td><strong>Unity of Command</strong></td><td>One subordinate receives orders from <strong>ONLY ONE boss</strong> (avoids dual subordination &amp; confusion). <em>Wait: Taylor's Functional Foremanship violates Unity of Command!</em></td></tr>
            <tr><td><strong>Unity of Direction</strong></td><td>One Head and One Plan for a group of activities with the same objective (e.g., separate divisions for cars &amp; scooters).</td></tr>
            <tr><td><strong>Scalar Chain &amp; Gang Plank</strong></td><td>Formal chain of authority from highest to lowest; <strong>Gang Plank</strong> permits direct horizontal communication between same-level peers in emergencies.</td></tr>
            <tr><td><strong>Order</strong></td><td><em>"A place for everything (material order) and everyone (social order) in its place."</em></td></tr>
            <tr><td><strong>Equity &amp; Espirit de Corps</strong></td><td>Fairness without bias ("kindliness &amp; justice"); replacing <em>"I" with "We"</em> to build team spirit.</td></tr>
          </tbody>
        </table>

        <h2>2. Taylor's Principles & Techniques</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Scientific Principles & Key Techniques</span>
          <ul>
            <li><strong>4 Principles:</strong> (1) Science, Not Rule of Thumb; (2) Harmony, Not Discord (<strong>Mental Revolution</strong> between workers &amp; management); (3) Cooperation, Not Individualism; (4) Development of Each and Every Person to Their Greatest Efficiency.</li>
            <li><strong>Functional Foremanship (8 Specialists):</strong> <em>Planning Incharge</em> (Instruction Card Clerk, Route Clerk, Time &amp; Cost Clerk, Disciplinarian) + <em>Production Incharge</em> (Speed Boss, Gang Boss, Repair Boss, Inspector).</li>
            <li><strong>Work Study:</strong> <em>Method Study</em> (best way), <em>Motion Study</em> (eliminate unproductive movements), <em>Time Study</em> (standard time &amp; worker count), <em>Fatigue Study</em> (rest interval duration &amp; frequency).</li>
            <li><strong>Differential Piece Wage System:</strong> Higher piece rate for workers meeting/exceeding standard output, lower rate for below-standard—motivating efficiency!</li>
          </ul>
        </div>

        <h2>3. Solved Case Study</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Identifying Fayol's Violated Principles</span>
          <p><strong>Case:</strong> In Apex Tools, Worker Mohan is ordered by Production Head to rush 500 units while Quality Head tells him to slow down for zero defects. Meanwhile, tools are scattered everywhere and employees are transferred every week.</p>
          <p><strong>Analysis:</strong> Three principles violated: (1) <strong>Unity of Command</strong> (dual bosses), (2) <strong>Order</strong> (misplaced tools wasting time), and (3) <strong>Stability of Personnel</strong> (frequent transfers cause insecurity and turnover).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Fayol vs Taylor — Complete Comparison & Case-Clue Sheet",
          description: "Side-by-side comparison of Fayol's 14 principles vs Taylor's techniques for instant board case identification.",
          htmlContent: `
            <h2>Fayol vs Taylor Quick Comparison</h2>
            <table>
              <thead><tr><th>Basis</th><th>Henri Fayol</th><th>F.W. Taylor</th></tr></thead>
              <tbody>
                <tr><td>Perspective</td><td>Top-level Administration</td><td>Shop-floor Production</td></tr>
                <tr><td>Unity of Command</td><td>Strictly Followed</td><td>Violated via 8-boss Functional Foremanship</td></tr>
                <tr><td>Applicability</td><td>Universally applicable</td><td>Specialized factory/production contexts</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which technique of F.W. Taylor directly violates Henri Fayol's principle of 'Unity of Command'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Motion Study" },
            { id: "b", text: "Functional Foremanship (8 specialist bosses supervising workers)" },
            { id: "c", text: "Standardisation and Simplification" },
            { id: "d", text: "Fatigue Study" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Under Functional Foremanship, each worker receives instructions from 8 different specialist foremen, violating Fayol's single-boss Unity of Command.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which work-study technique specifically determines the amount and frequency of rest intervals required to restore worker stamina?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Time Study" },
            { id: "b", text: "Method Study" },
            { id: "c", text: "Fatigue Study" },
            { id: "d", text: "Motion Study" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fatigue Study measures physical and mental exhaustion to design optimal rest pauses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match Fayol's principles with their practical meaning?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gang Plank -> Direct horizontal communication between equal-level employees during emergencies" },
            { id: "b", text: "Order -> Right place for every material resource and every employee" },
            { id: "c", text: "Espirit de Corps -> Promoting team spirit by replacing 'I' with 'We'" },
            { id: "d", text: "Unity of Direction -> Having one boss per employee regardless of department" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "One boss per employee is Unity of Command; Unity of Direction means 'one head and one plan' for activities sharing the same objective.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Taylor's 'Mental Revolution' calls for complete transformation in attitude so both management and workers realize they need each other to expand the surplus rather than fight over its division.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Mental Revolution underpins Taylor's 'Harmony, Not Discord' principle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Business Environment",
      description:
        "Ch. 3 — Features & Importance of Business Environment, Five PESTEL Dimensions (Economic, Social, Technological, Political, Legal), and Demonetisation 2016.",
      htmlContent: `
        <h2>1. Features & Importance</h2>
        <p><strong>Business Environment</strong> comprises external individuals, institutions, and forces outside a firm's control that affect its performance. Key features: <em>Totality of external forces, Specific &amp; General forces, Inter-relatedness, Dynamic, Uncertainty, Complexity, Relativity</em>. Scanning it gives <strong>first-mover advantage</strong> (like Maruti Suzuki in small cars) and <strong>early warning signals</strong>.</p>

        <h2>2. Five Dimensions of Business Environment (Case-Study Matrix)</h2>
        <table>
          <thead><tr><th>Dimension</th><th>Key Indicators / Examples</th></tr></thead>
          <tbody>
            <tr><td><strong>Economic</strong></td><td>Interest rates, inflation, GDP, disposable income, stock market indices, GST/tax rates</td></tr>
            <tr><td><strong>Social</strong></td><td>Festivals, health/fitness trends, literacy, women workforce participation, eco-friendly lifestyles</td></tr>
            <tr><td><strong>Technological</strong></td><td>AI/UPI digital payments, online ticket booking, robotic assembly, e-commerce apps</td></tr>
            <tr><td><strong>Political</strong></td><td>Government stability, ruling party ideology (e.g., Make in India, Digital India), foreign relations</td></tr>
            <tr><td><strong>Legal</strong></td><td>Statutory acts, court verdicts, FSSAI/tobacco warning labels ("Smoking is injurious to health"), CPA 2019</td></tr>
          </tbody>
        </table>

        <h2>3. Demonetisation (8 November 2016) & Solved Case</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Identifying Environment Dimensions</span>
          <p><strong>Case:</strong> Rising middle-class health consciousness (1) spurs organic juice demand; RBI cuts repo rate by 50 bps lowering loan EMIs (2); Government mandates QR nutritional labels on packaged drinks (3).</p>
          <p><strong>Answer:</strong> (1) <strong>Social Environment</strong>, (2) <strong>Economic Environment</strong>, (3) <strong>Legal Environment</strong>.</p>
        </div>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Demonetisation Features (Nov 2016)</span>
          <p>₹500 and ₹1,000 notes ceased legal tender (~86% currency): aimed at curbing corruption/black money, counterfeiting, and terror funding while accelerating <strong>tax compliance</strong>, formal bank deposits, and <strong>digital/cashless transactions</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "When the Reserve Bank of India reduces the Repo Rate, making home and auto loans cheaper and boosting demand, which dimension of Business Environment is acting?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Political Environment" },
            { id: "b", text: "Economic Environment" },
            { id: "c", text: "Legal Environment" },
            { id: "d", text: "Social Environment" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Interest rates, monetary policy, inflation, and disposable income belong to the Economic Environment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect the Legal Environment of business?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mandatory statutory warnings printed on cigarette packets" },
            { id: "b", text: "Supreme Court directives banning single-use plastics in specific zones" },
            { id: "c", text: "Provisions of the Consumer Protection Act, 2019 and Companies Act, 2013" },
            { id: "d", text: "Growing consumer preference for organic Diwali sweets" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Consumer lifestyle preferences and festivals belong to the Social Environment (d); statutory rules and court orders belong to Legal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Specific forces (customers, suppliers, competitors) affect an individual firm directly, whereas general forces (social, political, legal, technological) affect all firms indirectly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. That is the core distinction between specific and general environmental forces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Understanding the Business Environment enables a firm to identify opportunities early and capture market leadership before rivals—this benefit is known as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "First-mover advantage" },
            { id: "b", text: "Red tapism" },
            { id: "c", text: "Scalar chain" },
            { id: "d", text: "Span of control" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Early identification of opportunities lets firms like WhatsApp or Maruti Suzuki capture market share ahead of competitors.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Planning",
      description:
        "Ch. 4 — Features, Importance & Limitations of Planning, 7-Step Planning Process, and Single-Use vs Standing Plans (Objectives, Strategy, Policy, Procedure, Method, Rule, Programme, Budget).",
      htmlContent: `
        <h2>1. Seven-Step Planning Process</h2>
        <p><strong>Planning</strong> bridges the gap between where we are and where we want to go (<em>deciding in advance what to do and how to do it</em>):</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sequential Steps (Never Jumble Order!)</span>
          <ol>
            <li><strong>Setting Objectives</strong> (clear, measurable targets)</li>
            <li><strong>Developing Premises</strong> (assumptions about future inflation, demand, taxes)</li>
            <li><strong>Identifying Alternative Courses of Action</strong></li>
            <li><strong>Evaluating Alternative Courses</strong> (weighing pros, cons, risk, return)</li>
            <li><strong>Selecting an Alternative</strong> (best feasible plan)</li>
            <li><strong>Implementing the Plan</strong> (putting into action—organising resources)</li>
            <li><strong>Follow-up Action</strong> (monitoring deviations)</li>
          </ol>
        </div>

        <h2>2. Eight Types of Plans (Single-Use vs Standing)</h2>
        <table>
          <thead><tr><th>Plan Type</th><th>Nature</th><th>Key Identifying Clue</th></tr></thead>
          <tbody>
            <tr><td>Objectives &amp; Strategy</td><td>Neither strictly single-use nor standing</td><td><strong>Objectives:</strong> desired end results; <strong>Strategy:</strong> comprehensive competitive game-plan</td></tr>
            <tr><td>Policy</td><td>Standing Plan</td><td>General guideline for decision-making (e.g., "Hiring only engineering grads" or "No-credit sales policy")</td></tr>
            <tr><td>Procedure &amp; Method</td><td>Standing Plans</td><td><strong>Procedure:</strong> exact chronological steps; <strong>Method:</strong> standardized way of doing ONE step</td></tr>
            <tr><td>Rule</td><td>Standing Plan</td><td>Rigid do/don't with penalty &amp; zero discretion ("No Smoking on factory floor")</td></tr>
            <tr><td>Programme &amp; Budget</td><td>Single-Use Plans</td><td><strong>Programme:</strong> detailed project blueprint; <strong>Budget:</strong> numerical/quantitative statement of expected results</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Limitations of Planning</span>
          <p>Planning is NOT infallible: it leads to <strong>rigidity</strong>, may not work in a <strong>dynamic environment</strong>, reduces creativity (blind compliance), involves huge time/costs, and <strong>does not guarantee success</strong> (relying blindly on past successful plans creates false security).</p>
        </div>
      `,
      questions: [
        {
          text: "Which type of plan is a rigid statement specifying what must or must not be done, allowing zero flexibility or discretion (e.g., 'No Mobile Phones inside Assembly Hall')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Policy" },
            { id: "b", text: "Rule" },
            { id: "c", text: "Method" },
            { id: "d", text: "Strategy" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Rules are the simplest yet strictest standing plans permitting no compromise or discretion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which plans are classified as Single-Use Plans (designed for a one-time non-recurring project or period)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Budgets (quantified numerical plan for a specific future period)" },
            { id: "b", text: "Programmes (detailed statement about a unique project)" },
            { id: "c", text: "Policies and Procedures" },
            { id: "d", text: "Rules" },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Budgets and Programmes are Single-Use plans; Policies, Procedures, Methods, and Rules are Standing plans.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the Planning Process, 'Developing Premises' (making assumptions about future business conditions) precedes 'Evaluating Alternative Courses'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Step 1: Objectives -> Step 2: Developing Premises -> Step 3: Identifying Alternatives -> Step 4: Evaluating Alternatives.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A statement expressed purely in numerical terms—such as 'Cash Budget estimating ₹50 lakh inflow and ₹35 lakh outflow next quarter'—is a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Budget" },
            { id: "b", text: "Policy" },
            { id: "c", text: "Procedure" },
            { id: "d", text: "Method" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A Budget quantifies expected results numerically for a defined future period and doubles as a controlling standard.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Organising",
      description:
        "Ch. 5 — 4-Step Organising Process, Functional vs Divisional Structures, Formal vs Informal Organisation, Elements of Delegation (AR&A), and Decentralisation.",
      htmlContent: `
        <h2>1. Functional vs Divisional Structure</h2>
        <table>
          <thead><tr><th>Basis</th><th>Functional Structure</th><th>Divisional Structure</th></tr></thead>
          <tbody>
            <tr><td>Formation Basis</td><td>Functions (Production, Marketing, Finance, HR)</td><td>Product lines / Geographies (Cosmetics, Garments, Footwear)</td></tr>
            <tr><td>Best For</td><td>Single-product large firms seeking deep specialisation &amp; economy</td><td>Multi-product growing firms needing product accountability</td></tr>
            <tr><td>Drawback</td><td>Functional empires; hard to fix blame for overall profit</td><td>Duplication of functions across divisions &rarr; higher cost</td></tr>
          </tbody>
        </table>

        <h2>2. Delegation vs Decentralisation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Elements of Delegation & Absolute Accountability Rule</span>
          <ul>
            <li><strong>1. Authority:</strong> Right to command (flows <em>downward</em>).</li>
            <li><strong>2. Responsibility:</strong> Obligation to perform assigned duty (flows <em>upward</em>). Authority must equal Responsibility!</li>
            <li><strong>3. Accountability:</strong> Answerability for final outcome (flows <em>upward</em>; <strong>CAN NEVER be delegated!</strong>).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Why Delegation is Compulsory while Decentralisation is Optional</span>
          <p><strong>Delegation</strong> is mandatory because no manager can perform every task alone (2 levels: superior-subordinate). <strong>Decentralisation</strong> is an optional top-level policy systematically dispersing authority down to the lowest operating levels—developing future managers and speeding decisions.</p>
        </div>
      `,
      questions: [
        {
          text: "A conglomerate manufacturing Pharma, Textiles, and Electronics under separate autonomous heads with their own finance and marketing teams uses which structure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Functional Structure" },
            { id: "b", text: "Divisional Structure" },
            { id: "c", text: "Informal Organisation" },
            { id: "d", text: "Matrix Foremanship" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Grouping self-contained business units by distinct product lines is a Divisional Structure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements correctly describe the three elements of Delegation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Authority flows downward from superior to subordinate" },
            { id: "b", text: "Responsibility and Accountability flow upward" },
            { id: "c", text: "Accountability can NEVER be delegated or abdicated by the superior" },
            { id: "d", text: "Authority can be delegated without granting any decision power" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Once a superior delegates work, they remain ultimately accountable to their own boss for the outcome.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Informal Organisation arises spontaneously from social interactions among employees and can help spread vital feedback quickly, though it may also spread rumours.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Informal networks fulfil social needs and provide rapid communication ('grapevine'), though they lack formal structure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does 'Span of Management' determine in an organisational structure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The number of subordinates who can be effectively managed by a single superior (shaping levels of management)" },
            { id: "b", text: "The total salary budget of the firm" },
            { id: "c", text: "The lifespan of machinery" },
            { id: "d", text: "The annual tax liability" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A narrow span creates a tall hierarchy with many levels; a wide span creates a flatter structure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Staffing",
      description:
        "Ch. 6 — Staffing Process, Internal vs External Recruitment Sources, Selection Process & Tests, and On-the-Job vs Off-the-Job Training Methods.",
      htmlContent: `
        <h2>1. Staffing Process & Recruitment Sources</h2>
        <p><strong>Staffing</strong> puts the right person in the right job: <em>Estimating Manpower Requirements (Workload vs Workforce Analysis) &rarr; Recruitment &rarr; Selection &rarr; Placement &amp; Orientation &rarr; Training &amp; Development &rarr; Performance Appraisal &rarr; Promotion &amp; Compensation</em>.</p>
        <table>
          <thead><tr><th>Source</th><th>Examples</th><th>Pros &amp; Cons</th></tr></thead>
          <tbody>
            <tr><td><strong>Internal</strong></td><td>Transfers (horizontal), Promotions (vertical)</td><td>Cheap, motivates staff, reliable; causes <em>inbreeding</em> (no fresh talent), unsuitable for brand-new firms</td></tr>
            <tr><td><strong>External</strong></td><td>Campus Recruitment, Placement Agencies, Employment Exchanges, Casual Callers, Web Publishing, Labour Contractors</td><td>Fresh blood, wider choice, competitive spirit; costly, time-consuming, may cause dissatisfaction among existing staff</td></tr>
          </tbody>
        </table>

        <h2>2. Selection Tests & Training Methods</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">5 Selection Tests & Training Classification</span>
          <ul>
            <li><strong>Selection Tests:</strong> <em>Intelligence</em> (IQ), <em>Aptitude</em> (potential to learn new skills), <em>Personality</em> (emotions/maturity), <em>Trade Test</em> (existing job proficiency), <em>Interest Test</em> (fascination/preference).</li>
            <li><strong>On-the-Job Training:</strong> <em>Apprenticeship</em> (plumber/electrician under master worker), <em>Internship</em> (colleges + firms), <em>Induction/Orientation</em>.</li>
            <li><strong>Off-the-Job Training:</strong> <em>Vestibule Training</em> (dummy/simulated machines identical to shop-floor—ideal for expensive/delicate equipment!).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Workload vs Workforce Analysis</span>
          <p><strong>Workload Analysis</strong> assesses number and types of humans required; <strong>Workforce Analysis</strong> reveals existing staff available. If Workload &gt; Workforce &rArr; Understaffed (recruit); if Workforce &gt; Workload &rArr; Overstaffed (transfer/retrench).</p>
        </div>
      `,
      questions: [
        {
          text: "Which training method trains employees away from the actual shop-floor using identical dummy equipment so costly machinery is not damaged during learning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Apprenticeship Training" },
            { id: "b", text: "Vestibule Training (Off-the-job)" },
            { id: "c", text: "Internship Training" },
            { id: "d", text: "Job Rotation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Vestibule training creates an artificial simulated classroom mirroring actual factory equipment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately distinguish Recruitment from Selection?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Recruitment is a positive process seeking to attract maximum qualified applicants" },
            { id: "b", text: "Selection is a negative process involving elimination of unsuitable candidates at each stage" },
            { id: "c", text: "Trade Test measures a candidate's existing technical skill, whereas Aptitude Test measures potential to learn new skills" },
            { id: "d", text: "Internal recruitment via promotions always brings fresh external ideas into the firm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Internal recruitment suffers from 'inbreeding'—it restricts fresh talent from outside (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Casual Callers' refers to maintaining a database of unsolicited job applications received at the office to fill future vacancies cheaply.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Screening unsolicited applications on file is an economical external recruitment source.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is Selection preceded by Workload Analysis and Workforce Analysis in the Staffing Process?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To determine whether the company is understaffed or overstaffed before inviting applications" },
            { id: "b", text: "To finalize annual dividend payout" },
            { id: "c", text: "To register trademarks" },
            { id: "d", text: "To avoid giving induction training" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Comparing Workload (required staff) vs Workforce (existing staff) identifies exact hiring gaps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Directing",
      description:
        "Ch. 7 — Four Elements of Directing: Supervision, Motivation (Maslow's Hierarchy & Financial/Non-Financial Incentives), Leadership Styles, and Communication Barriers.",
      htmlContent: `
        <h2>1. Maslow's Need Hierarchy & Incentives</h2>
        <p><strong>Directing</strong> initiates action in the organisation via four pillars: <em>Supervision, Motivation, Leadership, and Communication</em>.</p>
        <table>
          <thead><tr><th>Maslow's Level (Bottom &rarr; Top)</th><th>Organisational Example</th></tr></thead>
          <tbody>
            <tr><td>1. Basic Physiological Needs</td><td>Basic salary for food, shelter, clothing</td></tr>
            <tr><td>2. Safety / Security Needs</td><td>Job permanence, pension plan, medical insurance</td></tr>
            <tr><td>3. Affiliation / Belonging Needs</td><td>Cordial colleagues, informal team acceptance</td></tr>
            <tr><td>4. Esteem Needs</td><td>Job title, status, recognition, promotion</td></tr>
            <tr><td>5. Self-Actualisation Needs</td><td>Fulfilling creative potential, challenging autonomy</td></tr>
          </tbody>
        </table>
        <p><strong>Non-Financial Incentives:</strong> Status, Organisational Climate, Career Advancement, Job Enrichment (autonomy/variety), Employee Recognition, Job Security, Employee Participation, Empowerment.</p>

        <h2>2. Three Leadership Styles & Communication Barriers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Autocratic vs Democratic vs Laissez-Faire</span>
          <ul>
            <li><strong>Autocratic (Authoritarian):</strong> Leader centralizes decisions &amp; gives unilateral orders (fast in crises, risky for morale).</li>
            <li><strong>Democratic (Participative):</strong> Consults subordinates before deciding (high commitment).</li>
            <li><strong>Laissez-Faire (Free-Rein):</strong> Full autonomy to highly skilled subordinates (e.g., R&amp;D scientists).</li>
          </ul>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Four Communication Barriers (Know Examples!)</span>
          <p><strong>Semantic</strong> (badly expressed message, technical jargon, faulty translations), <strong>Psychological</strong> (premature evaluation, lack of attention, distrust), <strong>Organisational</strong> (rigid rules, status differences, too many levels), <strong>Personal</strong> (fear of authority, lack of confidence/incentive).</p>
        </div>
      `,
      questions: [
        {
          text: "Which leadership style grants maximum freedom to highly qualified subordinates (such as R&D scientists) to set their own goals and resolve problems independently?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Autocratic Leadership" },
            { id: "b", text: "Laissez-faire (Free-rein) Leadership" },
            { id: "c", text: "Bureaucratic Leadership" },
            { id: "d", text: "Paternalistic Leadership" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Laissez-faire leaders avoid interference and act mainly as resource facilitators for autonomous teams.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A senior engineer uses complex software acronyms that factory clerks misinterpret, causing an assembly delay. Which communication barrier is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Semantic Barrier (Technical Jargon / Unclarified Assumptions)" },
            { id: "b", text: "Organisational Barrier" },
            { id: "c", text: "Personal Barrier" },
            { id: "d", text: "Grapevine Barrier" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Misunderstandings arising from words, symbols, or technical jargon are Semantic Barriers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which incentives are classified as Non-Financial Incentives?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Job Enrichment (designing jobs with greater variety and autonomy)" },
            { id: "b", text: "Employee Recognition Programmes (Employee of the Month certificates)" },
            { id: "c", text: "Employee Participation in policy committees" },
            { id: "d", text: "Productivity-linked Wage Bonus and Stock Options (ESOPs)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Productivity bonus and ESOPs (Co-partnership/Stock option) are Financial Incentives; the other three satisfy psychological/social/esteem needs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Maslow's Need Hierarchy, a satisfied need no longer serves as an active motivator—the next higher-level need takes over.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Maslow proposed that once a lower need is reasonably satisfied, individuals move upward to pursue the next level.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Controlling",
      description:
        "Ch. 8 — Meaning & Importance of Controlling, Planning-Controlling Twin Relationship, 5-Step Controlling Process, Critical Point Control (CPC), and Management by Exception (MBE).",
      htmlContent: `
        <h2>1. Planning & Controlling: Inseparable Twins</h2>
        <p><strong>Controlling</strong> ensures actual performance conforms to planned standards. <em>"Planning without Controlling is meaningless; Controlling without Planning is blind."</em> Both are <strong>backward-looking AND forward-looking</strong>: planning uses past experience to chart the future; controlling audits past performance to guide corrective action for the future.</p>

        <h2>2. Five-Step Controlling Process & Deviation Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Sequential Steps</span>
          <ol>
            <li><strong>Setting Performance Standards</strong> (quantitative/qualitative benchmarks)</li>
            <li><strong>Measurement of Actual Performance</strong> (personal observation, sample checking, reports)</li>
            <li><strong>Comparison of Actual with Standards</strong> (revealing deviations)</li>
            <li><strong>Analysing Deviations</strong> (using <em>CPC</em> and <em>MBE</em>)</li>
            <li><strong>Taking Corrective Action</strong> (retraining, repairing machines, or revising unrealistic standards)</li>
          </ol>
        </div>

        <table>
          <thead><tr><th>Concept</th><th>Meaning &amp; Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Critical Point Control (CPC)</strong></td><td>Focus control on <strong>Key Result Areas (KRAs)</strong> critical to survival: e.g., a 2% rise in Labour Cost matters far more than a 15% rise in Postal/Stationery expenses!</td></tr>
            <tr><td><strong>Management by Exception (MBE)</strong></td><td><em>"An attempt to control everything results in controlling nothing."</em> Ignore trivial deviations within permissible limits (e.g., &plusmn;2% defect tolerance); escalate only <strong>significant deviations</strong> (e.g., 8% defect rate) to top management!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — CPC vs MBE</span>
          <p><strong>Case:</strong> In XYZ Electronics, production manager sets acceptable defect limit at &plusmn;3%. Postal cost jumps 20% while assembly defects jump 7%. He ignores postal spike momentarily and immediately investigates assembly defects.</p>
          <p><strong>Analysis:</strong> Focusing on production quality (a KRA) over postage shows <strong>CPC</strong>; acting because 7% breaches the &plusmn;3% tolerance shows <strong>MBE</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "'An attempt to control everything may end up in controlling nothing.' This famous maxim justifies which principle of deviation analysis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Management by Exception (Control by Exception)" },
            { id: "b", text: "Scalar Chain" },
            { id: "c", text: "Differential Piece Wage" },
            { id: "d", text: "Vestibule Training" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Management by Exception filters out minor deviations within acceptable range so managers focus energy on major exceptions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the relationship between Planning and Controlling?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Planning is prescriptive (sets standards) while Controlling is evaluative (measures compliance)" },
            { id: "b", text: "Both Planning and Controlling are simultaneously backward-looking and forward-looking" },
            { id: "c", text: "Without Planning, Controlling has no benchmark standards to compare against" },
            { id: "d", text: "Controlling is strictly backward-looking and never influences future plans" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Controlling feeds corrective insights directly into the next planning cycle, making it both backward- and forward-looking.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Focusing primarily on a 5% rise in core manufacturing cost rather than a 15% rise in office stationery illustrates Critical Point Control (CPC).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. CPC prioritizes Key Result Areas (KRAs) whose failure harms the whole enterprise.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If actual output repeatedly falls short of standards because the original target itself was set unrealistically high, what corrective action should be taken?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fire all workers" },
            { id: "b", text: "Revise the performance standards upward or downward realistically" },
            { id: "c", text: "Eliminate the Controlling department" },
            { id: "d", text: "Stop measuring actual output" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Corrective action includes fixing operational bottlenecks OR revising unrealistic planning standards.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Financial Management",
      description:
        "Ch. 9 — Wealth Maximisation Objective, Investment/Financing/Dividend Decisions, Financial Planning, Capital Structure & Trading on Equity (EBIT-EPS), and Fixed vs Working Capital.",
      htmlContent: `
        <h2>1. Core Objective & Three Financial Decisions</h2>
        <p>The primary objective of Financial Management is <strong>Maximising Shareholders' Wealth</strong> (raising market price of equity shares) via three interconnected decisions:</p>
        <ul>
          <li><strong>Investment Decision:</strong> Long-term (<em>Capital Budgeting</em>—irreversible, huge cash, e.g., buying a new plant) vs Short-term (<em>Working Capital</em>).</li>
          <li><strong>Financing Decision:</strong> Debt vs Equity mix (<em>Capital Structure</em>). Debt is cheaper (tax-deductible interest!) but adds <strong>financial risk</strong> (fixed obligation).</li>
          <li><strong>Dividend Decision:</strong> Profit distributed vs retained (depends on earnings stability, growth opportunities, cash flow, shareholder preference, taxation, and legal/contractual constraints).</li>
        </ul>

        <h2>2. Trading on Equity (Financial Leverage) — Solved Numerical</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved EBIT-EPS Numerical — Favourable vs Unfavourable Leverage</span>
          <p><strong>Rule:</strong> <span class="note-formula">If ROI &gt; Rate of Interest on Debt &rArr; Favourable Trading on Equity (Debt raises EPS!)</span>; if <span class="note-formula">ROI &lt; Cost of Debt &rArr; Unfavourable (Debt lowers EPS!)</span>.</p>
          <p><strong>Example:</strong> Total Capital = ₹50,00,000; EBIT = ₹10,00,000 (ROI = 20%); Tax = 30%. Compare <em>Plan A (100% Equity: 5,00,000 shares @ ₹10)</em> vs <em>Plan B (₹30L Equity = 3,00,000 shares + ₹20L 10% Debt)</em>:</p>
          <ul>
            <li><strong>Plan A:</strong> EBT = ₹10,00,000 &rarr; EAT (70%) = ₹7,00,000 &rarr; EPS = <span class="note-formula">7,00,000 / 5,00,000 = ₹1.40</span>.</li>
            <li><strong>Plan B:</strong> Interest = ₹2,00,000 &rarr; EBT = ₹8,00,000 &rarr; EAT (70%) = ₹5,60,000 &rarr; EPS = <span class="note-formula">5,60,000 / 3,00,000 = ₹1.87</span>! (Since 20% ROI &gt; 10% Interest, EPS rose!)</li>
          </ul>
        </div>

        <h2>3. Fixed vs Working Capital Factors</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">High-Frequency Exam Factors</span>
          <p><strong>Higher Fixed Capital needed when:</strong> Manufacturing (not trading), large scale, capital-intensive tech, diversification, owning assets instead of leasing. <strong>Higher Working Capital needed when:</strong> Longer operating/production cycle, liberal credit allowed to customers, inflation, seasonal peak, scarce raw material.</p>
        </div>
      `,
      questions: [
        {
          text: "A firm earns Return on Investment (ROI) of 18% while the interest rate on Debentures is 10%. What happens to Earnings Per Share (EPS) if the firm increases debt in its capital structure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "EPS decreases due to unfavourable financial leverage" },
            { id: "b", text: "EPS increases due to favourable Trading on Equity (ROI > Cost of Debt)" },
            { id: "c", text: "EPS remains unchanged" },
            { id: "d", text: "Debt has no tax shield" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Whenever ROI (18%) exceeds the pre-tax cost of debt (10%), employing cheaper fixed-cost debt magnifies EPS for equity shareholders.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factors increase a company's Working Capital requirement?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A longer production and operating cycle" },
            { id: "b", text: "Granting liberal credit terms to customers while buying raw material in cash" },
            { id: "c", text: "Rising inflation increasing inventory and wage costs" },
            { id: "d", text: "High inventory turnover (stock converting into cash rapidly)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "High inventory turnover (d) REDUCES working capital locked in stock; longer cycle, liberal customer credit, and inflation increase it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The primary objective of Financial Management is Maximisation of Shareholders' Wealth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Maximising market value of equity shares automatically captures long-term profit, risk management, and cash flows.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Deciding whether to invest ₹40 crore in replacing an obsolete factory assembly line with automated robotics is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Capital Budgeting Decision (Long-term Investment Decision)" },
            { id: "b", text: "Dividend Decision" },
            { id: "c", text: "Working Capital Decision" },
            { id: "d", text: "Money Market Arbitrage" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Committing large irreversible funds to long-term fixed assets is a Capital Budgeting Decision.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Financial Markets",
      description:
        "Ch. 10 — Money Market vs Capital Market, Primary vs Secondary Market (Stock Exchange Trading & Demat Settlement T+1/T+2), and SEBI's Three Functions.",
      htmlContent: `
        <h2>1. Money Market vs Capital Market</h2>
        <table>
          <thead><tr><th>Basis</th><th>Money Market (Short-Term &le; 1 Yr)</th><th>Capital Market (Medium/Long-Term)</th></tr></thead>
          <tbody>
            <tr><td>Instruments</td><td>Treasury Bills (Zero-Coupon RBI), Commercial Paper (CP), Call Money (inter-bank CRR), Certificate of Deposit (CD), Commercial Bill</td><td>Equity Shares, Preference Shares, Debentures, Bonds</td></tr>
            <tr><td>Sub-markets</td><td>Unorganised &amp; Organised RBI-regulated</td><td><strong>Primary Market</strong> (New Issues: IPO, Offer for Sale, Rights Issue, e-IPOs) &amp; <strong>Secondary Market</strong> (Stock Exchange: NSE/BSE)</td></tr>
            <tr><td>Liquidity &amp; Risk</td><td>Very high liquidity, low risk, high unit ticket size</td><td>Moderate-to-high risk; higher expected long-term return</td></tr>
          </tbody>
        </table>

        <h2>2. Stock Exchange Trading & SEBI's Three Functions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Demat & SEBI (Securities and Exchange Board of India, est. 1992 statutory)</span>
          <ul>
            <li><strong>Depository System:</strong> NSDL &amp; CDSL hold shares electronically in <strong>Demat Account</strong> via Depository Participants (DPs).</li>
            <li><strong>SEBI's 3 Functions:</strong> (1) <strong>Regulatory</strong> (registering brokers/mutual funds, levying fees, takeover bids, audits); (2) <strong>Developmental</strong> (investor education, training intermediaries, online trading/ASBA); (3) <strong>Protective</strong> (banning <strong>insider trading</strong>, price rigging, fraudulent/unfair trade practices).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Money Market Instruments</span>
          <p><strong>Case:</strong> Bank A faces a 2-day Cash Reserve Ratio (CRR) shortfall and borrows overnight from Bank B at a fluctuating market rate. Meanwhile, Infosys issues 90-day unsecured promissory notes to fund seasonal working capital.</p>
          <p><strong>Answer:</strong> Bank A used <strong>Call Money</strong> (call rate); Infosys issued <strong>Commercial Paper (CP)</strong> (often as bridge financing to cover IPO flotation costs too!).</p>
        </div>
      `,
      questions: [
        {
          text: "Which short-term money market instrument is issued by the RBI on behalf of the Government of India at a discount and redeemed at par (Zero-Coupon Bond)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Commercial Paper" },
            { id: "b", text: "Treasury Bill (T-Bill)" },
            { id: "c", text: "Call Money" },
            { id: "d", text: "Certificate of Deposit" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Treasury Bills are risk-free sovereign money market instruments issued at a discount to face value for 14 to 364 days.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which actions fall under SEBI's 'Protective Functions'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Prohibiting insider trading and imposing stiff penalties" },
            { id: "b", text: "Controlling price rigging and fraudulent, unfair trade practices" },
            { id: "c", text: "Promoting investor protection and fair code of conduct" },
            { id: "d", text: "Registering stock brokers and sub-brokers (Regulatory Function)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Registering intermediaries and conducting audits are Regulatory Functions; banning insider trading and price rigging are Protective.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the Primary Market, existing shareholders trade previously issued securities directly with each other on the NSE or BSE.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Trading of existing securities among investors occurs in the Secondary Market (Stock Exchange); the Primary Market deals with fresh capital issues by companies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the main purpose of 'Call Money' in the Indian Money Market?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inter-bank borrowing for 1 to 15 days primarily to maintain RBI's Cash Reserve Ratio (CRR)" },
            { id: "b", text: "Raising 20-year infrastructure bonds" },
            { id: "c", text: "Retail equity IPO applications" },
            { id: "d", text: "Financing international imports over 5 years" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Banks borrow overnight or short-notice funds via Call Money to meet CRR requirements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Marketing Management",
      description:
        "Ch. 11 — Five Marketing Philosophies, Marketing Mix (4Ps: Product, Price, Place, Promotion), Branding/Packaging/Labelling, Channels of Distribution, and Promotion Tools.",
      htmlContent: `
        <h2>1. Five Marketing Philosophies</h2>
        <table>
          <thead><tr><th>Philosophy</th><th>Core Focus</th><th>End Means</th></tr></thead>
          <tbody>
            <tr><td><strong>Production Concept</strong></td><td>High volume, low unit cost, wide availability</td><td>Mass production efficiency</td></tr>
            <tr><td><strong>Product Concept</strong></td><td>Superior quality, features &amp; performance</td><td>Product innovation (risk: <em>marketing myopia</em>)</td></tr>
            <tr><td><strong>Selling Concept</strong></td><td>Aggressive persuasion &amp; sales push</td><td>Profit through sales volume</td></tr>
            <tr><td><strong>Marketing Concept</strong></td><td>Identifying &amp; satisfying target <strong>customer needs</strong> better than rivals</td><td>Profit through customer satisfaction</td></tr>
            <tr><td><strong>Societal Marketing</strong></td><td>Customer satisfaction + <strong>ecological &amp; social welfare</strong></td><td>Long-term sustainable well-being</td></tr>
          </tbody>
        </table>

        <h2>2. Marketing Mix — The 4 Ps</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Product, Price, Place & Promotion</span>
          <ul>
            <li><strong>Product:</strong> <em>Branding</em> (Brand Name, Brand Mark, Registered Trademark), <em>Packaging</em> (Primary: toothpaste tube; Secondary: cardboard box; Transportation: corrugated master carton—acts as "Silent Salesman" in supermarkets!), <em>Labelling</em> (statutory ingredients, expiry, MRP).</li>
            <li><strong>Price:</strong> Determined by Product Cost (floor), Customer Utility &amp; Demand (ceiling), Extent of Competition, Government Regulation, Marketing Methods.</li>
            <li><strong>Place (Physical Distribution):</strong> Direct (0-level) vs Indirect (1/2/3-level) channels + 4 components: Order Processing, Transportation, Warehousing, Inventory Control.</li>
            <li><strong>Promotion Mix:</strong> <em>Advertising</em> (impersonal paid mass reach), <em>Personal Selling</em> (two-way dialogue, flexible), <em>Sales Promotion</em> (short-term coupons, rebates, lucky draws), <em>Public Relations (PR)</em> (goodwill via press/events).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A footwear company switches to 100% recycled ocean plastic soles and donates 5% of proceeds to rural clean-water camps alongside satisfying customer comfort. Which marketing philosophy does this reflect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Production Concept" },
            { id: "b", text: "Selling Concept" },
            { id: "c", text: "Societal Marketing Concept" },
            { id: "d", text: "Product Concept" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Societal Marketing balances customer satisfaction, corporate profit, and long-term environmental/social welfare.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the three levels of Packaging?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Primary packaging is the immediate container holding the product (e.g., toothpaste tube)" },
            { id: "b", text: "Secondary packaging gives extra protection and shelf appeal until use (e.g., cardboard box around the tube)" },
            { id: "c", text: "Transportation packaging groups units safely for bulk storage and shipping (e.g., corrugated box of 100 tubes)" },
            { id: "d", text: "Primary packaging is always discarded at the factory before shipping" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Primary stays with the product until consumed; secondary protects/promotes; transportation enables bulk logistics.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: 'Sales Promotion' refers to short-term incentives like free samples, rebates, and buy-one-get-one offers designed to trigger immediate purchase.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Unlike long-term brand building in advertising or PR, sales promotion boosts immediate short-term sales.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the key difference between Advertising and Personal Selling?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Advertising is impersonal mass communication lacking immediate feedback, whereas Personal Selling is face-to-face two-way dialogue adaptable to customer objections" },
            { id: "b", text: "Advertising is always free of cost" },
            { id: "c", text: "Personal Selling reaches millions simultaneously in one second" },
            { id: "d", text: "Advertising is illegal for consumer goods" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Personal selling allows instant customization and feedback; advertising delivers standardized mass reach at low per-person cost.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Consumer Protection",
      description:
        "Ch. 12 — Consumer Protection Act, 2019: Definition of Consumer, Six Consumer Rights, Responsibilities, Three-Tier Redressal Commissions & Pecuniary Limits, and Remedies.",
      htmlContent: `
        <h2>1. Consumer Protection Act, 2019 — Key Features</h2>
        <p>Replacing the 1986 Act, the <strong>Consumer Protection Act, 2019</strong> protects buyers of goods and services (including <strong>e-commerce</strong> and teleshopping—excluding goods bought for <em>resale or commercial purpose</em>) and establishes the <strong>CCPA (Central Consumer Protection Authority)</strong> against misleading ads.</p>

        <h2>2. Six Consumer Rights & Three-Tier Redressal Machinery</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Six Rights Under CPA 2019</span>
          <ul>
            <li><strong>1. Right to Safety:</strong> Protection against hazardous goods/appliances (look for ISI, AGMARK).</li>
            <li><strong>2. Right to be Informed:</strong> Complete info on price, ingredients, batch, expiry.</li>
            <li><strong>3. Right to Choose (Assurance):</strong> Freedom to pick from competitive variety without coercion.</li>
            <li><strong>4. Right to be Heard:</strong> File complaints &amp; have grievances considered by company customer-care cells.</li>
            <li><strong>5. Right to Seek Redressal:</strong> Replacement, refund, repair, compensation, or removal of deficiency.</li>
            <li><strong>6. Right to Consumer Education:</strong> Awareness of rights &amp; remedies ("Jago Grahak Jago").</li>
          </ul>
        </div>

        <table>
          <thead><tr><th>Redressal Tier</th><th>Pecuniary Jurisdiction (Value of Goods/Services PAID as Consideration)</th><th>Appeal Window</th></tr></thead>
          <tbody>
            <tr><td><strong>District Commission</strong></td><td>Up to <strong>₹1 Crore</strong> (Revised rules: ₹50 lakh; NCERT text: Up to ₹1 Crore)</td><td>To State Commission within <strong>45 days</strong></td></tr>
            <tr><td><strong>State Commission</strong></td><td>Exceeding ₹1 Crore up to <strong>₹10 Crore</strong></td><td>To National Commission within <strong>30 days</strong></td></tr>
            <tr><td><strong>National Commission (NCDRC)</strong></td><td>Exceeding <strong>₹10 Crore</strong></td><td>To <strong>Supreme Court</strong> within <strong>30 days</strong></td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Who Can File a Complaint?</span>
          <p><strong>Case:</strong> Ravi buys a pressure cooker without a cash memo; it bursts injuring his hand. Can he sue?</p>
          <p><strong>Analysis:</strong> Without a cash memo (legal proof of purchase), Ravi fails his primary <strong>Consumer Responsibility</strong> ("Insist on a Cash Memo"). Always keep bills, check ISI marks, and never be carried away by false ads!</p>
        </div>
      `,
      questions: [
        {
          text: "Under the Consumer Protection Act, 2019 (NCERT text), if a consumer paid ₹2.5 Crore as consideration for a defective luxury apartment and seeks redressal, where should the complaint be filed first?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "District Commission" },
            { id: "b", text: "State Commission (exceeds ₹1 Crore up to ₹10 Crore)" },
            { id: "c", text: "National Commission" },
            { id: "d", text: "High Court directly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Under CPA 2019, complaints exceeding ₹1 Crore and up to ₹10 Crore go to the State Commission.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which consumers or entities are covered under the definition of 'Consumer' in the Consumer Protection Act, 2019?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Any person who buys goods for personal or family use by paying consideration" },
            { id: "b", text: "A self-employed tailor buying a sewing machine to earn his livelihood" },
            { id: "c", text: "A customer purchasing electronics via an online e-commerce platform" },
            { id: "d", text: "A wholesale dealer purchasing 500 laptops strictly for commercial resale" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "Goods bought exclusively for self-employment livelihood ARE protected, whereas goods bought for commercial resale are excluded.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under CPA 2019, a consumer dissatisfied with a District Commission order can appeal to the State Commission within 45 days.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. CPA 2019 extended the District-to-State appeal window to 45 days (State-to-National and National-to-Supreme Court remain 30 days).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which consumer right empowers a buyer to expect replacement, refund, or compensation when a product turns out to be defective?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right to Safety" },
            { id: "b", text: "Right to Seek Redressal" },
            { id: "c", text: "Right to Choose" },
            { id: "d", text: "Right to be Informed" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Right to Seek Redressal ensures fair legal remedies—repair, replacement, refund, or punitive damages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS12_ECONOMICS: SeedSubjectSpec = {
  name: "Economics",
  description:
    "Rationalized NCERT Class 12 Economics (2026–27) — Complete mastery of Part A: Introductory Macroeconomics (National Income, Money & Banking, Income Determination & Multiplier, Government Budget, Balance of Payments) and Part B: Indian Economic Development (1947 to 1991 Reforms, Human Capital, Rural Development, Employment, Environment, and India-China-Pakistan Comparison).",
  books: [
    {
      title: "Class 12 Economics — Macroeconomics Formulas, Numericals & IED Timeline Compendium",
      author: "EduPulse Economics Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF handbook covering all 13 NCERT Class 12 Economics chapters: National Income three methods & GDP-Welfare, RBI Monetary Policy & Money Multiplier, AD-AS Investment Multiplier, Fiscal/Primary Deficits, BoP & Forex, and Indian Economic Development historical data.",
      fileName: "class12-economics-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Introductory Macroeconomics (Ch. 1 - 5)",
          lines: [
            "1. National Income: Gross - Dep = Net; Market Price - NIT = Factor Cost; Domestic + NFIA = National.",
            "   3 Methods: Value Added (GVA_mp = Value of Output - IC), Income (COE + OS + MI = NDP_fc), Expenditure (C + I + G + NX = GDP_mp). Real GDP = (Nominal GDP / Price Index)*100.",
            "2. Money & Banking: M1 = C + DD + OD; Credit Multiplier = 1 / LRR; RBI Tools (Repo, Reverse Repo, Bank Rate, CRR, SLR, OMO, Margin Requirement).",
            "3. Income & Employment: MPC + MPS = 1; APC + APS = 1; Equilibrium AD = AS (S = I); Multiplier k = 1/(1 - MPC) = 1/MPS; Inflationary vs Deflationary Gap.",
            "4. Government Budget: Revenue Deficit = Rev Exp - Rev Rec; Fiscal Deficit = Total Exp - Total Rec (excl. borrowings); Primary Deficit = Fiscal Deficit - Interest Payments.",
            "5. BoP & Forex: Current A/c (Goods, Services, Transfers) vs Capital A/c (FDI, FPI, Borrowings); Autonomous vs Accommodating; Flexible vs Managed Floating.",
          ],
        },
        {
          heading: "Part B: Indian Economic Development (Ch. 6 - 13)",
          lines: [
            "6. Eve of Independence (1947): Colonial de-industrialisation, zamindari stagnation, Suez Canal (1869), Railways (1850), TISCO (1907), Demographic transition (1921).",
            "7. 1950-1990: Five Year Plans (Mahalanobis 2nd Plan), IPR 1956, Karve Committee (1955), Green Revolution (HYV seeds), Land Reforms.",
            "8. LPG Reforms (1991): New Economic Policy (Stabilisation & Structural); Liberalisation, Privatisation, Globalisation (Outsourcing, WTO 1995), GST (2017).",
            "9-12. Human Capital (Health, Education, Migration), Rural Dev (NABARD 1982, SHGs, Operation Flood), Employment (Worker-Population Ratio, Casualisation), Environment (Carrying vs Absorptive capacity).",
            "13. India vs China vs Pakistan: GLF (1958), Cultural Revolution (1966-76), One-Child Policy (1979), HDI & sectoral growth comparison.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Economics — Part A: Introductory Macroeconomics Unit Exam",
      description:
        "Numerical and analytical exam covering National Income, Money & Banking, Income & Employment, Government Budget, and Balance of Payments (Chapters 1 to 5).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "National Income and Related Aggregates",
        "Money and Banking",
        "Determination of Income and Employment",
        "Government Budget and the Economy",
        "Balance of Payments",
      ],
    },
    {
      title: "Class 12 Economics — Part B: Indian Economic Development Unit Exam",
      description:
        "Comprehensive assessment covering Chapters 6 to 13: Eve of Independence, 1950-1990 Plans, 1991 LPG Reforms, Human Capital, Rural Development, Employment, Environment, and Comparative Development.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Indian Economy on the Eve of Independence",
        "Indian Economy 1950–1990",
        "Liberalisation, Privatisation and Globalisation: An Appraisal",
        "Human Capital Formation in India",
        "Rural Development",
        "Employment: Growth, Informalisation and Other Issues",
        "Environment and Sustainable Development",
        "Comparative Development Experiences of India and Its Neighbours",
      ],
    },
  ],
  chapters: [
    {
      title: "National Income and Related Aggregates",
      description:
        "Macro Ch. 1 — Circular Flow, Stock vs Flow, 3 Core Conversions, Value Added / Income / Expenditure Methods, Precautions, Real vs Nominal GDP, and GDP & Welfare.",
      htmlContent: `
        <h2>1. Three Golden Conversion Bridges</h2>
        <p>Every National Income aggregate converts seamlessly using three fundamental accounting identities:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Golden Identities</span>
          <ul>
            <li><strong>Gross vs Net:</strong> <span class="note-formula">Gross &minus; Depreciation (Consumption of Fixed Capital) = Net</span></li>
            <li><strong>Market Price vs Factor Cost:</strong> <span class="note-formula">MP &minus; Net Indirect Taxes (Indirect Taxes &minus; Subsidies) = FC</span></li>
            <li><strong>Domestic vs National:</strong> <span class="note-formula">Domestic + NFIA (Factor Income from Abroad &minus; to Abroad) = National</span></li>
          </ul>
        </div>

        <h2>2. Three Methods of Measuring National Income (NNP<sub>FC</sub>)</h2>
        <table>
          <thead><tr><th>Method</th><th>Core Formula &rarr; Initial Aggregate</th><th>Key Precautions (Avoid Double Counting!)</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Value Added (Product)</strong></td><td><span class="note-formula">&Sigma;GVA<sub>MP</sub> = (Sales + &Delta;Stock) &minus; Intermediate Consumption</span> &rarr; <strong>GDP<sub>MP</sub></strong></td><td>Exclude intermediate goods, second-hand goods (include brokerage!), transfer payments; include imputed rent of owner-occupied houses &amp; own-account production</td></tr>
            <tr><td><strong>2. Income Method</strong></td><td><span class="note-formula">COE + Operating Surplus (Rent + Royalty + Interest + Profit) + Mixed Income</span> &rarr; <strong>NDP<sub>FC</sub></strong></td><td>Profit = Corporate Tax + Dividend + Retained Earnings (do NOT add both Profit and Dividend!); exclude windfall gains (lotteries) &amp; transfer incomes</td></tr>
            <tr><td><strong>3. Expenditure Method</strong></td><td><span class="note-formula">PFCE + GFCE + GDCF (GFCF + &Delta;Stock) + Net Exports (X &minus; M)</span> &rarr; <strong>GDP<sub>MP</sub></strong></td><td>Watch out: if <em>Net</em> Domestic Capital Formation is given, add Depreciation to get Gross!</td></tr>
          </tbody>
        </table>

        <h2>3. Worked Numericals & Real vs Nominal GDP</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Income & Expenditure Methods Cross-Check</span>
          <p><strong>Given (₹ crore):</strong> PFCE = 800; GFCE = 300; Net Domestic Fixed Capital Formation = 200; Change in Stock = 50; Depreciation = 40; Net Exports = &minus;20; Net Indirect Taxes = 70; NFIA = &minus;30. Find <strong>NNP<sub>FC</sub></strong>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Gross Domestic Capital Formation = <span class="note-formula">NDFCF + Dep + &Delta;Stock = 200 + 40 + 50 = ₹290 cr</span>.</li>
            <li><span class="note-formula">GDP<sub>MP</sub> = 800 + 300 + 290 + (&minus;20) = ₹1,370 cr</span>.</li>
            <li><span class="note-formula">NNP<sub>FC</sub> = GDP<sub>MP</sub> &minus; Dep &minus; NIT + NFIA = 1,370 &minus; 40 &minus; 70 + (&minus;30) = ₹1,230 cr</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Real GDP & GDP Deflator</span>
          <p><span class="note-formula">Real GDP = (Nominal GDP / Price Index) &times; 100</span>. If Nominal GDP = ₹3,300 cr and GDP Deflator = 110, Real GDP = <span class="note-formula">(3,300 / 110) &times; 100 = ₹3,000 cr</span>. Remember <strong>GDP &amp; Welfare</strong> limitations: Income distribution, Non-monetary exchanges (homemaker services), Externalities (pollution), Composition of output (guns vs bread).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 12 Macroeconomics — Complete Formula Sheet",
          description: "All National Income, Multiplier, Deficit, and BoP formulas on one page.",
          htmlContent: `
            <h2>Macroeconomics Master Formula Sheet</h2>
            <ul>
              <li><span class="note-formula">NNP_fc = GDP_mp - Dep - NIT + NFIA</span></li>
              <li><span class="note-formula">Money Multiplier = 1 / LRR</span></li>
              <li><span class="note-formula">k = &Delta;Y / &Delta;I = 1 / (1 - MPC) = 1 / MPS</span></li>
              <li><span class="note-formula">Fiscal Deficit = Total Exp - (Rev Rec + Non-debt Capital Rec) = Total Borrowing</span></li>
              <li><span class="note-formula">Primary Deficit = Fiscal Deficit - Interest Payments</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Given NDP_FC = ₹2,400 crore, Consumption of Fixed Capital = ₹150 crore, Net Indirect Taxes = ₹200 crore, and Net Factor Income from Abroad = -₹50 crore, what is GNP_MP?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹2,700 crore" },
            { id: "b", text: "₹2,800 crore" },
            { id: "c", text: "₹2,500 crore" },
            { id: "d", text: "₹2,400 crore" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "GNP_MP = NDP_FC + Dep + NIT + NFIA = 2,400 + 150 + 200 + (-50) = ₹2,700 crore.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which items are EXCLUDED from Domestic Income (NDP_FC) to prevent double counting or non-productive inclusion?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Old-age pensions and scholarships (unilateral transfer payments)" },
            { id: "b", text: "Sale proceeds of a 5-year-old second-hand car (excluding dealer's brokerage)" },
            { id: "c", text: "Purchase of intermediate raw steel by a car manufacturer" },
            { id: "d", text: "Imputed rent of owner-occupied residential houses" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Imputed rent of self-occupied houses IS included in National Income; transfers, second-hand asset value, and intermediate inputs are excluded.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Real GDP is always a better indicator of economic growth than Nominal GDP because Real GDP is valued at constant base-year prices, eliminating inflation distortion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Real GDP captures genuine changes in physical volume of goods and services produced.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Compensation of Employees = ₹900 cr, Operating Surplus = ₹600 cr, Mixed Income = ₹300 cr, and NFIA = +₹40 cr, what is National Income (NNP_FC)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹1,800 crore" },
            { id: "b", text: "₹1,840 crore" },
            { id: "c", text: "₹1,760 crore" },
            { id: "d", text: "₹1,540 crore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NDP_FC = 900 + 600 + 300 = ₹1,800 cr. NNP_FC = NDP_FC + NFIA = 1,800 + 40 = ₹1,840 cr.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Money and Banking",
      description:
        "Macro Ch. 2 — Evolution & Functions of Money, Money Supply (M1), Commercial Bank Credit Creation (1/LRR), and RBI Central Bank Functions & Monetary Policy Tools.",
      htmlContent: `
        <h2>1. Money Supply (M1) & Commercial Bank Credit Creation</h2>
        <p><strong>Money Supply</strong> is a <em>stock</em> concept measured at a point in time: <span class="note-formula">M1 = C (Currency with public) + DD (Net Demand Deposits with banks) + OD (Other Deposits with RBI)</span>. Commercial banks create credit multiple times an initial deposit via the <strong>Money Multiplier</strong>:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Credit Creation Formula & Assumptions</span>
          <p><span class="note-formula">Money Multiplier = 1 / LRR</span> | <span class="note-formula">Total Deposits Created = Initial Deposit &times; (1 / LRR)</span> (where LRR = CRR + SLR). Assumes all payments pass through banks with zero cash leakage.</p>
        </div>

        <h2>2. RBI Central Bank Functions & Monetary Tools</h2>
        <table>
          <thead><tr><th>Tool / Function</th><th>During Inflation (Excess Demand)</th><th>During Deflation (Deficient Demand)</th></tr></thead>
          <tbody>
            <tr><td><strong>Repo Rate / Bank Rate</strong></td><td><strong>Increase</strong> &rArr; loans costlier &rArr; AD falls</td><td><strong>Decrease</strong> &rArr; loans cheaper &rArr; AD rises</td></tr>
            <tr><td><strong>CRR &amp; SLR (Legal Reserves)</strong></td><td><strong>Increase</strong> &rArr; excess lending capacity shrinks</td><td><strong>Decrease</strong> &rArr; banks lend more credit</td></tr>
            <tr><td><strong>Open Market Operations (OMO)</strong></td><td><strong>Sell</strong> govt securities &rArr; soaks liquidity</td><td><strong>Buy</strong> govt securities &rArr; injects liquidity</td></tr>
            <tr><td><strong>Margin Requirement (Qualitative)</strong></td><td><strong>Increase</strong> margin (e.g., 20% &rarr; 40%) &rArr; smaller loan against collateral</td><td><strong>Decrease</strong> margin &rArr; larger borrowing capacity</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Credit Creation Process</span>
          <p><strong>Problem:</strong> Initial primary deposit = ₹10,000 crore; LRR = 20% (0.20). Find Money Multiplier, Total Deposits, and Total Loans Created.</p>
          <p><strong>Solution:</strong> Multiplier = <span class="note-formula">1 / 0.20 = 5 times</span>. Total Deposits = <span class="note-formula">10,000 &times; 5 = ₹50,000 crore</span>. Total Reserves kept = ₹10,000 crore; Total Secondary Credit/Loans Created = <span class="note-formula">50,000 &minus; 10,000 = ₹40,000 crore</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "If the Legal Reserve Ratio (LRR) is 12.5% and initial primary deposits in commercial banks are ₹2,000 crore, what is the maximum total deposit creation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹10,000 crore" },
            { id: "b", text: "₹16,000 crore" },
            { id: "c", text: "₹25,000 crore" },
            { id: "d", text: "₹8,000 crore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Money Multiplier = 1 / 0.125 = 8. Total Deposits = 2,000 x 8 = ₹16,000 crore.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To curb severe inflation (excess demand) in the economy, which monetary policy actions should the RBI adopt?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increase Repo Rate and Cash Reserve Ratio (CRR)" },
            { id: "b", text: "Sell government securities in the Open Market (OMO)" },
            { id: "c", text: "Raise Margin Requirements on collateralized loans" },
            { id: "d", text: "Reduce Bank Rate and Statutory Liquidity Ratio (SLR)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Contractionary (dear money) policy raises policy rates, CRR, and margins while selling securities to soak up excess liquidity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under RBI's 'Lender of Last Resort' function, the central bank grants emergency loans to solvent commercial banks facing temporary liquidity crises against approved securities.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Acting as Lender of Last Resort protects depositor confidence and prevents systemic bank runs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the components of the M1 measure of Money Supply in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Currency held by public + Net Demand Deposits with banks + Other Deposits with RBI" },
            { id: "b", text: "Currency in RBI vaults + Time Deposits only" },
            { id: "c", text: "Foreign exchange reserves + Gold bullion" },
            { id: "d", text: "Inter-bank deposits only" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "M1 = C + DD + OD is the most liquid narrow-money measure; inter-bank deposits are excluded.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Determination of Income and Employment",
      description:
        "Macro Ch. 3 — Aggregate Demand & Supply, Consumption & Saving Functions (APC, MPC, APS, MPS), Keynesian Equilibrium (AD=AS / S=I), Investment Multiplier, and Excess/Deficient Demand.",
      htmlContent: `
        <h2>1. Keynesian Consumption, Saving & Equilibrium</h2>
        <p>In Keynes's short-run fixed-price model: <span class="note-formula">AD = C + I</span> (two-sector) and <span class="note-formula">AS = Y = C + S</span>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Linear Functions & Propensity Identities</span>
          <ul>
            <li><strong>Consumption Function:</strong> <span class="note-formula">C = c&#772; + bY</span> (c&#772; = autonomous consumption &gt; 0; <span class="note-formula">b = MPC = &Delta;C/&Delta;Y</span>).</li>
            <li><strong>Saving Function:</strong> <span class="note-formula">S = &minus;c&#772; + (1 &minus; b)Y</span> (where <span class="note-formula">1 &minus; b = MPS = &Delta;S/&Delta;Y</span>).</li>
            <li><strong>Key Identities:</strong> <span class="note-formula">APC + APS = 1</span> and <span class="note-formula">MPC + MPS = 1</span>. At Break-Even Point (Y = C), <span class="note-formula">APC = 1, APS = 0</span>!</li>
          </ul>
        </div>

        <h2>2. Investment Multiplier & Disequilibrium Adjustment</h2>
        <p><span class="note-formula">Multiplier (k) = &Delta;Y / &Delta;I = 1 / (1 &minus; MPC) = 1 / MPS</span> (ranges from 1 when MPC=0 to &infin; when MPC=1).</p>
        <ul>
          <li><strong>Ex-Ante S &gt; Ex-Ante I:</strong> Unplanned inventory piles up &rarr; firms cut output &rarr; Y falls until S = I.</li>
          <li><strong>Ex-Ante I &gt; Ex-Ante S:</strong> Unplanned inventory depletes &rarr; firms expand output &rarr; Y rises until S = I.</li>
          <li><strong>Inflationary Gap:</strong> Actual AD &gt; Full-employment AD (prices rise, output cannot). Fix: <em>Fiscal</em> (cut Govt spending, raise taxes) + <em>Monetary</em> (raise Repo/CRR/OMO sell).</li>
          <li><strong>Deflationary Gap:</strong> Actual AD &lt; Full-employment AD (involuntary unemployment). Fix: raise Govt spending, cut taxes, cut Repo/CRR, OMO buy.</li>
        </ul>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Equilibrium Income & Multiplier</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">C = 100 + 0.8Y</span> and Autonomous Investment <span class="note-formula">I = 300</span>. Find (a) Equilibrium Y, (b) Saving at equilibrium, (c) New Y if I increases by 50.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(a) <span class="note-formula">Y = C + I &rArr; Y = 100 + 0.8Y + 300 &rArr; 0.2Y = 400 &rArr; Y = ₹2,000 cr</span>.</li>
            <li>(b) At equilibrium, <span class="note-formula">S = I = ₹300 cr</span> (Check: <span class="note-formula">S = &minus;100 + 0.2(2,000) = 300</span>).</li>
            <li>(c) <span class="note-formula">k = 1 / (1 &minus; 0.8) = 5</span> &rArr; <span class="note-formula">&Delta;Y = 5 &times; 50 = ₹250 cr</span> &rArr; New Y = <strong>₹2,250 cr</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In an economy, C = 80 + 0.75Y and Autonomous Investment I = ₹220 crore. What is the Equilibrium Level of Income (Y) and Investment Multiplier (k)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Y = ₹1,200 crore; k = 4" },
            { id: "b", text: "Y = ₹900 crore; k = 3" },
            { id: "c", text: "Y = ₹1,500 crore; k = 5" },
            { id: "d", text: "Y = ₹1,000 crore; k = 2.5" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Y = 80 + 0.75Y + 220 -> 0.25Y = 300 -> Y = ₹1,200 cr. Multiplier k = 1/(1 - 0.75) = 1/0.25 = 4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are ALWAYS true regarding Keynesian Consumption and Saving functions?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "MPC + MPS = 1 and APC + APS = 1" },
            { id: "b", text: "When income is below the break-even level (C > Y), APS is negative (dissaving)" },
            { id: "c", text: "If Ex-Ante Saving exceeds Ex-Ante Investment, inventories pile up and output contracts" },
            { id: "d", text: "Average Propensity to Consume (APC) can never be greater than 1" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "At very low income levels (including Y=0 where C = c_bar > 0), C > Y so APC > 1 and APS < 0! Thus d is false.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If MPC = 0.8 and an extra ₹100 crore is invested, total Consumption expenditure across all rounds increases by ₹400 crore while Income increases by ₹500 crore.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. k = 5 -> ΔY = 500 cr. ΔC = MPC × ΔY = 0.8 × 500 = ₹400 cr (and ΔS = ₹100 cr = ΔI).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which fiscal policy step helps close a 'Deflationary Gap' (Deficient Demand)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Increasing Government capital expenditure and lowering income tax rates" },
            { id: "b", text: "Cutting government welfare schemes and raising GST" },
            { id: "c", text: "Raising Repo Rate and selling bonds" },
            { id: "d", text: "Doubling CRR" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Expansionary fiscal policy (higher government spending + lower taxes) boosts Aggregate Demand to restore full employment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Government Budget and the Economy",
      description:
        "Macro Ch. 4 — Objectives of Budget (Allocation, Redistribution, Stabilisation), Revenue vs Capital Receipts & Expenditure, Direct vs Indirect Taxes, and Three Budget Deficits.",
      htmlContent: `
        <h2>1. Budget Structure: Revenue vs Capital Rule</h2>
        <p>A Government Budget is an annual financial statement of estimated receipts and expenditures for a fiscal year (1 April – 31 March). Apply the two-question test for classification:</p>
        <table>
          <thead><tr><th>Category</th><th>Criteria (Asset / Liability Impact)</th><th>Examples</th></tr></thead>
          <tbody>
            <tr><td><strong>Revenue Receipts</strong></td><td>Neither creates liability NOR reduces assets</td><td>Tax Revenue (Direct: Income/Corp Tax; Indirect: GST) + Non-Tax (Fees, Fines, Dividends from PSUs, Grants)</td></tr>
            <tr><td><strong>Capital Receipts</strong></td><td>EITHER creates liability OR reduces assets</td><td>Borrowings (creates liability), Recovery of Loans (reduces financial asset), Disinvestment proceeds (reduces equity asset)</td></tr>
            <tr><td><strong>Revenue Expenditure</strong></td><td>Neither creates asset NOR reduces liability</td><td>Salaries, pensions, subsidies, interest payments, defence maintenance, grants to states</td></tr>
            <tr><td><strong>Capital Expenditure</strong></td><td>EITHER creates asset OR reduces liability</td><td>Building highways/schools, purchasing machinery, loans given to states, repayment of past loans</td></tr>
          </tbody>
        </table>

        <h2>2. Three Deficit Formulas & Implications</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Deficit Identities (Guaranteed Numerical!)</span>
          <ul>
            <li><span class="note-formula">Revenue Deficit = Revenue Expenditure &minus; Revenue Receipts</span> (signifies govt dissaving for consumption).</li>
            <li><span class="note-formula">Fiscal Deficit = Total Expenditure &minus; (Revenue Receipts + Non-Debt Capital Receipts) = Total Borrowing Requirement</span>.</li>
            <li><span class="note-formula">Primary Deficit = Fiscal Deficit &minus; Interest Payments</span> (if Primary Deficit = 0, govt is borrowing solely to pay past interest!).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Computing All Three Deficits</span>
          <p><strong>Given (₹ cr):</strong> Rev Receipts = 500; Rev Exp = 650; Cap Exp = 350; Recovery of Loans = 40; Disinvestment = 60; Interest Payments = 90.</p>
          <ul>
            <li><strong>Revenue Deficit</strong> = <span class="note-formula">650 &minus; 500 = ₹150 cr</span>.</li>
            <li><strong>Fiscal Deficit</strong> = <span class="note-formula">(650 + 350) &minus; (500 + 40 + 60) = 1,000 &minus; 600 = ₹400 cr</span> (Borrowings!).</li>
            <li><strong>Primary Deficit</strong> = <span class="note-formula">400 &minus; 90 = ₹310 cr</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If Fiscal Deficit is ₹65,000 crore and Interest Payments are ₹18,000 crore, what is the Primary Deficit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹83,000 crore" },
            { id: "b", text: "₹47,000 crore" },
            { id: "c", text: "₹18,000 crore" },
            { id: "d", text: "₹65,000 crore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Primary Deficit = Fiscal Deficit - Interest Payments = 65,000 - 18,000 = ₹47,000 crore.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which items are classified as 'Capital Receipts' of the Central Government?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Disinvestment proceeds from selling PSU shares" },
            { id: "b", text: "Recovery of loans previously granted to State Governments" },
            { id: "c", text: "Market borrowings from public and RBI" },
            { id: "d", text: "Goods and Services Tax (GST) and Corporate Tax collections" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Taxes are Revenue Receipts; disinvestment, loan recovery, and borrowings either reduce assets or create liabilities (Capital Receipts).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Repayment of an existing government loan is a Revenue Expenditure because it happens regularly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Repayment of loan principal reduces the government's liability, making it a Capital Expenditure (whereas interest payment is Revenue Expenditure).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using progressive taxation and free public healthcare/subsidies to narrow the gap between rich and poor reflects which budget objective?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Economic Growth" },
            { id: "b", text: "Redistribution of Income and Wealth" },
            { id: "c", text: "Economic Stability" },
            { id: "d", text: "Management of Public Enterprises" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Taxing higher incomes at steeper rates and funding welfare transfers redistributes income equitably.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Balance of Payments",
      description:
        "Macro Ch. 5 — Current vs Capital Account, Balance of Trade vs BoP, Autonomous vs Accommodating Transactions, and Foreign Exchange Rate Systems (Fixed, Flexible, Managed Floating).",
      htmlContent: `
        <h2>1. Balance of Payments (BoP) Structure</h2>
        <p><strong>BoP</strong> systematically records all economic transactions between residents of a country and the rest of the world during a fiscal year using double-entry bookkeeping (Inflows = Credit +, Outflows = Debit &minus;).</p>
        <table>
          <thead><tr><th>Account</th><th>Sub-components</th><th>Balance Concept</th></tr></thead>
          <tbody>
            <tr><td><strong>Current Account</strong> (Flows—no asset/liability shift)</td><td>(1) Visible Trade (Exports &amp; Imports of Goods = <em>Balance of Trade</em>); (2) Invisibles (Services: IT/shipping, Investment Income, Unilateral Transfers/Remittances)</td><td>Current Account Surplus/Deficit</td></tr>
            <tr><td><strong>Capital Account</strong> (Asset/Liability shifts)</td><td>Foreign Investment (<strong>FDI</strong>—long-term control vs <strong>FPI/FII</strong>—portfolio stocks), External Borrowings/Loans, Banking Capital, NRI Deposits</td><td>Capital Account Surplus/Deficit</td></tr>
            <tr><td><strong>Official Reserves</strong></td><td>RBI Foreign Exchange Reserves changes</td><td>Accommodating item balancing BoP</td></tr>
          </tbody>
        </table>

        <h2>2. Autonomous vs Accommodating & Exchange Rate Systems</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Above-the-Line vs Below-the-Line</span>
          <ul>
            <li><strong>Autonomous Transactions ("Above the line"):</strong> Undertaken for <em>profit motive</em> independent of BoP state (e.g., exports, FDI). BoP surplus/deficit arises from autonomous items!</li>
            <li><strong>Accommodating Transactions ("Below the line"):</strong> Undertaken by monetary authority (RBI) solely to bridge BoP gap (reserve drawdowns, IMF loans).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Currency Depreciation vs Devaluation</span>
          <p><strong>Depreciation:</strong> Market-driven fall in rupee value under <em>Flexible Exchange Rate</em> (₹80/$ &rarr; ₹85/$). Makes Indian exports <strong>cheaper</strong> (exports rise) and imports <strong>costlier</strong> (imports fall). <strong>Devaluation:</strong> Deliberate official reduction by govt/RBI under <em>Fixed Exchange Rate</em>. India follows <strong>Managed Floating ("Dirty Floating")</strong>—market forces determine rate while RBI intervenes to curb extreme volatility.</p>
        </div>
      `,
      questions: [
        {
          text: "Which transactions are recorded in the Current Account of India's Balance of Payments?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Export of software services and import of crude oil" },
            { id: "b", text: "Remittances sent home by Indians working abroad (unilateral transfers)" },
            { id: "c", text: "Dividends and interest received on past foreign investments" },
            { id: "d", text: "Foreign Direct Investment (FDI) by a foreign automaker setting up a factory in Chennai" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "FDI alters international asset ownership and belongs to the Capital Account; goods, services, investment income, and transfers belong to the Current Account.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the US Dollar exchange rate rises from ₹82 to ₹86 purely due to higher demand for dollars in the forex market, what has happened to the Indian Rupee?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Appreciation of Indian Rupee" },
            { id: "b", text: "Depreciation of Indian Rupee (likely boosting Indian exports and making imports costlier)" },
            { id: "c", text: "Revaluation by RBI" },
            { id: "d", text: "Devaluation under fixed peg" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "More rupees needed per dollar means the rupee fell in market value (Depreciation), making Indian goods cheaper for foreign buyers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: 'Accommodating items' are also called 'above-the-line' items because they are driven purely by profit motive.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Autonomous items are 'above-the-line' (profit-driven); Accommodating items are 'below-the-line' (compensatory RBI/IMF balancing flows).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "India's current exchange rate regime, where market demand/supply determine the rate with occasional RBI intervention to curb volatility, is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gold Standard Fixed Exchange Rate" },
            { id: "b", text: "Managed Floating Exchange Rate System" },
            { id: "c", text: "Bretton Woods Peg" },
            { id: "d", text: "Pure Currency Board" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Managed floating blends flexible market determination with central bank stabilization.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Indian Economy on the Eve of Independence",
      description:
        "IED Ch. 1 — Colonial Exploitation across Agriculture (Zamindari), Systematic De-industrialisation, Foreign Trade Drain (Suez Canal 1869), Demographic Profile (1921), and Railways.",
      htmlContent: `
        <h2>1. Colonial Economic Drain Across Sectors</h2>
        <p>Before British rule, India was renowned for cotton/silk textiles, metal/stone works (like Bengal's <em>Daccai Muslin</em>). British rule transformed India into a <strong>supplier of raw materials</strong> and <strong>captive market for British finished goods</strong>.</p>
        <table>
          <thead><tr><th>Sector</th><th>Colonial Impact &amp; Key Landmarks</th></tr></thead>
          <tbody>
            <tr><td><strong>Agriculture</strong></td><td>85% population dependent yet stagnant/low productivity; <strong>Zamindari System</strong> (Bengal Presidency) extracted high <em>lagaan</em> without farm investment; forced commercialisation (indigo/cotton); Partition lost fertile West Punjab &amp; East Bengal jute</td></tr>
            <tr><td><strong>Industry</strong></td><td>Two-fold <strong>De-industrialisation</strong>: ruined handicrafts via discriminatory tariffs, while providing almost no modern capital-goods industry; <strong>TISCO</strong> incorporated only in <strong>1907</strong></td></tr>
            <tr><td><strong>Foreign Trade</strong></td><td>Britain held monopoly control (&gt;50% trade); <strong>Suez Canal (1869)</strong> slashed transport cost; export surplus did NOT bring gold/silver—used to finance British war &amp; colonial administrative expenses ("Drain of Wealth")</td></tr>
            <tr><td><strong>Demographics (1921)</strong></td><td>First census: <strong>1881</strong>. <strong>1921 = Year of Great Divide</strong> (Stage 2 transition); overall literacy &lt;16% (female ~7%), IMR ~218/1,000, life expectancy ~32 years</td></tr>
            <tr><td><strong>Infrastructure</strong></td><td><strong>Railways (1850)</strong> broke geographic barriers &amp; commercialised agriculture, yet primarily served British troop movement and raw material export to ports</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Note on Economists Estimating Colonial National Income</span>
          <p>Key individual estimators: Dadabhai Naoroji, William Digby, Findlay Shirras, <strong>V.K.R.V. Rao</strong> (most significant estimates!), and R.C. Desai. During the first half of the 20th century, real output grew &lt;2% and per capita output by ~0.5% per year.</p>
        </div>
      `,
      questions: [
        {
          text: "Which year is known as the 'Year of Great Divide' in India's demographic history?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1881" },
            { id: "b", text: "1921" },
            { id: "c", text: "1947" },
            { id: "d", text: "1907" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Before 1921 India was in Stage 1 of demographic transition (high birth & high death rates); after 1921 it entered Stage 2 with steady population growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the British government's two-fold motive behind the systematic de-industrialisation of India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "To reduce India to a mere exporter of cheap raw materials for British factories" },
            { id: "b", text: "To turn India into a sprawling captive market for finished British manufactured goods" },
            { id: "c", text: "To develop heavy capital-goods manufacturing inside India" },
            { id: "d", text: "To destroy Indian handicraft exports using discriminatory tariff policies" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Britain deliberately discouraged capital-goods industry in India while flooding Indian markets with duty-free British manufactures.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Opening of the Suez Canal in 1869 intensified British control over India's foreign trade by drastically reducing sea-route distance and cost between India and Britain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Direct access via Suez eliminated sailing around Africa, tightening Britain's trade monopoly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Whose estimates of India's National and Per Capita Income during the colonial period were considered the most significant?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dr. V.K.R.V. Rao" },
            { id: "b", text: "Lord Curzon" },
            { id: "c", text: "Adam Smith" },
            { id: "d", text: "P.C. Mahalanobis" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Among colonial-era economists (Naoroji, Digby, Shirras, Rao, Desai), V.K.R.V. Rao's scientific estimates stood out.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Indian Economy 1950–1990",
      description:
        "IED Ch. 2 — Goals of Five-Year Plans (Growth, Modernisation, Self-Reliance, Equity), Agriculture (Land Reforms & Green Revolution), Industrial Policy Resolution 1956, SSI (Karve Committee), and Inward-Looking Trade Strategy.",
      htmlContent: `
        <h2>1. Four Long-Term Goals of Planning (1950–1990)</h2>
        <p>India adopted a <strong>Mixed Economy</strong> guided by the Planning Commission (1950; architect of 2nd Plan: <strong>P.C. Mahalanobis</strong>) pursuing four pillars: <strong>Growth</strong>, <strong>Modernisation</strong> (tech + social outlook like gender equality), <strong>Self-Reliance</strong> (reducing foreign food/tech dependence), and <strong>Equity</strong>.</p>

        <h2>2. Agriculture, Industry (IPR 1956) & Trade Policy</h2>
        <table>
          <thead><tr><th>Policy Area</th><th>Key Reforms &amp; Critical Evaluation</th></tr></thead>
          <tbody>
            <tr><td><strong>Land Reforms</strong></td><td>Abolition of intermediaries (zamindars) + <strong>Land Ceiling</strong>. Succeeded in <strong>Kerala &amp; West Bengal</strong>; elsewhere landlords used loopholes ("self-cultivation" evictions &amp; registering land in relatives' names)</td></tr>
            <tr><td><strong>Green Revolution (1960s–70s)</strong></td><td>HYV seeds (wheat/rice) + fertilisers + assured irrigation (Punjab, AP, TN). Brought <strong>marketable surplus</strong> &amp; food self-sufficiency, but initially widened rich-poor gap until govt provided cheap loans to small farmers</td></tr>
            <tr><td><strong>IPR 1956 (License Raj)</strong></td><td>3 Schedules: A (17 exclusive state industries), B (12 state-led + private supplement), C (private under strict licensing). <strong>Karve Committee (1955)</strong> promoted rural <strong>Small-Scale Industries (SSIs)</strong> (investment ceiling)</td></tr>
            <tr><td><strong>Trade Policy</strong></td><td><strong>Import Substitution (Inward-Looking)</strong> via high <em>Tariffs</em> &amp; <em>Quotas</em> to shield domestic infant industries—later caused inefficiency &amp; Permit License Raj</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which two states achieved the greatest success in implementing Land Reforms (abolition of intermediaries and land ceilings) between 1950 and 1990?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Punjab and Haryana" },
            { id: "b", text: "Kerala and West Bengal" },
            { id: "c", text: "Bihar and Rajasthan" },
            { id: "d", text: "Maharashtra and Gujarat" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Kerala and West Bengal had governments committed to land-to-the-tiller policy, making land reforms notably successful there.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the Industrial Policy Resolution (IPR) 1956 and Trade Policy of 1950–1990?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Schedule A reserved 17 strategic industries exclusively for the Public Sector" },
            { id: "b", text: "Private industries under Schedule C required strict government licenses to open or expand" },
            { id: "c", text: "Import substitution protected domestic industries using high tariffs and import quotas" },
            { id: "d", text: "Free-trade zero-tariff imports were allowed for all consumer luxury goods" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "India pursued strict protectionist import substitution, NOT free trade, during 1950–1990.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the context of India's planning goals, 'Modernisation' refers exclusively to adopting new factory machinery and ignores social changes like women's empowerment.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. NCERT explicitly defines Modernisation as BOTH technological upgradation AND progressive change in social outlook (such as gender equality).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is widely regarded as the chief architect of India's Second Five-Year Plan emphasizing heavy industry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P.C. Mahalanobis" },
            { id: "b", text: "M.S. Swaminathan" },
            { id: "c", text: "Dr. Manmohan Singh" },
            { id: "d", text: "C.D. Deshmukh" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Prasanta Chandra Mahalanobis formulated the Second Five-Year Plan model (1956–61).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Liberalisation, Privatisation and Globalisation: An Appraisal",
      description:
        "IED Ch. 3 — 1991 BoP Crisis, Stabilisation vs Structural Reforms, Liberalisation (Industrial/Financial/Tax/Forex/Trade), Privatisation (Navratnas/Disinvestment), Globalisation & WTO, Demonetisation & GST.",
      htmlContent: `
        <h2>1. The 1991 Crisis & New Economic Policy (NEP)</h2>
        <p>By 1991, India faced unsustainable fiscal deficits, soaring inflation, Gulf War oil shock, and forex reserves barely enough for <strong>two weeks of imports</strong>. Borrowing $7 billion from the <strong>IMF &amp; World Bank</strong> required launching NEP 1991: <strong>Stabilisation</strong> (short-term BoP &amp; inflation control) + <strong>Structural Reforms</strong> (LPG).</p>

        <h2>2. Pillars of LPG Reforms</h2>
        <table>
          <thead><tr><th>Pillar</th><th>Key Concrete Measures</th></tr></thead>
          <tbody>
            <tr><td><strong>Liberalisation</strong></td><td>Abolished industrial licensing (except alcohol, cigarettes, hazardous chemicals, industrial explosives, electronics/aerospace, drugs); reserved sectors cut to atomic energy &amp; railways; RBI shifted from regulator to <strong>facilitator</strong>; 1991 Rupee <strong>devaluation</strong> followed by market-determined forex; tax rate cuts &amp; <strong>GST (2017)</strong> ("One Nation, One Tax")</td></tr>
            <tr><td><strong>Privatisation</strong></td><td>Shedding govt ownership via <strong>Disinvestment</strong> (partial equity sale) or full privatisation; granting managerial autonomy via <strong>Maharatna / Navratna / Miniratna</strong> status (e.g., BHEL, IOCL, ONGC)</td></tr>
            <tr><td><strong>Globalisation</strong></td><td>Integrating with world economy; India became a major <strong>Outsourcing</strong> hub (IT, BPO, KPO due to low wages + skilled English talent); joined <strong>WTO (1995)</strong> replacing GATT</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Critical Appraisal of 1991 Reforms</span>
          <p><strong>Wins:</strong> GDP growth surged (~6–8%), forex reserves boomed, IT/services flourished. <strong>Concerns:</strong> Neglect of <strong>agriculture</strong> (cut public irrigation/fertiliser subsidies exposed farmers to global price drops), <strong>jobless growth</strong>, uneven tax-GDP growth, and disproportionate urban/service tilt.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did India approach the IMF and World Bank for a $7 billion loan in 1991?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "India had excessive foreign exchange reserves and zero inflation" },
            { id: "b", text: "India faced a severe Balance of Payments crisis with forex reserves barely sufficient for two weeks of imports" },
            { id: "c", text: "To fund the First Five-Year Plan" },
            { id: "d", text: "To abolish the Reserve Bank of India" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "High fiscal deficits, Gulf War oil prices, and falling remittances left India with barely 2 weeks of import cover.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which measures were part of 'Liberalisation' under India's New Economic Policy of 1991?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Abolishing industrial licensing for almost all industries barring a few strategic/hazardous categories" },
            { id: "b", text: "Shifting RBI's role from strict regulator to facilitator of the financial sector" },
            { id: "c", text: "Removing quantitative restrictions (quotas) on imports and lowering peak customs tariffs" },
            { id: "d", text: "Expanding the MRTP asset limit to tighten government control over private expansion" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The MRTP Act asset threshold restriction was relaxed/abolished (later replaced by Competition Act) to free private firms from bureaucratic licensing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Strategic Maharatna and Navratna status was introduced to grant greater operational and financial autonomy to well-performing Public Sector Undertakings rather than immediately selling them off.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Granting Navratna/Maharatna status boosted efficiency and global competitiveness of top PSUs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which major negative criticism is associated with the post-1991 LPG reforms in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Excessive growth in agricultural public investment" },
            { id: "b", text: "Slowdown in agricultural growth and 'jobless growth' despite rapid expansion in services" },
            { id: "c", text: "Collapse of India's IT outsourcing sector" },
            { id: "d", text: "Permanent depletion of foreign exchange reserves" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Post-1991, public investment in agricultural infrastructure declined and manufacturing employment lagged GDP growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Human Capital Formation in India",
      description:
        "IED Ch. 4 — Physical vs Human Capital, Five Sources (Education, Health, On-the-Job Training, Migration, Information), Education Spending & NEP/Regulatory Bodies.",
      htmlContent: `
        <h2>1. Physical vs Human Capital & Five Sources</h2>
        <p><strong>Human Capital</strong> is the stock of skill, expertise, education, and health embodied in a nation's people at a point in time; <strong>Human Capital Formation (HCF)</strong> is the process of adding to that stock over time.</p>
        <table>
          <thead><tr><th>Source of HCF</th><th>Economic Rationale</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Education</strong></td><td>Raises productivity, innovation, &amp; lifetime earnings (<strong>Education Commission 1964–66</strong> &amp; <strong>Tapas Majumdar Committee 1999</strong> recommended spending <strong>6% of GDP</strong>; Education Cess 2% then 4% Health &amp; Edu Cess; RTE Act 2009)</td></tr>
            <tr><td><strong>2. Health</strong></td><td>Preventive (vaccination), Curative (medical care), Social medicine (clean water/sanitation) boost productive work-days</td></tr>
            <tr><td><strong>3. On-the-Job Training</strong></td><td>Firms invest in skills (campus or internal) because productivity gains exceed training cost</td></tr>
            <tr><td><strong>4. Migration</strong></td><td>People move (rural&rarr;urban, India&rarr;abroad) when expected higher earnings outweigh transport &amp; psychic costs</td></tr>
            <tr><td><strong>5. Information</strong></td><td>Spending to discover job markets, salaries, and educational quality improves allocative efficiency</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Human Capital vs Human Development</span>
          <p><strong>Human Capital</strong> treats education &amp; health as <em>means</em> to raise labour productivity; <strong>Human Development</strong> treats them as <em>ends in themselves</em>—integral to human dignity and freedom even if they don't directly raise output!</p>
        </div>
      `,
      questions: [
        {
          text: "Which distinction accurately differentiates 'Human Capital' from 'Human Development'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Human Capital views education and health as means to raise productivity, whereas Human Development considers them valuable ends in themselves for human well-being" },
            { id: "b", text: "Human Capital applies only to factories, whereas Human Development applies only to farms" },
            { id: "c", text: "Human Capital is intangible while Physical Capital is invisible" },
            { id: "d", text: "There is no conceptual difference between them" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In the Human Capital view, investment in humans is justified by higher output; Human Development sees basic health and literacy as fundamental human entitlements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which five factors are recognized in NCERT as key sources of Human Capital Formation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Expenditure on Education and Health" },
            { id: "b", text: "Expenditure on On-the-Job Training" },
            { id: "c", text: "Expenditure on Migration and Information" },
            { id: "d", text: "Hoarding gold and speculative real estate" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Education, Health, On-the-Job Training, Migration, and Information are the five core sources of Human Capital Formation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Education Commission (1964–66) recommended that India spend at least 6% of its GDP on education.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Both the Kothari/Education Commission (1964–66) and the Tapas Majumdar Committee stressed the 6% GDP benchmark.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which regulatory body oversees university and higher-education standards in India alongside AICTE (technical) and ICMR (medical research)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "UGC (University Grants Commission)" },
            { id: "b", text: "NABARD" },
            { id: "c", text: "SEBI" },
            { id: "d", text: "TRAI" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NCERT, UGC, AICTE, and ICMR regulate school, university, technical, and health education/research in India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Rural Development",
      description:
        "IED Ch. 5 — Rural Credit (NABARD 1982, SHGs, Kudumbashree), Agricultural Marketing Reforms (MSP, Regulated Markets, e-NAM), Diversification (Operation Flood, Golden Revolution), and Organic Farming.",
      htmlContent: `
        <h2>1. Rural Credit & Agricultural Marketing</h2>
        <p>Rural development hinges on breaking moneylender debt traps and ensuring fair farm-gate prices:</p>
        <ul>
          <li><strong>Institutional Credit:</strong> Commercial Banks, RRBs, Cooperatives, and Land Development Banks coordinated by <strong>NABARD (est. 1982)</strong> as apex body. <strong>Self-Help Groups (SHGs)</strong> (e.g., Kerala's <em>Kudumbashree</em>) pool micro-thrift savings and lend without collateral at low rates—empowering rural women.</li>
          <li><strong>4 Marketing Pillars:</strong> (1) Regulation of mandis, (2) Physical infrastructure (cold storages, roads), (3) Cooperative marketing (like Gujarat's <strong>AMUL / Operation Flood</strong>), (4) Policy instruments (<strong>MSP</strong>, Buffer Stocks via FCI, PDS). Alternative direct channels: <em>Apni Mandi</em> (Punjab), <em>Rythu Bazars</em> (AP/Telangana), <em>Uzhavar Sandies</em> (TN).</li>
        </ul>

        <h2>2. Agricultural Diversification & Organic Farming</h2>
        <table>
          <thead><tr><th>Non-Farm Sector</th><th>Significance / Key Revolution</th></tr></thead>
          <tbody>
            <tr><td><strong>Animal Husbandry &amp; Dairying</strong></td><td><strong>Operation Flood (White Revolution)</strong> led by Verghese Kurien made India the world's top milk producer via dairy cooperatives</td></tr>
            <tr><td><strong>Horticulture</strong></td><td>Fruits, vegetables, flowers, spices (<strong>Golden Revolution</strong> 1991–2003); contributes ~1/3rd of agricultural output</td></tr>
            <tr><td><strong>Fisheries &amp; IT</strong></td><td>Inland &amp; marine fishing ("blue sector"); rural kiosks &amp; weather/price forecasts</td></tr>
            <tr><td><strong>Organic Farming</strong></td><td>Eco-friendly chemical-free farming: restores soil health, lower input cost, high export value—yet faces <em>initial lower yields, shorter shelf life, and limited marketing awareness</em></td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which apex national bank was established in 1982 to coordinate the activities of all institutions involved in rural financing in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "SIDBI" },
            { id: "b", text: "NABARD (National Bank for Agriculture and Rural Development)" },
            { id: "c", text: "EXIM Bank" },
            { id: "d", text: "SEBI" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NABARD (est. 12 July 1982) serves as the apex refinancing and supervisory body for rural credit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which benefits and challenges apply to Organic Farming in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Substitutes expensive synthetic fertilisers/pesticides with locally produced organic inputs" },
            { id: "b", text: "Generates higher export income and restores long-term soil fertility" },
            { id: "c", text: "Initially suffers from slightly lower yields, shorter shelf life of produce, and inadequate marketing infrastructure" },
            { id: "d", text: "Eliminates the need for any labour or crop management" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Organic farming actually requires MORE labour input than conventional farming (generating rural employment!) while facing initial yield/shelf-life constraints.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under 'Operation Flood', dairy farmers pooled milk through multi-tier cooperative societies (like Amul) ensuring assured fair prices and turning India into the world's largest milk producer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Started in 1970 (Anand Pattern), Operation Flood revolutionized India's dairy cooperative movement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are Self-Help Groups (SHGs) especially effective in empowering rural women?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They provide collateral-free micro-credit at reasonable interest rates out of pooled small savings" },
            { id: "b", text: "They distribute free luxury imported goods" },
            { id: "c", text: "They lend exclusively to large corporate agribusinesses" },
            { id: "d", text: "They require heavy land mortgage collateral" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "SHGs bypass strict bank collateral barriers through peer-monitored micro-thrift and micro-credit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Employment: Growth, Informalisation and Other Issues",
      description:
        "IED Ch. 6 — Worker-Population Ratio, Self-Employed vs Regular Salaried vs Casual Wage Labourers, Jobless Growth, Casualisation & Informalisation, and Types of Unemployment.",
      htmlContent: `
        <h2>1. Workforce Metrics & Structure</h2>
        <p><span class="note-formula">Worker-Population Ratio = (Total Number of Workers / Total Population) &times; 100</span>. Higher in rural areas (~35–42%) than urban areas due to early entry out of economic necessity; female participation is significantly understated when unpaid domestic/care work is excluded.</p>
        <table>
          <thead><tr><th>Employment Status</th><th>Definition</th><th>Trend in India</th></tr></thead>
          <tbody>
            <tr><td><strong>Self-Employed (~52%)</strong></td><td>Own &amp; operate own enterprise (farmers, shopkeepers)</td><td>Largest category in India</td></tr>
            <tr><td><strong>Casual Wage Labourers (~25–30%)</strong></td><td>Daily/irregular wage earners with no social security</td><td>Rise in share = <strong>Casualisation of Workforce</strong></td></tr>
            <tr><td><strong>Regular Salaried (~22–23%)</strong></td><td>Regular wages + formal benefits</td><td>Higher in urban men; smallest rural share</td></tr>
          </tbody>
        </table>

        <h2>2. Key Issues: Jobless Growth, Informalisation & Unemployment</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Crucial Exam Concepts</span>
          <ul>
            <li><strong>Jobless Growth:</strong> GDP grows rapidly (~6–8%) via capital/tech-intensive sectors without corresponding employment growth (~1–2%).</li>
            <li><strong>Informalisation of Workforce:</strong> Shift from <em>Formal Sector</em> (&ge;10 hired workers, social security, trade unions—~6–7% of workforce) toward <em>Informal Sector</em> (&lt;10 workers, no PF/gratuity/job security—&gt;90% of Indian workers!).</li>
            <li><strong>Types of Unemployment:</strong> <em>Open</em> (willing &amp; able, zero work), <em>Disguised</em> (Marginal Productivity = 0, typical in Indian agriculture), <em>Seasonal</em> (off-harvest farm lull).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "On a 2-hectare family farm where 4 workers can produce the exact same maximum wheat output, 7 family members are working. What type of unemployment do the extra 3 workers represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Frictional Unemployment" },
            { id: "b", text: "Disguised Unemployment (Marginal Productivity = Zero)" },
            { id: "c", text: "Cyclical Unemployment" },
            { id: "d", text: "Structural Unemployment" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Disguised unemployment occurs when more people are engaged than needed, so withdrawing surplus labour causes zero fall in total output.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which features distinguish the Formal Sector from the Informal Sector in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Formal sector establishments employ 10 or more hired workers" },
            { id: "b", text: "Formal sector workers receive social security benefits like Provident Fund, gratuity, and paid leave" },
            { id: "c", text: "Over 90% of India's workforce is engaged in the Informal Sector" },
            { id: "d", text: "Informal sector workers enjoy full statutory pension and trade-union protection" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Informal workers lack regular income, social security benefits, and formal statutory protection.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Jobless Growth' refers to a phenomenon where Gross Domestic Product (GDP) grows rapidly without generating a proportionate expansion in employment opportunities.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Since the 1990s, India saw widening gaps between GDP growth rate and employment growth rate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the Worker-Population Ratio typically higher in rural India than in urban India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Poverty forces rural people—including women and youth—into early agricultural/casual work instead of prolonged higher education" },
            { id: "b", text: "Urban residents do not need income" },
            { id: "c", text: "Rural areas have more IT parks" },
            { id: "d", text: "Education is banned in rural areas" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Urban residents stay in education longer and have higher household incomes, whereas rural poverty compels broader immediate participation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Environment and Sustainable Development",
      description:
        "IED Ch. 7 — Four Functions of Environment, Carrying Capacity vs Absorptive Capacity, Global Warming & Ozone Depletion (Montreal Protocol), Chipko & Appiko, and Brundtland Sustainable Development Strategies.",
      htmlContent: `
        <h2>1. Environment Functions & Capacity Thresholds</h2>
        <p>The environment performs four vital functions: (1) Supplies renewable &amp; non-renewable resources, (2) Assimilates waste, (3) Sustains life via genetic biodiversity, (4) Provides aesthetic services.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Carrying Capacity vs Absorptive Capacity</span>
          <ul>
            <li><strong>Carrying Capacity:</strong> Resource extraction MUST stay within regeneration rate AND waste generation within environment's absorption limit—crossing either triggers an environmental crisis!</li>
            <li><strong>Absorptive Capacity:</strong> Ability of the environment to absorb degradation without irreversible damage.</li>
            <li><strong>Supply-Demand Reversal:</strong> Past population &amp; industrialisation were within capacity; today explosive affluence and population reversed environmental demand far beyond supply!</li>
          </ul>
        </div>

        <h2>2. Sustainable Development (Brundtland Commission 1987) & Strategies</h2>
        <table>
          <thead><tr><th>Strategy / Initiative</th><th>Ecological Solution</th></tr></thead>
          <tbody>
            <tr><td><strong>Clean Energy</strong></td><td>Solar, Wind, Mini-hydel plants (mountain streams), LPG/Gobar gas in rural homes, <strong>CNG</strong> in urban buses</td></tr>
            <tr><td><strong>Biopest Control &amp; Biocomposting</strong></td><td>Neem-based natural pesticides + earthworms/organic manure instead of toxic chemicals</td></tr>
            <tr><td><strong>Traditional Practices &amp; Movements</strong></td><td>Ayush/Yoga wellness; <strong>Chipko Movement</strong> (Uttarakhand) &amp; <strong>Appiko Movement</strong> (Karnataka) against deforestation; <strong>Montreal Protocol (1987)</strong> banning CFCs</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which landmark 1987 UN report defined Sustainable Development as 'development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kyoto Protocol" },
            { id: "b", text: "Brundtland Commission Report (Our Common Future)" },
            { id: "c", text: "Montreal Protocol" },
            { id: "d", text: "Karve Committee Report" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The World Commission on Environment and Development (Brundtland Commission, 1987) authored this classic definition.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two conditions define the 'Carrying Capacity' of an environment?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rate of resource extraction must not exceed the rate of resource regeneration" },
            { id: "b", text: "Waste generated must remain within the absorptive capacity of the environment" },
            { id: "c", text: "Fossil fuel extraction should double every decade" },
            { id: "d", text: "All forests must be cleared for industrial parks" },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Exceeding regeneration rate or absorptive capacity causes environmental degradation and resource extinction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Montreal Protocol (1987) successfully targeted phasing out ozone-depleting substances such as chlorofluorocarbons (CFCs).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Global ban on CFCs under the Montreal Protocol has helped the stratospheric ozone layer gradually recover.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the 'Supply-Demand Reversal' of environmental resources highlighted in NCERT?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In early history demand was below supply, whereas modern population explosion and industrial affluence pushed environmental demand far beyond finite supply" },
            { id: "b", text: "Solar energy became more scarce than coal" },
            { id: "c", text: "Humans stopped demanding clean water" },
            { id: "d", text: "Waste assimilation became infinite" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Previously abundant clean air, water, and forests turned critically scarce as industrial demand outstripped nature's regeneration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Comparative Development Experiences of India and Its Neighbours",
      description:
        "IED Ch. 8 — Developmental Paths of India (1947), China (1949), and Pakistan (1947): Great Leap Forward (1958), Cultural Revolution, 1978 Reforms, One-Child Policy, Sectoral Shift & HDI Indicators.",
      htmlContent: `
        <h2>1. Parallel Milestones: India, China & Pakistan</h2>
        <p>All three neighbours began planned development around the late 1940s–1950s (India 1st Plan 1951, China 1953, Pakistan 1956), yet diverged dramatically after China's 1978 reforms:</p>
        <table>
          <thead><tr><th>Milestone / Feature</th><th>India</th><th>China</th><th>Pakistan</th></tr></thead>
          <tbody>
            <tr><td><strong>Economic Model &amp; Reforms</strong></td><td>Mixed Economy; <strong>1991 LPG</strong> Reforms</td><td>Command Economy &rarr; <strong>1978 Dual-Pricing &amp; SEZ Reforms</strong></td><td>Mixed Economy &rarr; <strong>1988 Reforms</strong></td></tr>
            <tr><td><strong>Major Campaigns / Policies</strong></td><td>Five-Year Plans, Green Revolution (1960s)</td><td><strong>Great Leap Forward (GLF, 1958)</strong> (backyard steel &amp; communes), <strong>Cultural Revolution (1966–76)</strong>, <strong>One-Child Policy (1979)</strong></td><td>Nationalisation (1970s), Remittance &amp; US-aid dependence (1980s)</td></tr>
            <tr><td><strong>Sectoral Shift</strong></td><td>Jumped from Agriculture directly to <strong>Services</strong> (~50%+ GDP)</td><td>Classic shift from Agriculture &rarr; <strong>Manufacturing/Industry</strong> (~40% GDP) &rarr; Services</td><td>Services-led, fragile manufacturing &amp; volatile agriculture</td></tr>
            <tr><td><strong>HDI &amp; Demography</strong></td><td>Middle HDI; high youth demographic dividend</td><td>Highest HDI, life expectancy, literacy; lowest fertility (~1.7)</td><td>Lowest HDI &amp; highest population growth rate among the three</td></tr>
          </tbody>
        </table>

        <h2>2. Critical Takeaways (Liberty Indicator & Dual Pricing)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">High-Frequency Board Concepts</span>
          <ul>
            <li><strong>Dual Pricing in China (1978):</strong> Farmers &amp; industrial units sold fixed quotas at government-fixed prices and remaining surplus at <strong>market prices</strong>—triggering massive productivity!</li>
            <li><strong>Liberty Indicator:</strong> Unlike China's authoritarian efficiency, India excels in <strong>Liberty Indicators</strong> (constitutional democracy, independent judiciary, free press, human rights).</li>
            <li><strong>Why Pakistan Slowed Down:</strong> Over-reliance on foreign loans and overseas remittances rather than domestic manufacturing &amp; tax reform, plus political instability.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which campaign launched by Mao Zedong in 1958 aimed at rapid industrialisation of China through backyard steel furnaces and agricultural 'Communes'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Great Proletarian Cultural Revolution" },
            { id: "b", text: "Great Leap Forward (GLF)" },
            { id: "c", text: "One-Child Policy" },
            { id: "d", text: "Special Economic Zone Act" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Great Leap Forward (1958) established rural communes and urged people to set up backyard steel furnaces—initially disrupted by severe drought and Soviet expert withdrawal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factors explain why China achieved faster industrial and human-development gains than India and Pakistan after 1978?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Early pre-reform investments in universal basic education, health, and rural infrastructure via communes" },
            { id: "b", text: "1978 Dual-Pricing reforms and export-oriented Special Economic Zones (SEZs) attracting massive FDI" },
            { id: "c", text: "Strong manufacturing base absorbing agricultural workers into industry" },
            { id: "d", text: "Delayed economic liberalisation until 1998" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "China launched reforms earliest (1978, before Pakistan 1988 and India 1991) building upon strong pre-1978 health/literacy foundations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Unlike China's classic transition from Agriculture to Manufacturing, India's structural growth shifted largely from Agriculture directly toward the Services sector.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Services dominate India's GDP (>50%), while manufacturing holds a much larger share of GDP and employment in China.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the 'Liberty Indicator' measure when comparing Human Development across India, China, and Pakistan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Average per capita steel output" },
            { id: "b", text: "Extent of democratic participation, constitutional protection, and citizen rights (where India leads)" },
            { id: "c", text: "Total foreign exchange reserves" },
            { id: "d", text: "Infant mortality rate" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Liberty indicators capture democratic freedoms, independent judiciary, and civil participation—key dimensions omitted by income/HDI alone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
