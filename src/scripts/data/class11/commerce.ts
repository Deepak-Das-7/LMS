import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_ACCOUNTANCY: SeedSubjectSpec = {
  name: "Accountancy",
  description:
    "NCERT Class 11 Accountancy (Financial Accounting Part I & II) — Complete double-entry foundation covering accounting concepts & Ind-AS/GST, accounting equation, journal/ledger/cash book, BRS, trial balance & rectification, depreciation, financial statements with adjustments, and incomplete records.",
  books: [
    {
      title: "Class 11 Accountancy — Journal, Ledger, BRS, Depreciation & Final Accounts Guide",
      author: "EduPulse Commerce Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering golden & modern rules of debit/credit, GST entries, cash book & subsidiary books, BRS plus-minus table, SLM vs WDV depreciation, financial statement adjustments, and statement of affairs.",
      fileName: "class11-accountancy-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Concepts, Recording, BRS & Depreciation (Ch. 1 - 7)",
          lines: [
            "1-2. Accounting Principles: Going Concern, Accrual, Consistency, Business Entity, Money Measurement, Prudence/Conservatism, Matching, Dual Aspect (Assets = Liabilities + Capital).",
            "3. Modern Debit/Credit Rules: Assets & Expenses (+Dr, -Cr); Liabilities, Capital & Revenue (+Cr, -Dr). Input CGST/SGST on purchases (Dr); Output CGST/SGST on sales (Cr).",
            "4. Cash Book: Contra entry (C) for cash deposited in bank or withdrawn for office use; Petty Cash Imprest System.",
            "5. BRS: Passbook vs Cashbook timing differences, unpresented/uncollected cheques, bank charges, overdraft adjustment.",
            "6. Trial Balance & Rectification: Suspense A/c used only for one-sided errors.",
            "7. Depreciation: SLM = (Cost - Scrap)/Life; WDV = Book Value * Rate%. Provisions (charge against profit) vs Reserves (appropriation).",
          ],
        },
        {
          heading: "Part II: Financial Statements & Incomplete Records (Ch. 8 - 10)",
          lines: [
            "8. Final Accounts: Trading A/c -> Gross Profit; P&L A/c -> Net Profit; Balance Sheet -> Assets = Liabilities + Capital.",
            "   COGS = Opening Stock + Net Purchases + Direct Expenses - Closing Stock.",
            "9. Adjustments: Closing Stock, Outstanding/Prepaid Expenses, Accrued/Unearned Income, Depreciation, Bad Debts & Provision for Doubtful Debts, Manager Commission.",
            "10. Incomplete Records: Profit = Closing Capital + Drawings - Additional Capital - Opening Capital.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Accountancy — Recording, BRS & Trial Balance Unit Exam",
      description:
        "Exam covering Accounting Principles, Journal & Ledger, Cash Book, BRS, Trial Balance & Rectification, and Depreciation (Chapters 1 to 7).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Introduction to Accounting",
        "Theory Base of Accounting",
        "Recording of Transactions – I",
        "Recording of Transactions – II",
        "Bank Reconciliation Statement",
        "Trial Balance and Rectification of Errors",
        "Depreciation, Provisions and Reserves",
      ],
    },
    {
      title: "Class 11 Accountancy — Financial Statements & Incomplete Records Unit Exam",
      description:
        "Exam covering Trading & P&L Account, Balance Sheet, Adjustments, and Incomplete Records (Chapters 8 to 10).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Financial Statements – I",
        "Financial Statements – II",
        "Accounts from Incomplete Records",
      ],
    },
  ],
  chapters: [
    {
      title: "Introduction to Accounting",
      description:
        "Ch. 1 — Meaning, objectives, qualitative characteristics of accounting information, users (internal/external), basic accounting terms (Assets, Liabilities, Capital, Drawings, Revenue, Expense).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meaning of Accounting</h2>
        <p><strong>Accounting</strong> is the systematic language of business. According to the American Institute of Certified Public Accountants (AICPA), it is the art of <strong>recording, classifying, and summarising</strong> in a significant manner and in terms of money, transactions and events which are, in part at least, of a financial character, and interpreting the results thereof. After studying this chapter, you will be able to:</p>
        <ul>
          <li>Trace the complete accounting cycle from <strong>identifying financial events</strong> to <strong>communicating results</strong> to decision-makers.</li>
          <li>Distinguish between <strong>Book-keeping</strong> (primary recording), <strong>Accounting</strong> (summarising &amp; analysing), and <strong>Accountancy</strong> (the theoretical body of knowledge).</li>
          <li>Apply core accounting terminology accurately in journal entries and financial statements.</li>
        </ul>

        <h2>2. Accounting Process, Branches &amp; Qualitative Attributes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Qualitative Characteristics &amp; Three Branches</span>
          <ul>
            <li><strong>Reliability:</strong> Information must be verifiable, neutral (free from bias), and backed by source documents like invoices and receipts.</li>
            <li><strong>Relevance:</strong> Information must be timely and capable of influencing economic decisions of users (predictive and confirmatory value).</li>
            <li><strong>Understandability:</strong> Presented clearly so users with reasonable business knowledge can interpret figures without confusion.</li>
            <li><strong>Comparability:</strong> Allows both <em>intra-firm comparison</em> (across years) and <em>inter-firm comparison</em> (across competitors).</li>
            <li><strong>Branches:</strong> <strong>Financial Accounting</strong> (profit &amp; position), <strong>Cost Accounting</strong> (unit cost control), and <strong>Management Accounting</strong> (budgets &amp; internal decisions).</li>
          </ul>
        </div>

        <h3>Internal vs External Users of Accounting Information</h3>
        <table>
          <thead>
            <tr>
              <th>User Category</th>
              <th>Specific Users</th>
              <th>Primary Information Need</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Internal Users</td>
              <td>Owners / Partners, Board of Directors, Managers, Employees</td>
              <td>Profitability, operational efficiency, liquidity, bonus &amp; job security</td>
            </tr>
            <tr>
              <td>External Users (Direct Interest)</td>
              <td>Investors, Banks &amp; Lenders, Trade Creditors / Suppliers</td>
              <td>Return on investment, debt-servicing ability, short-term solvency</td>
            </tr>
            <tr>
              <td>External Users (Indirect Interest)</td>
              <td>Tax Authorities (GST/Income Tax), SEBI/MCA Regulators, Consumers, Researchers</td>
              <td>Statutory compliance, accurate tax assessment, fair pricing &amp; CSR</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Essential Basic Accounting Terms</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Definition &amp; Classification</th>
              <th>Practical Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Capital &amp; Drawings</td>
              <td>Owner's net investment (Internal Liability) vs Cash/goods withdrawn for personal use (reduces Capital)</td>
              <td>Owner invests Rs. 10,00,000; takes Rs. 15,000 home for family expenses</td>
            </tr>
            <tr>
              <td>Assets (Non-Current vs Current)</td>
              <td>Economic resources controlled by business yielding future benefits; Current assets convert to cash within 12 months</td>
              <td>Non-current: Land, Goodwill, Patents; Current: Cash, Debtors, Stock</td>
            </tr>
            <tr>
              <td>Liabilities (Non-Current vs Current)</td>
              <td>Financial obligations payable to outsiders; Current liabilities fall due within 12 months</td>
              <td>Non-current: 5-year Bank Loan; Current: Creditors, Outstanding Rent</td>
            </tr>
            <tr>
              <td>Expenditure (Capital vs Revenue)</td>
              <td>Capital creates enduring asset (&gt;1 year); Revenue benefits only current accounting period</td>
              <td>Buying a delivery van (Capital) vs monthly diesel &amp; servicing (Revenue)</td>
            </tr>
            <tr>
              <td>Trade vs Cash Discount</td>
              <td>Trade = bulk/list reduction (deducted in invoice, <strong>NOT recorded</strong>); Cash = prompt payment incentive (<strong>recorded in books</strong>)</td>
              <td>10% Trade Discount on Rs. 50,000 = Rs. 45,000 net invoice; 2% Cash Discount = Rs. 900 recorded</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Capital vs Revenue Expenditure &amp; Receipts</span>
          <p><strong>Problem:</strong> Classify: (a) Rs. 6,00,000 spent on acquiring a CNC machine + Rs. 25,000 freight &amp; installation; (b) Rs. 12,000 annual machine oiling; (c) Rs. 4,50,000 received from sale of old machinery; (d) Rs. 2,20,000 received from sale of trading goods.</p>
          <p><strong>Solution:</strong> (a) Total <span class="note-formula">Rs. 6,25,000</span> is <strong>Capital Expenditure</strong> (all costs to put asset into working condition are capitalised!). (b) Rs. 12,000 is <strong>Revenue Expenditure</strong> (recurring maintenance). (c) Rs. 4,50,000 is a <strong>Capital Receipt</strong> (non-recurring asset disposal). (d) Rs. 2,20,000 is a <strong>Revenue Receipt</strong> (normal operating turnover).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Trade Discount vs Cash Discount Calculation</span>
          <p><strong>Problem:</strong> Trader A sells goods of list price Rs. 80,000 to Trader B at 15% Trade Discount and 5% Cash Discount if paid immediately. Trader B pays full amount in cash on the spot. Find the amount entered as Sales and Cash Discount.</p>
          <p><strong>Solution:</strong> Step 1: Deduct Trade Discount first: <span class="note-formula">80,000 - 15% (12,000) = Rs. 68,000</span> (this is the Net Sales value recorded in books; Rs. 12,000 is never recorded). Step 2: Apply 5% Cash Discount on Rs. 68,000: <span class="note-formula">5% &times; 68,000 = Rs. 3,400</span> (Discount Allowed). Net Cash received = <span class="note-formula">68,000 - 3,400 = Rs. 64,600</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 3 — Profit vs Gain vs Income</span>
          <p>If trading revenue is Rs. 12,00,000 and total operating expenses are Rs. 9,50,000, the excess <span class="note-formula">Rs. 2,50,000</span> is <strong>Profit</strong> (recurring business surplus). If the firm sells a spare plot of land bought for Rs. 5,00,000 for Rs. 6,80,000, the <span class="note-formula">Rs. 1,80,000</span> surplus is a <strong>Gain</strong> (incidental/non-operating).</p>
        </div>

        <h2>5. Common Misconceptions, Exam Tips &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Summary</span>
          <ul>
            <li><strong>Book-keeping vs Accounting:</strong> Book-keeping is a <em>primary</em> stage (identifying, measuring, recording, classifying) requiring routine skills; Accounting begins where book-keeping ends (summarising, analysing, interpreting, communicating).</li>
            <li><strong>Limitations of Accounting:</strong> Ignores qualitative factors (employee skill, brand loyalty), ignores price-level inflation (historical cost), and is prone to window dressing.</li>
            <li><strong>Voucher vs Source Document:</strong> Cash memos/invoices are <em>source documents</em> supporting a transaction; a <em>voucher</em> is the internal document prepared by the accountant specifying which account to debit and credit.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 1 Quick Revision — Basic Terms & Qualitative Attributes Card",
          description: "High-yield definitions, Asset/Liability classification, and Discount rules for Class 11 Accountancy.",
          htmlContent: `
            <h2>Rapid Revision Sheet — Introduction to Accounting</h2>
            <ul>
              <li><strong>Accounting Cycle:</strong> Identification &rarr; Measurement (Money) &rarr; Recording (Journal) &rarr; Classifying (Ledger) &rarr; Summarising (Trial Balance, Trading, P&amp;L, B/S) &rarr; Analysis &amp; Communication.</li>
              <li><strong>4 Qualitative Attributes:</strong> Reliability, Relevance, Understandability, Comparability (R-R-U-C).</li>
              <li><strong>Fictitious Assets:</strong> Not real assets, e.g., Preliminary Expenses or unamortised Debit balance of P&amp;L A/c.</li>
              <li><strong>Trade Discount:</strong> Never recorded separately in Journal/Ledger. <strong>Cash Discount:</strong> Always recorded (Discount Allowed = Expense; Discount Received = Income).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which qualitative characteristics make accounting information useful to decision-makers?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Reliability" },
            { id: "b", text: "Relevance" },
            { id: "c", text: "Understandability and Comparability" },
            { id: "d", text: "Confidentiality from tax authorities" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "NCERT defines Reliability, Relevance, Understandability, and Comparability as the four qualitative attributes of accounting information.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which discount is deducted directly from the catalogue/list price in the invoice and is NOT separately recorded in the books of accounts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cash Discount" },
            { id: "b", text: "Trade Discount" },
            { id: "c", text: "Rebate for damaged goods" },
            { id: "d", text: "Bank Discount" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Trade discount is allowed on bulk purchases and shown as a deduction on the invoice itself; only net value is entered in the books.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Goods of list price Rs. 50,000 are sold at 20% Trade Discount and 5% Cash Discount for immediate cash payment. What amount is recorded in the Sales Account?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 50,000" },
            { id: "b", text: "Rs. 40,000" },
            { id: "c", text: "Rs. 38,000" },
            { id: "d", text: "Rs. 37,500" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Trade discount (20% of 50,000 = 10,000) is deducted before recording Sales, so Sales = Rs. 40,000. Cash discount (5% of 40,000 = Rs. 2,000) is recorded separately as Discount Allowed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: External users of accounting information include creditors, banks, tax authorities, and investors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Internal users are management/owners/employees; external users are creditors, lenders, regulators, and investors.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Accounting can accurately measure and record the loyalty of employees and the reputation of a CEO in monetary terms.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Accounting records only monetary transactions; qualitative factors like employee morale or managerial skill are ignored—a major limitation of accounting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A firm purchases a second-hand delivery van for Rs. 4,00,000, pays Rs. 35,000 on its immediate overhauling before putting it to use, and spends Rs. 8,000 on routine petrol during the first month. What total amount is debited to the Vehicles (Capital Expenditure) Account?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 4,00,000" },
            { id: "b", text: "Rs. 4,35,000" },
            { id: "c", text: "Rs. 4,43,000" },
            { id: "d", text: "Rs. 4,08,000" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Purchase price (Rs. 4,00,000) plus all initial expenditure incurred to make the second-hand asset ready for intended use (overhauling Rs. 35,000) is capitalised, giving Rs. 4,35,000. Routine petrol (Rs. 8,000) is recurring Revenue Expenditure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan buys goods of list price Rs. 80,000 from Sohan at 15% Trade Discount and 5% Cash Discount on prompt payment. If Rohan settles the entire invoice immediately by cheque, how much amount is paid to Sohan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 64,600" },
            { id: "b", text: "Rs. 68,000" },
            { id: "c", text: "Rs. 64,000" },
            { id: "d", text: "Rs. 64,800" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Deduct Trade Discount (15% of Rs. 80,000 = Rs. 12,000) to get Net Invoice Value = Rs. 68,000. Step 2: Calculate 5% Cash Discount on Rs. 68,000 = Rs. 3,400. Net cheque paid = 68,000 - 3,400 = Rs. 64,600.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which branch of accounting focuses specifically on ascertaining the per-unit cost of manufactured goods and controlling operational overheads?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Financial Accounting" },
            { id: "b", text: "Cost Accounting" },
            { id: "c", text: "Tax Accounting" },
            { id: "d", text: "Social Responsibility Accounting" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Cost Accounting determines unit production cost and helps control material, labour, and overhead expenses; Financial Accounting determines overall profit and financial position.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following items are classified as Current Assets (convertible into cash or consumed within 12 months)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sundry Debtors (Trade Receivables)" },
            { id: "b", text: "Closing Inventory (Stock)" },
            { id: "c", text: "Prepaid Insurance" },
            { id: "d", text: "Goodwill" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Debtors, Closing Inventory, and Prepaid Expenses are Current Assets realised or consumed within one operating cycle/12 months. Goodwill is a Non-Current Intangible Asset.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A surplus earned from selling an old piece of factory land above its book value is classified as an operating 'Profit' rather than a 'Gain'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Profit arises from recurring operating activities (sales revenue minus operating expenses), whereas an incidental surplus on selling a non-operating fixed asset is termed a 'Gain'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Theory Base of Accounting",
      description:
        "Ch. 2 — GAAP, Fundamental Accounting Assumptions (Going Concern, Consistency, Accrual), Accounting Principles (Entity, Dual Aspect, Conservatism, Matching), Cash vs Accrual basis, AS/Ind-AS, and GST.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; GAAP Framework</h2>
        <p><strong>Generally Accepted Accounting Principles (GAAP)</strong> are the uniform rules, concepts, and conventions that ensure financial statements across companies are objective, transparent, and comparable. In India, accounting rules are codified through <strong>Accounting Standards (AS)</strong> and globally converged <strong>Ind-AS</strong> (Indian Accounting Standards converged with IFRS).</p>
        <ul>
          <li>Distinguish the three <strong>Fundamental Accounting Assumptions</strong> (assumed automatically unless stated otherwise).</li>
          <li>Apply all <strong>11 Core Accounting Concepts &amp; Conventions</strong> to real business situations.</li>
          <li>Compare <strong>Cash Basis</strong> vs <strong>Accrual Basis</strong> of accounting and understand India's <strong>GST framework</strong>.</li>
        </ul>

        <h2>2. Fundamental Assumptions &amp; Accounting Principles</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Fundamental Accounting Assumptions (AS-1 / Ind-AS 1)</span>
          <ul>
            <li><strong>Going Concern:</strong> Assumes the enterprise will continue operating for the foreseeable future with no intention to liquidate. This justifies classifying assets into fixed vs current and charging depreciation over useful life.</li>
            <li><strong>Consistency:</strong> Accounting policies (e.g., SLM vs WDV depreciation, FIFO vs Weighted Average inventory) must remain uniform year after year for valid comparison—changes are permitted only if required by law or better presentation, with full disclosure.</li>
            <li><strong>Accrual:</strong> Revenues and costs are recognised as they are <em>earned or incurred</em>, not when cash is received or paid.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Concept / Principle</th>
              <th>Core Rule</th>
              <th>Practical Accounting Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Business Entity</td>
              <td>Owner and business are distinct accounting entities</td>
              <td>Capital is treated as an internal liability; personal expenses paid by business are debited to Drawings</td>
            </tr>
            <tr>
              <td>Money Measurement</td>
              <td>Record only events expressible in monetary terms</td>
              <td>Workers' strike or loyal workforce is NOT recorded in financial books</td>
            </tr>
            <tr>
              <td>Accounting Period</td>
              <td>Infinite business life is split into 12-month intervals (Apr 1 – Mar 31)</td>
              <td>Enables periodic P&amp;L calculation and tax filing</td>
            </tr>
            <tr>
              <td>Full Disclosure</td>
              <td>All material and relevant facts must be disclosed honestly</td>
              <td>Contingent liabilities, valuation methods, and pending lawsuits appear in Footnotes</td>
            </tr>
            <tr>
              <td>Materiality</td>
              <td>Disclose items significant enough to alter user decisions; trivial items may be expensed directly</td>
              <td>A Rs. 200 stapler is written off as Stationery expense immediately rather than depreciated over 5 years</td>
            </tr>
            <tr>
              <td>Prudence / Conservatism</td>
              <td><em>"Anticipate no profit, provide for all possible losses"</em></td>
              <td>Closing stock valued at Cost or NRV (whichever is lower); creating Provision for Doubtful Debts</td>
            </tr>
            <tr>
              <td>Historical Cost</td>
              <td>Assets are recorded at acquisition price, not fluctuating market value</td>
              <td>Ensures objectivity, though ignores inflation</td>
            </tr>
            <tr>
              <td>Matching Concept</td>
              <td>Expenses incurred to earn revenue in a period must match that period's revenue</td>
              <td>Adjusting Prepaid Rent, Outstanding Salary, and Depreciation at year-end</td>
            </tr>
            <tr>
              <td>Dual Aspect</td>
              <td>Every transaction has two equal and opposite effects</td>
              <td><span class="note-formula">Assets = Liabilities + Capital</span></td>
            </tr>
            <tr>
              <td>Revenue Recognition</td>
              <td>Revenue is recognised when legal right to receive arises (transfer of ownership/service)</td>
              <td>Booking sales when goods are delivered/invoiced, not merely upon receiving an advance order</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Cash Basis vs Accrual Basis &amp; GST Overview</h2>
        <table>
          <thead>
            <tr>
              <th>Basis of Difference</th>
              <th>Cash Basis</th>
              <th>Accrual Basis (Mercantile)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Timing of Recording</td>
              <td>Only when actual cash is received or paid</td>
              <td>When revenue is earned or expense is incurred</td>
            </tr>
            <tr>
              <td>Adjustments (Prepaid/O/S)</td>
              <td>Ignored completely</td>
              <td>Mandatory at year-end (Matching principle)</td>
            </tr>
            <tr>
              <td>Legal Acceptance</td>
              <td>Used by doctors/lawyers/NGOs; NOT accepted by Companies Act 2013</td>
              <td>Mandatory for companies under Companies Act 2013</td>
            </tr>
          </tbody>
        </table>
        <p><strong>GST (Goods and Services Tax):</strong> A single comprehensive indirect destination-based tax merging excise, VAT, and service tax. Intra-state supplies attract equal <strong>CGST + SGST</strong>; inter-state supplies attract <strong>IGST</strong>. Businesses offset <em>Input GST</em> paid on purchases against <em>Output GST</em> collected on sales.</p>

        <h2>4. Detailed Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Cash Basis vs Accrual Basis Profit</span>
          <p><strong>Problem:</strong> During FY 2025-26, cash sales = Rs. 4,00,000; credit sales = Rs. 1,50,000; cash expenses paid = Rs. 2,20,000 (including Rs. 20,000 rent prepaid for next year); outstanding salaries = Rs. 30,000. Compute profit under both bases.</p>
          <p><strong>Solution:</strong><br>
          &bull; <strong>Cash Basis Profit:</strong> Cash receipts (4,00,000) &minus; Cash payments (2,20,000) = <span class="note-formula">Rs. 1,80,000</span>.<br>
          &bull; <strong>Accrual Basis Profit:</strong> Total earned revenue (4,00,000 + 1,50,000 = 5,50,000) &minus; Incurred expenses (2,20,000 &minus; 20,000 prepaid + 30,000 outstanding = 2,30,000) = <span class="note-formula">Rs. 3,20,000</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Identifying Underlying Principles</span>
          <p>(a) Appending a footnote about a pending Rs. 10 lakh court case &rarr; <strong>Full Disclosure</strong>.<br>
          (b) Charging depreciation using WDV every year &rarr; <strong>Consistency &amp; Going Concern</strong>.<br>
          (c) Valuing inventory at Rs. 45,000 when cost is Rs. 50,000 and market value is Rs. 45,000 &rarr; <strong>Conservatism (Prudence)</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Ind-AS vs Accounting Standards (AS)</span>
          <p><strong>AS</strong> (issued by ICAI, notified by MCA) apply mainly to SMEs and non-corporate entities, whereas <strong>Ind-AS</strong> (converged with IFRS) apply to listed companies and large corporates (net worth &ge; Rs. 250 crore), emphasising Fair Value measurement alongside Historical Cost.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Materiality vs Full Disclosure:</strong> They are complementary, not contradictory—materiality filters out trivial clutter so that truly important disclosures stand out clearly.</li>
            <li><strong>Window Dressing Check:</strong> Under Conservatism, never create excessive <em>Secret Reserves</em> deliberately to understate profit; provide only for genuinely probable losses.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 2 Quick Revision — GAAP Principles & GST Matrix",
          description: "One-glance guide to the 3 assumptions, 11 principles, and Cash vs Accrual basis.",
          htmlContent: `
            <h2>GAAP &amp; GST Rapid Sheet</h2>
            <ul>
              <li><strong>3 Fundamental Assumptions:</strong> Going Concern, Consistency, Accrual (no need to disclose if followed; MUST disclose if violated).</li>
              <li><strong>Prudence Trigger Words:</strong> "Lower of cost or market value", "Provision for doubtful debts", "Ignore unrealised profit".</li>
              <li><strong>Matching Trigger Words:</strong> "Outstanding expenses", "Prepaid expenses", "Depreciation aligned to revenue period".</li>
              <li><strong>GST:</strong> Intra-state = CGST + SGST (50:50 split); Inter-state = IGST. Input GST = Asset; Output GST = Liability.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Valuing closing inventory at 'cost or net realisable value, whichever is lower' is a direct application of which accounting principle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Money Measurement" },
            { id: "b", text: "Conservatism (Prudence)" },
            { id: "c", text: "Consistency" },
            { id: "d", text: "Full Disclosure" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Conservatism dictates recognizing probable losses immediately (lower market value) while ignoring unrealized gains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which three are the Fundamental Accounting Assumptions recognized by AS-1 / Ind-AS?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Going Concern" },
            { id: "b", text: "Consistency" },
            { id: "c", text: "Accrual" },
            { id: "d", text: "Cash Basis" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Going Concern, Consistency, and Accrual are the three fundamental accounting assumptions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A firm received Rs. 3,00,000 cash sales, made Rs. 1,00,000 credit sales, paid Rs. 1,80,000 expenses (including Rs. 30,000 prepaid), and owes Rs. 20,000 outstanding wages. What is the Accrual Basis profit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 1,20,000" },
            { id: "b", text: "Rs. 2,30,000" },
            { id: "c", text: "Rs. 2,20,000" },
            { id: "d", text: "Rs. 2,50,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Accrual Revenue = 3,00,000 + 1,00,000 = 4,00,000. Accrual Expenses = 1,80,000 - 30,000 (prepaid) + 20,000 (outstanding) = 1,70,000. Profit = 4,00,000 - 1,70,000 = Rs. 2,30,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the Business Entity concept, capital introduced by the proprietor is treated as an internal liability of the business.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because the business is distinct from its owner, the business owes the capital back to the owner.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under the Companies Act 2013, Indian companies are allowed to maintain their statutory financial accounts purely on Cash Basis.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Section 128 of the Companies Act 2013 mandates companies to maintain books on the Accrual Basis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A firm purchases a Rs. 250 office stapler with an expected life of 4 years and charges the entire Rs. 250 immediately to Stationery Expense instead of capitalising and depreciating it. Which accounting convention justifies this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Full Disclosure" },
            { id: "b", text: "Materiality" },
            { id: "c", text: "Dual Aspect" },
            { id: "d", text: "Historical Cost" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under the Materiality principle, items of insignificant monetary value whose separate capitalisation would not alter user decisions may be expensed immediately.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During FY 2025-26, a trader had Cash Sales Rs. 2,40,000, Credit Sales Rs. 1,60,000, Cash Expenses paid Rs. 1,90,000 (including Rs. 25,000 prepaid for FY 2026-27), and Outstanding Wages Rs. 15,000. What is the difference between Accrual Basis Profit and Cash Basis Profit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 1,50,000 higher under Accrual Basis" },
            { id: "b", text: "Rs. 1,70,000 higher under Accrual Basis" },
            { id: "c", text: "Rs. 2,20,000 higher under Accrual Basis" },
            { id: "d", text: "Rs. 1,60,000 higher under Cash Basis" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cash Basis Profit = Cash Receipts (2,40,000) - Cash Payments (1,90,000) = Rs. 50,000. Accrual Basis Profit = Earned Revenue (2,40,000 + 1,60,000 = 4,00,000) - Incurred Expenses (1,90,000 - 25,000 + 15,000 = 1,80,000) = Rs. 2,20,000. Difference = 2,20,000 - 50,000 = Rs. 1,70,000 higher under Accrual Basis.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A trader in Jaipur (Rajasthan) sells goods worth Rs. 50,000 to a buyer in Udaipur (Rajasthan) attracting 18% GST. Which GST components are charged on the invoice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "IGST @ 18% (Rs. 9,000)" },
            { id: "b", text: "CGST @ 9% (Rs. 4,500) and SGST @ 9% (Rs. 4,500)" },
            { id: "c", text: "CGST @ 18% (Rs. 9,000) only" },
            { id: "d", text: "SGST @ 18% (Rs. 9,000) only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both Jaipur and Udaipur lie within Rajasthan, making it an intra-state supply. Therefore, 18% GST is split equally into 9% CGST (Rs. 4,500) and 9% SGST (Rs. 4,500).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which accounting practices are direct applications of the Matching Concept?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Adjusting Prepaid Rent at the end of the accounting year" },
            { id: "b", text: "Recording Outstanding Salaries incurred during the year" },
            { id: "c", text: "Charging annual Depreciation on machinery used to generate revenue" },
            { id: "d", text: "Valuing Closing Stock at Net Realisable Value even when it exceeds cost" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Matching requires matching expenses incurred in a period against revenues earned in that same period (prepaid adjustments, outstanding expenses, and depreciation). Option (d) violates Conservatism/Prudence.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the Consistency assumption, a company is strictly forbidden from ever changing its depreciation method even if a new Accounting Standard requires it.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Consistency prevents arbitrary year-to-year changes, but a change is permitted if required by law/Accounting Standard or for fairer presentation, provided the change and its impact are fully disclosed.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Recording of Transactions – I",
      description:
        "Ch. 3 — Source vouchers, Accounting Equation (A = L + C), Modern & Traditional rules of Debit/Credit, Journalizing (with GST), and Ledger posting & balancing.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Source Documents</h2>
        <p>Every accounting entry begins with verifiable evidence called a <strong>source document</strong> (Cash Memo for cash sales/purchases, Invoice/Bill for credit transactions, Receipt for cash received, Pay-in-Slip for bank deposits, Cheque, Debit Note, and Credit Note). From these, the accountant prepares a <strong>Credit Voucher, Debit Voucher, or Transfer Voucher</strong> before recording.</p>

        <h2>2. Accounting Equation &amp; Double-Entry Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Accounting Equation &amp; Modern Five-Group Rule</span>
          <p><span class="note-formula">Assets = Liabilities + Capital</span> (or <span class="note-formula">Capital = Assets &minus; Liabilities</span>)</p>
          <ul>
            <li><strong>Assets &amp; Expenses / Losses:</strong> Increase = <strong>Debit (Dr.)</strong>; Decrease = <strong>Credit (Cr.)</strong>.</li>
            <li><strong>Liabilities, Capital &amp; Revenues / Gains:</strong> Increase = <strong>Credit (Cr.)</strong>; Decrease = <strong>Debit (Dr.)</strong>.</li>
          </ul>
        </div>

        <h3>Traditional (Golden Rules) vs Modern Classification</h3>
        <table>
          <thead>
            <tr>
              <th>Traditional Account Type</th>
              <th>Golden Rule</th>
              <th>Modern Category Equivalent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Personal (Natural, Artificial, Representative like O/S Rent)</td>
              <td><strong>Debit the Receiver, Credit the Giver</strong></td>
              <td>Debtors (Asset), Creditors (Liability), Capital</td>
            </tr>
            <tr>
              <td>Real (Tangible &amp; Intangible Assets—Cash, Building, Patents)</td>
              <td><strong>Debit what comes in, Credit what goes out</strong></td>
              <td>Assets</td>
            </tr>
            <tr>
              <td>Nominal (Expenses, Losses, Incomes, Gains)</td>
              <td><strong>Debit all Expenses &amp; Losses, Credit all Incomes &amp; Gains</strong></td>
              <td>Expenses / Losses &amp; Revenues / Gains</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Accounting Equation &amp; Journal with GST</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Step-by-Step Accounting Equation</span>
          <p>Show the effect of the following transactions on <span class="note-formula">Assets = Liabilities + Capital</span>:</p>
          <ol>
            <li>Started business with cash Rs. 2,00,000 &rarr; Cash (+2,00,000) = Capital (+2,00,000).</li>
            <li>Purchased goods on credit from Verma Rs. 50,000 &rarr; Stock (+50,000) = Creditors (+50,000).</li>
            <li>Sold goods costing Rs. 30,000 for Rs. 42,000 cash &rarr; Cash (+42,000), Stock (&minus;30,000) = Capital (+12,000 Profit).</li>
            <li>Paid Rs. 48,000 to Verma in full settlement &rarr; Cash (&minus;48,000) = Creditors (&minus;50,000), Capital (+2,000 Discount Received).</li>
            <li>Rent outstanding Rs. 5,000 &rarr; Assets (0) = O/S Rent (+5,000), Capital (&minus;5,000).</li>
          </ol>
          <p><strong>Final Tally:</strong> Assets = Cash (1,94,000) + Stock (20,000) = <span class="note-formula">Rs. 2,14,000</span>. Liabilities + Capital = O/S Rent (5,000) + Capital (2,09,000) = <span class="note-formula">Rs. 2,14,000</span>!</p>
        </div>

        <h3>Standard Journal Format &amp; GST Transactions</h3>
        <table>
          <thead>
            <tr>
              <th>Date / Transaction</th>
              <th>Journal Entry (Particulars)</th>
              <th>L.F.</th>
              <th>Dr. (Rs.)</th>
              <th>Cr. (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Apr 1: Purchased goods intra-state Rs. 1,00,000 + 18% GST by cheque</td>
              <td>Purchases A/c Dr.<br>Input CGST A/c Dr.<br>Input SGST A/c Dr.<br>&nbsp;&nbsp;&nbsp;&nbsp;To Bank A/c</td>
              <td></td>
              <td>1,00,000<br>9,000<br>9,000<br>—</td>
              <td>—<br>—<br>—<br>1,18,000</td>
            </tr>
            <tr>
              <td>Apr 5: Sold goods inter-state to Delhi buyer Rs. 1,50,000 + 18% IGST on credit</td>
              <td>Delhi Buyer A/c Dr.<br>&nbsp;&nbsp;&nbsp;&nbsp;To Sales A/c<br>&nbsp;&nbsp;&nbsp;&nbsp;To Output IGST A/c</td>
              <td></td>
              <td>1,77,000<br>—<br>—</td>
              <td>—<br>1,50,000<br>27,000</td>
            </tr>
            <tr>
              <td>Apr 10: Goods worth Rs. 10,000 distributed as free samples (bought @ 18% GST)</td>
              <td>Advertisement A/c Dr.<br>&nbsp;&nbsp;&nbsp;&nbsp;To Purchases A/c<br>&nbsp;&nbsp;&nbsp;&nbsp;To Input CGST / SGST A/c</td>
              <td></td>
              <td>11,800<br>—<br>—</td>
              <td>—<br>10,000<br>1,800</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Ledger Posting &amp; Balancing</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Balancing a Ledger Account</span>
          <p>Suppose Cash A/c has Debit side total = Rs. 2,42,000 (Capital + Sales) and Credit side total = Rs. 1,68,000 (Purchases + Rent). Since Debit &gt; Credit by <span class="note-formula">Rs. 74,000</span>, write <em>"By Balance c/d 74,000"</em> on the Credit side to tally both sides at Rs. 2,42,000, and bring down <em>"To Balance b/d 74,000"</em> on the Debit side next month. <strong>Assets &amp; Expenses normally show Debit balances; Liabilities, Capital &amp; Revenues show Credit balances.</strong></p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Reverse Input GST &amp; Representative Personal Accounts</span>
          <ul>
            <li><strong>GST Reversal:</strong> When purchased goods are returned (Purchase Return), withdrawn by owner (Drawings), lost by fire, or given as free samples/charity, <strong>credit Input GST</strong> to reverse the tax credit!</li>
            <li><strong>Representative Personal A/c:</strong> Accounts like Outstanding Wages, Prepaid Insurance, Accrued Interest, and Capital represent persons—they are <em>Personal Accounts</em>, NOT Nominal!</li>
            <li><strong>Narration &amp; L.F.:</strong> Always write a crisp narration beginning with <em>(Being...)</em> after every journal entry; L.F. (Ledger Folio) is filled at posting time.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 3 Quick Revision — Modern Rules & GST Journal Cheat Sheet",
          description: "Debit/Credit sign table, compound entries, and GST reversal entries at a glance.",
          htmlContent: `
            <h2>Journal &amp; Accounting Equation Cheat Sheet</h2>
            <ul>
              <li><strong>DEAD CLIC Memory Trick:</strong> <strong>D</strong>ebit increases <strong>E</strong>xpenses, <strong>A</strong>ssets, <strong>D</strong>rawings; <strong>C</strong>redit increases <strong>L</strong>iabilities, <strong>I</strong>ncome, <strong>C</strong>apital.</li>
              <li><strong>Intra-state GST:</strong> Split rate equally into CGST + SGST. <strong>Inter-state GST:</strong> Full rate as IGST.</li>
              <li><strong>Bad Debts Recovery:</strong> Cash A/c Dr. / To Bad Debts Recovered A/c (never credit the debtor's personal account!).</li>
              <li><strong>Outstanding Expense:</strong> Expense A/c Dr. / To Outstanding Expense A/c.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "If Total Assets of a business are Rs. 4,50,000 and Outside Liabilities are Rs. 1,80,000, what is the Proprietor's Capital?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 6,30,000" },
            { id: "b", text: "Rs. 2,70,000" },
            { id: "c", text: "Rs. 3,00,000" },
            { id: "d", text: "Rs. 1,80,000" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Capital = Assets - Liabilities = 4,50,000 - 1,80,000 = Rs. 2,70,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the modern classification of accounts, which categories increase on DEBIT and decrease on CREDIT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Assets" },
            { id: "b", text: "Expenses and Losses" },
            { id: "c", text: "Liabilities" },
            { id: "d", text: "Revenues" },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Assets and Expenses increase on Debit; Liabilities, Capital, and Revenues increase on Credit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a proprietor withdraws goods costing Rs. 8,000 (originally purchased with 12% IGST) for personal use, which account(s) are credited?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sales A/c Rs. 8,960" },
            { id: "b", text: "Purchases A/c Rs. 8,000 and Input IGST A/c Rs. 960" },
            { id: "c", text: "Drawings A/c Rs. 8,960" },
            { id: "d", text: "Purchases A/c Rs. 8,000 and Output IGST A/c Rs. 960" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Drawings A/c is debited with Rs. 8,960, while Purchases A/c (Rs. 8,000) and Input IGST A/c (Rs. 960 reversal) are credited.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Output CGST and Output SGST collected on intra-state sales are debited as assets.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Output GST is a liability payable to the government, so it is credited (Input GST on purchases is debited).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: 'Outstanding Salary Account' is classified as a Representative Personal Account under the traditional approach.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. It represents the employees to whom salary is owed, making it a Representative Personal Account.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aman started business with Cash Rs. 1,50,000 and Goods Rs. 50,000. He sold 60% of the goods for Rs. 42,000 on credit and paid Rs. 8,000 rent in cash. What is his closing Capital?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 2,04,000" },
            { id: "b", text: "Rs. 2,12,000" },
            { id: "c", text: "Rs. 1,92,000" },
            { id: "d", text: "Rs. 2,34,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Opening Capital = 1,50,000 + 50,000 = Rs. 2,00,000. Cost of goods sold (60% of 50,000) = Rs. 30,000; sold for Rs. 42,000 yields Profit = +Rs. 12,000. Cash Rent paid reduces Capital by Rs. 8,000. Closing Capital = 2,00,000 + 12,000 - 8,000 = Rs. 2,04,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A debtor Mohan owed Rs. 20,000. He became insolvent and only 60 paise in a rupee is received as final dividend from his estate by cheque. What is the correct journal entry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bank A/c Dr. 12,000, Discount Allowed A/c Dr. 8,000 / To Mohan 20,000" },
            { id: "b", text: "Bank A/c Dr. 12,000, Bad Debts A/c Dr. 8,000 / To Mohan 20,000" },
            { id: "c", text: "Mohan Dr. 20,000 / To Bank A/c 12,000, To Bad Debts A/c 8,000" },
            { id: "d", text: "Bank A/c Dr. 12,000 / To Mohan 12,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "60 paise in a rupee equals 60% of Rs. 20,000 = Rs. 12,000 received in Bank. The irrecoverable 40% (Rs. 8,000) due to insolvency is a loss debited to Bad Debts A/c (not Discount Allowed), and Mohan's account is closed with Rs. 20,000 credit.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Rs. 5,000 previously written off as bad debts two years ago is unexpectedly recovered in cash from the debtor. Which account is CREDITED?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debtor's Personal Account" },
            { id: "b", text: "Bad Debts Recovered Account" },
            { id: "c", text: "Sales Account" },
            { id: "d", text: "Provision for Doubtful Debts Account" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Once written off as bad debt, the debtor's personal account was closed. Any subsequent cash recovery is treated as an unexpected gain credited to 'Bad Debts Recovered Account' (Cash A/c Dr. / To Bad Debts Recovered A/c).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which of the following GST transactions is 'Input CGST / SGST Account' CREDITED (reversed) rather than Input GST being debited?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Goods purchased earlier returned to the supplier (Purchases Return)" },
            { id: "b", text: "Goods distributed as free samples for advertisement" },
            { id: "c", text: "Goods lost by fire in the warehouse" },
            { id: "d", text: "Fresh purchase of goods for resale on credit" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Input GST credit is reversed (credited) whenever purchased goods are returned, withdrawn by the proprietor, distributed as free samples, or lost by fire. Fresh purchases debit Input GST.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Nominal accounts (Expenses and Revenues) are balanced and carried forward to the next year's Balance Sheet via 'Balance c/d' and 'Balance b/d'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Only Personal and Real accounts are balanced and carried forward to the Balance Sheet. Nominal accounts are closed at year-end by transferring their totals to the Trading and Profit & Loss Account.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Recording of Transactions – II",
      description:
        "Ch. 4 — Special purpose subsidiary books: Single & Double Column Cash Book (Contra entries), Petty Cash Book (Imprest), Purchases/Sales Books, Return Books, and Journal Proper.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Division of Journal</h2>
        <p>Recording thousands of repetitive transactions in a single Journal makes it bulky and prevents division of labour. Hence, businesses subdivide the Journal into specialized <strong>Subsidiary Books (Books of Original Entry)</strong>. Each book feeds directly into the Ledger, cutting clerical effort by over 70%.</p>

        <h2>2. Eight Subsidiary Books &amp; What Goes Where</h2>
        <table>
          <thead>
            <tr>
              <th>Subsidiary Book</th>
              <th>Transactions Recorded</th>
              <th>Excluded Items (Go Elsewhere!)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cash Book (Single / Double Column)</td>
              <td>ALL cash and bank receipts &amp; payments (serves as <strong>both Journal and Ledger</strong>!)</td>
              <td>Credit transactions; Non-cash discounts (recorded in Journal Proper unless 3-col)</td>
            </tr>
            <tr>
              <td>Petty Cash Book</td>
              <td>Small day-to-day cash expenses (postage, tea, auto fare)</td>
              <td>Large payments settled via main Cash Book</td>
            </tr>
            <tr>
              <td>Purchases Book</td>
              <td><strong>Credit purchases of trading goods ONLY</strong> (after Trade Discount, plus Input GST)</td>
              <td>Cash purchases (Cash Book); Credit purchase of Fixed Assets (Journal Proper)</td>
            </tr>
            <tr>
              <td>Sales Book</td>
              <td><strong>Credit sales of trading goods ONLY</strong></td>
              <td>Cash sales (Cash Book); Credit sale of old Furniture/Machine (Journal Proper)</td>
            </tr>
            <tr>
              <td>Purchases Return Book</td>
              <td>Return of goods previously bought on credit (supported by <strong>Debit Note</strong>)</td>
              <td>Return of assets or cash purchase refunds</td>
            </tr>
            <tr>
              <td>Sales Return Book</td>
              <td>Goods returned by credit customers (supported by <strong>Credit Note</strong>)</td>
              <td>Cash sales refunds</td>
            </tr>
            <tr>
              <td>Journal Proper</td>
              <td>Opening, Closing, Transfer, Adjustment, Rectification entries &amp; Credit purchase/sale of Fixed Assets</td>
              <td>Any cash/bank or credit goods transactions</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Double-Column Cash Book &amp; Imprest Petty Cash</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Contra Entries (Marked 'C' in L.F. Column) &amp; Cheque Endorsement</span>
          <ul>
            <li><strong>Contra Entry Definition:</strong> A transaction affecting BOTH the Cash column and Bank column of the same Cash Book simultaneously (so no further ledger posting is needed!).</li>
            <li><strong>Two Classic Contras:</strong> (1) Cash deposited into Bank: Dr. Bank, Cr. Cash. (2) Cash withdrawn from Bank <em>for office use</em>: Dr. Cash, Cr. Bank.</li>
            <li><strong>Cheque Received Trap:</strong> If a cheque is received and deposited <em>the same day</em> &rarr; Debit Bank column directly. If held and deposited on a <em>later day</em> &rarr; record via <strong>Cheques-in-Hand A/c</strong> (Journal Proper) on receipt, then Dr. Bank / Cr. Cheques-in-Hand (or Cash if treated as cash) when deposited.</li>
            <li><strong>Bank Overdraft:</strong> Bank column may start with a Credit opening balance (<em>By Balance b/d</em>), whereas Cash column ALWAYS starts with a Debit balance!</li>
          </ul>
        </div>

        <h2>4. Detailed Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Double-Column Cash Book Balancing</span>
          <p><strong>Transactions:</strong> Apr 1 Cash in hand Rs. 15,000, Bank Overdraft Rs. 6,000; Apr 4 Cash Sales Rs. 25,000; Apr 6 Deposited Rs. 18,000 into Bank (C); Apr 10 Paid supplier Ajay Rs. 9,500 by cheque; Apr 14 Withdrew Rs. 4,000 from Bank for personal use.</p>
          <p><strong>Working:</strong><br>
          &bull; <strong>Cash Dr.:</strong> 15,000 (b/d) + 25,000 (Sales) = 40,000. <strong>Cash Cr.:</strong> 18,000 (Bank C). Closing Cash Dr. Balance = <span class="note-formula">Rs. 22,000</span>.<br>
          &bull; <strong>Bank Dr.:</strong> 18,000 (Cash C). <strong>Bank Cr.:</strong> 6,000 (b/d Overdraft) + 9,500 (Ajay) + 4,000 (Drawings—NOT contra!) = 19,500. Closing Bank Overdraft (Cr.) = <span class="note-formula">19,500 &minus; 18,000 = Rs. 1,500</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Purchases Book Entry with Trade Discount &amp; GST</span>
          <p><strong>Problem:</strong> Bought 20 chairs @ Rs. 1,500 each from Metro Furniture on credit, less 10% Trade Discount, plus 12% IGST and Rs. 800 freight.</p>
          <p><strong>Solution:</strong> Gross = 20 &times; 1,500 = Rs. 30,000. Less 10% TD (3,000) = Rs. 27,000 (Purchases column). Add 12% IGST on 27,000 = Rs. 3,240 (Input IGST column). Freight = Rs. 800 (Freight column). Total payable to Metro Furniture = <span class="note-formula">Rs. 31,040</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 3 — Imprest System of Petty Cash</span>
          <p>Head cashier gives petty cashier an imprest float of Rs. 3,000 on May 1. During May, petty cashier spends Rs. 2,450 on postage, cartage, and refreshments, leaving Rs. 550 in hand. On June 1, head cashier reimburses the exact spent amount (<span class="note-formula">Rs. 2,450</span>) so the float returns to Rs. 3,000—preventing cash hoarding and enforcing monthly audit!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Debit Note vs Credit Note &amp; Balancing</span>
          <ul>
            <li><strong>Debit Note vs Credit Note:</strong> Sent by the <em>buyer</em> when returning goods to supplier = <strong>Debit Note</strong> (Purchase Return Book). Issued by the <em>seller</em> upon receiving returned goods from customer = <strong>Credit Note</strong> (Sales Return Book).</li>
            <li><strong>Cash Book Dual Role:</strong> Because Cash Book already contains Cash and Bank accounts, separate Cash A/c and Bank A/c are NOT opened in the Ledger.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 4 Quick Revision — Subsidiary Books & Contra Entry Rules",
          description: "Quick classification chart for all 8 special books, Debit/Credit Notes, and Imprest Petty Cash.",
          htmlContent: `
            <h2>Subsidiary Books Rapid Sheet</h2>
            <ul>
              <li><strong>Contra (C):</strong> Cash deposited into Bank OR Cash withdrawn from Bank for <em>office</em> use. (Personal use = Drawings, NOT contra!).</li>
              <li><strong>Purchases Book:</strong> ONLY credit purchase of resale goods. Credit purchase of Machinery/Furniture &rarr; <strong>Journal Proper</strong>.</li>
              <li><strong>Cash Purchases/Sales:</strong> Always go to <strong>Cash Book</strong>, never Purchases/Sales Book.</li>
              <li><strong>Debit Note:</strong> Purchases Return Book. <strong>Credit Note:</strong> Sales Return Book.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Where is the credit purchase of office furniture worth Rs. 50,000 recorded?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Purchases Book" },
            { id: "b", text: "Cash Book" },
            { id: "c", text: "Journal Proper" },
            { id: "d", text: "Sales Return Book" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Purchases Book records only credit purchases of trading goods. Credit purchases of fixed assets like furniture go into Journal Proper.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following transactions qualify as a Contra Entry (C) in a Double-Column Cash Book?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Deposited Rs. 25,000 cash into the business bank account" },
            { id: "b", text: "Withdrew Rs. 10,000 from bank for office expenses" },
            { id: "c", text: "Withdrew Rs. 5,000 from bank for proprietor's personal use" },
            { id: "d", text: "Deposited a cheque received earlier (recorded in Cash column) into the bank" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Depositing cash, withdrawing cash for office use, and depositing a cheque previously entered in the Cash column affect both Cash and Bank columns (contra). Personal withdrawal debits Drawings (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A petty cashier starts the month with an imprest float of Rs. 2,500 and spends Rs. 1,920 during the month. How much will the main cashier reimburse at the start of next month?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 2,500" },
            { id: "b", text: "Rs. 580" },
            { id: "c", text: "Rs. 1,920" },
            { id: "d", text: "Rs. 4,420" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under the Imprest System, the exact amount spent (Rs. 1,920) is reimbursed so that the closing balance (Rs. 580) plus reimbursement restores the float to Rs. 2,500.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Cash column of a Cash Book can show a credit (overdraft) balance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. You cannot pay more physical cash than you have, so the Cash column always has a debit or zero balance (only the Bank column can have a credit/overdraft balance).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A Debit Note is prepared by the buyer and serves as the source document for recording entries in the Purchases Return Book.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. When goods are returned to a supplier, the buyer issues a Debit Note informing the supplier that their account has been debited.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bought 30 tables @ Rs. 2,000 each from Alpha Furniture on credit, less 10% Trade Discount, plus 18% IGST and Rs. 1,200 packing/freight charges. What total amount is credited to Alpha Furniture in the Purchases Book?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 54,000" },
            { id: "b", text: "Rs. 63,720" },
            { id: "c", text: "Rs. 64,920" },
            { id: "d", text: "Rs. 72,000" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gross value = 30 x 2,000 = Rs. 60,000. Less 10% Trade Discount (6,000) = Rs. 54,000 (Purchases column). IGST @ 18% on Rs. 54,000 = Rs. 9,720 (Input IGST column). Adding Freight Rs. 1,200 gives Total payable = 54,000 + 9,720 + 1,200 = Rs. 64,920.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Opening balances: Cash in Hand Rs. 12,000 (Dr.), Bank Overdraft Rs. 8,000 (Cr.). During the week: Cash Sales Rs. 30,000; Cash deposited into Bank Rs. 22,000; Paid supplier by cheque Rs. 9,000; Withdrew Rs. 3,000 from Bank for personal use. Find the closing Cash and Bank balances.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cash Rs. 20,000 (Dr.); Bank Rs. 2,000 (Dr.)" },
            { id: "b", text: "Cash Rs. 20,000 (Dr.); Bank Overdraft Rs. 2,000 (Cr.)" },
            { id: "c", text: "Cash Rs. 17,000 (Dr.); Bank Rs. 5,000 (Dr.)" },
            { id: "d", text: "Cash Rs. 20,000 (Dr.); Bank Overdraft Rs. 5,000 (Cr.)" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cash Dr. = 12,000 + 30,000 = 42,000; Cash Cr. = 22,000 (bank deposit) -> Closing Cash = Rs. 20,000 (Dr.). Bank Dr. = 22,000 (deposit); Bank Cr. = 8,000 (opening OD) + 9,000 (supplier) + 3,000 (drawings) = 20,000 -> Closing Bank = 22,000 - 20,000 = Rs. 2,000 Favourable (Dr.).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a credit customer returns defective trading goods, which source document is issued by the seller and in which subsidiary book is the return recorded?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debit Note; Purchases Return Book" },
            { id: "b", text: "Credit Note; Sales Return Book" },
            { id: "c", text: "Debit Note; Sales Book" },
            { id: "d", text: "Invoice; Journal Proper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The seller issues a Credit Note acknowledging that the customer's account has been credited, and records the return in the Sales Return (Returns Inward) Book.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following transactions are recorded in the Journal Proper rather than special subsidiary books?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Opening entry at the start of the financial year" },
            { id: "b", text: "Credit sale of old office computers" },
            { id: "c", text: "Closing and year-end adjustment entries (such as depreciation)" },
            { id: "d", text: "Cash purchase of trading stock" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Journal Proper records opening, closing, transfer, adjustment, rectification entries, and credit purchases/sales of fixed assets. Cash purchase of trading stock goes into the Cash Book.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When a cheque received from a customer on May 3 is NOT deposited into the bank until May 7, it is debited directly to the Bank column of the Cash Book on May 3.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A cheque held in hand and deposited later is first entered via 'Cheques-in-Hand A/c' in Journal Proper (or Cash column if treated as cash) on May 3, and only debited to the Bank column when actually deposited on May 7.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Bank Reconciliation Statement",
      description:
        "Ch. 5 — Causes of difference between Cash Book (bank column) and Pass Book, favourable vs overdraft sign rules, Adjusted Cash Book, and step-by-step BRS numericals.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meaning of BRS</h2>
        <p>A <strong>Bank Reconciliation Statement (BRS)</strong> is a memorandum statement prepared periodically by the account holder (NOT the bank!) to explain why the bank balance shown by the firm's <strong>Cash Book (Bank Column)</strong> differs from the balance shown by the <strong>Bank Pass Book / Statement</strong> on a given date.</p>
        <ul>
          <li>Recall that Cash Book <strong>Debit = Favourable</strong>, whereas Pass Book <strong>Credit = Favourable</strong> (mirror image!).</li>
          <li>Master the exact <strong>Add (+) / Less (&minus;)</strong> rules for both Favourable and Overdraft starting balances.</li>
          <li>Prepare an <strong>Amended / Adjusted Cash Book</strong> before BRS when asked at year-end.</li>
        </ul>

        <h2>2. Causes of Difference &amp; Master Sign-Rule Matrix</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Thumb Rule for Any BRS Item</span>
          <p>Always ask: <strong>"What happened to the OTHER book compared to my STARTING book?"</strong> If the target book is <em>higher</em>, <strong>Add (+)</strong>; if the target book is <em>lower</em>, <strong>Less (&minus;)</strong>! (Note: Under Overdraft/Unfavourable starting balance, every sign reverses because you are reconciling negative/loan balances!)</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Cause of Difference</th>
              <th>Start: Dr. Cash Book (+Fav.)</th>
              <th>Start: Cr. Cash Book (Overdraft)</th>
              <th>Start: Cr. Pass Book (+Fav.)</th>
              <th>Start: Dr. Pass Book (Overdraft)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cheques issued but NOT presented for payment</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
              <td>Less (&minus;)</td>
              <td><strong>Add (+)</strong></td>
            </tr>
            <tr>
              <td>Cheques deposited into bank but NOT yet cleared</td>
              <td><strong>Less (&minus;)</strong></td>
              <td>Add (+)</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
            </tr>
            <tr>
              <td>Bank charges / interest on OD debited in Pass Book only</td>
              <td><strong>Less (&minus;)</strong></td>
              <td>Add (+)</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
            </tr>
            <tr>
              <td>Interest / dividend / direct customer deposit credited by bank</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
              <td>Less (&minus;)</td>
              <td><strong>Add (+)</strong></td>
            </tr>
            <tr>
              <td>Cheque deposited &amp; dishonoured (not entered in Cash Book)</td>
              <td><strong>Less (&minus;)</strong></td>
              <td>Add (+)</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
            </tr>
            <tr>
              <td>Receipt side of Cash Book overcast (or Payment side undercast)</td>
              <td><strong>Less (&minus;)</strong></td>
              <td>Add (+)</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (&minus;)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Detailed Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Favourable Cash Book Balance</span>
          <p><strong>Problem:</strong> On 31 March 2026, Cash Book (Bank col. Dr.) = Rs. 40,000. (i) Cheques issued Rs. 12,000 of which Rs. 4,000 were presented by Mar 31; (ii) Cheques deposited Rs. 9,000 of which Rs. 5,000 are still uncollected; (iii) Bank charges debited in Pass Book = Rs. 500; (iv) Direct deposit by debtor Rs. 3,000 + Interest credited Rs. 1,200.</p>
          <p><strong>Solution:</strong><br>
          &bull; Starting Dr. Cash Book = 40,000<br>
          &bull; (+) Cheques issued NOT presented (<span class="note-formula">12,000 &minus; 4,000 = 8,000</span>)<br>
          &bull; (&minus;) Cheques deposited NOT cleared (<span class="note-formula">5,000</span>)<br>
          &bull; (&minus;) Bank charges (<span class="note-formula">500</span>)<br>
          &bull; (+) Direct deposit (3,000) + Interest (1,200) = <span class="note-formula">4,200</span><br>
          <strong>Pass Book Balance (Cr.)</strong> = <span class="note-formula">40,000 + 8,000 &minus; 5,000 &minus; 500 + 4,200 = Rs. 46,700 (Favourable)</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Bank Overdraft as per Cash Book</span>
          <p><strong>Problem:</strong> Overdraft as per Cash Book (Cr.) = Rs. 25,000. (i) Cheques issued not presented = Rs. 6,000; (ii) Cheques deposited not cleared = Rs. 4,500; (iii) Interest on overdraft debited by bank = Rs. 1,500; (iv) Insurance premium paid by bank on standing order = Rs. 2,000.</p>
          <p><strong>Solution (Plus-Minus Columns Method):</strong><br>
          &bull; Overdraft (Cr.) Cash Book = &minus;25,000 (Minus col: 25,000)<br>
          &bull; (+) Cheques issued not presented reduces OD: +6,000 (Plus col: 6,000)<br>
          &bull; (&minus;) Uncollected cheques widen OD: &minus;4,500 (Minus col: 4,500)<br>
          &bull; (&minus;) OD Interest &amp; Insurance widen OD: &minus;1,500 and &minus;2,000 (Minus col: 3,500)<br>
          Total Minus = 33,000; Total Plus = 6,000. Net = <span class="note-formula">Rs. 27,000 Overdraft (Dr. balance) as per Pass Book</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Amended (Adjusted) Cash Book Technique</span>
          <p>When preparing Final Accounts on 31 March, errors/omissions in the Cash Book (bank charges, direct deposits, dishonoured cheques, casting errors) are <strong>first posted to the Adjusted Cash Book</strong> to find the true bank balance for the Balance Sheet. Only <strong>timing differences</strong> (unpresented &amp; uncollected cheques, plus bank's own mistakes) appear in the subsequent BRS!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Never record BRS in Ledger:</strong> BRS is NOT an account or part of double-entry; it is purely a reconciliation statement.</li>
            <li><strong>Watch "out of Rs. X, Rs. Y cleared AFTER March 31":</strong> Only the <em>unpresented/uncollected</em> portion on the BRS date causes a difference!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 5 Quick Revision — BRS Plus-Minus Sign Table",
          description: "Mirror-balance logic and Overdraft sign reversal cheat sheet.",
          htmlContent: `
            <h2>BRS Rapid Sign Matrix</h2>
            <ul>
              <li><strong>Favourable Balances:</strong> Cash Book = <strong>Debit</strong>; Pass Book = <strong>Credit</strong>.</li>
              <li><strong>Overdraft Balances:</strong> Cash Book = <strong>Credit</strong>; Pass Book = <strong>Debit</strong>.</li>
              <li><strong>Plus-Minus Column Trick:</strong> Put Favourable start in <strong>(+)</strong> column, Overdraft start in <strong>(&minus;)</strong> column. Then treat every transaction by asking: <em>"Does this increase (+) or decrease (&minus;) the target balance?"</em> Same logic works every time without memorizing sign flips!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "When preparing a BRS starting with a favourable Debit balance as per Cash Book, how should 'Cheques issued but not yet presented for payment' be treated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deducted (-)" },
            { id: "b", text: "Added (+)" },
            { id: "c", text: "Ignored completely" },
            { id: "d", text: "Doubled and deducted" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Issuing cheques lowered the Cash Book balance immediately, while the Pass Book has not yet decreased; to match the higher Pass Book balance, add the amount back.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Overdraft as per Cash Book is Rs. 15,000. Cheques deposited Rs. 4,000 have not yet been cleared, and bank charges of Rs. 500 were debited by bank. What is the Overdraft as per Pass Book?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 10,500" },
            { id: "b", text: "Rs. 19,500" },
            { id: "c", text: "Rs. 18,500" },
            { id: "d", text: "Rs. 11,500" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Starting with Cash Book Overdraft (15,000), both uncollected cheques (+4,000 to OD) and bank charges (+500 to OD) increase the overdraft: 15,000 + 4,000 + 500 = Rs. 19,500 Dr. Pass Book.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which causes create a temporary difference between Cash Book and Pass Book?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cheques deposited into bank awaiting clearing" },
            { id: "b", text: "Direct interest or dividends collected by the bank" },
            { id: "c", text: "Bank charges debited in Pass Book without intimation" },
            { id: "d", text: "Cash sales paid and kept inside the shop cash drawer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cash held in the shop cash drawer does not involve the bank column or Pass Book at all (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A debit balance in the Bank Pass Book represents a bank overdraft (unfavourable balance).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. From the bank's perspective, a customer's deposit is a liability (Credit), while an overdrawn loan is an asset/receivable (Debit).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When an Adjusted Cash Book is prepared before a BRS, bank charges and direct customer deposits are entered in the Adjusted Cash Book rather than the BRS.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Adjusted Cash Book incorporates all omissions and errors in the Cash Book, leaving only timing differences and bank errors for the BRS.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On 31 March 2026, Bank Pass Book shows a Credit (favourable) balance of Rs. 54,000. Comparison with Cash Book reveals: (i) Cheques issued Rs. 15,000 of which Rs. 6,000 were not presented; (ii) Cheques deposited Rs. 11,000 of which Rs. 4,000 remain uncollected; (iii) Bank charges Rs. 600 debited only in Pass Book; (iv) Interest Rs. 1,400 credited only in Pass Book. Find the Cash Book balance.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 51,200" },
            { id: "b", text: "Rs. 56,800" },
            { id: "c", text: "Rs. 52,800" },
            { id: "d", text: "Rs. 55,200" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Starting with Cr. Pass Book (54,000): (-) Unpresented cheques Rs. 6,000 (already deducted in Cash Book); (+) Uncollected cheques Rs. 4,000 (already added in Cash Book); (+) Bank charges Rs. 600 (not yet deducted in Cash Book); (-) Interest credited Rs. 1,400 (not yet added in Cash Book). Cash Book Dr. = 54,000 - 6,000 + 4,000 + 600 - 1,400 = Rs. 51,200.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Unadjusted Cash Book (Bank Dr.) shows Rs. 32,000. On scrutiny: (i) Direct deposit by a customer Rs. 5,500; (ii) Dishonoured cheque omitted from Cash Book Rs. 2,500; (iii) Bank charges Rs. 300; (iv) Cheques issued but not yet presented Rs. 7,000. What is the Adjusted Cash Book balance to be shown in the Balance Sheet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 41,700" },
            { id: "b", text: "Rs. 34,700" },
            { id: "c", text: "Rs. 27,700" },
            { id: "d", text: "Rs. 37,500" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Only Cash Book omissions and errors enter the Adjusted Cash Book: 32,000 + 5,500 (direct deposit) - 2,500 (dishonoured cheque) - 300 (bank charges) = Rs. 34,700. Unpresented cheques (Rs. 7,000) are timing differences shown only in the BRS.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When preparing a BRS starting with a Favourable Debit balance as per Cash Book, how should 'Debit (Receipt) side of Cash Book Bank column overcast by Rs. 1,200' be adjusted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Add Rs. 1,200" },
            { id: "b", text: "Deduct Rs. 1,200" },
            { id: "c", text: "Add Rs. 2,400" },
            { id: "d", text: "Ignore as it is a Pass Book error" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Overcasting the Receipt side inflated the Cash Book Debit balance by Rs. 1,200 relative to the Pass Book. Therefore, deduct Rs. 1,200 to reconcile down to the Pass Book balance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When preparing a BRS starting with Bank Overdraft as per Cash Book (unfavourable balance), which items are ADDED to the Overdraft (increasing the overdraft amount toward Pass Book Overdraft)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cheques deposited into bank but not yet cleared" },
            { id: "b", text: "Interest on overdraft debited by the bank in Pass Book only" },
            { id: "c", text: "Standing instruction insurance premium paid directly by bank" },
            { id: "d", text: "Cheques issued to suppliers but not yet presented for payment" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Uncollected deposits (a), bank overdraft interest (b), and direct bank payments (c) make the Pass Book show a larger overdraft than the Cash Book, so they are added to Cash Book OD. Unpresented cheques (d) reduce the Pass Book OD.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A Bank Reconciliation Statement is prepared periodically by the bank and sent to customers as a mandatory statutory ledger account.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A BRS is a memorandum reconciliation statement prepared by the customer/account holder (not the bank) and is not a ledger account in the double-entry system.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Trial Balance and Rectification of Errors",
      description:
        "Ch. 6 — Preparation of Trial Balance, errors disclosed vs not disclosed by Trial Balance (omission, commission, principle, compensating), and Suspense Account rectification.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Trial Balance</h2>
        <p>A <strong>Trial Balance</strong> is a statement listing debit and credit balances (or totals) of all ledger accounts on a specific date to verify <strong>arithmetical accuracy</strong> (<span class="note-formula">&Sigma; Debit = &Sigma; Credit</span>) and serve as a launchpad for Financial Statements. <strong>Rule of Thumb:</strong> Assets, Expenses &amp; Drawings = <strong>Debit</strong>; Liabilities, Capital &amp; Revenues = <strong>Credit</strong>.</p>

        <h2>2. Classification of Errors (Disclosed vs Undisclosed)</h2>
        <table>
          <thead>
            <tr>
              <th>Error Category</th>
              <th>Disclosed by Trial Balance?</th>
              <th>Meaning &amp; Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Error of Complete Omission</td>
              <td><strong>No</strong> (TB tallies!)</td>
              <td>Credit sale to Neha Rs. 15,000 completely omitted from Sales Book</td>
            </tr>
            <tr>
              <td>Error of Partial Omission</td>
              <td><strong>Yes</strong> (Suspense A/c)</td>
              <td>Entered in Sales Book, posted to Sales A/c, but omitted from Neha's A/c</td>
            </tr>
            <tr>
              <td>Error of Principle</td>
              <td><strong>No</strong> (TB tallies!)</td>
              <td>Violates GAAP (e.g., capital vs revenue): Wages for installing machine debited to Wages A/c instead of Machinery A/c</td>
            </tr>
            <tr>
              <td>Error of Commission (Two-Sided)</td>
              <td><strong>No</strong> (TB tallies!)</td>
              <td>Recording Rs. 4,500 instead of Rs. 5,400 in both accounts, or posting to Ram instead of Shyam on same side</td>
            </tr>
            <tr>
              <td>Error of Commission (One-Sided)</td>
              <td><strong>Yes</strong> (Suspense A/c)</td>
              <td>Purchases Book overcast by Rs. 1,000; posting Rs. 500 on wrong side of one account (creates 2&times; difference = Rs. 1,000!)</td>
            </tr>
            <tr>
              <td>Compensating Errors</td>
              <td><strong>No</strong> (TB tallies!)</td>
              <td>Two opposite errors cancel out: Sales Book undercast Rs. 500 AND Rent A/c undercast Rs. 500</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Rectification Framework</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three-Step Rectification Method (Before vs After Trial Balance)</span>
          <ol>
            <li><strong>Step 1 (Correct Entry):</strong> What SHOULD have been passed?</li>
            <li><strong>Step 2 (Wrong Entry):</strong> What WAS actually passed?</li>
            <li><strong>Step 3 (Rectifying Entry):</strong> Cancel the wrong debit/credit and restore the right debit/credit!</li>
          </ol>
          <p><strong>Crucial Stage Distinction:</strong><br>
          &bull; <strong>Before Preparing Trial Balance:</strong> One-sided errors are corrected via an explanatory note directly in the affected ledger (e.g., <em>"To Undercasting of Purchases Book"</em>)—NO Suspense A/c!<br>
          &bull; <strong>After Preparing Trial Balance (with Suspense A/c):</strong> Every one-sided error MUST be rectified through a Journal Entry using <strong>Suspense A/c</strong> as the balancing leg!</p>
        </div>

        <h2>4. Detailed Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Two-Sided Errors (Principle &amp; Wrong Account)</span>
          <p><strong>(a)</strong> Rs. 10,000 paid for installing a new machine was debited to Wages A/c.<br>
          &bull; Correct: Machinery Dr. 10,000 / To Cash 10,000. Wrong: Wages Dr. 10,000 / To Cash 10,000.<br>
          &bull; <strong>Rectification:</strong> <span class="note-formula">Machinery A/c Dr. 10,000 / To Wages A/c 10,000</span>.<br>
          <strong>(b)</strong> Credit sales to Rohan Rs. 7,000 was recorded in Purchases Book.<br>
          &bull; Correct: Rohan Dr. 7,000 / To Sales 7,000. Wrong: Purchases Dr. 7,000 / To Rohan 7,000.<br>
          &bull; <strong>Rectification:</strong> <span class="note-formula">Rohan Dr. 14,000 / To Sales A/c 7,000; To Purchases A/c 7,000</span> (Rohan debited twice: 7,000 to cancel wrong credit + 7,000 for right debit!).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — One-Sided Errors Using Suspense Account</span>
          <p><strong>(a)</strong> Sales Book was undercast by Rs. 2,500.<br>
          &bull; Sales A/c (Cr. balance) is short by Rs. 2,500 &rarr; Credit Sales A/c.<br>
          &bull; <strong>Rectification:</strong> <span class="note-formula">Suspense A/c Dr. 2,500 / To Sales A/c 2,500</span>.<br>
          <strong>(b)</strong> Credit purchase from Meera Rs. 3,000 was posted to the DEBIT of Meera's A/c as Rs. 300.<br>
          &bull; Meera should have been Credited Rs. 3,000, but was Debited Rs. 300 &rarr; Credit Meera by <span class="note-formula">3,000 + 300 = Rs. 3,300</span>!<br>
          &bull; <strong>Rectification:</strong> <span class="note-formula">Suspense A/c Dr. 3,300 / To Meera A/c 3,300</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 3 — What if Trial Balance Differences Remain at Year-End?</span>
          <p>If Suspense A/c still shows an unlocated Debit balance on Balance Sheet date, it is placed on the <strong>Assets</strong> side; an unlocated Credit balance goes on the <strong>Liabilities</strong> side. Once all one-sided errors are rectified, the Suspense A/c automatically closes to zero!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Trial Balance Tallied &ne; Error-Free</span>
          <ul>
            <li><strong>Overcasting vs Undercasting:</strong> Purchases Book overcast (too high Dr.) &rarr; Credit Purchases; Sales Book overcast (too high Cr.) &rarr; Debit Sales.</li>
            <li><strong>Wrong Side Posting = Double Error (or Sum if Different Amounts):</strong> Posting Rs. 1,000 on Debit instead of Credit creates a Rs. 2,000 Trial Balance imbalance!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 6 Quick Revision — Trial Balance & Suspense A/c Rules",
          description: "Quick rules for errors disclosed vs undisclosed and overcast/undercast rectification.",
          htmlContent: `
            <h2>Rectification Rapid Cheat Sheet</h2>
            <ul>
              <li><strong>4 Errors Undisclosed by TB:</strong> Complete Omission, Principle, Two-sided Commission, Compensating.</li>
              <li><strong>Suspense A/c Rule:</strong> Used ONLY for one-sided errors after Trial Balance is drafted.</li>
              <li><strong>Purchases / Returns Inward Overcast:</strong> Credit that A/c, Debit Suspense.</li>
              <li><strong>Sales / Returns Outward Undercast:</strong> Credit that A/c, Debit Suspense.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Rs. 5,000 spent on whitewashing an existing building was debited to Building Account instead of Repairs Account. What type of error is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Error of Principle" },
            { id: "b", text: "Compensating Error" },
            { id: "c", text: "Error of Complete Omission" },
            { id: "d", text: "One-sided casting error" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Treating a revenue expense (repairs/whitewashing) as a capital asset violates accounting principles—an Error of Principle (and the Trial Balance still tallies!).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Credit sales to Aman of Rs. 4,000 were posted to the credit side of Aman's account as Rs. 4,000. What is the rectifying entry using Suspense A/c?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aman Dr. 4,000 / To Suspense A/c 4,000" },
            { id: "b", text: "Aman Dr. 8,000 / To Suspense A/c 8,000" },
            { id: "c", text: "Suspense A/c Dr. 8,000 / To Aman 8,000" },
            { id: "d", text: "Sales A/c Dr. 4,000 / To Aman 4,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Aman should be debited Rs. 4,000 (not credited Rs. 4,000). Cancelling the wrong credit takes Rs. 4,000 debit + recording the right debit takes Rs. 4,000 debit = Aman Dr. Rs. 8,000 / To Suspense A/c Rs. 8,000.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which errors are NOT revealed by a tallied Trial Balance?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Complete omission of a transaction from original books" },
            { id: "b", text: "Errors of Principle" },
            { id: "c", text: "Compensating errors" },
            { id: "d", text: "Wrong totalling of only the Sales Book" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "One-sided wrong totalling of Sales Book creates an imbalance detected by the Trial Balance (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A Suspense Account is opened solely to rectify two-sided errors of principle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Suspense Account is used to bridge one-sided Trial Balance differences until one-sided errors are located and rectified.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a Trial Balance, Returns Inward (Sales Return) shows a Debit balance while Returns Outward (Purchase Return) shows a Credit balance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Returns Inward reduces Credit Sales (so Debit balance); Returns Outward reduces Debit Purchases (so Credit balance).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Credit sales to Kabir of Rs. 6,000 were wrongly recorded in the Purchases Book and posted from there to Kabir's account. What is the rectifying journal entry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kabir Dr. 12,000 / To Sales A/c 6,000, To Purchases A/c 6,000" },
            { id: "b", text: "Sales A/c Dr. 6,000, Purchases A/c Dr. 6,000 / To Kabir 12,000" },
            { id: "c", text: "Kabir Dr. 6,000 / To Sales A/c 6,000" },
            { id: "d", text: "Purchases A/c Dr. 6,000 / To Sales A/c 6,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Correct entry: Kabir Dr. 6,000 / To Sales 6,000. Wrong entry passed: Purchases Dr. 6,000 / To Kabir 6,000. To rectify: cancel wrong credit to Kabir (+6,000 Dr.) and pass right debit (+6,000 Dr.) = Kabir Dr. 12,000; credit Sales 6,000 and reverse wrong debit by crediting Purchases 6,000.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Credit purchases from Meera of Rs. 5,000 were wrongly posted to the DEBIT side of Meera's account as Rs. 500. What is the rectifying journal entry after preparing the Trial Balance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Suspense A/c Dr. 5,500 / To Meera 5,500" },
            { id: "b", text: "Meera Dr. 5,500 / To Suspense A/c 5,500" },
            { id: "c", text: "Suspense A/c Dr. 4,500 / To Meera 4,500" },
            { id: "d", text: "Suspense A/c Dr. 10,000 / To Meera 10,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Meera should have been credited Rs. 5,000, but was wrongly debited Rs. 500. To cancel the wrong Rs. 500 debit and enter the correct Rs. 5,000 credit, credit Meera with 5,000 + 500 = Rs. 5,500 and debit Suspense A/c Rs. 5,500.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the Purchases Book is undercast by Rs. 3,000 BEFORE preparing the Trial Balance, how should this error be rectified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debit Suspense A/c Rs. 3,000 and Credit Purchases A/c Rs. 3,000" },
            { id: "b", text: "Write 'To Undercasting of Purchases Book Rs. 3,000' directly on the Debit side of Purchases A/c without using Suspense A/c" },
            { id: "c", text: "Credit Purchases A/c Rs. 3,000 directly" },
            { id: "d", text: "No rectification is needed because the Trial Balance still tallies" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Before drafting the Trial Balance, one-sided errors are rectified via an explanatory note directly in the affected ledger (Purchases A/c Dr.) without opening a Suspense Account.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following ledger accounts normally show a CREDIT balance in a Trial Balance?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Provision for Doubtful Debts" },
            { id: "b", text: "Returns Outward (Purchase Return)" },
            { id: "c", text: "Bank Overdraft" },
            { id: "d", text: "Drawings" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Provisions, Returns Outward (which reduces Purchases), and Bank Overdraft (a liability) all show Credit balances. Drawings reduces Capital and shows a Debit balance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If a Suspense Account still shows an unlocated Debit balance at the time of preparing final accounts, it is shown on the Assets side of the Balance Sheet.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. An unlocated Debit balance in Suspense A/c is temporarily placed on the Assets side (and an unlocated Credit balance on the Liabilities side) of the Balance Sheet until all errors are located.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Depreciation, Provisions and Reserves",
      description:
        "Ch. 7 — Straight Line Method (SLM) vs Written Down Value (WDV) method, Asset Disposal Account, Provision for Depreciation, and Provisions vs Reserves (Revenue/Capital/Secret).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Concept of Depreciation</h2>
        <p><strong>Depreciation</strong> is the gradual, permanent, and continuous decrease in the book value of a depreciable fixed asset due to wear and tear, passage of time, obsolescence, or depletion (matching concept + going concern). Remember: <strong>Depreciation</strong> applies to tangible fixed assets; <strong>Amortisation</strong> to intangibles (patents/copyrights); <strong>Depletion</strong> to wasting assets (mines/oil wells).</p>

        <h2>2. SLM vs WDV Comparison &amp; Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Straight Line Method (SLM)</th>
              <th>Written Down Value (WDV)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Formula</td>
              <td><span class="note-formula">(Original Cost &minus; Scrap Value) / Useful Life</span> or <span class="note-formula">Cost &times; Rate%</span></td>
              <td><span class="note-formula">Opening Book Value &times; Rate%</span></td>
            </tr>
            <tr>
              <td>Annual Charge</td>
              <td>Remains <strong>constant</strong> every year</td>
              <td><strong>Decreases</strong> every year as WDV shrinks</td>
            </tr>
            <tr>
              <td>Book Value at Life End</td>
              <td>Can reduce to Scrap Value (or zero)</td>
              <td><strong>Never reaches zero</strong></td>
            </tr>
            <tr>
              <td>Tax &amp; Profit Impact</td>
              <td>Not accepted by Income Tax Act; lower repair + dep burden in early years</td>
              <td>Accepted by Income Tax Act; equalises total cost (high dep + low repairs early, low dep + high repairs later)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Depreciation Schedules &amp; Asset Disposal</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — 3-Year SLM vs WDV Schedule</span>
          <p><strong>Problem:</strong> Machine purchased on 1 April 2023 for Rs. 1,00,000 (rate 10% p.a.). Compare Book Values at 31 March 2024, 2025, 2026 under SLM and WDV.</p>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>SLM Dep (10% of 1,00,000)</th>
                <th>SLM Closing WDV</th>
                <th>WDV Dep (10% of Opening BV)</th>
                <th>WDV Closing BV</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2023–24</td>
                <td>Rs. 10,000</td>
                <td>Rs. 90,000</td>
                <td>10% of 1,00,000 = Rs. 10,000</td>
                <td>Rs. 90,000</td>
              </tr>
              <tr>
                <td>2024–25</td>
                <td>Rs. 10,000</td>
                <td>Rs. 80,000</td>
                <td>10% of 90,000 = Rs. 9,000</td>
                <td>Rs. 81,000</td>
              </tr>
              <tr>
                <td>2025–26</td>
                <td>Rs. 10,000</td>
                <td>Rs. 70,000</td>
                <td>10% of 81,000 = Rs. 8,100</td>
                <td>Rs. 72,900</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Provision for Depreciation &amp; Asset Disposal</span>
          <p><strong>Problem:</strong> A firm maintains <em>Provision for Depreciation A/c</em> (so Machinery A/c stays at Original Cost). Machine 1 (cost Rs. 80,000 bought Apr 1, 2024) is sold on Oct 1, 2025 for Rs. 62,000. Depreciation = 10% p.a. SLM.</p>
          <p><strong>Solution:</strong><br>
          &bull; Accumulated Dep on M1: FY 24-25 (12 months) = 8,000; Apr–Sep 2025 (6 months) = 4,000 &rarr; Total Acc. Dep = <span class="note-formula">Rs. 12,000</span>.<br>
          &bull; Book Value on sale date = <span class="note-formula">80,000 &minus; 12,000 = Rs. 68,000</span>.<br>
          &bull; Loss on Sale transferred to P&amp;L A/c = <span class="note-formula">68,000 &minus; 62,000 = Rs. 6,000</span>.<br>
          &bull; <strong>Disposal Entries:</strong> (1) Asset Disposal Dr. 80,000 / To Machinery 80,000; (2) Provision for Dep Dr. 12,000 / To Asset Disposal 12,000; (3) Bank Dr. 62,000 &amp; P&amp;L Dr. 6,000 / To Asset Disposal 68,000.</p>
        </div>

        <h2>4. Provisions vs Reserves</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Distinction &amp; Types of Reserves</span>
          <ul>
            <li><strong>Provision:</strong> Charge against profit (debited to P&amp;L even if there is a loss!) for a known liability of uncertain amount (e.g., Provision for Depreciation, Provision for Doubtful Debts, Provision for Tax). Cannot distribute dividends.</li>
            <li><strong>Reserve:</strong> Appropriation of net profit (created via P&amp;L Appropriation ONLY when profits exist) to strengthen financial position or absorb unforeseen future contingencies.</li>
            <li><strong>Revenue Reserves:</strong> Created out of normal operating profits—<em>General Reserve</em> (any purpose) &amp; <em>Specific Reserve</em> (e.g., Dividend Equalisation Reserve, Workmen Compensation Reserve). Available for dividends.</li>
            <li><strong>Capital Reserves:</strong> Created out of capital profits (profit on sale of fixed assets, revaluation profit, securities premium); normally <strong>NOT available for cash dividends</strong>.</li>
            <li><strong>Secret Reserve:</strong> Hidden reserve created by undervaluing assets/overvaluing liabilities (prohibited for companies!).</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Time Pro-Rata Rule:</strong> Always count exact months from purchase/sale date to closing date (31 Mar) unless words <em>"per annum"</em> are missing from the rate!</li>
            <li><strong>Accumulated Depreciation Balance:</strong> Whenever Provision for Depreciation A/c is maintained, Machinery A/c always shows Original Cost and Provision A/c shows Credit cumulative depreciation.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 7 Quick Revision — Depreciation Formulas & Reserves Sheet",
          description: "SLM/WDV formulas, Asset Disposal 3-step entry, and Provision vs Reserve table.",
          htmlContent: `
            <h2>Depreciation &amp; Reserves Rapid Sheet</h2>
            <ul>
              <li><strong>SLM Rate%:</strong> <span class="note-formula">(Annual Dep / Original Cost) &times; 100</span>.</li>
              <li><strong>Profit/Loss on Sale:</strong> Sale Proceeds &minus; (Original Cost &minus; Total Accumulated Dep up to sale date).</li>
              <li><strong>Provision:</strong> Charge against profit &rarr; Mandatory even in loss.</li>
              <li><strong>Capital Reserve:</strong> Capital profits (cannot pay cash dividends); <strong>Revenue Reserve:</strong> Operating profits (can pay dividends).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A machine costing Rs. 2,00,000 has an estimated scrap value of Rs. 20,000 and a useful life of 6 years. Under the Straight Line Method, what is the annual depreciation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 33,333" },
            { id: "b", text: "Rs. 30,000" },
            { id: "c", text: "Rs. 25,000" },
            { id: "d", text: "Rs. 36,000" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Annual Depreciation = (2,00,000 - 20,000) / 6 = 1,80,000 / 6 = Rs. 30,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A machine bought on 1 July 2024 for Rs. 1,20,000 is depreciated @ 10% p.a. under WDV (accounting year ends 31 March). What is the book value on 31 March 2026?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 99,900" },
            { id: "b", text: "Rs. 97,200" },
            { id: "c", text: "Rs. 96,000" },
            { id: "d", text: "Rs. 1,08,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Year 1 (9 months: Jul 2024–Mar 2025): Dep = 1,20,000 * 10% * 9/12 = 9,000 => BV = 1,11,000. Year 2 (full year): Dep = 10% of 1,11,000 = 11,100 => BV = 1,11,000 - 11,100 = Rs. 99,900.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which statements correctly distinguish a Provision from a Reserve?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A provision is a charge against profit and must be created even in case of loss" },
            { id: "b", text: "A reserve is an appropriation of profit created only when sufficient profits exist" },
            { id: "c", text: "A provision is meant to meet a known liability whose exact amount cannot be precisely measured" },
            { id: "d", text: "Reserves can be freely used to inflate net profit in the Trading Account" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Provisions are charged to P&L (mandatory), while reserves are appropriations out of net profit (never credited to Trading A/c; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the Written Down Value (WDV) method, the annual depreciation charge remains identical every year.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Under WDV, depreciation decreases each year because it is calculated on the reducing book value (only SLM stays fixed).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Capital Reserves can normally be used to distribute regular cash dividends to equity shareholders.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Capital reserves arise from non-operating capital profits and are restricted by law from regular cash dividend distribution (only Revenue Reserves can fund cash dividends).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A firm maintains a Provision for Depreciation Account. A machine bought on 1 April 2023 for Rs. 1,50,000 (depreciated @ 10% p.a. SLM) is sold on 1 October 2025 for Rs. 1,05,000. What is the Profit or Loss on sale?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Loss of Rs. 7,500" },
            { id: "b", text: "Profit of Rs. 7,500" },
            { id: "c", text: "Loss of Rs. 15,000" },
            { id: "d", text: "Loss of Rs. 2,500" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Annual SLM depreciation = 10% of 1,50,000 = Rs. 15,000. Accumulated depreciation from 1 Apr 2023 to 1 Oct 2025 (2.5 years: 15,000 + 15,000 + 7,500) = Rs. 37,500. Book Value on sale date = 1,50,000 - 37,500 = Rs. 1,12,500. Sale price Rs. 1,05,000 < Book Value Rs. 1,12,500 -> Loss = Rs. 7,500.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Equipment is purchased for Rs. 2,40,000 and Rs. 10,000 is paid for installation. Estimated scrap value after 5 years is Rs. 25,000. Under SLM, what is the annual rate of depreciation on total cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18%" },
            { id: "b", text: "20%" },
            { id: "c", text: "15%" },
            { id: "d", text: "22%" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Total Original Cost = 2,40,000 + 10,000 = Rs. 2,50,000. Annual Depreciation = (2,50,000 - 25,000) / 5 = Rs. 45,000. Annual Rate = (45,000 / 2,50,000) x 100 = 18% p.a.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which term refers specifically to the systematic write-off of intangible assets such as Patents and Copyrights over their legal useful life?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Depletion" },
            { id: "b", text: "Amortisation" },
            { id: "c", text: "Obsolescence" },
            { id: "d", text: "Fluctuation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Amortisation writes off intangible assets (patents, copyrights, trademarks); Depreciation applies to tangible assets (machinery, buildings); Depletion applies to wasting natural assets (mines, oil wells).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following profits are transferred to a Capital Reserve rather than a Revenue Reserve?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Profit earned on sale of fixed assets (above original cost)" },
            { id: "b", text: "Securities Premium received on issue of shares" },
            { id: "c", text: "Profit on revaluation of fixed assets" },
            { id: "d", text: "Net profit earned from normal sale of trading goods" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Capital reserves are created out of non-operating capital profits such as profit on fixed-asset disposal, securities premium, and asset revaluation. Normal operating profits go to Revenue Reserves.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the Written Down Value (WDV) method at a fixed percentage below 100%, the book value of an asset can never mathematically become zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because depreciation each year is a fixed percentage (<100%) of the remaining book value, the closing WDV decreases asymptotically and never reaches zero.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Financial Statements – I",
      description:
        "Ch. 8 — Capital vs Revenue items, Trading Account (Gross Profit & COGS), Profit & Loss Account (Operating & Net Profit), and Balance Sheet marshalling (liquidity vs permanence).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Purpose of Final Accounts</h2>
        <p><strong>Financial Statements</strong> communicate two vital truths at the end of an accounting year: (1) <strong>Financial Performance</strong> via the <em>Trading and Profit &amp; Loss Account</em> (a flow statement for the period), and (2) <strong>Financial Position</strong> via the <em>Balance Sheet</em> (a position statement on a specific date).</p>

        <h2>2. Trading Account, P&amp;L Account &amp; Core Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Master Identities of Final Accounts</span>
          <ul>
            <li><strong>Cost of Goods Sold (COGS):</strong> <span class="note-formula">Opening Stock + Net Purchases + Direct Expenses &minus; Closing Stock</span></li>
            <li><strong>Adjusted Purchases:</strong> <span class="note-formula">Opening Stock + Net Purchases &minus; Closing Stock</span> (when given in Trial Balance, DO NOT show Opening or Closing Stock separately in Trading A/c!)</li>
            <li><strong>Gross Profit:</strong> <span class="note-formula">Net Sales &minus; COGS</span> (Trading A/c balancing figure)</li>
            <li><strong>Operating Profit:</strong> <span class="note-formula">Gross Profit &minus; Operating Expenses (Office, Selling, Carriage Outwards, Depreciation)</span></li>
            <li><strong>Net Profit:</strong> <span class="note-formula">Operating Profit + Non-Operating Income (Interest/Rent/Gain on asset sale) &minus; Non-Operating Expenses (Interest on Loan, Loss by fire)</span></li>
          </ul>
        </div>

        <h3>Direct Expenses (Trading A/c) vs Indirect Expenses (P&amp;L A/c)</h3>
        <table>
          <thead>
            <tr>
              <th>Trading A/c (Direct Expenses)</th>
              <th>Profit &amp; Loss A/c (Indirect Expenses)</th>
              <th>Balance Sheet (Assets &amp; Liabilities)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wages, Wages &amp; Salaries, Carriage Inwards, Freight, Octroi, Dock Dues, Fuel/Gas/Power, Factory Rent</td>
              <td>Salaries, Salaries &amp; Wages, Carriage Outwards, Office Rent, Printing, Advertising, Bad Debts, Audit Fees, Bank Charges</td>
              <td><strong>Assets:</strong> Land, Building, Debtors, Closing Stock, Cash/Bank.<br><strong>Liabilities:</strong> Capital (+NP &minus;Drawings), Loans, Creditors, Bills Payable</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Balance Sheet Marshalling</h2>
        <p>Arranging assets and liabilities in a systematic sequence is called <strong>Marshalling</strong>:</p>
        <ul>
          <li><strong>Order of Liquidity (Sole Traders):</strong> Most liquid assets first (Cash &rarr; Bank &rarr; Debtors &rarr; Stock &rarr; Machinery &rarr; Goodwill); most urgent liabilities first (Creditors &rarr; Loans &rarr; Capital).</li>
          <li><strong>Order of Permanence (Companies):</strong> Permanent/Fixed assets first (Goodwill &rarr; Land &rarr; Cash); Long-term capital first (Capital &rarr; Long-term Loans &rarr; Current Liabilities).</li>
        </ul>

        <h2>4. Detailed Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — COGS, Gross Profit, Operating Profit &amp; Net Profit</span>
          <p><strong>Data:</strong> Opening Stock Rs. 30,000; Purchases Rs. 1,50,000; Purchase Returns Rs. 10,000; Carriage Inwards Rs. 8,000; Wages Rs. 12,000; Closing Stock Rs. 40,000; Sales Rs. 2,50,000; Sales Returns Rs. 10,000; Office Salaries Rs. 25,000; Depreciation Rs. 5,000; Interest Received Rs. 4,000; Loss on sale of furniture Rs. 2,000.</p>
          <p><strong>Solution:</strong><br>
          &bull; Net Purchases = 1,50,000 &minus; 10,000 = 1,40,000; Net Sales = 2,50,000 &minus; 10,000 = 2,40,000.<br>
          &bull; <span class="note-formula">COGS = 30,000 + 1,40,000 + (8,000 + 12,000) &minus; 40,000 = Rs. 1,50,000</span>.<br>
          &bull; <span class="note-formula">Gross Profit = 2,40,000 &minus; 1,50,000 = Rs. 90,000</span>.<br>
          &bull; <span class="note-formula">Operating Profit = 90,000 &minus; (25,000 + 5,000) = Rs. 60,000</span>.<br>
          &bull; <span class="note-formula">Net Profit = 60,000 + 4,000 &minus; 2,000 = Rs. 62,000</span> (added to Capital in Balance Sheet).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Gross Profit Rate Conversion (% on Cost vs % on Sales)</span>
          <p><strong>Problem:</strong> Net Sales = Rs. 6,00,000; Gross Profit is 20% on Cost. Find COGS and Gross Profit.</p>
          <p><strong>Solution:</strong> Let Cost = 100, then GP = 20, Sales = 120. Thus GP on Sales = <span class="note-formula">20 / 120 = 1/6</span>. <span class="note-formula">GP = 6,00,000 &times; (1/6) = Rs. 1,00,000</span>, and <span class="note-formula">COGS = 6,00,000 &minus; 1,00,000 = Rs. 5,00,000</span> (Check: 20% of 5,00,000 = 1,00,000!).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Trial Balance Placement Rules</span>
          <ul>
            <li><strong>Closing Stock INSIDE Trial Balance:</strong> Already adjusted in Adjusted Purchases &rarr; Show <strong>ONLY on Balance Sheet Assets side</strong> (NEVER in Trading A/c!).</li>
            <li><strong>"Wages &amp; Salaries" vs "Salaries &amp; Wages":</strong> First word decides! "Wages &amp; Salaries" &rarr; Trading A/c; "Salaries &amp; Wages" &rarr; P&amp;L A/c.</li>
            <li><strong>Income Tax (Sole Proprietor):</strong> Treated as personal expense (<strong>Drawings</strong> deducted from Capital), NOT debited to P&amp;L A/c!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 8 Quick Revision — Final Accounts Formula & Placement Card",
          description: "COGS, Operating Profit, GP% conversion shortcuts, and Trading vs P&L traps.",
          htmlContent: `
            <h2>Final Accounts Rapid Cheat Sheet</h2>
            <ul>
              <li><strong>COGS:</strong> Op. Stock + Net Purchases + Direct Exp &minus; Cl. Stock (or Net Sales &minus; Gross Profit).</li>
              <li><strong>GP Rate Conversion:</strong> <span class="note-formula">1/x on Cost = 1/(x+1) on Sales</span> (e.g., 25% = 1/4 on Cost = 1/5 = 20% on Sales!).</li>
              <li><strong>Adjusted Purchases in TB:</strong> Omit Opening Stock &amp; put Closing Stock ONLY in Balance Sheet.</li>
              <li><strong>Closing Entries:</strong> Transfer all nominal accounts to Trading/P&amp;L A/c at year-end.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following items is debited to the Trading Account as a direct expense?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carriage Outwards" },
            { id: "b", text: "Carriage Inwards" },
            { id: "c", text: "Office Salaries" },
            { id: "d", text: "Advertisement Expenses" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Carriage Inwards (freight on bringing purchased goods to factory/shop) is a direct expense debited to Trading A/c, while Carriage Outwards is a selling expense in P&L A/c.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Net Sales = Rs. 3,00,000 and Gross Profit is 25% on Cost, what is the Cost of Goods Sold (COGS)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 2,25,000" },
            { id: "b", text: "Rs. 2,40,000" },
            { id: "c", text: "Rs. 2,50,000" },
            { id: "d", text: "Rs. 2,00,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "25% on Cost = 1/4 on Cost = 1/5 on Sales. GP = 3,00,000 / 5 = 60,000 => COGS = 3,00,000 - 60,000 = Rs. 2,40,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which items appear on the Debit side of the Profit & Loss Account (and NOT the Trading Account)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Salaries and Wages" },
            { id: "b", text: "Carriage Outwards" },
            { id: "c", text: "Depreciation on Office Furniture" },
            { id: "d", text: "Factory Power and Fuel" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Salaries and Wages, Carriage Outwards, and Office Depreciation are indirect expenses in P&L A/c. Factory Power & Fuel is a direct expense in Trading A/c (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Closing Stock appearing INSIDE the Trial Balance is shown ONLY on the Assets side of the Balance Sheet (not in Trading A/c).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. If Closing Stock is already inside the Trial Balance, it has already been adjusted against Purchases, so it goes once to Balance Sheet Assets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Income tax paid by a sole proprietor is debited to the Profit & Loss Account as an operating business expense.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A sole proprietorship has no separate legal tax identity; Income Tax is the owner's personal liability and is treated as Drawings (deducted from Capital).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Given: Opening Stock Rs. 40,000; Net Purchases Rs. 1,80,000; Wages Rs. 20,000; Closing Stock Rs. 50,000; Net Sales Rs. 2,70,000; Office Salaries Rs. 30,000; Loss by Fire Rs. 5,000; Interest Received Rs. 8,000. Calculate Operating Profit:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 80,000" },
            { id: "b", text: "Rs. 50,000" },
            { id: "c", text: "Rs. 53,000" },
            { id: "d", text: "Rs. 45,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "COGS = 40,000 + 1,80,000 + 20,000 - 50,000 = Rs. 1,90,000. Gross Profit = 2,70,000 - 1,90,000 = Rs. 80,000. Operating Profit = Gross Profit (80,000) - Operating Expenses (Office Salaries 30,000) = Rs. 50,000. Non-operating items (Loss by Fire and Interest Received) adjust Operating Profit to yield Net Profit (Rs. 53,000).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Opening Stock = Rs. 25,000; Net Purchases = Rs. 1,35,000; Direct Expenses = Rs. 15,000; Net Sales = Rs. 2,00,000; Gross Profit = 25% on Sales. Find the value of Closing Stock:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 25,000" },
            { id: "b", text: "Rs. 15,000" },
            { id: "c", text: "Rs. 35,000" },
            { id: "d", text: "Rs. 40,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gross Profit = 25% of Sales (2,00,000) = Rs. 50,000. Therefore COGS = Sales - GP = 2,00,000 - 50,000 = Rs. 1,50,000. Using COGS = Op. Stock + Net Purchases + Direct Exp - Closing Stock: 1,50,000 = 25,000 + 1,35,000 + 15,000 - Closing Stock -> Closing Stock = 1,75,000 - 1,50,000 = Rs. 25,000.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a sole trader prepares a Balance Sheet starting with Cash in Hand, followed by Bank, Debtors, Stock, Machinery, and finally Land & Building, which order of marshalling is followed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Order of Permanence" },
            { id: "b", text: "Order of Liquidity" },
            { id: "c", text: "Alphabetical Order" },
            { id: "d", text: "Order of Historical Cost" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Listing the most liquid assets (Cash) first and fixed/permanent assets last—matched by most urgent liabilities first—is the Order of Liquidity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following items are debited to the Trading Account as Direct Expenses?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wages and Salaries" },
            { id: "b", text: "Factory Power, Fuel and Gas" },
            { id: "c", text: "Octroi and Dock Dues on incoming goods" },
            { id: "d", text: "Audit Fees and Bank Charges" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "'Wages and Salaries' (starts with Wages), factory power/fuel, and octroi/dock dues on purchases are direct production or procurement expenses debited to the Trading Account. Audit Fees and Bank Charges are indirect expenses debited to P&L A/c.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When 'Adjusted Purchases' is given inside the Trial Balance, Opening Stock is omitted from the Trading Account and Closing Stock appears only in the Balance Sheet.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because Adjusted Purchases = Opening Stock + Net Purchases - Closing Stock, both Opening and Closing Stock are already adjusted in it; hence only Closing Stock is shown on the Balance Sheet Assets side.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Financial Statements – II",
      description:
        "Ch. 9 — Year-end adjustments (dual effect): Closing Stock, Outstanding/Prepaid Expenses, Accrued/Advance Income, Bad Debts & Provision for Doubtful Debts, Provision for Discount, Goods Lost/Free Samples, and Manager's Commission.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; The Dual-Effect Principle</h2>
        <p>Under the <strong>Accrual Basis</strong> and <strong>Matching Concept</strong>, transactions relating to the current period but unrecorded at year-end appear as <strong>Adjustments outside the Trial Balance</strong>. Every adjustment outside the Trial Balance MUST have <strong>two equal effects</strong> (one in Trading or P&amp;L A/c, and one in the Balance Sheet) so the Balance Sheet still tallies! (Items inside the Trial Balance appear only ONCE.)</p>

        <h2>2. Complete Dual-Effect Adjustment Matrix</h2>
        <table>
          <thead>
            <tr>
              <th>Adjustment (Outside Trial Balance)</th>
              <th>Trading / P&amp;L Treatment</th>
              <th>Balance Sheet Treatment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Closing Stock (lower of Cost or NRV)</td>
              <td>Cr. Trading A/c</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Outstanding Expense (unpaid)</td>
              <td>Add to Expense (Dr.)</td>
              <td>Current Liability</td>
            </tr>
            <tr>
              <td>Prepaid / Unexpired Expense</td>
              <td>Deduct from Expense (Dr.)</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Accrued Income (earned, not received)</td>
              <td>Add to Income (Cr.)</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Income Received in Advance (Unearned)</td>
              <td>Deduct from Income (Cr.)</td>
              <td>Current Liability</td>
            </tr>
            <tr>
              <td>Depreciation on Fixed Assets</td>
              <td>Dr. P&amp;L A/c</td>
              <td>Deduct from respective Asset</td>
            </tr>
            <tr>
              <td>Further Bad Debts &amp; New Provision for Doubtful Debts</td>
              <td>Dr. P&amp;L: <span class="note-formula">Bad Debts (TB) + Further BD + New Prov &minus; Old Prov</span></td>
              <td>Deduct Further BD first from Debtors, then deduct New Provision</td>
            </tr>
            <tr>
              <td>Provision for Discount on Debtors</td>
              <td>Dr. P&amp;L A/c</td>
              <td>Calculate on Good Debtors (<strong>after</strong> Further BD &amp; New Doubtful Prov!) and deduct</td>
            </tr>
            <tr>
              <td>Manager's Commission</td>
              <td>Dr. P&amp;L A/c</td>
              <td>Current Liability (O/S Commission)</td>
            </tr>
            <tr>
              <td>Abnormal Loss of Goods (e.g., by Fire)</td>
              <td>Cr. Trading (Full Cost); Dr. P&amp;L (Uninsured Loss only)</td>
              <td>Current Asset: Insurance Claim Receivable (insured portion)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Detailed Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Bad Debts, New Provision &amp; Discount on Debtors</span>
          <p><strong>Problem:</strong> Trial Balance shows Sundry Debtors Rs. 84,000, Bad Debts Rs. 2,000, and Old Provision for Doubtful Debts Rs. 3,000. Adjustments: Write off Further Bad Debts Rs. 4,000; maintain Provision for Doubtful Debts @ 5% and Provision for Discount on Debtors @ 2%.</p>
          <p><strong>Solution:</strong><br>
          1. Net Debtors after Further BD = <span class="note-formula">84,000 &minus; 4,000 = Rs. 80,000</span>.<br>
          2. New Doubtful Debt Provision = 5% of 80,000 = <span class="note-formula">Rs. 4,000</span>. Remaining Good Debtors = <span class="note-formula">80,000 &minus; 4,000 = Rs. 76,000</span>.<br>
          3. Provision for Discount = 2% of 76,000 = <span class="note-formula">Rs. 1,520</span>.<br>
          4. <strong>Balance Sheet Debtors:</strong> <span class="note-formula">76,000 &minus; 1,520 = Rs. 74,480</span>.<br>
          5. <strong>P&amp;L Debit:</strong> Doubtful Debts = <span class="note-formula">2,000 + 4,000 + 4,000 &minus; 3,000 = Rs. 7,000</span> + Discount Provision Rs. 1,520 = <span class="note-formula">Rs. 8,520 total</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Manager's Commission (Before vs After Charging)</span>
          <p><strong>Problem:</strong> Net Profit before commission = Rs. 1,10,000.<br>
          &bull; <strong>Case A (10% BEFORE charging commission):</strong> <span class="note-formula">1,10,000 &times; (10/100) = Rs. 11,000</span>.<br>
          &bull; <strong>Case B (10% AFTER charging such commission):</strong> <span class="note-formula">1,10,000 &times; (10/110) = Rs. 10,000</span> (Check: Remaining profit = 1,00,000; 10% of 1,00,000 = 10,000!). Show Rs. 10,000 in P&amp;L Dr. and Current Liabilities.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 3 — Goods Lost by Fire &amp; Free Samples</span>
          <p>Goods costing Rs. 20,000 were destroyed by fire; insurer admitted a claim of Rs. 14,000. <strong>Treatment:</strong> (1) Deduct Rs. 20,000 from Purchases (or Cr. Trading A/c Rs. 20,000); (2) Dr. P&amp;L A/c with net uninsured loss <span class="note-formula">Rs. 6,000</span>; (3) Show <strong>Insurance Claim Receivable Rs. 14,000</strong> under Balance Sheet Current Assets. Similarly, goods distributed as free samples are deducted from Purchases and debited to Advertisement A/c in P&amp;L.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Negative Bad-Debts Net Result:</strong> If <span class="note-formula">Old Provision &gt; (Bad Debts + Further BD + New Provision)</span>, credit the excess difference to the <strong>Credit side of P&amp;L A/c</strong>!</li>
            <li><strong>Implied Interest Adjustment:</strong> If Trial Balance says <em>"10% Bank Loan Rs. 1,00,000"</em> and Interest Paid inside TB is only Rs. 6,000, there is an automatic hidden adjustment of <strong>Rs. 4,000 Outstanding Interest</strong>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 9 Quick Revision — Financial Adjustments & Formula Card",
          description: "Quick dual-effect matrix, Manager Commission formula, and Debtor adjustment order.",
          htmlContent: `
            <h2>Adjustments Rapid Sheet</h2>
            <ul>
              <li><strong>Debtor Waterfall Order:</strong> Debtors &rarr; (&minus;) Further Bad Debts &rarr; (&minus;) New Doubtful Provision &rarr; (&minus;) Discount Provision.</li>
              <li><strong>Commission After Charging:</strong> <span class="note-formula">Net Profit &times; Rate / (100 + Rate)</span>.</li>
              <li><strong>Interest on Capital:</strong> Dr. P&amp;L A/c (expense) &amp; Add to Capital in B/S (net zero effect on Capital total, but shifts operating profit!).</li>
              <li><strong>Interest on Drawings:</strong> Cr. P&amp;L A/c (income) &amp; Deduct from Capital in B/S.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Debtors in Trial Balance = Rs. 52,000. Adjustments: Further Bad Debts = Rs. 2,000, and create Provision for Doubtful Debts @ 5%. What is the amount of the new Provision?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 2,600" },
            { id: "b", text: "Rs. 2,500" },
            { id: "c", text: "Rs. 2,700" },
            { id: "d", text: "Rs. 2,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Always deduct Further Bad Debts first: Good Debtors = 52,000 - 2,000 = 50,000. New Provision = 5% of 50,000 = Rs. 2,500.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If Net Profit before commission is Rs. 66,000 and the manager is entitled to 10% commission AFTER charging such commission, what is the commission payable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 6,600" },
            { id: "b", text: "Rs. 6,000" },
            { id: "c", text: "Rs. 5,940" },
            { id: "d", text: "Rs. 7,200" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Commission = 66,000 * (10 / 110) = Rs. 6,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Goods costing Rs. 15,000 were destroyed by fire and the insurance company accepted a claim for Rs. 11,000. Which treatments are correct in Final Accounts?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Credit Trading A/c (or deduct from Purchases) with Rs. 15,000" },
            { id: "b", text: "Debit P&L A/c with the uninsured loss of Rs. 4,000" },
            { id: "c", text: "Show Rs. 11,000 as Insurance Claim Receivable under Current Assets" },
            { id: "d", text: "Debit P&L A/c with full Rs. 15,000 and ignore the claim" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Trading A/c is credited with full cost Rs. 15,000, net uninsured loss Rs. 4,000 is debited to P&L A/c, and admitted claim Rs. 11,000 appears on Balance Sheet Assets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Income received in advance (unearned income) is shown on the Assets side of the Balance Sheet.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Income received in advance represents an unfulfilled obligation to deliver service/goods, so it is a Current Liability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Provision for Discount on Debtors is calculated on Debtors AFTER deducting both Further Bad Debts and New Provision for Doubtful Debts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Cash discount is only allowed to good debtors expected to pay promptly, so doubtful debts must be subtracted first.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Trial Balance: Sundry Debtors Rs. 63,000; Bad Debts Rs. 1,500; Old Provision for Doubtful Debts Rs. 4,000. Adjustments: Write off Further Bad Debts Rs. 3,000 and maintain Provision for Doubtful Debts @ 5%. What net amount is shown in the Profit & Loss Account for Bad Debts & Provision?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 3,500 Debit" },
            { id: "b", text: "Rs. 3,500 Credit" },
            { id: "c", text: "Rs. 4,500 Debit" },
            { id: "d", text: "Rs. 7,500 Debit" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Net Debtors = 63,000 - 3,000 (Further BD) = Rs. 60,000. New Provision = 5% of 60,000 = Rs. 3,000. Net P&L Debit = Bad Debts (1,500) + Further BD (3,000) + New Prov (3,000) - Old Prov (4,000) = 7,500 - 4,000 = Rs. 3,500 Debit.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A Trial Balance shows '12% Bank Loan (taken on 1 July 2025) Rs. 1,00,000' and 'Interest on Loan Paid Rs. 5,000' for the year ending 31 March 2026. What is the amount of Outstanding Interest to be adjusted at year-end?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 7,000" },
            { id: "b", text: "Rs. 4,000" },
            { id: "c", text: "Rs. 12,000" },
            { id: "d", text: "Rs. 9,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "From 1 July 2025 to 31 March 2026 = 9 months. Total Interest incurred = 1,00,000 x 12% x (9/12) = Rs. 9,000. Since Rs. 5,000 has been paid, Outstanding Interest = 9,000 - 5,000 = Rs. 4,000 (added to Interest in P&L Dr. and shown as a Current Liability).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If Insurance Premium paid in Trial Balance is Rs. 12,000 and Adjustment states 'Insurance Rs. 3,000 is prepaid for next year', how is this treated in Final Accounts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deduct Rs. 3,000 from Insurance in P&L A/c; show Rs. 3,000 on Balance Sheet Assets side" },
            { id: "b", text: "Add Rs. 3,000 to Insurance in P&L A/c; show Rs. 3,000 on Balance Sheet Liabilities side" },
            { id: "c", text: "Show Rs. 9,000 in Balance Sheet Assets side and Rs. 3,000 in P&L A/c" },
            { id: "d", text: "Credit Rs. 3,000 to Trading A/c and deduct from Capital" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Prepaid (unexpired) expense relates to next year, so under the Matching Concept Rs. 3,000 is deducted from Insurance in P&L (leaving Rs. 9,000 expense) and shown as a Current Asset on the Balance Sheet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which year-end adjustments (given OUTSIDE the Trial Balance) appear on the ASSETS side of the Balance Sheet?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Closing Stock" },
            { id: "b", text: "Accrued Interest (earned but not yet received)" },
            { id: "c", text: "Prepaid Rent" },
            { id: "d", text: "Outstanding Wages" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Closing Stock, Accrued Income, and Prepaid Expenses are Current Assets placed on the Assets side of the Balance Sheet. Outstanding Wages is a Current Liability.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If the Old Provision for Doubtful Debts exceeds the sum of Bad Debts, Further Bad Debts, and New Provision, the excess difference is credited to the Profit & Loss Account.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. When Old Provision > (Bad Debts + Further BD + New Provision), the surplus provision no longer required represents a gain and is credited to the Profit & Loss Account.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Accounts from Incomplete Records",
      description:
        "Ch. 10 — Single Entry System features & limitations, Statement of Affairs vs Balance Sheet, Statement of Profit or Loss calculation, and Conversion Method (Total Debtors & Creditors).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Incomplete Records (Single Entry)</h2>
        <p>Small sole proprietors and shopkeepers often do not follow the complete Double-Entry system; instead they maintain only a <strong>Cash Book</strong> and <strong>Personal Accounts of Debtors and Creditors</strong>, ignoring Real and Nominal accounts. Accounting from such partial data is termed <strong>Accounts from Incomplete Records (Single Entry System)</strong>. Because dual aspects are incomplete, a Trial Balance cannot be prepared and exact arithmetic accuracy cannot be verified.</p>

        <h2>2. Statement of Affairs vs Balance Sheet</h2>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Statement of Affairs</th>
              <th>Balance Sheet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Basis of Preparation</td>
              <td>Prepared from incomplete records, memory &amp; physical estimates</td>
              <td>Prepared from a tallied Trial Balance under full Double-Entry</td>
            </tr>
            <tr>
              <td>Objective</td>
              <td>To estimate missing <strong>Opening or Closing Capital</strong> (<span class="note-formula">Assets &minus; Liabilities</span>)</td>
              <td>To depict true &amp; fair financial position</td>
            </tr>
            <tr>
              <td>Reliability</td>
              <td>Less reliable; omissions difficult to detect</td>
              <td>Highly reliable &amp; verifiable</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Ascertainment of Profit — Two Methods</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Method 1: Net Worth (Statement of Affairs) Method Formula</span>
          <p><span class="note-formula">Profit (or Loss) = Closing Capital + Drawings &minus; Additional Capital Introduced &minus; Opening Capital</span></p>
          <ul>
            <li><strong>Step 1:</strong> Prepare Opening Statement of Affairs (if Opening Capital is missing) using opening assets and liabilities.</li>
            <li><strong>Step 2:</strong> Prepare Closing Statement of Affairs (if Closing Capital is missing).</li>
            <li><strong>Step 3:</strong> Compute Gross Profit before adjustments, then deduct year-end adjustments (depreciation, O/S expenses, bad debts) to find <strong>Net Profit</strong>.</li>
          </ul>
        </div>

        <h2>4. Detailed Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Complete Statement of Affairs &amp; Profit Statement</span>
          <p><strong>Problem:</strong> On 1 Apr 2025, Ramesh had Cash Rs. 10,000, Debtors Rs. 40,000, Stock Rs. 50,000, Furniture Rs. 30,000, and Creditors Rs. 20,000. On 31 Mar 2026, he had Cash Rs. 15,000, Debtors Rs. 60,000, Stock Rs. 70,000, Furniture Rs. 30,000, and Creditors Rs. 25,000. He withdrew Rs. 2,000 per month for household use and introduced Rs. 15,000 fresh capital. Depreciate furniture @ 10% p.a. Find Net Profit.</p>
          <p><strong>Solution:</strong><br>
          &bull; <strong>Opening Capital (1 Apr 2025):</strong> Assets (10k + 40k + 50k + 30k = 1,30,000) &minus; Creditors (20,000) = <span class="note-formula">Rs. 1,10,000</span>.<br>
          &bull; <strong>Closing Capital (31 Mar 2026, before adjustments):</strong> Assets (15k + 60k + 70k + 30k = 1,75,000) &minus; Creditors (25,000) = <span class="note-formula">Rs. 1,50,000</span>.<br>
          &bull; <strong>Profit before Depreciation:</strong> <span class="note-formula">1,50,000 + (2,000 &times; 12 = 24,000) &minus; 15,000 &minus; 1,10,000 = Rs. 49,000</span>.<br>
          &bull; Less: Depreciation on Furniture (10% of 30,000 = 3,000) &rArr; <strong>Net Profit = <span class="note-formula">Rs. 46,000</span></strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Conversion Method (Finding Missing Credit Sales)</span>
          <p><strong>Problem:</strong> Opening Debtors = Rs. 25,000; Cash received from debtors = Rs. 1,10,000; Sales Return = Rs. 5,000; Discount Allowed = Rs. 3,000; Closing Debtors = Rs. 37,000. Find Credit Sales.</p>
          <p><strong>Solution (Total Debtors A/c):</strong><br>
          Credit Side = Cash (1,10,000) + Returns (5,000) + Discount (3,000) + Closing Bal (37,000) = <span class="note-formula">Rs. 1,55,000</span>.<br>
          Debit Side = Opening Bal (25,000) + Credit Sales (Balancing Figure).<br>
          <span class="note-formula">Credit Sales = 1,55,000 &minus; 25,000 = Rs. 1,30,000</span>! Add Cash Sales to get Total Sales for the Trading Account.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Adjustments Timing:</strong> Never put adjustments (depreciation, provision for doubtful debts) inside the <em>Opening</em> Statement of Affairs; apply them only at the end of the year!</li>
            <li><strong>Interest on Capital in Single Entry:</strong> Deduct Interest on Capital (like depreciation) after computing adjusted trading profit, then add it back to Capital in the Final Statement of Affairs.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 10 Quick Revision — Incomplete Records & Missing Figures",
          description: "Statement of Profit formula and Total Debtors/Creditors balancing equations.",
          htmlContent: `
            <h2>Incomplete Records Rapid Cheat Sheet</h2>
            <ul>
              <li><strong>Profit Formula:</strong> <span class="note-formula">Closing Capital + Drawings &minus; Additional Capital &minus; Opening Capital</span>.</li>
              <li><strong>Total Debtors A/c Missing Figure:</strong> Usually <strong>Credit Sales</strong> (Dr.) or Closing Debtors (Cr.).</li>
              <li><strong>Total Creditors A/c Missing Figure:</strong> Usually <strong>Credit Purchases</strong> (Cr.) or Cash Paid (Dr.).</li>
              <li><strong>Note:</strong> Cash Sales &amp; Cash Purchases NEVER enter Total Debtors / Total Creditors accounts!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Under the Statement of Affairs method, Opening Capital = Rs. 90,000, Closing Capital = Rs. 1,40,000, Drawings = Rs. 15,000, and Additional Capital = Rs. 25,000. Find the Profit or Loss:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Profit Rs. 40,000" },
            { id: "b", text: "Profit Rs. 60,000" },
            { id: "c", text: "Profit Rs. 50,000" },
            { id: "d", text: "Loss Rs. 10,000" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Profit = Closing Capital (1,40,000) + Drawings (15,000) - Additional Capital (25,000) - Opening Capital (90,000) = 1,55,000 - 1,15,000 = Rs. 40,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Opening Debtors = Rs. 18,000, Cash received from debtors = Rs. 75,000, Discount allowed = Rs. 2,000, Bad debts = Rs. 3,000, and Closing Debtors = Rs. 22,000. Calculate Credit Sales:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 79,000" },
            { id: "b", text: "Rs. 84,000" },
            { id: "c", text: "Rs. 74,000" },
            { id: "d", text: "Rs. 80,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Credit Sales = (Cash 75,000 + Discount 2,000 + Bad Debts 3,000 + Closing 22,000) - Opening 18,000 = 1,02,000 - 18,000 = Rs. 84,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which accounts are typically maintained under the Single Entry System (incomplete records)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cash Book" },
            { id: "b", text: "Personal accounts of Debtors and Creditors" },
            { id: "c", text: "Complete Nominal accounts for all expenses and revenues" },
            { id: "d", text: "Statement of Affairs prepared at year-end" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Incomplete records maintain Cash Book and personal accounts while omitting real and nominal accounts (c false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In incomplete records, a Trial Balance cannot be prepared to verify arithmetical accuracy because double-entry rules are not strictly followed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Absence of complete debit/credit entries prevents preparing a Trial Balance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Cash sales are credited to the Total Debtors Account when calculating Credit Sales under the Conversion Method.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Cash sales do not create debtors and never enter the Total Debtors Account; they are added directly to Credit Sales to get Total Sales.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On 1 April 2025, Priya had Assets Rs. 1,80,000 and Creditors Rs. 30,000. On 31 March 2026, Assets totalled Rs. 2,45,000 and Creditors Rs. 35,000. During the year she withdrew Rs. 1,500 per month for personal use and introduced Rs. 20,000 fresh capital. After charging Rs. 6,000 depreciation on closing furniture, find her Net Profit.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 52,000" },
            { id: "b", text: "Rs. 58,000" },
            { id: "c", text: "Rs. 64,000" },
            { id: "d", text: "Rs. 46,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Opening Capital = 1,80,000 - 30,000 = Rs. 1,50,000. Closing Capital (before adjustments) = 2,45,000 - 35,000 = Rs. 2,10,000. Annual Drawings = 1,500 x 12 = Rs. 18,000. Profit before depreciation = 2,10,000 + 18,000 - 20,000 - 1,50,000 = Rs. 58,000. Deducting Depreciation Rs. 6,000 yields Net Profit = Rs. 52,000.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Opening Creditors = Rs. 24,000; Cash paid to creditors = Rs. 88,000; Discount received = Rs. 2,500; Purchases Return = Rs. 3,500; Closing Creditors = Rs. 30,000. Find Credit Purchases:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 1,00,000" },
            { id: "b", text: "Rs. 88,000" },
            { id: "c", text: "Rs. 94,000" },
            { id: "d", text: "Rs. 1,24,000" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "In Total Creditors A/c, Debit total = Cash paid (88,000) + Discount received (2,500) + Purchases Return (3,500) + Closing Creditors (30,000) = Rs. 1,24,000. Credit total = Opening Creditors (24,000) + Credit Purchases. Hence Credit Purchases = 1,24,000 - 24,000 = Rs. 1,00,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the primary purpose of preparing a 'Statement of Affairs' under the Single Entry System?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To check the arithmetical accuracy of double-entry ledger postings" },
            { id: "b", text: "To estimate Opening or Closing Capital by deducting Liabilities from Assets" },
            { id: "c", text: "To calculate Gross Profit directly without preparing a Trading Account" },
            { id: "d", text: "To comply with the Companies Act 2013 statutory audit format" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because Capital balances are absent under incomplete records, a Statement of Affairs lists estimated assets and liabilities to ascertain Capital as the balancing figure (Assets - Liabilities).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When ascertaining missing Credit Sales via the Total Debtors Account, which items are placed on the CREDIT side of Total Debtors A/c?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cash and cheques received from debtors" },
            { id: "b", text: "Discount allowed to debtors" },
            { id: "c", text: "Sales Return (Returns Inward) from credit customers" },
            { id: "d", text: "Opening balance of Debtors" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cash received, Discount allowed, Sales Return, Bad debts, and Closing Debtors reduce/close debtor balances and appear on the Credit side of Total Debtors A/c. Opening Debtors sits on the Debit side.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Year-end adjustments such as depreciation on furniture or provision for doubtful debts should be deducted inside the Opening Statement of Affairs at the start of the year.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Year-end adjustments pertain to the closing period and are deducted only after computing Gross Trading Profit (and shown in the Final Closing Statement of Affairs), never in the Opening Statement of Affairs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS11_BUSINESS_STUDIES: SeedSubjectSpec = {
  name: "Business Studies",
  description:
    "NCERT Class 11 Business Studies — Complete CBSE commerce curriculum covering Business Trade & Commerce, Forms of Business Organisation, Public/Global Enterprises, Business Services, E-Business, Social Responsibility, Business Finance, MSME, Internal Trade, and International Business.",
  books: [
    {
      title: "Class 11 Business Studies — Complete CBSE Case-Study & Concept Handbook",
      author: "EduPulse Commerce Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Downloadable PDF handbook covering sole proprietorship to joint-stock company, banking/insurance principles, e-business security, CSR, equity/debt finance, MSMEs, GST internal trade, and export-import procedures.",
      fileName: "class11-business-studies-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Foundations of Business (Ch. 1 - 6)",
          lines: [
            "1. Nature & Purpose: Economic vs Non-economic activities; Business vs Profession vs Employment; Industry (Primary/Secondary/Tertiary) & Commerce (Trade + Auxiliaries).",
            "2. Forms of Organisation: Sole Proprietorship, HUF (Karta & Coparceners), Partnership (1932 Act, max 50), Cooperative Society (1912 Act), Joint Stock Company (2013 Act).",
            "3. Public & Global Enterprises: Departmental Undertaking, Statutory Corporation, Government Company (>=51% state stake), MNCs.",
            "4. Business Services: Banking (e-banking, RTGS/NEFT), Insurance (7 principles: Utmost Good Faith, Insurable Interest, Indemnity, Proximate Cause, Subrogation, Contribution, Mitigation).",
            "5-6. Emerging Modes & CSR: B2B, B2C, Intra-B, C2C; Social responsibilities toward shareholders, workers, consumers, government & community.",
          ],
        },
        {
          heading: "Finance, MSME & Trade (Ch. 7 - 10)",
          lines: [
            "7. Business Finance: Owner's Funds (Equity shares, Preference shares, Retained earnings, GDR/ADR/IDR) vs Borrowed Funds (Debentures, Bonds, Bank loans, Trade credit).",
            "8. MSME & Entrepreneurship: MSMED Act criteria, Startup India, Intellectual Property Rights (Patents, Trademarks, Copyright).",
            "9. Internal Trade: Wholesalers vs Retailers (Itinerant vs Fixed shop departmental stores & chain stores), GST.",
            "10. International Business: Exporting/Importing, Contract Manufacturing, Licensing/Franchising, Joint Ventures; Documents (Mate's receipt, Bill of Lading, Letter of Credit).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Business Studies — Foundations of Business Unit Exam",
      description:
        "Comprehensive unit exam covering Chapters 1 to 6: Nature of Business, Forms of Organisation, Public/Global Enterprises, Business Services, E-Business, and Social Responsibility.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Business, Trade and Commerce",
        "Forms of Business Organisation",
        "Private, Public and Global Enterprises",
        "Business Services",
        "Emerging Modes of Business",
        "Social Responsibilities of Business and Business Ethics",
      ],
    },
    {
      title: "Class 11 Business Studies — Finance, MSME & Trade Unit Exam",
      description:
        "Comprehensive unit exam covering Chapters 7 to 10: Sources of Business Finance, MSME & Entrepreneurship, Internal Trade, and International Business.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Sources of Business Finance",
        "MSME and Business Entrepreneurship",
        "Internal Trade",
        "International Business",
      ],
    },
  ],
  chapters: [
    {
      title: "Business, Trade and Commerce",
      description:
        "Ch. 1 — History of Indian trade (Hundi, banking, maritime centres), Economic vs Non-economic activities, Business vs Profession vs Employment, Industry & Commerce classifications, Auxiliaries to Trade, and Business Risks.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; India's Commercial Heritage</h2>
        <p>Before modern banking, ancient India flourished as <em>Swarna Bhoomi</em> along the Silk Route and Maritime Spice Route. Indigenous credit instruments called <strong>Hundis</strong> (<em>Darshani</em> = payable on sight; <em>Muddati</em> = payable after a fixed period) and indigenous bankers (<em>Jagat Seths, Shroffs</em>) financed caravan trade across Pataliputra, Taxila, Ujjain, Surat, and Tamralipti. Today, <strong>Business</strong> is defined as an economic activity involving regular production or procurement and exchange of goods and services to earn profit while satisfying human needs.</p>

        <h2>2. Economic Activities: Business vs Profession vs Employment</h2>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Business</th>
              <th>Profession</th>
              <th>Employment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mode of Establishment</td>
              <td>Entrepreneur's decision &amp; legal registration</td>
              <td>Membership of a professional body (ICAI, MCI, Bar Council)</td>
              <td>Appointment letter &amp; service agreement</td>
            </tr>
            <tr>
              <td>Qualification</td>
              <td>No minimum academic qualification prescribed</td>
              <td>Prescribed formal degree &amp; training (CA, MBBS, LLB)</td>
              <td>As prescribed by employer</td>
            </tr>
            <tr>
              <td>Reward / Return</td>
              <td>Profit (uncertain, can be negative)</td>
              <td>Professional Fee</td>
              <td>Salary or Wages (fixed &amp; regular)</td>
            </tr>
            <tr>
              <td>Capital &amp; Risk</td>
              <td>Substantial capital; high risk</td>
              <td>Limited capital; low risk</td>
              <td>Zero capital; negligible risk</td>
            </tr>
            <tr>
              <td>Transfer of Interest</td>
              <td>Possible with formalities</td>
              <td>Not transferable</td>
              <td>Not transferable</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Classification: Industry &amp; Commerce (Hindrance Removal)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Industry (Form Utility) vs Commerce (Place, Time, Risk &amp; Finance Utility)</span>
          <ul>
            <li><strong>Primary Industry:</strong> <em>Extractive</em> (mining, fishing, quarrying, timber) &amp; <em>Genetic</em> (breeding plants/animals—nurseries, poultry farms, cattle breeding, fish hatcheries).</li>
            <li><strong>Secondary Industry:</strong> <em>Manufacturing</em> — Analytical (crude oil refining), Synthetical (cement, soap), Processing (sugar, paper), Assembling (cars, laptops); plus <em>Construction</em> (bridges, dams, roads).</li>
            <li><strong>Tertiary Industry:</strong> Support services (transport, banking, insurance, IT, advertising).</li>
            <li><strong>Commerce = Trade + Auxiliaries to Trade:</strong> Trade (Internal &amp; External) removes <strong>hindrance of persons</strong>; Transport removes <strong>place</strong>; Warehousing removes <strong>time</strong>; Banking removes <strong>finance</strong>; Insurance removes <strong>risk</strong>; Advertising removes <strong>information/knowledge</strong>!</li>
          </ul>
        </div>

        <h2>4. Objectives of Business &amp; Business Risks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study 1 — Multiple Objectives &amp; Role of Profit</span>
          <p><strong>Case:</strong> GreenVolt Motors earns moderate profits by pricing EVs fairly, investing 8% of revenue in battery R&amp;D, and training rural mechanics. Why can't profit alone be its sole objective?</p>
          <p><strong>Model Answer:</strong> While profit is essential for <em>survival, expansion, reward for risk, and goodwill</em>, excessive short-term profiteering harms society. Sustainable businesses balance economic goals (<strong>Market Standing, Innovation, Productivity, Profit</strong>) with social goals (fair wages, pollution control, quality supply).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study 2 — Pure Risk vs Speculative Risk</span>
          <p><strong>Case:</strong> A textile factory faces (i) sudden rise in cotton prices due to fashion shift, and (ii) short-circuit fire in its warehouse. Classify both risks.</p>
          <p><strong>Model Answer:</strong> (i) Fashion/price change is a <strong>Speculative Risk</strong> (possibility of both gain and loss—generally uninsurable). (ii) Fire/theft/strike is a <strong>Pure Risk</strong> (possibility of loss or no loss only—insurable!). Causes of risk: Natural (floods), Human (strikes, carelessness), Economic (demand fall), and Other (political/mechanical).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Regularity Rule:</strong> Selling your old bicycle once on OLX for a profit is NOT business; buying and selling used bicycles regularly IS business.</li>
            <li><strong>Manufacturing Subtypes:</strong> Oil refinery separating petrol/diesel/kerosene = <em>Analytical</em>; Cement mixing limestone + gypsum = <em>Synthetical</em>; Sugarcane to sugar = <em>Processing</em>; Car assembly = <em>Assembling</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 1 Quick Revision — Hindrances, Industries & Hundi Types",
          description: "Quick classification matrix for Industry subtypes, Auxiliaries to Trade, and Risks.",
          htmlContent: `
            <h2>Nature of Business Rapid Sheet</h2>
            <ul>
              <li><strong>6 Hindrances Removed by Commerce:</strong> Persons (Trade), Place (Transport), Time (Warehousing), Risk (Insurance), Finance (Banking), Knowledge (Advertising).</li>
              <li><strong>Hundi Types:</strong> <em>Dhani-jog</em> (payable to any holder), <em>Sah-jog</em> (respectable person), <em>Firman-jog</em> (order), <em>Dekhan-har</em> (presenter).</li>
              <li><strong>Risk Nature:</strong> Arises from uncertainties; essential part of business; varies with size &amp; nature; profit is the reward for risk-bearing.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which auxiliary to trade removes the hindrance of TIME by holding goods until demand arises?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transport" },
            { id: "b", text: "Warehousing" },
            { id: "c", text: "Insurance" },
            { id: "d", text: "Banking" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Warehousing bridges the time gap between production and consumption; transport removes place hindrance, insurance removes risk, and advertising removes knowledge hindrance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Separating crude petroleum into petrol, diesel, kerosene, and lubricating oil is an example of which type of manufacturing industry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Synthetical Industry" },
            { id: "b", text: "Analytical Industry" },
            { id: "c", text: "Processing Industry" },
            { id: "d", text: "Assembling Industry" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Analytical industries break down a single raw material into multiple distinct useful products (e.g., crude oil refining).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which activities belong to Genetic Industries?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plant nurseries" },
            { id: "b", text: "Cattle breeding farms" },
            { id: "c", text: "Poultry and fish hatcheries" },
            { id: "d", text: "Coal mining" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Genetic industries breed plants and animals for further reproduction. Coal mining is an Extractive industry (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Selling one's old personal scooter once at a profit constitutes a business activity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Business requires regularity/continuity of dealings; an isolated personal sale is not a business.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Speculative business risks involve the possibility of both gain and loss, such as shifts in consumer fashion or market prices.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Speculative risks offer upside as well as downside (favourable demand raises profit), whereas pure risks (fire, theft) only cause loss or no loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: 'Shakti BuildTech' combines limestone, gypsum, coal, and clay through intense heating to manufacture Portland cement, while 'Apex Motors' integrates pre-built engines, tyres, dashboards, and chassis into finished cars. Identify the respective types of manufacturing industries.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Analytical and Processing Industry" },
            { id: "b", text: "Synthetical and Assembling Industry" },
            { id: "c", text: "Processing and Extractive Industry" },
            { id: "d", text: "Genetic and Synthetical Industry" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Combining multiple raw ingredients into a single new product (cement, paint, soap) is a Synthetical Industry, whereas integrating separately manufactured parts into a finished product (cars, laptops) is an Assembling Industry.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In ancient Indian indigenous banking, which type of Hundi was payable strictly to a respectable and trustworthy person (not just any bearer), reducing the risk of fraudulent encashment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dhani-jog Hundi" },
            { id: "b", text: "Sah-jog Hundi" },
            { id: "c", text: "Dekhan-har Hundi" },
            { id: "d", text: "Muddati Hundi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Sah-jog Hundi was payable only to a 'Sah' (a respectable person of known credit), providing security against unauthorised encashment, unlike Dhani-jog or Dekhan-har Hundis payable to any holder/presenter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Dr. Kavita operates a private surgical clinic on weekdays, charging consultation fees regulated by the National Medical Commission's ethical code, while her brother Rohan works as a salaried Chief Accountant at a textile mill. Which statement accurately differentiates their economic activities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kavita is engaged in Business because she charges money, whereas Rohan is in a Profession" },
            { id: "b", text: "Kavita is in a Profession (prescribed degree, ethical code, fee, non-transferable), whereas Rohan is in Employment (contractual salary, zero capital risk)" },
            { id: "c", text: "Both Kavita and Rohan can freely transfer their practice or post to their children without qualifications" },
            { id: "d", text: "Kavita needs no minimum qualification, while Rohan needs substantial capital investment" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Medical practice requires a prescribed professional degree, council membership, and adherence to a code of conduct for a fee (Profession). Working under an appointment agreement for fixed salary with zero capital investment is Employment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "According to NCERT, why can profit NOT be the sole objective of a business enterprise—requiring a balance of multiple objectives?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Excessive short-term profiteering causes adulteration, hoarding, and loss of customer goodwill" },
            { id: "b", text: "Long-term survival also depends on Market Standing, Innovation, and Worker Productivity" },
            { id: "c", text: "Businesses operate within society and must control pollution and supply quality goods fairly" },
            { id: "d", text: "Because earning any profit is legally prohibited for private enterprises" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "While profit is essential for survival and expansion, sustainable businesses balance economic goals (market standing, innovation, productivity) with social responsibilities. Private enterprises are fully permitted to earn fair profits (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Pure business risks such as fire, theft, or workers' strike involve only the chance of loss or no loss, and are generally insurable.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Pure risks offer no upside gain—only loss if the peril strikes or no loss if avoided—making them insurable against premiums.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Forms of Business Organisation",
      description:
        "Ch. 2 — Complete comparison of Sole Proprietorship, HUF, Partnership (types of partners, LLP), Cooperative Society, and Joint Stock Company (Private/Public/OPC, MOA vs AOA, Formation).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Choosing the Right Structure</h2>
        <p>Entrepreneurs choose a legal form of organisation based on capital requirement, liability tolerance, tax rules, continuity, and managerial control. India's business landscape spans five classical structures plus the modern hybrid <strong>Limited Liability Partnership (LLP Act, 2008)</strong>.</p>

        <h2>2. Comprehensive Comparison of Business Forms</h2>
        <table>
          <thead>
            <tr>
              <th>Form</th>
              <th>Governing Law &amp; Membership</th>
              <th>Liability &amp; Entity Status</th>
              <th>Control, Continuity &amp; Suitability</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sole Proprietorship</td>
              <td>No separate Act; 1 individual</td>
              <td>Unlimited liability; no separate legal entity</td>
              <td>Full control &amp; secrecy; ends on death/insolvency; suits salons, local shops</td>
            </tr>
            <tr>
              <td>Hindu Undivided Family (HUF)</td>
              <td>Hindu Law; eldest <strong>Karta</strong> + Coparceners (membership by birth!)</td>
              <td>Karta = Unlimited; Coparceners = Limited to ancestral share</td>
              <td>Karta has absolute management; continues on Karta's death (next eldest takes over)</td>
            </tr>
            <tr>
              <td>Partnership</td>
              <td>Indian Partnership Act 1932; Min 2, Max 50 (Rules 2014)</td>
              <td>Unlimited joint &amp; several; no separate legal entity; registration optional</td>
              <td>Mutual agency (each partner is principal &amp; agent); Partnership Deed governs terms</td>
            </tr>
            <tr>
              <td>Limited Liability Partnership (LLP)</td>
              <td>LLP Act 2008; Min 2 partners, no upper limit</td>
              <td>Limited liability + separate legal entity + perpetual succession</td>
              <td>Combines partnership flexibility with corporate limited liability; ideal for CA/law/tech firms</td>
            </tr>
            <tr>
              <td>Cooperative Society</td>
              <td>Cooperative Societies Act 1912; Min 10 adults</td>
              <td>Limited liability; separate legal entity</td>
              <td>Service motive; democratic <strong>"One member, one vote"</strong>; Amul, IFFCO</td>
            </tr>
            <tr>
              <td>Joint Stock Company</td>
              <td>Companies Act 2013; OPC (1), Pvt (2–200), Pub (7–unlimited)</td>
              <td>Limited liability; separate legal entity; perpetual succession</td>
              <td>Separation of ownership (shareholders) &amp; management (Board); raises huge capital</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Types of Partners &amp; Company Documents</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Six Partner Profiles &amp; Minor's Position</span>
          <ul>
            <li><strong>Active / Working Partner:</strong> Contributes capital, manages daily affairs, unlimited liability, public notice needed on retirement.</li>
            <li><strong>Sleeping / Dormant Partner:</strong> Contributes capital, shares profit/loss, unlimited liability, does NOT manage daily work.</li>
            <li><strong>Secret Partner:</strong> Association hidden from general public, yet manages &amp; holds unlimited liability.</li>
            <li><strong>Nominal Partner:</strong> Lends only name/goodwill; NO capital or profit share, yet liable to third parties!</li>
            <li><strong>Partner by Estoppel / Holding Out:</strong> Holds himself out (or knowingly lets others represent him) as a partner; liable only to lenders who acted on that representation.</li>
            <li><strong>Minor as Partner (Sec. 30):</strong> Cannot become a full partner, only admitted to <em>benefits</em> of existing firm with all partners' consent; liability limited to capital share!</li>
          </ul>
        </div>

        <h3>Memorandum of Association (MOA) vs Articles of Association (AOA)</h3>
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Core Purpose &amp; Scope</th>
              <th>Key Clauses / Binding Force</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Memorandum of Association (MOA)</td>
              <td>Charter of the company defining external powers &amp; objects (acts beyond MOA are <em>ultra vires</em> / void!)</td>
              <td>6 Clauses: Name, Registered Office, Objects, Liability, Capital, Association</td>
            </tr>
            <tr>
              <td>Articles of Association (AOA)</td>
              <td>Internal bye-laws governing rules, board meetings, share transfer &amp; dividends</td>
              <td>Subordinate to MOA &amp; Companies Act; Table F is default model AOA for companies limited by shares</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Consequences of Non-Registration of Partnership</span>
          <p><strong>Case:</strong> Unregistered partnership firm 'Apex Traders' supplies Rs. 3,00,000 goods on credit to a customer who refuses to pay, and Partner A also steals Rs. 50,000 firm cash. Can the firm sue?</p>
          <p><strong>Solution:</strong> Under Sec. 69 of the Partnership Act 1932, an unregistered firm faces three disabilities: (1) Cannot sue third parties (customer) in court; (2) Partner cannot sue the firm or co-partners; (3) Firm cannot claim set-off (&gt;Rs. 100). However, <em>third parties CAN still sue the unregistered firm</em>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Private Company vs Public Company Privileges</span>
          <p>A <strong>Private Company</strong> (min 2, max 200 members; suffix <em>Pvt. Ltd.</em>) restricts share transfer, prohibits public invitation for shares/deposits, needs only 2 directors (vs 3 for Public), and can commence business right after incorporation without issuing a Prospectus.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Stages of Formation:</strong> Public Company goes through <em>Promotion &rarr; Incorporation &rarr; Capital Subscription (SEBI approval, Prospectus, 90% Minimum Subscription within 120 days)</em>. Private Company skips Capital Subscription!</li>
            <li><strong>One Person Company (OPC):</strong> Introduced under Companies Act 2013—gives a solo entrepreneur corporate separate entity + limited liability, requiring one nominee.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 2 Quick Revision — Partnership Types, Cooperatives & MOA/AOA",
          description: "Quick comparison of Partner types, HUF liability, Cooperative societies, and Pvt vs Pub Co.",
          htmlContent: `
            <h2>Forms of Organisation Rapid Sheet</h2>
            <ul>
              <li><strong>Partnership Max Limit:</strong> 50 partners (Companies Rules 2014).</li>
              <li><strong>Cooperative Principle:</strong> Open membership, democratic "One man, one vote", limited dividend return, state control.</li>
              <li><strong>MOA vs AOA:</strong> MOA = External constitution (<em>ultra vires</em> void); AOA = Internal rules (alterable by Special Resolution).</li>
              <li><strong>Minimum Subscription:</strong> Must receive at least <strong>90%</strong> of issued shares (SEBI) before allotment!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the maximum number of partners permitted in a partnership firm under the Companies Act 2013 rules?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "50" },
            { id: "c", text: "100" },
            { id: "d", text: "200" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Section 464 of Companies Act 2013 limits partners to 100 max, currently capped at 50 by Companies (Miscellaneous) Rules 2014.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which document serves as the supreme charter of a company defining its external objectives, beyond which any contract entered by the company is void (ultra vires)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Articles of Association (AOA)" },
            { id: "b", text: "Prospectus" },
            { id: "c", text: "Memorandum of Association (MOA)" },
            { id: "d", text: "Partnership Deed" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Memorandum of Association (MOA) sets the boundary of a company's powers; acts beyond the Objects Clause of MOA are ultra vires and void.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which features distinguish a Joint Stock Company from a Sole Proprietorship?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Separate legal entity distinct from its shareholders" },
            { id: "b", text: "Perpetual succession unaffected by death or insolvency of members" },
            { id: "c", text: "Limited liability of shareholders up to unpaid face value of shares" },
            { id: "d", text: "No legal formalities required for formation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A company requires detailed incorporation under the Companies Act 2013 (MOA, AOA, Certificate of Incorporation; d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a Cooperative Society, voting power depends on the number of shares held by each member.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Cooperatives operate democratically on 'One Member, One Vote' regardless of capital contributed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a Hindu Undivided Family (HUF) business, all coparceners enjoy limited liability except the Karta, whose liability is unlimited.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Only the Karta has unlimited personal liability; other coparceners' liability is capped at their share in the joint family property.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Ritu neither invests capital nor shares profits in 'Zenith Exports', yet permits the partners to print her reputed name on their letterheads to boost bank credit. Relying on her association, a supplier grants Rs. 4 lakh credit to the firm. What type of partner is Ritu, and is she liable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sleeping Partner; she is NOT liable because she does not manage the firm" },
            { id: "b", text: "Nominal Partner; she IS liable to third parties who gave credit believing her to be a partner" },
            { id: "c", text: "Secret Partner; she shares profits silently without liability" },
            { id: "d", text: "Minor Partner under Section 30; her liability is zero" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A Nominal Partner lends only their name and goodwill without contributing capital or sharing profits/management, yet remains unlimitedly liable to third parties who extend credit based on that representation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Case Study: An unregistered partnership firm 'Kiran Traders' sold goods worth Rs. 2,50,000 on credit to 'Metro Mart', which later defaulted. Simultaneously, a supplier sued 'Kiran Traders' for unpaid dues of Rs. 80,000. Under Section 69 of the Indian Partnership Act 1932, what is the legal outcome?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kiran Traders can sue Metro Mart, but the supplier cannot sue Kiran Traders" },
            { id: "b", text: "Kiran Traders CANNOT sue Metro Mart in civil court, whereas the supplier CAN legally sue Kiran Traders" },
            { id: "c", text: "Neither party can approach any court because the firm is unregistered" },
            { id: "d", text: "Both suits are automatically converted into a Limited Liability Partnership" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under Section 69 of the Partnership Act 1932, an unregistered firm cannot sue third parties or co-partners to enforce contractual claims, yet third parties retain full legal rights to sue the unregistered firm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Before allotting shares to public applicants, a Public Limited Company must receive 'Minimum Subscription' as per SEBI guidelines within 120 days of issuing the Prospectus. What is this minimum threshold?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "51% of issued share capital" },
            { id: "b", text: "75% of issued share capital" },
            { id: "c", text: "90% of the size of the public issue" },
            { id: "d", text: "100% of authorised capital" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SEBI guidelines mandate that a public company must receive applications for at least 90% of the issued shares (Minimum Subscription) before allotment; otherwise all application money must be refunded.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which privileges are enjoyed by a Private Limited Company (Pvt. Ltd.) compared to a Public Limited Company under the Companies Act 2013?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Can be formed with only 2 members (or 1 as OPC) and minimum 2 directors" },
            { id: "b", text: "Does not need to issue a Prospectus to the public" },
            { id: "c", text: "Can allot shares without waiting for Minimum Subscription from the general public" },
            { id: "d", text: "Shares are freely transferable on any recognised stock exchange" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A Private Company requires only 2 members and 2 directors, cannot invite public subscriptions via a Prospectus, and skips public Minimum Subscription rules. However, it restricts share transfers (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Section 30 of the Indian Partnership Act 1932, a minor cannot become a full-fledged partner with unlimited liability, though they may be admitted solely to the benefits of an existing firm with all partners' consent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because a minor lacks contractual capacity, they cannot assume unlimited liability; with unanimous consent of existing partners, they may share profits with liability capped at their capital share.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Private, Public and Global Enterprises",
      description:
        "Ch. 3 — Departmental Undertakings, Statutory Corporations, Government Companies, Changing Role of Public Sector (1991 LPG & Disinvestment), Multinational Corporations (MNCs), Joint Ventures, and PPP.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Mixed Economy Framework</h2>
        <p>India adopted a mixed economy where the <strong>Private Sector</strong> (owned by individuals/shareholders) coexists with the <strong>Public Sector</strong> (owned and managed by Central or State Governments). Understanding how each public sector model balances autonomy against public accountability—and how MNCs, Joint Ventures, and Public-Private Partnerships operate—is central to this chapter.</p>

        <h2>2. Three Forms of Public Sector Enterprises</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Departmental Undertaking</th>
              <th>Statutory Corporation</th>
              <th>Government Company</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Formation</td>
              <td>As a wing of a Government Ministry (oldest form)</td>
              <td>By a <strong>Special Act of Parliament / State Legislature</strong></td>
              <td>Registered under <strong>Companies Act 2013</strong> (&ge;51% govt capital)</td>
            </tr>
            <tr>
              <td>Legal Status</td>
              <td><strong>No separate legal entity</strong> from government</td>
              <td>Separate legal entity (can sue &amp; be sued)</td>
              <td>Separate corporate entity in the name of President/Governor</td>
            </tr>
            <tr>
              <td>Financing &amp; Revenue</td>
              <td>Annual Budget allocation; revenue deposited straight in Treasury</td>
              <td>Independently funded via borrowings &amp; retained revenues</td>
              <td>Govt + private shareholders; retains earnings &amp; raises market debt</td>
            </tr>
            <tr>
              <td>Staffing</td>
              <td>Civil servants (UPSC/government service rules)</td>
              <td>Own service rules (not civil servants)</td>
              <td>Own corporate HR policies</td>
            </tr>
            <tr>
              <td>Examples &amp; Suitability</td>
              <td>Indian Railways, Posts, Defence (strict secrecy/sovereign control)</td>
              <td>RBI, LIC, FCI, ONGC (public utility + operational flexibility)</td>
              <td>BHEL, SAIL, GAIL, NTPC (commercial competition with private firms)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Changing Role of Public Sector &amp; 1991 Reforms</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Industrial Policy 1991: Four Strategic Shifts</span>
          <ul>
            <li><strong>Dereservation:</strong> Industries reserved exclusively for Public Sector cut from 17 down to just <strong>3</strong> (and now effectively Atomic Energy &amp; Railways operations).</li>
            <li><strong>Disinvestment:</strong> Selling government equity stake in PSUs to private sector/public to improve efficiency and fiscal discipline.</li>
            <li><strong>BIFR / Revival of Sick Units:</strong> Sick PSUs referred for restructuring or closure alongside workers' safety net.</li>
            <li><strong>Memorandum of Understanding (MOU):</strong> Performance targets set between ministry and PSU managers—granting greater operational autonomy (<em>Navratna, Maharatna, Miniratna</em> status).</li>
          </ul>
        </div>

        <h2>4. Global Enterprises (MNCs), Joint Ventures &amp; PPP</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Global Enterprises (MNCs) Features</span>
          <p><strong>Characteristics:</strong> Huge capital resources, international market network, <strong>centralised control</strong> from home-country headquarters over host-country branches/subsidiaries, advanced R&amp;D, aggressive marketing, and product innovation (e.g., Apple, Unilever, Suzuki).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Joint Venture vs Public-Private Partnership (PPP)</span>
          <p><strong>Joint Venture (JV):</strong> Two businesses pool resources for shared ownership, technology access, local distribution, and risk-sharing (e.g., <em>Maruti-Suzuki</em> historically, <em>Tata-Starbucks</em>). May be <em>Equity-based</em> (new joint company) or <em>Contractual</em>.<br>
          <strong>PPP (Public-Private Partnership):</strong> Long-term contract between Government and a Private Consortium to build/operate public infrastructure (highways, airports like Delhi/Hyderabad airports, metro lines) combining public authority with private efficiency and funding.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>51% Threshold:</strong> In a Government Company, 51% may be held by Central Govt alone, State Govt(s) alone, or both combined!</li>
            <li><strong>Parliamentary Control vs Interference:</strong> Statutory Corporations enjoy financial autonomy on paper, yet political interference in board appointments can limit real autonomy.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 3 Quick Revision — PSU Comparison & LPG Reforms Card",
          description: "Quick reference for Departmental vs Statutory vs Govt Company, Disinvestment, JV, and PPP.",
          htmlContent: `
            <h2>Public &amp; Global Enterprises Rapid Sheet</h2>
            <ul>
              <li><strong>Departmental:</strong> Ministry wing &rarr; Budget funded &rarr; Civil servants &rarr; Highest accountability, lowest flexibility.</li>
              <li><strong>Statutory Corp:</strong> Special Act &rarr; Own funds &rarr; Own staff &rarr; Utility balance.</li>
              <li><strong>Govt Company:</strong> Companies Act 2013 &rarr; &ge;51% Govt shares &rarr; Commercial agility.</li>
              <li><strong>PPP:</strong> Private capital + govt concession for highways/airports/power (risk shared under BOT/DBFOT models).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A Government Company is defined under the Companies Act 2013 as any company in which at least what percentage of paid-up share capital is held by the Central and/or State Government?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26%" },
            { id: "b", text: "49%" },
            { id: "c", text: "51%" },
            { id: "d", text: "100%" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "At least 51% of paid-up share capital must be held by Central/State government(s) to qualify as a Government Company.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which enterprise form is best suited where national security and strict parliamentary secrecy are paramount, such as Defence production and Indian Railways?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Government Company" },
            { id: "b", text: "Departmental Undertaking" },
            { id: "c", text: "Public-Private Partnership" },
            { id: "d", text: "Cooperative Society" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Departmental undertakings operate directly under a concerned ministry, ensuring direct ministerial control and secrecy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which entities are examples of Statutory Corporations created by Special Acts of Parliament?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Reserve Bank of India (RBI)" },
            { id: "b", text: "Life Insurance Corporation (LIC)" },
            { id: "c", text: "Food Corporation of India (FCI)" },
            { id: "d", text: "Indian Railways" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "RBI, LIC, and FCI are statutory corporations; Indian Railways is a Departmental Undertaking (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Departmental undertakings enjoy complete financial autonomy and are free from parliamentary audit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Their revenues go straight into the Government Treasury and they face strict parliamentary accountability and CAG audit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Disinvestment refers to the sale of a part of the government's equity shareholding in Public Sector Undertakings to private investors or the public.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Initiated under the 1991 reforms, disinvestment reduces fiscal burden and promotes private efficiency and wider public ownership.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: The National Highways Authority signs a 25-year Build-Operate-Transfer (BOT) contract with a private infrastructure consortium to construct and maintain an expressway, collecting regulated tolls before transferring ownership back to the government. Which collaborative model is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Departmental Undertaking" },
            { id: "b", text: "Public-Private Partnership (PPP)" },
            { id: "c", text: "Statutory Corporation" },
            { id: "d", text: "Cooperative Society" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Public-Private Partnership (PPP) combines public authority and land/concession rights with private capital, technical expertise, and risk-sharing to build and operate public infrastructure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statement accurately compares a Departmental Undertaking (e.g., India Post) with a Government Company (e.g., BHEL)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both are formed under the Companies Act 2013 and have independent legal entities" },
            { id: "b", text: "A Departmental Undertaking's staff are government civil servants and its revenue goes into the Treasury, whereas a Government Company has its own HR policies and separate legal entity" },
            { id: "c", text: "A Government Company cannot allow private investors to hold any shares" },
            { id: "d", text: "A Departmental Undertaking is exempt from parliamentary accountability and annual budget approval" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Departmental Undertakings operate directly as ministry wings funded by budgets with civil servants, whereas Government Companies are incorporated under the Companies Act 2013 with separate corporate entity, own HR rules, and up to 49% private participation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a global coffee chain enters India by forming a 50:50 jointly owned enterprise with an Indian conglomerate to gain local real-estate expertise and share capital risk, which global entry arrangement is used?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Statutory Monopoly" },
            { id: "b", text: "Joint Venture" },
            { id: "c", text: "Departmental Undertaking" },
            { id: "d", text: "Wholly Owned Departmental Wing" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Two independent companies pooling equity, brand/technology, local distribution access, and shared risk in a co-owned enterprise (such as Tata-Starbucks) exemplify a Joint Venture.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which characteristics distinctly identify Global Enterprises (Multinational Corporations / MNCs)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Huge financial resources and ability to raise capital across global markets" },
            { id: "b", text: "Centralised control exercised by home-country headquarters over foreign branches and subsidiaries" },
            { id: "c", text: "Advanced R&D and aggressive global product marketing" },
            { id: "d", text: "Obligation to deposit all revenues directly into the host country's government treasury" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "MNCs are marked by massive capital resources, advanced R&D, aggressive global marketing, and centralised headquarters control. Depositing revenue in the Treasury applies to Departmental Undertakings (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the 1991 Public Sector reforms, signing a Memorandum of Understanding (MoU) between a PSU and its administrative ministry was introduced to give PSU managers clearer performance targets and greater operational autonomy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The MoU system established measurable performance targets while granting PSU boards greater day-to-day operational freedom.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Business Services",
      description:
        "Ch. 4 — Nature of services (5 I's), Commercial Banking (Deposits, Overdraft/Cash Credit, NEFT/RTGS/UPI), Insurance (all 7 principles & Life/Fire/Marine comparison), and Postal/Telecom services.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Five Characteristics of Services</h2>
        <p>Unlike physical goods, <strong>Services</strong> are intangible activities facilitating production and trade. They share <strong>Five I's</strong>: (1) <strong>Intangibility</strong> (cannot be touched before purchase); (2) <strong>Inconsistency</strong> (vary by provider &amp; mood); (3) <strong>Inseparability</strong> (produced and consumed simultaneously); (4) <strong>Inventory-less</strong> (cannot be stored for future—an empty airline seat is lost forever!); and (5) <strong>Involvement</strong> (customer participates in delivery).</p>

        <h2>2. Commercial Banking &amp; Digital Payments</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bank Accounts &amp; Electronic Fund Transfers</span>
          <ul>
            <li><strong>Deposit Accounts:</strong> <em>Savings A/c</em> (individuals, modest interest); <em>Current A/c</em> (businesses, zero interest, unlimited transactions + overdraft facility); <em>Fixed Deposit (FD)</em> (highest interest, fixed tenure); <em>Recurring Deposit (RD)</em> (fixed monthly savings); <em>Multi-Option Deposit (MOD)</em> (linked savings + auto-sweep FD!).</li>
            <li><strong>Lending Tools:</strong> Bank Overdraft (against Current A/c), Cash Credit (against stock/pledge), Term Loans, Discounting of Bills of Exchange.</li>
            <li><strong>E-Banking Systems:</strong> <strong>NEFT</strong> (half-hourly batch settlement, no min/max limit); <strong>RTGS</strong> (real-time gross settlement, minimum <strong>Rs. 2 lakh</strong>); <strong>IMPS / UPI</strong> (24&times;7 instant mobile transfer).</li>
          </ul>
        </div>

        <h2>3. Seven Fundamental Principles of Insurance</h2>
        <table>
          <thead>
            <tr>
              <th>Principle</th>
              <th>Core Rule &amp; Case Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Utmost Good Faith (<em>Uberrimae Fidei</em>)</td>
              <td>Both parties must disclose ALL material facts honestly (e.g., concealing heart disease voids life policy)</td>
            </tr>
            <tr>
              <td>2. Insurable Interest</td>
              <td>Insured must suffer financial loss upon damage: must exist <strong>at inception</strong> (Life), <strong>both inception &amp; loss</strong> (Fire), and <strong>at loss</strong> (Marine)</td>
            </tr>
            <tr>
              <td>3. Indemnity</td>
              <td>Compensates ONLY actual financial loss—no profit! (Does <strong>NOT apply to Life Insurance</strong>)</td>
            </tr>
            <tr>
              <td>4. Proximate Cause (<em>Causa Proxima</em>)</td>
              <td>Only the nearest, direct cause of loss determines liability (if ship sinks because rats chewed a pipe &rarr; seawater entry is proximate cause!)</td>
            </tr>
            <tr>
              <td>5. Subrogation</td>
              <td>After paying full claim, insurer acquires ownership of damaged scrap/third-party recovery rights</td>
            </tr>
            <tr>
              <td>6. Contribution</td>
              <td>Under double insurance, insurers share actual loss proportionately (<span class="note-formula">Policy A / Total Policies &times; Loss</span>)</td>
            </tr>
            <tr>
              <td>7. Mitigation of Loss</td>
              <td>Insured must act prudently to minimize damage during crisis (e.g., calling fire brigade, not watching passively)</td>
            </tr>
          </tbody>
        </table>

        <h3>Life vs Fire vs Marine Insurance</h3>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Life Insurance</th>
              <th>Fire Insurance</th>
              <th>Marine Insurance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Subject Matter</td>
              <td>Human life (Protection + Investment!)</td>
              <td>Physical property/stock</td>
              <td>Hull, Cargo, or Freight</td>
            </tr>
            <tr>
              <td>Indemnity &amp; Surrender Value</td>
              <td>Not indemnity; HAS surrender value</td>
              <td>Strict indemnity; NO surrender value</td>
              <td>Strict indemnity (with agreed margin); NO surrender value</td>
            </tr>
            <tr>
              <td>Contingency</td>
              <td>Certain event (death or maturity)</td>
              <td>Uncertain (fire may never occur)</td>
              <td>Uncertain (sea perils)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Double Insurance &amp; Principle of Contribution</span>
          <p><strong>Problem:</strong> A godown worth Rs. 12,00,000 is insured for Rs. 6,00,000 with Insurer X and Rs. 3,00,000 with Insurer Y. Fire destroys goods worth Rs. 4,50,000. How much can the owner recover from X and Y?</p>
          <p><strong>Solution:</strong> Under <strong>Indemnity</strong>, total recovery cannot exceed actual loss (Rs. 4,50,000). Under <strong>Contribution</strong>, ratio of policies = 6,00,000 : 3,00,000 = 2 : 1. Thus, Insurer X pays <span class="note-formula">(2/3) &times; 4,50,000 = Rs. 3,00,000</span> and Insurer Y pays <span class="note-formula">(1/3) &times; 4,50,000 = Rs. 1,50,000</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Identifying Insurance Principles</span>
          <p>(a) Insurer keeps the burnt steel scrap after paying full claim for a gutted car &rarr; <strong>Subrogation</strong>.<br>
          (b) A cargo owner did not disclose prior minor storm damage while insuring ship, or didn't try to save goods during warehouse flood &rarr; <strong>Utmost Good Faith</strong> / <strong>Mitigation</strong>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Postal &amp; Telecom Essentials</span>
          <ul>
            <li><strong>Postal Services:</strong> Financial (PPF, Kisan Vikas Patra, NSC, Recurring Deposit) &amp; Mail (Registered Post, Speed Post, Parcel, e-Post).</li>
            <li><strong>RTGS vs NEFT:</strong> Remember RTGS minimum threshold is <strong>Rs. 2,00,000</strong>; NEFT has no minimum limit and operates 24&times;7 in half-hourly batches!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 4 Quick Revision — 5 I's, NEFT/RTGS & 7 Insurance Principles",
          description: "High-yield comparison card for Banking modes and Insurance principles.",
          htmlContent: `
            <h2>Business Services Rapid Cheat Sheet</h2>
            <ul>
              <li><strong>5 I's of Services:</strong> Intangibility, Inconsistency, Inseparability, Inventory-less, Involvement.</li>
              <li><strong>Insurable Interest Timing:</strong> Life = Inception; Fire = Inception + Loss; Marine = Loss only.</li>
              <li><strong>Life Insurance Exception:</strong> ONLY policy where <strong>Indemnity does NOT apply</strong> and <strong>Surrender Value exists</strong>.</li>
              <li><strong>RTGS Minimum:</strong> Rs. 2 lakh; real-time settlement.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which principle of insurance does NOT apply to a Life Insurance contract?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Utmost Good Faith" },
            { id: "b", text: "Insurable Interest" },
            { id: "c", text: "Indemnity" },
            { id: "d", text: "None of these" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Human life cannot be valued in money, so Life Insurance is a contract of assurance rather than Indemnity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the minimum transaction limit for transferring funds via RTGS (Real Time Gross Settlement) in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 10,000" },
            { id: "b", text: "Rs. 50,000" },
            { id: "c", text: "Rs. 2,00,000" },
            { id: "d", text: "No minimum limit" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "RTGS is designed for high-value instant settlements with a minimum transfer amount of Rs. 2 lakh (NEFT has no minimum limit).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A factory owner insures his stock worth Rs. 10 lakh with two insurers (Company A for Rs. 6L and Company B for Rs. 4L). Fire destroys goods worth Rs. 5 lakh. Which principles govern his claim?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Indemnity — he can recover max Rs. 5 lakh total, not Rs. 10 lakh" },
            { id: "b", text: "Contribution — Company A pays Rs. 3L and Company B pays Rs. 2L" },
            { id: "c", text: "Subrogation — insurer owns damaged salvage after paying full value" },
            { id: "d", text: "He can collect Rs. 5L from A AND Rs. 5L from B for profit" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Indemnity prevents profiting from loss, and Contribution splits Rs. 5L in the 6:4 ratio (Rs. 3L + Rs. 2L) (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Marine Insurance, insurable interest must exist at the time of loss, even if it did not exist when taking the policy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Unlike Life (at inception) and Fire (both inception and loss), Marine cargo insurance requires insurable interest at the time of loss.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Services can be manufactured in advance and stored in a warehouse as inventory for peak seasonal demand.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Services are 'inventory-less' (perishable) and inseparable—production and consumption happen simultaneously.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A cargo ship carries apples insured against 'perils of the sea'. Rats gnaw a hole in a lead pipe inside the hull, allowing seawater to enter and ruin the cargo. Under which insurance principle is the claim ACCEPTED, and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mitigation of Loss, because the crew tried to catch the rats" },
            { id: "b", text: "Proximate Cause (Causa Proxima), because the nearest and direct cause of cargo damage was seawater entry (an insured sea peril), not the distant action of rats" },
            { id: "c", text: "Subrogation, because the insurer gets to keep the damaged apples" },
            { id: "d", text: "Contribution, because two ships carried the cargo" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Under Causa Proxima, insurer liability depends on the nearest, direct cause of loss. Even though rats initiated the chain, seawater flooding the hold was the immediate proximate cause covered as a marine peril.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A textile trader insures his stock worth Rs. 15,00,000 with Insurer P for Rs. 9,00,000 and Insurer Q for Rs. 6,00,000. A fire causes actual damage of Rs. 5,00,000. Under the Principle of Contribution, how much will Insurer P and Insurer Q pay respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P pays Rs. 5,00,000 and Q pays Rs. 5,00,000" },
            { id: "b", text: "P pays Rs. 3,00,000 and Q pays Rs. 2,00,000" },
            { id: "c", text: "P pays Rs. 2,50,000 and Q pays Rs. 2,50,000" },
            { id: "d", text: "P pays Rs. 4,00,000 and Q pays Rs. 1,00,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Total sum insured = 9,00,000 + 6,00,000 = Rs. 15,00,000. Ratio of P : Q = 9 : 6 = 3 : 2. Under Indemnity, total recovery cannot exceed actual loss Rs. 5,00,000. Thus P pays (3/5) x 5,00,000 = Rs. 3,00,000 and Q pays (2/5) x 5,00,000 = Rs. 2,00,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which commercial bank account is designed specifically for business firms requiring unlimited daily transactions and an overdraft facility, usually earning zero interest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Recurring Deposit Account" },
            { id: "b", text: "Current Account" },
            { id: "c", text: "Fixed Deposit Account" },
            { id: "d", text: "Public Provident Fund Account" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Current Accounts serve business establishments with unrestricted daily deposits/withdrawals and overdraft privileges, typically carrying no interest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect the unique nature of Services and E-Banking in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Services exhibit Inseparability because production and consumption occur simultaneously" },
            { id: "b", text: "Services exhibit Inconsistency because service quality varies across providers and encounters" },
            { id: "c", text: "NEFT operates 24x7 in half-hourly batches with no minimum transaction limit" },
            { id: "d", text: "Life Insurance policies carry zero Surrender Value and strictly follow Indemnity" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Inseparability and Inconsistency are among the Five I's of services, and NEFT operates 24x7 in half-hourly batches without a minimum limit. Life Insurance DOES have a surrender value and is NOT a contract of indemnity (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under the principle of Mitigation of Loss, an insured warehouse owner may calmly watch a small electrical fire spread so they can claim the full sum assured from the insurer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The principle of Mitigation of Loss obligates the insured to take all reasonable steps (such as alerting the fire brigade or salvaging goods) to minimise loss just as a prudent uninsured owner would.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Emerging Modes of Business",
      description:
        "Ch. 5 — E-Business vs E-Commerce, Scope (B2B, B2C, Intra-B, C2C), Traditional vs E-Business comparison, Online Transaction steps, Security & Cyber Risks, and Outsourcing (BPO/KPO).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; E-Business vs E-Commerce</h2>
        <p>Digitalisation has reshaped commerce through three drivers: <strong>Outsourcing</strong>, <strong>Reengineering</strong>, and <strong>E-Business</strong>. Remember the crucial distinction: <strong>E-Business</strong> is the broader umbrella covering ALL electronically conducted business operations—online production, inventory control, HR payroll, product design, finance, and trading—whereas <strong>E-Commerce</strong> refers specifically to buying and selling goods/services over the internet.</p>

        <h2>2. Scope of E-Business (Four Constituents)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">B2B, B2C, Intra-B &amp; C2C Models</span>
          <ul>
            <li><strong>B2B (Business-to-Business):</strong> Accounts for the largest share of e-business value! Includes EDI ordering, vendor inventory sync, and automated invoicing between manufacturers and suppliers (e.g., Maruti ordering tyres from MRF via portal).</li>
            <li><strong>B2C (Business-to-Consumer):</strong> Direct online retail, streaming, travel booking, and e-banking—also includes <strong>C2B</strong> (consumers posting reviews, feedback, or toll-free complaints).</li>
            <li><strong>Intra-B Commerce:</strong> Internal digital communication across a company's own departments—intranet HR portals, virtual team meetings, ERP production scheduling, and tele-commuting!</li>
            <li><strong>C2C (Consumer-to-Consumer):</strong> Peer-to-peer marketplaces and auctions for pre-owned items, books, or antiques (e.g., OLX, eBay), backed by payment escrow and rating systems.</li>
          </ul>
        </div>

        <h3>Traditional Business vs E-Business</h3>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Traditional Business</th>
              <th>E-Business</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ease of Formation &amp; Cost</td>
              <td>Difficult; high physical showroom/rent cost</td>
              <td>Simple; low physical investment (virtual presence)</td>
            </tr>
            <tr>
              <td>Physical Touch &amp; Inspection</td>
              <td>Direct personal inspection before purchase</td>
              <td>Not possible prior to delivery (except digital products)</td>
            </tr>
            <tr>
              <td>Response Time &amp; Reach</td>
              <td>Slow hierarchy; local/regional reach</td>
              <td>Instantaneous; 24&times;7 global reach</td>
            </tr>
            <tr>
              <td>Supply Chain &amp; Paperwork</td>
              <td>Long middlemen chain; heavy paper trails</td>
              <td>Shorter disintermediated chain; paperless efficiency</td>
            </tr>
            <tr>
              <td>Personal Touch &amp; Ethical Risk</td>
              <td>High interpersonal warmth; low cyber fraud risk</td>
              <td>Low human touch; high cyber/impersonation/privacy risk</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Online Transaction Process &amp; Security Risks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Three Stages of an Online Purchase</span>
          <p><strong>1. Registration:</strong> Creating a password-protected account and login profile.<br>
          <strong>2. Placing an Order:</strong> Adding items to the shopping cart, reviewing price/delivery, and checking out.<br>
          <strong>3. Payment Mechanism:</strong> Cash on Delivery (CoD), Cheque, Net Banking, Credit/Debit Cards (authenticated via OTP/CVV), UPI, or Digital Cash/Wallets.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Three Major E-Business Security Threats &amp; Safeguards</span>
          <p><strong>Threats:</strong> (1) <em>Default on order taking/giving</em> (seller/buyer denies placing order); (2) <em>Default on delivery or payment</em>; (3) <em>Data storage &amp; transmission risks</em>—Viruses (Levels 1–4), Hacking, Phishing, and Credit-card interception.<br>
          <strong>Safeguards:</strong> SSL/TLS <strong>Encryption (Cryptography)</strong>, Digital Signatures, Firewalls, Antivirus suites, and Third-party Escrow/Cookies verification.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Business Process Outsourcing (BPO) &amp; KPO</span>
          <p><strong>Outsourcing</strong> contracts non-core routine tasks (call centres, payroll, IT support) to specialist vendors to focus on core competencies, cut costs, and scale faster—though it carries risks of confidentiality leaks and sweatshop/job-shift controversies.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>C2B is part of B2C:</strong> When CBSE case studies mention a customer calling a helpline or posting product reviews directly to a company, identify it under <strong>B2C / C2B interaction</strong>!</li>
            <li><strong>Intra-B Identification:</strong> Any portal connecting <em>sales team to warehouse</em> or <em>HR to employees</em> inside the same firm is always <strong>Intra-B</strong>, never B2B!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 5 Quick Revision — E-Business Models & Cyber Safeguards",
          description: "Quick summary of B2B/B2C/Intra-B/C2C, 3 online transaction steps, and encryption.",
          htmlContent: `
            <h2>Emerging Modes Rapid Sheet</h2>
            <ul>
              <li><strong>E-Business &gt; E-Commerce:</strong> E-Business includes internal ERP/HR/production; E-Commerce = buying &amp; selling online.</li>
              <li><strong>4 Models:</strong> B2B (firm-to-firm), B2C (firm-to-customer), Intra-B (internal departments), C2C (peer-to-peer).</li>
              <li><strong>3 Transaction Steps:</strong> Registration &rarr; Placing Order (Cart) &rarr; Payment Mechanism.</li>
              <li><strong>Security Tools:</strong> Cryptography (Encryption), Digital Signatures, OTP, HTTPS/SSL, Firewalls.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "An employee submits leave requests and downloads payslips via the company's internal intranet portal. Which e-business model is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "B2C" },
            { id: "b", text: "B2B" },
            { id: "c", text: "Intra-B" },
            { id: "d", text: "C2C" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Internal digital coordination among employees and departments of the same enterprise is Intra-B commerce.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which step comes FIRST when a new shopper executes an online purchase transaction on an e-commerce portal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Payment via UPI/CoD" },
            { id: "b", text: "Registration (creating a password-protected user account)" },
            { id: "c", text: "Selecting items in the shopping cart" },
            { id: "d", text: "Receiving courier dispatch" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The three standard steps of an online transaction are: (1) Registration, (2) Placing an order, and (3) Payment mechanism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which are genuine advantages of E-Business over Traditional Brick-and-Mortar Business?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ease of formation and lower physical setup investment" },
            { id: "b", text: "24x7 global reach and paperless speed" },
            { id: "c", text: "Direct touch-and-feel physical inspection before buying" },
            { id: "d", text: "Reduced cycle time and faster payments" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Lack of physical touch-and-feel before delivery is a limitation of e-business, not an advantage (c false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: E-Commerce is a wider term than E-Business and encompasses internal production and HR systems.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. E-Business is the wider term; E-Commerce (buying/selling online) is one subset of E-Business.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: B2B transactions represent the largest share of global e-business volume compared to B2C or C2C.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bulk industrial supply-chain procurement between businesses (B2B) accounts for the lion's share of e-business volume.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: An automobile buyer logs onto 'AutoCart.com' to post a detailed 2-star review complaining about spare-part delays and requests a callback via the company's customer feedback portal, while another user sells his used laptop directly to a college student via OLX. Identify the respective e-business interactions.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Intra-B and B2B" },
            { id: "b", text: "B2C (C2B feedback) and C2C" },
            { id: "c", text: "B2B and Intra-B" },
            { id: "d", text: "C2C and B2B" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Consumers interacting directly with a company through reviews, feedback, or helpline complaints fall under B2C (specifically C2B interaction), whereas a peer-to-peer sale of pre-owned goods between two consumers is C2C.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a hacker intercepts unencrypted payment card details during online transmission, which e-business risk occurs, and which cryptographic safeguard converts plaintext data into unreadable ciphertext?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Default on order taking; Cookies" },
            { id: "b", text: "Data storage and transmission risk; Encryption (SSL/TLS Cryptography)" },
            { id: "c", text: "Default on delivery; Cash on Delivery" },
            { id: "d", text: "Intra-B impersonation; Intranet" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Interception of sensitive payment information during network transit is a data transmission risk; SSL/TLS Encryption (cryptography) scrambles plaintext into ciphertext unreadable to unauthorised interceptors.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why do large manufacturing companies frequently outsource non-core activities like customer-care call centres and IT helpdesks to specialised BPO vendors?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To increase fixed showroom rent and middlemen layers" },
            { id: "b", text: "To focus managerial attention on core competencies while cutting operational costs and scaling faster" },
            { id: "c", text: "To eliminate all internet security safeguards" },
            { id: "d", text: "To convert B2B into C2C transactions" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Outsourcing enables firms to concentrate on core competencies (design, core production) while harnessing specialist vendors' cost advantages and scalability for routine non-core processes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which are recognised limitations or risks associated with E-Business and Business Process Outsourcing (BPO)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Lack of personal warmth and inability to physically touch or inspect goods before delivery" },
            { id: "b", text: "Cyber security threats such as hacking, phishing, and order or delivery defaults" },
            { id: "c", text: "Confidentiality leaks and ethical debates over sweatshop conditions or home-country job losses in outsourcing" },
            { id: "d", text: "Requirement for long chains of physical retail middlemen" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Low personal touch, cyber/transaction risks, and confidentiality or job-shift concerns in BPO are key drawbacks. E-Business actually shortens supply chains through disintermediation (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: E-Business lengthens the business cycle time because paper invoices must travel physically through multiple wholesalers and retailers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. E-Business sharply compresses cycle time and enables disintermediation through instantaneous, paperless digital workflows.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Social Responsibilities of Business and Business Ethics",
      description:
        "Ch. 6 — Concept & 4 kinds of CSR, Arguments for vs against CSR, Stakeholder obligations, Environmental protection (Air/Water/Land/Noise), and Business Ethics elements.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Concept of Social Responsibility</h2>
        <p><strong>Social Responsibility (CSR)</strong> is the obligation of business decision-makers to take actions that protect and improve the welfare of society as a whole along with pursuing their own profits. Under <strong>Section 135 of the Companies Act 2013</strong>, qualifying Indian companies must spend at least <strong>2% of average net profits</strong> of the preceding three years on CSR activities.</p>

        <h2>2. Four Kinds of Responsibility &amp; Arguments For/Against</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Categories of Social Responsibility</span>
          <ul>
            <li><strong>Economic:</strong> Produce goods/services demanded by society and sell them profitably.</li>
            <li><strong>Legal:</strong> Respect the laws of the land (labour, tax, environmental, consumer laws).</li>
            <li><strong>Ethical:</strong> Behaviour expected by society beyond bare legal text (respecting religious sentiments, honest ads).</li>
            <li><strong>Discretionary:</strong> Purely voluntary philanthropy—building schools/hospitals, disaster relief, scholarships.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Arguments FOR Social Responsibility</th>
              <th>Arguments AGAINST Social Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Long-term self-interest &amp; survival (goodwill builds customer loyalty)</td>
              <td>Violation of profit maximisation (Milton Friedman view: business's sole duty is profit)</td>
            </tr>
            <tr>
              <td>Avoidance of harsh government regulation (voluntary compliance beats fines)</td>
              <td>Burden on consumers (CSR costs often get passed on as higher product prices)</td>
            </tr>
            <tr>
              <td>Availability of vast financial &amp; managerial resources to solve social problems</td>
              <td>Lack of social skills (business managers aren't trained social workers)</td>
            </tr>
            <tr>
              <td>Converting problems into profitable opportunities &amp; better business environment</td>
              <td>Lack of broad public support &amp; accountability</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Obligations Toward Different Stakeholder Groups</h2>
        <table>
          <thead>
            <tr>
              <th>Stakeholder Group</th>
              <th>Key Responsibilities of Business</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Shareholders / Owners</td>
              <td>Fair and regular dividend, safety of invested capital, accurate &amp; transparent financial reporting</td>
            </tr>
            <tr>
              <td>Workers / Employees</td>
              <td>Fair wages, safe &amp; hygienic working conditions, training, democratic union rights, job security</td>
            </tr>
            <tr>
              <td>Consumers</td>
              <td>Right quality &amp; quantity at reasonable prices, honest advertising, prompt after-sales service, no adulteration</td>
            </tr>
            <tr>
              <td>Government &amp; Community</td>
              <td>Honest &amp; timely tax payment, obeying laws, generating jobs, protecting environment &amp; local heritage</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Environmental Protection &amp; Business Ethics</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Four Types of Pollution &amp; Business Role</span>
          <p>Businesses contribute to <strong>Air pollution</strong> (CO, smoke, factory fumes), <strong>Water pollution</strong> (untreated industrial chemical effluents), <strong>Land pollution</strong> (toxic solid/plastic dumping), and <strong>Noise pollution</strong> (heavy machinery). Corporates must install effluent treatment plants, adopt clean fuels, recycle waste, and conduct eco-audits—because pollution control reduces liability risk, saves energy costs, and strengthens public image.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Five Elements of Business Ethics</span>
          <p><strong>Business Ethics</strong> concerns socially determined moral principles governing conduct (fair prices, genuine weights, avoiding bribery/hoarding). Five pillars: (1) <strong>Top Management Commitment</strong> (CEO sets moral tone); (2) <strong>Publication of a Code</strong> (written ethics handbook); (3) <strong>Establishment of Compliance Mechanisms</strong> (whistleblower hotlines &amp; audits); (4) <strong>Involving Employees at All Levels</strong>; and (5) <strong>Measuring Results</strong> periodically.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Legal vs Social Responsibility:</strong> Social responsibility is WIDER than legal responsibility—it covers voluntary ethical actions even when not forced by statute.</li>
            <li><strong>Stakeholder Identification:</strong> In case-study questions, match each action carefully: <em>"installed dust-collectors"</em> = Community/Environment; <em>"published true balance sheet"</em> = Shareholders; <em>"stopped misleading ads"</em> = Consumers!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 6 Quick Revision — CSR Categories, Stakeholders & Ethics",
          description: "Quick revision card for 4 CSR types, stakeholder matrix, and 5 Business Ethics elements.",
          htmlContent: `
            <h2>CSR &amp; Business Ethics Rapid Sheet</h2>
            <ul>
              <li><strong>4 CSR Tiers:</strong> Economic &rarr; Legal &rarr; Ethical &rarr; Discretionary.</li>
              <li><strong>Sec. 135 (Companies Act 2013):</strong> 2% of 3-year average net profits on CSR for qualifying large firms.</li>
              <li><strong>5 Elements of Ethics:</strong> Top Management Commitment, Code of Conduct, Compliance Mechanism, Employee Involvement, Measuring Results.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Paying fair dividends and providing accurate financial reports fulfills a business's social responsibility toward which group?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Consumers" },
            { id: "b", text: "Shareholders / Owners" },
            { id: "c", text: "Government" },
            { id: "d", text: "Competitors" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fair return on investment, capital safety, and regular transparent information are responsibilities toward owners/shareholders.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Building a charitable school and donating flood-relief supplies voluntarily falls under which category of social responsibility?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Economic Responsibility" },
            { id: "b", text: "Legal Responsibility" },
            { id: "c", text: "Discretionary Responsibility" },
            { id: "d", text: "Statutory Tax Responsibility" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Voluntary philanthropic contributions beyond legal or economic requirements constitute Discretionary Responsibility.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which are valid arguments IN FAVOUR of businesses accepting social responsibility?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Justification for long-term existence and growth" },
            { id: "b", text: "Avoidance of harsh government regulation" },
            { id: "c", text: "Availability of vast resources and managerial talent in business" },
            { id: "d", text: "Businesses always lack public accountability" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Long-term self-interest, avoiding regulation, and resource capability support CSR (d is neither true nor an argument for CSR).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Carbon monoxide emitted by vehicles and industrial smoke is a major cause of air pollution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Businesses must install pollution-control devices to curb air, water, land, and noise pollution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Publishing a written Code of Conduct is useful only for small sole proprietorships and irrelevant to large corporations.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Publishing a clear Code of Conduct (covering honesty, safety, product quality, and anti-bribery) is a key pillar of Business Ethics across enterprises of all sizes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: 'GreenMill Textiles' voluntarily pays extra to install zero-liquid-discharge wastewater filters beyond minimum municipal rules and avoids depicting harmful stereotypes in advertisements. Which category of social responsibility is primarily demonstrated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Purely Economic Responsibility" },
            { id: "b", text: "Ethical Responsibility (voluntary moral standards beyond bare legal compliance)" },
            { id: "c", text: "Shareholder Dividend Obligation" },
            { id: "d", text: "Discretionary Disaster Relief" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ethical Responsibility covers socially expected moral behaviour—such as honest advertising and proactive pollution control—going beyond the bare minimum forced by law.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Under Section 135 of the Companies Act 2013, a qualifying large company earned net profits of Rs. 20 crore, Rs. 25 crore, and Rs. 30 crore in the preceding three financial years. What is the minimum mandatory CSR expenditure required for the current year?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 50 lakh" },
            { id: "b", text: "Rs. 75 lakh" },
            { id: "c", text: "Rs. 1.50 crore" },
            { id: "d", text: "Rs. 60 lakh" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Average net profit of the preceding 3 financial years = (20 + 25 + 30) / 3 = Rs. 25 crore. Section 135 mandates spending at least 2% of this average = 2% of Rs. 25 crore = Rs. 0.50 crore = Rs. 50 lakh.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which argument is commonly cited AGAINST businesses undertaking expansive social responsibility programmes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It helps avoid strict government legislation" },
            { id: "b", text: "CSR expenses often raise production costs, passing an unfair price burden onto consumers and violating profit maximisation" },
            { id: "c", text: "It builds long-term public goodwill" },
            { id: "d", text: "Managers hold specialised business resources" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arguments against CSR hold that it conflicts with pure profit maximisation, managers lack social-welfare training, and CSR spending gets shifted onto consumers through higher prices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following belong to the five essential elements of Business Ethics in an organisation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Top Management Commitment from the CEO and Board" },
            { id: "b", text: "Establishing Compliance Mechanisms such as ethics audits and whistleblower hotlines" },
            { id: "c", text: "Involving employees at all levels and measuring ethical compliance results" },
            { id: "d", text: "Concealing defective products to protect quarterly share price" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The five pillars of Business Ethics are: Top Management Commitment, Publication of a Code, Compliance Mechanisms, Employee Involvement at all levels, and Measuring Results.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Social responsibility is narrower in scope than legal responsibility because law covers everything society expects from a firm.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Social responsibility is WIDER than legal responsibility: legal duties are the statutory floor, whereas social responsibility encompasses voluntary ethical and discretionary duties beyond law.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Sources of Business Finance",
      description:
        "Ch. 7 — Fixed vs working capital, Owner's Funds (Equity, Preference, Retained Earnings, GDR/ADR/IDR) vs Borrowed Funds (Debentures, Public Deposits, Trade Credit, Commercial Banks, ICD, Factoring).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Classification of Finance</h2>
        <p>Finance is the lifeblood of business, required for <strong>Fixed Capital</strong> (long-term assets like land, plant, machinery) and <strong>Working Capital</strong> (day-to-day inventory, wages, receivables). Funds are classified by Period (Long &gt;5 yrs, Medium 1–5 yrs, Short &lt;1 yr), Ownership (<strong>Owner's Funds vs Borrowed Funds</strong>), and Generation (Internal vs External).</p>

        <h2>2. Owner's Funds vs Borrowed Funds Master Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Category &amp; Tenure</th>
              <th>Cost / Return &amp; Risk</th>
              <th>Key Features, Merits &amp; Limitations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equity Shares</td>
              <td>Owner's Fund (Permanent)</td>
              <td>Variable dividend (after tax); high risk</td>
              <td>Voting rights, residual claim; permanent cushion for creditors; dilutes control &amp; high floatation cost</td>
            </tr>
            <tr>
              <td>Preference Shares</td>
              <td>Owner's Fund (Long-term)</td>
              <td>Fixed dividend (priority over equity)</td>
              <td>Priority in dividend &amp; capital repayment; no normal voting rights; Cumulative/Non-cumulative, Participating, Convertible</td>
            </tr>
            <tr>
              <td>Retained Earnings</td>
              <td>Internal Owner's Fund</td>
              <td>Zero floatation cost; opportunity cost</td>
              <td><em>"Ploughing back of profits"</em>; no dilution of control; depends on profit stability; excessive retention may breed complacency</td>
            </tr>
            <tr>
              <td>Debentures / Bonds</td>
              <td>Borrowed Fund (Long/Med)</td>
              <td>Fixed interest (<strong>tax-deductible!</strong>)</td>
              <td>Creditor status (no voting rights); often secured by charge on assets; mandatory interest even in loss!</td>
            </tr>
            <tr>
              <td>Public Deposits</td>
              <td>Borrowed Fund (Med/Short, 6m–3y)</td>
              <td>Higher than bank FD, lower than bank loan</td>
              <td>Unsecured deposits raised directly from public; simple procedure; unsuitable for new firms</td>
            </tr>
            <tr>
              <td>Trade Credit</td>
              <td>Short-Term Borrowed</td>
              <td>No explicit interest (forgoes cash discount)</td>
              <td>Credit extended by suppliers of goods; convenient &amp; continuous; depends on firm's creditworthiness</td>
            </tr>
            <tr>
              <td>Commercial Banks &amp; Financial Institutions (IFCI, ICICI, SIDBI)</td>
              <td>Short / Medium / Long Borrowed</td>
              <td>Fixed/floating interest</td>
              <td>Banks provide OD, Cash Credit, Term Loans; DFIs provide long-term project finance &amp; technical advice</td>
            </tr>
          </tbody>
        </table>

        <h2>3. International Financing &amp; Special Instruments</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">GDR, ADR, IDR, ICD &amp; Factoring</span>
          <ul>
            <li><strong>GDR (Global Depository Receipt):</strong> Dollar-denominated instrument issued abroad (e.g., Europe) against underlying Indian shares—tradeable globally, no voting rights.</li>
            <li><strong>ADR (American Depository Receipt):</strong> Issued specifically in the <strong>USA</strong> for US investors (strict SEC rules).</li>
            <li><strong>IDR (Indian Depository Receipt):</strong> Issued in <strong>India (in Rupees)</strong> by a foreign company (e.g., Standard Chartered).</li>
            <li><strong>Inter-Corporate Deposits (ICD):</strong> Short-term unsecured deposits lent by one cash-surplus company to another.</li>
            <li><strong>Factoring:</strong> Selling/assigning receivables to a specialized 'Factor' for instant liquidity (recourse vs non-recourse).</li>
          </ul>
        </div>

        <h2>4. Detailed Solved Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Choosing Between Equity Shares and Debentures</span>
          <p><strong>Case:</strong> BrightSolar Ltd. has stable, predictable cash flows and plans a Rs. 50 crore expansion without diluting promoter voting control, while minimising post-tax cost. What should it issue?</p>
          <p><strong>Solution:</strong> Issue <strong>Debentures</strong>! Why? (1) Debenture holders have no voting rights (zero control dilution); (2) Fixed interest is a <strong>tax-deductible expense</strong> (tax shield); (3) Stable earnings safely cover fixed interest charges without default risk.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Retained Earnings vs Trade Credit</span>
          <p>If a profitable firm needs funds to replace plant machinery without paying underwriting fees or creating mortgage charges, it uses <strong>Retained Earnings</strong> (long-term). If a retailer needs 45-day financing to stock festive inventory without cash outlay, it uses <strong>Trade Credit</strong> (short-term).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Tax Shield Trap:</strong> Preference share dividend is <em>NOT</em> tax-deductible (it is an appropriation after tax, just like equity dividend); ONLY debenture/loan interest reduces taxable profit!</li>
            <li><strong>Factors Affecting Choice:</strong> Always list Cost, Risk, Cash-flow stability, Control dilution, Purpose/Time period, and Tax rate in 6-mark answers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 7 Quick Revision — Business Finance Sources & GDR/ADR Card",
          description: "Owner vs Borrowed funds matrix, Tax shield rule, and International instruments.",
          htmlContent: `
            <h2>Business Finance Rapid Sheet</h2>
            <ul>
              <li><strong>Owner's Funds:</strong> Equity, Preference, Retained Earnings (no fixed repayment obligation).</li>
              <li><strong>Borrowed Funds:</strong> Debentures, Loans, Public Deposits, Trade Credit, ICD (fixed interest + repayment obligation).</li>
              <li><strong>GDR vs ADR vs IDR:</strong> GDR = Non-US global (USD); ADR = US market only (USD); IDR = Foreign firm in India (INR).</li>
              <li><strong>Ploughing Back of Profits:</strong> Retained Earnings (zero floatation cost).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which source of business finance is famously termed 'ploughing back of profits' and carries zero floatation cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debentures" },
            { id: "b", text: "Retained Earnings" },
            { id: "c", text: "Trade Credit" },
            { id: "d", text: "Public Deposits" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Reinvesting undistributed profits (Retained Earnings) avoids floatation costs, interest burden, and dilution of equity control.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which depository receipt can ONLY be issued to investors in the United States and is listed on US stock exchanges like NYSE or NASDAQ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GDR (Global Depository Receipt)" },
            { id: "b", text: "ADR (American Depository Receipt)" },
            { id: "c", text: "IDR (Indian Depository Receipt)" },
            { id: "d", text: "Commercial Paper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "ADRs are issued exclusively in the US capital market for American citizens/investors, whereas GDRs trade outside the US (e.g., Luxembourg/London) and IDRs are issued in India.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements accurately describe Equity Shareholders?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They are the residual owners bearing primary business risk" },
            { id: "b", text: "They enjoy voting rights to elect the Board of Directors" },
            { id: "c", text: "Their dividend rate is fixed and mandatory even during losses" },
            { id: "d", text: "Equity capital acts as a creditworthiness cushion for lenders" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Equity dividends fluctuate with profits and are not mandatory during losses (fixed rate belongs to Preference Shares and Debentures; c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Interest paid on debentures is a tax-deductible expense for a company, whereas equity dividends are paid out of after-tax profits.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Debt interest reduces taxable income (tax shield), making debentures cheaper post-tax.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Trade credit is a long-term external source of finance used primarily to purchase factory land and heavy machinery.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Trade credit is a short-term credit facility extended by suppliers for buying raw materials and trading stock.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: 'SolarGrid Ltd.' needs Rs. 40 crore for a 10-year factory expansion. Promoters refuse to dilute their voting control, earnings fluctuate unpredictably (so mandatory fixed interest could trigger default in a lean year), yet investors want priority in dividends over equity holders. Which instrument best fits?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trade Credit" },
            { id: "b", text: "Preference Shares" },
            { id: "c", text: "Secured Debentures" },
            { id: "d", text: "Inter-Corporate Deposits (ICD)" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Preference Shares meet all three needs: (1) holders have no normal voting rights (zero control dilution); (2) dividend is payable only when sufficient profits exist (avoiding default risk unlike debentures); and (3) investors receive priority over equity shareholders.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a European multinational bank issues Rupee-denominated depository receipts specifically inside India to raise capital from Indian investors, what is the instrument called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GDR (Global Depository Receipt)" },
            { id: "b", text: "ADR (American Depository Receipt)" },
            { id: "c", text: "IDR (Indian Depository Receipt)" },
            { id: "d", text: "Public Deposit" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An Indian Depository Receipt (IDR) is denominated in Indian Rupees and issued in India by a foreign company (such as Standard Chartered) to raise capital from Indian investors.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A garment exporter facing a working-capital crunch sells its Rs. 25 lakh credit receivables due in 90 days to a specialised financial agency at a small discount for immediate liquidity. Which financing service is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Underwriting" },
            { id: "b", text: "Factoring" },
            { id: "c", text: "Ploughing back of profits" },
            { id: "d", text: "Public Deposit" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Factoring is a financial service where a firm assigns/sells its accounts receivable (book debts) to a specialist 'Factor' for instant cash advances and debt-collection management.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following sources are classified under Borrowed Funds (creating a repayment obligation and interest cost)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Debentures and Bonds" },
            { id: "b", text: "Public Deposits (6 months to 3 years)" },
            { id: "c", text: "Inter-Corporate Deposits (ICD) and Trade Credit" },
            { id: "d", text: "Retained Earnings" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Debentures, Public Deposits, ICDs, Trade Credit, and Bank/DFI Loans are Borrowed Funds. Retained Earnings represent internal Owner's Funds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Like debenture interest, fixed dividend paid to Preference Shareholders is a tax-deductible business expense that reduces the company's taxable profit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Only interest on borrowed funds (debentures, bank loans) is tax-deductible before computing taxable income. Preference and equity dividends are appropriations paid out of after-tax profits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "MSME and Business Entrepreneurship",
      description:
        "Ch. 8 — Revised MSME Act classification (Investment & Turnover), Role & Problems of MSMEs, Entrepreneurship & Startup India funding, and Intellectual Property Rights (Patents, Copyright, Trademark, GI).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Revised MSME Classification</h2>
        <p><strong>Micro, Small and Medium Enterprises (MSMEs)</strong> form the backbone of India's manufacturing, exports, and rural employment. Under the <strong>revised composite MSME criteria (effective 2020)</strong> under the MSMED Act 2006, manufacturing and service enterprises share unified limits based on <em>both</em> Investment in Plant &amp; Machinery/Equipment AND Annual Turnover:</p>

        <table>
          <thead>
            <tr>
              <th>Enterprise Category</th>
              <th>Investment in Plant &amp; Machinery / Equipment</th>
              <th>Annual Turnover Limit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Micro Enterprise</strong></td>
              <td>Not exceeding <strong>Rs. 1 Crore</strong></td>
              <td>Not exceeding <strong>Rs. 5 Crore</strong></td>
            </tr>
            <tr>
              <td><strong>Small Enterprise</strong></td>
              <td>Not exceeding <strong>Rs. 10 Crore</strong></td>
              <td>Not exceeding <strong>Rs. 50 Crore</strong></td>
            </tr>
            <tr>
              <td><strong>Medium Enterprise</strong></td>
              <td>Not exceeding <strong>Rs. 50 Crore</strong></td>
              <td>Not exceeding <strong>Rs. 250 Crore</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>2. Role of MSMEs &amp; Their Major Challenges</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why MSMEs Matter &amp; Key Bottlenecks</span>
          <ul>
            <li><strong>Socio-Economic Role:</strong> 2nd largest employer after agriculture; ~45% of India's exports; balanced regional development in rural/backward districts; low capital per job; promotes local artisanal &amp; entrepreneurial talent.</li>
            <li><strong>Key Problems:</strong> Inadequate collateral-free finance, outdated technology, delayed payments from large buyers, raw material shortages, and weak marketing reach (addressed by institutions like <strong>SIDBI, NSIC, DICs</strong>).</li>
          </ul>
        </div>

        <h2>3. Entrepreneurship, Startup India &amp; Intellectual Property Rights (IPR)</h2>
        <p><strong>Entrepreneurship</strong> is the systematic, purposeful, and creative process of identifying opportunities, bearing calculated risks, and organising resources to create value. Under <strong>Startup India</strong>, eligible startups obtain DPIIT recognition, tax exemptions, and access to funding avenues: <em>Bootstrapping</em> (self-funding), <em>Crowdfunding</em>, <em>Angel Investors</em>, <em>Venture Capital</em>, and <em>Bank/MUDRA Loans</em>.</p>

        <table>
          <thead>
            <tr>
              <th>IPR Type</th>
              <th>What It Protects</th>
              <th>Validity &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Patent</strong></td>
              <td>Novel, non-obvious, industrially useful technical <em>inventions</em> (product/process)</td>
              <td>20 years; e.g., new battery chemistry, pharma molecule</td>
            </tr>
            <tr>
              <td><strong>Copyright</strong></td>
              <td>Original literary, dramatic, musical, artistic works &amp; software code</td>
              <td>Author's lifetime + 60 years (India); e.g., textbooks, films, apps</td>
            </tr>
            <tr>
              <td><strong>Trademark</strong></td>
              <td>Distinctive brand name, logo, symbol, wordmark, or slogan</td>
              <td>10 years (renewable indefinitely); e.g., Nike Swoosh, Amul Girl</td>
            </tr>
            <tr>
              <td><strong>Geographical Indication (GI)</strong></td>
              <td>Products tied to specific geographical origin with unique quality/reputation</td>
              <td>10 years (renewable); e.g., Darjeeling Tea, Kanchipuram Silk, Nagpur Orange</td>
            </tr>
            <tr>
              <td><strong>Industrial Design &amp; Trade Secret</strong></td>
              <td>Aesthetic shape/pattern of a product vs confidential business formula/recipe</td>
              <td>Design: 10+5 yrs; Trade Secret: indefinite while secret (Coca-Cola formula)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Classifying an Enterprise Under Revised MSME Criteria</span>
          <p><strong>Problem:</strong> TechWeave Pvt. Ltd. invested Rs. 7 crore in automated looms and recorded an annual turnover of Rs. 42 crore. Classify it.</p>
          <p><strong>Solution:</strong> Investment (Rs. 7 cr &le; Rs. 10 cr) and Turnover (Rs. 42 cr &le; Rs. 50 cr) both fall within the <strong>Small Enterprise</strong> bracket! (Note: If <em>either</em> investment OR turnover crosses a tier's ceiling, the enterprise upgrades to the higher tier!)</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Identifying Startup Funding &amp; IPR</span>
          <p>Riya invents a solar water purifier (files a <strong>Patent</strong>), names her brand <em>"SuryaPure"</em> with a sun-drop logo (registers a <strong>Trademark</strong>), writes its user manual &amp; IoT code (protected by <strong>Copyright</strong>), and raises Rs. 25 lakh from a wealthy ex-founder in exchange for 10% equity (<strong>Angel Investment</strong>).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Composite Criteria Remember Trick:</strong> Investment limits: <strong>1 Cr – 10 Cr – 50 Cr</strong>; Turnover limits are exact <strong>5&times;</strong>: <strong>5 Cr – 50 Cr – 250 Cr</strong>!</li>
            <li><strong>Copyright vs Patent:</strong> Copyright protects <em>expression</em> (books/music/code); Patent protects the underlying functional <em>invention</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 8 Quick Revision — MSME Limits (1-10-50) & IPR Chart",
          description: "Quick reference for MSME composite thresholds, Startup funding modes, and 5 IPR types.",
          htmlContent: `
            <h2>MSME &amp; IPR Rapid Sheet</h2>
            <ul>
              <li><strong>MSME Ceilings (Inv / Turnover):</strong> Micro (&le;1 Cr / &le;5 Cr); Small (&le;10 Cr / &le;50 Cr); Medium (&le;50 Cr / &le;250 Cr).</li>
              <li><strong>Startup Funding Ladder:</strong> Bootstrapping &rarr; Crowdfunding &rarr; Angel Investors &rarr; Venture Capital.</li>
              <li><strong>IPR Quick Match:</strong> Invention = Patent; Logo = Trademark; Book/Code = Copyright; Regional heritage = GI; Confidential recipe = Trade Secret.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which form of Intellectual Property protects a brand's distinctive logo, wordmark, or slogan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Patent" },
            { id: "b", text: "Trademark" },
            { id: "c", text: "Geographical Indication" },
            { id: "d", text: "Trade Secret" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Trademark distinguishes a business's goods/services via logos, names, or symbols; Patents protect technical inventions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the revised composite MSME classification in India, an enterprise with Plant & Machinery investment of Rs. 8 crore and Annual Turnover of Rs. 35 crore is classified as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Micro Enterprise" },
            { id: "b", text: "Small Enterprise" },
            { id: "c", text: "Medium Enterprise" },
            { id: "d", text: "Large Corporate Enterprise" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Small Enterprise limits are Investment up to Rs. 10 crore and Turnover up to Rs. 50 crore.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which are major roles played by MSMEs in India's economy?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Large-scale employment generation at low capital cost" },
            { id: "b", text: "Balanced regional development in rural and backward areas" },
            { id: "c", text: "Mobilization of local entrepreneurial skills and resources" },
            { id: "d", text: "Eliminating all large industries" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "MSMEs complement large enterprises by generating jobs, rural growth, and exports (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Darjeeling Tea and Kanchipuram Silk are protected under Geographical Indications (GI).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. GIs identify agricultural, natural, or manufactured goods originating from a specific region with unique reputation/qualities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under the revised 2020 MSME definition, manufacturing and service enterprises have completely different investment ceilings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The 2020 revision eliminated the distinction between manufacturing and service MSMEs, introducing unified composite investment and turnover limits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: 'CraftTech Packaging' invested Rs. 4 crore in machinery (within the Small limit of Rs. 10 crore) but achieved an Annual Turnover of Rs. 85 crore. Under India's revised composite MSME criteria (Micro <=1/5 Cr, Small <=10/50 Cr, Medium <=50/250 Cr), how is 'CraftTech Packaging' classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Small Enterprise, because investment is below Rs. 10 crore" },
            { id: "b", text: "Medium Enterprise, because crossing either ceiling (Turnover > Rs. 50 crore) upgrades the enterprise to the next tier" },
            { id: "c", text: "Micro Enterprise" },
            { id: "d", text: "Large Non-MSME Enterprise, because turnover exceeds Rs. 50 crore" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Under the composite MSME definition, BOTH investment AND turnover must remain within a category's ceiling. Since Turnover Rs. 85 crore crosses the Small ceiling (Rs. 50 crore) while staying within Medium limits (Inv <=50 Cr, Turnover <=250 Cr), the firm upgrades to Medium Enterprise.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "An engineer writes custom Python firmware for a smart meter and simultaneously invents a novel zero-loss mechanical valve. Which respective IPR protections apply to the software code and the mechanical valve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Patent for software code; Trademark for the valve" },
            { id: "b", text: "Copyright (author's life + 60 years) for the software code; Patent (20 years) for the mechanical valve" },
            { id: "c", text: "Geographical Indication for both" },
            { id: "d", text: "Trade Secret for the code; Copyright for the valve" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In India, literary, artistic works, and original software code are protected by Copyright (lifetime + 60 years), whereas novel, industrially useful technical inventions are protected by Patents (20 years).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A young tech startup uses founders' personal savings initially, then raises Rs. 30 lakh seed money from an affluent retired entrepreneur for early equity, and later secures Rs. 25 crore from an institutional fund for nationwide scaling. What is the correct sequence of funding used?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Venture Capital -> Angel Investment -> Bootstrapping" },
            { id: "b", text: "Bootstrapping -> Angel Investment -> Venture Capital" },
            { id: "c", text: "Crowdfunding -> Trade Credit -> Public Deposits" },
            { id: "d", text: "Angel Investment -> Bootstrapping -> Debenture Issue" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Self-funding from personal savings is Bootstrapping; wealthy individuals providing early seed capital and mentorship are Angel Investors; institutional funds investing large growth capital are Venture Capitalists.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which challenges hinder the growth of MSMEs in India, and which institutions address them?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Lack of adequate collateral-free credit and delayed payments from large buyers" },
            { id: "b", text: "Outdated machinery/technology and weak marketing networks" },
            { id: "c", text: "Support institutions include SIDBI (finance), NSIC (machinery/marketing), and District Industries Centres (DICs)" },
            { id: "d", text: "Legal prohibition barring MSMEs from exporting goods outside India" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Credit shortages, delayed receivables, outdated technology, and weak marketing are major MSME hurdles supported by SIDBI, NSIC, and DICs. MSMEs actually contribute roughly 45% of India's exports (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Unlike a Patent that expires after 20 years and requires public disclosure of the invention, a Trade Secret (like a confidential beverage recipe) can remain protected indefinitely as long as it is kept secret.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. A Patent grants a 20-year statutory monopoly in return for public disclosure, whereas a Trade Secret remains protected indefinitely so long as confidentiality is preserved.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Internal Trade",
      description:
        "Ch. 9 — Wholesale vs Retail trade, Itinerant vs Fixed Shop Retailers (Departmental Stores, Chain Stores, Mail Order, Vending Machines), Chambers of Commerce, and GST.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Wholesale vs Retail Trade</h2>
        <p><strong>Internal Trade</strong> refers to buying and selling goods and services within the geographical boundaries of a country, settled in domestic currency. <strong>Wholesalers</strong> buy in bulk from manufacturers and sell in smaller lots to retailers (removing bulk-breaking, storage, and risk burdens for producers), while <strong>Retailers</strong> sell directly to final consumers.</p>

        <h2>2. Retail Formats: Itinerant vs Fixed Shop Retailers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Itinerant Retailers (No Fixed Premises) &amp; Small Fixed Shops</span>
          <ul>
            <li><strong>Itinerant Retailers:</strong> <em>Hawkers &amp; Pedlars</em> (door-to-door low-value daily items), <em>Market Traders</em> (weekly haats/bazaars), <em>Street Traders</em> (pavement stalls near stations/offices), and <em>Cheap Jacks</em> (temporary rented shops shifting with demand).</li>
            <li><strong>Fixed Shop Small Retailers:</strong> General Stores, Speciality Shops (only shoes or kids' wear), Street Stall Holders, Second-hand Goods Shops.</li>
          </ul>
        </div>

        <h3>Departmental Stores vs Chain Stores (Multiple Shops)</h3>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Departmental Store</th>
              <th>Chain Stores (Multiple Shops)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Location &amp; Appearance</td>
              <td>Single huge building in central city; attracts wide shoppers</td>
              <td>Identical decorated branches spread across residential localities (e.g., Bata, McDonald's)</td>
            </tr>
            <tr>
              <td>Product Range</td>
              <td>Vast variety ("pin to plane") across specialised departments</td>
              <td>Limited line of standardised, branded goods</td>
            </tr>
            <tr>
              <td>Pricing &amp; Credit</td>
              <td>Prices may vary; offers credit, home delivery &amp; restaurant/lounge</td>
              <td>Uniform fixed price across all branches; strictly <strong>cash-only sales</strong> (no bad debts!)</td>
            </tr>
            <tr>
              <td>Risk &amp; Flexibility</td>
              <td>High operating overhead; loss in one store hits whole business</td>
              <td>Risk spread across branches; unprofitable branch can be closed/shifted</td>
            </tr>
          </tbody>
        </table>
        <p>Other modern formats include <strong>Mail Order Houses</strong> (VPP/courier delivery—unsuitable for perishable or bulky goods), <strong>Consumer Cooperative Stores</strong>, and <strong>Automatic Vending Machines</strong> (24&times;7 standardised snacks/tickets).</p>

        <h2>3. Goods and Services Tax (GST) &amp; Chambers of Commerce</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How GST Eliminates Cascading Tax ("Tax on Tax")</span>
          <p><strong>Problem:</strong> Manufacturer sells goods for Rs. 1,00,000 + 18% GST (= Rs. 18,000) to Wholesaler. Wholesaler adds Rs. 20,000 margin and sells for Rs. 1,20,000 + 18% GST (= Rs. 21,600) to Retailer. How much net GST does Wholesaler pay to the government?</p>
          <p><strong>Solution:</strong> Output GST collected = Rs. 21,600. Less Input Tax Credit (ITC) already paid to manufacturer = Rs. 18,000. Net GST payable by Wholesaler = <span class="note-formula">21,600 &minus; 18,000 = Rs. 3,600</span> (exactly 18% of his Rs. 20,000 value addition!). Intra-state = <strong>CGST + SGST</strong>; Inter-state = <strong>IGST</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Role of Chambers of Commerce (FICCI, CII, ASSOCHAM)</span>
          <p>Voluntary associations promoting internal trade via inter-state transport coordination, octroi/GST simplification, harmonising weights &amp; measures, issuing Certificates of Origin, and resolving trade disputes.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Destination Principle:</strong> Under GST, tax revenue accrues to the <strong>consuming state</strong> (destination), NOT the manufacturing state!</li>
            <li><strong>Retailer vs Wholesaler Credit:</strong> Retailers often grant informal credit to regular household consumers, whereas Chain Stores strictly operate on cash basis.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 9 Quick Revision — Retail Formats & GST Credit Card",
          description: "Quick comparison of Itinerant vs Fixed Shop formats and GST ITC mechanism.",
          htmlContent: `
            <h2>Internal Trade Rapid Sheet</h2>
            <ul>
              <li><strong>Itinerant Types:</strong> Hawkers/Pedlars, Market Traders (weekly), Street Traders, Cheap Jacks.</li>
              <li><strong>Departmental Store:</strong> All-under-one-roof variety + luxury services + credit.</li>
              <li><strong>Chain Store:</strong> Standardised goods + identical look + uniform price + cash only.</li>
              <li><strong>GST:</strong> Destination-based; ITC removes cascading tax; slabs (0%, 5%, 12%, 18%, 28%).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which type of large-scale retailer operates identically decorated branches across multiple localities, selling standardized goods strictly on cash basis at uniform prices?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Departmental Store" },
            { id: "b", text: "Chain Store (Multiple Shop)" },
            { id: "c", text: "General Store" },
            { id: "d", text: "Pedlar" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Chain stores (like Bata) maintain centralized purchasing, uniform store appearance, cash sales, and identical pricing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A wholesaler buys goods for Rs. 50,000 + 12% GST (Rs. 6,000) and sells them to a retailer for Rs. 70,000 + 12% GST (Rs. 8,400). How much net GST must the wholesaler remit to the government?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 8,400" },
            { id: "b", text: "Rs. 6,000" },
            { id: "c", text: "Rs. 2,400" },
            { id: "d", text: "Rs. 14,400" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Net GST = Output GST (8,400) - Input Tax Credit (6,000) = Rs. 2,400 (which equals 12% on the Rs. 20,000 value added).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements accurately describe Goods and Services Tax (GST) in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is a destination-based consumption tax" },
            { id: "b", text: "Inter-state supplies attract IGST" },
            { id: "c", text: "Intra-state supplies attract equal CGST and SGST" },
            { id: "d", text: "It eliminates input tax credit completely" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "GST provides seamless Input Tax Credit (ITC) across supply stages to remove cascading tax-on-tax (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A wholesaler provides a vital link between manufacturers and retailers by breaking bulk and holding inventory.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Wholesalers buy in large lots from producers and sell in smaller lots to retailers, bearing storage and credit risks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Mail Order Houses are ideal for selling fresh vegetables, heavy furniture, and goods requiring physical trial before buying.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Mail order selling suits standardized, lightweight, non-perishable, graded goods that do not need demonstration or personal inspection.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Manufacturer sells goods to Wholesaler for Rs. 2,00,000 + 18% GST. Wholesaler adds a profit margin of Rs. 50,000 and sells to Retailer charging 18% GST. Retailer sells to Final Consumer for Rs. 3,00,000 + 18% GST. How much net GST does the RETAILER remit to the government?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 54,000" },
            { id: "b", text: "Rs. 9,000" },
            { id: "c", text: "Rs. 45,000" },
            { id: "d", text: "Rs. 36,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Wholesaler sells to Retailer for Rs. 2,50,000; Input Tax Credit (ITC) paid by Retailer = 18% of 2,50,000 = Rs. 45,000. Retailer's Output GST collected from Consumer = 18% of 3,00,000 = Rs. 54,000. Net GST remitted by Retailer = Output GST (54,000) - ITC (45,000) = Rs. 9,000 (18% of Retailer's Rs. 50,000 value addition).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which type of itinerant retailer hires a small temporary shop in a residential locality and shifts location whenever business prospects change?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Market Traders" },
            { id: "b", text: "Cheap Jacks" },
            { id: "c", text: "Departmental Stores" },
            { id: "d", text: "Vending Machine Operators" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Cheap Jacks are petty retailers operating temporary rented shops in a locality and shifting sites as demand changes; Market Traders sell at scheduled weekly haats/markets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do Departmental Stores differ fundamentally from Chain Stores (Multiple Shops) in risk and customer credit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Departmental Stores sell strictly for cash across scattered branches, whereas Chain Stores occupy one central luxury building" },
            { id: "b", text: "Departmental Stores are centrally located with high overheads and often extend credit/home delivery, whereas Chain Stores spread risk across decentralised cash-only branches" },
            { id: "c", text: "Both formats offer unlimited credit and carry identical product lines" },
            { id: "d", text: "Chain Stores offer 'pin to plane' luxury restaurants while Departmental Stores carry one narrow brand" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Departmental stores consolidate diverse departments under one central roof with high operating costs and customer credit/delivery amenities, whereas Chain stores spread risk across uniform cash-only branches selling standardised lines.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which functions are performed by Chambers of Commerce and Industry (such as FICCI, CII, ASSOCHAM) to promote internal trade?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Coordinating inter-state movement of goods and advocating streamlined tax/GST policies" },
            { id: "b", text: "Harmonising weights, measures, and commercial standards" },
            { id: "c", text: "Issuing Certificates of Origin and arbitrating commercial disputes" },
            { id: "d", text: "Fixing mandatory retail MRP for every private grocery shop" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Chambers of Commerce facilitate internal trade through inter-state transport coordination, policy advocacy, weights/standards harmonisation, Certificates of Origin, and arbitration. They do not fix retail prices (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under India's GST regime, tax revenue from an inter-state supply accrues to the originating manufacturing state rather than the consuming destination state.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. GST is a destination-based consumption tax, meaning the state share of IGST revenue accrues to the consuming (destination) state rather than the producing state.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "International Business",
      description:
        "Ch. 10 — Domestic vs International trade, Modes of entry (Exporting, Contract Manufacturing, Licensing/Franchising, Joint Ventures, WOS), Export-Import Procedures & Documents (Mate's Receipt, Bill of Lading, L/C, Bill of Entry), and WTO.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Domestic vs International Business</h2>
        <p><strong>International Business</strong> encompasses cross-border movement of goods, services, capital, technology, and IP. Compared to domestic trade, it faces higher complexity due to different currencies, customs tariffs, legal systems, political risks, and longer transit distances—yet enables nations to earn foreign exchange, optimize comparative resources, and accelerate growth.</p>

        <h2>2. Five Modes of Entry into International Markets</h2>
        <table>
          <thead>
            <tr>
              <th>Entry Mode</th>
              <th>Mechanism</th>
              <th>Risk &amp; Control Level</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Exporting &amp; Importing</td>
              <td>Direct or indirect (via merchant exporters) cross-border sale/purchase</td>
              <td>Lowest investment &amp; lowest risk</td>
            </tr>
            <tr>
              <td>Contract Manufacturing (Outsourcing)</td>
              <td>Hiring local host factories to produce components/goods to strict specs (e.g., Apple–Foxconn)</td>
              <td>Low capital investment; zero local plant cost</td>
            </tr>
            <tr>
              <td>Licensing &amp; Franchising</td>
              <td>Granting IP/patent rights (Licensing—goods) or brand &amp; operating system (Franchising—services like Domino's) for royalty</td>
              <td>Fast global expansion; risk of licensee becoming competitor</td>
            </tr>
            <tr>
              <td>Joint Ventures (JV)</td>
              <td>Co-owning a firm with a local partner abroad</td>
              <td>Shared capital, shared risk &amp; local market knowledge</td>
            </tr>
            <tr>
              <td>Wholly Owned Subsidiaries (WOS)</td>
              <td>100% equity ownership via Greenfield plant or Acquisition</td>
              <td>Highest investment &amp; highest control (full profit retention)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Export &amp; Import Procedures and Key Documents</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Export Sequence &amp; Essential Trade Documents</span>
          <ol>
            <li><strong>Enquiry &rarr; Proforma Invoice &rarr; Receipt of Order (Indent)</strong>.</li>
            <li><strong>Importer's Credit Check &amp; Letter of Credit (L/C):</strong> Exporter obtains an L/C issued by the importer's bank guaranteeing payment upon matching shipping documents.</li>
            <li><strong>IEC Number &amp; Pre-Shipment Finance:</strong> Register with DGFT for 10-digit <strong>IEC</strong> and RCMC; avail packing credit from bank.</li>
            <li><strong>Excise/GST &amp; Preshipment Inspection (EIA) &amp; Certificate of Origin:</strong> Certifies country of manufacture for tariff concessions.</li>
            <li><strong>Customs Clearance &amp; Loading:</strong> Submit <strong>Shipping Bill</strong> to customs &rarr; Receive Carting Order &rarr; Ship's commanding officer issues <strong>Mate's Receipt</strong> upon loading &rarr; Surrender Mate's Receipt to shipping company to obtain <strong>Bill of Lading</strong> (or <em>Airway Bill</em> for air freight)—which is both receipt AND negotiable <em>document of title</em>!</li>
            <li><strong>Securing Payment:</strong> Send documents through bank (D/P = Documents against Payment; D/A = Documents against Acceptance) and collect Bill of Exchange proceeds.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Import Procedure &amp; Bill of Entry</span>
          <p>To import machinery, an Indian firm obtains an <strong>IEC</strong>, arranges foreign exchange (RBI/authorised dealer), places an <strong>Indent</strong>, opens an <strong>L/C</strong>, receives Advice Note, and files the <strong>Bill of Entry</strong> (in triplicate) with Customs alongside Bill of Lading, Commercial Invoice, and Packing List to pay import duty and clear cargo from port!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">World Trade Organization (WTO — Est. Jan 1, 1995)</span>
          <p>Replaced GATT (1948); headquartered in Geneva. Objectives: reduce tariff &amp; non-tariff barriers, enforce rule-based multilateral trade, resolve trade disputes, and cover Goods (GATT), Services (<strong>GATS</strong>), and IP (<strong>TRIPS</strong>). India is a founding member.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Document Confusion</span>
          <ul>
            <li><strong>Shipping Bill vs Bill of Entry:</strong> <strong>Shipping Bill</strong> is filed by the <em>Exporter</em>; <strong>Bill of Entry</strong> is filed by the <em>Importer</em>!</li>
            <li><strong>Mate's Receipt vs Bill of Lading:</strong> Mate's Receipt is issued by the ship's captain/mate (NOT a document of title); <strong>Bill of Lading</strong> is issued by the shipping company in exchange for Mate's Receipt and IS a transferable document of title!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 10 Quick Revision — Export-Import Documents & WTO Card",
          description: "Quick match table for L/C, Indent, Shipping Bill, Mate's Receipt, Bill of Lading, and Bill of Entry.",
          htmlContent: `
            <h2>International Business Rapid Sheet</h2>
            <ul>
              <li><strong>Indent:</strong> Order placed by importer to exporter specifying goods, price, packing.</li>
              <li><strong>Letter of Credit (L/C):</strong> Importer's bank guarantee of payment to exporter.</li>
              <li><strong>Shipping Bill:</strong> Exporter's customs clearance document. <strong>Bill of Entry:</strong> Importer's customs clearance document.</li>
              <li><strong>Mate's Receipt &rarr; Bill of Lading:</strong> Loading receipt &rarr; Official Document of Title.</li>
              <li><strong>WTO (1995):</strong> Replaced GATT; covers Goods, GATS (Services), TRIPS (IP).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which document is issued by the shipping company in exchange for the Mate's Receipt and serves as a negotiable document of title to the exported goods?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bill of Entry" },
            { id: "b", text: "Bill of Lading" },
            { id: "c", text: "Indent" },
            { id: "d", text: "Shipping Bill" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After loading cargo, the ship's captain/mate issues a Mate's Receipt, which the exporter surrenders to the shipping company to obtain the Bill of Lading.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which customs clearance document must be filed by an IMPORTER at the port to assess import duty and obtain delivery of foreign cargo?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shipping Bill" },
            { id: "b", text: "Bill of Entry" },
            { id: "c", text: "Mate's Receipt" },
            { id: "d", text: "Certificate of Origin" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bill of Entry is filed by the importer for customs clearance of imported goods, whereas Shipping Bill is filed by the exporter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which are valid modes of entering international business?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Exporting and Importing" },
            { id: "b", text: "Contract Manufacturing (Outsourcing)" },
            { id: "c", text: "Licensing and Franchising" },
            { id: "d", text: "Joint Ventures and Wholly Owned Subsidiaries" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 4,
          negativeMarks: 0.5,
          explanation:
            "All four represent progressively deeper commitments of international market entry.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A Letter of Credit is issued by the importer's bank to guarantee payment to the exporter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. It protects the exporter against non-payment risk in foreign trade.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The World Trade Organization (WTO) was established in 1995 as the successor to GATT and covers trade in goods, services (GATS), and intellectual property (TRIPS).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. WTO began operations on 1 January 1995 following the Uruguay Round, replacing GATT with a broader multilateral mandate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: 'BrewMaster Coffee' grants an overseas partner the right to use its brand trademark, store layout, secret recipes, and operating manual in exchange for an upfront fee and ongoing royalty, whereas 'TechChip' hires a Malaysian factory strictly to assemble circuit boards under TechChip's blueprints. Identify the two entry modes.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wholly Owned Subsidiary and Exporting" },
            { id: "b", text: "Franchising and Contract Manufacturing (Outsourcing)" },
            { id: "c", text: "Joint Venture and Licensing" },
            { id: "d", text: "Licensing and Import Substitution" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Granting a complete service/business format, brand, and SOPs against royalties is Franchising, whereas contracting a host-country manufacturer to produce components or goods to strict designs is Contract Manufacturing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Arrange the following export clearance steps in exact chronological order from customs submission to obtaining the negotiable title document:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mate's Receipt -> Shipping Bill -> Carting Order -> Bill of Lading" },
            { id: "b", text: "Shipping Bill -> Carting Order -> Mate's Receipt -> Bill of Lading" },
            { id: "c", text: "Bill of Lading -> Carting Order -> Shipping Bill -> Mate's Receipt" },
            { id: "d", text: "Bill of Entry -> Mate's Receipt -> Shipping Bill -> Letter of Credit" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "First, the exporter files the Shipping Bill with Customs; second, obtains a Carting Order from the port trust to load cargo into the dock shed; third, the ship's commanding officer issues a Mate's Receipt upon loading; fourth, surrendering Mate's Receipt to the shipping company yields the Bill of Lading.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which mandatory 10-digit code must every Indian exporter and importer obtain from the Directorate General of Foreign Trade (DGFT) before engaging in cross-border trade?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GSTIN" },
            { id: "b", text: "IEC (Importer-Exporter Code)" },
            { id: "c", text: "CIN (Corporate Identity Number)" },
            { id: "d", text: "IFSC Code" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 10-digit Importer-Exporter Code (IEC) issued by DGFT is mandatory for all customs clearances and foreign exchange remittances in Indian export-import trade.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe key export-import trade documents?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Certificate of Origin certifies the country of manufacture to claim preferential tariff concessions" },
            { id: "b", text: "Shipping Bill is the main customs clearance document filed by the EXPORTER" },
            { id: "c", text: "Under Documents against Acceptance (D/A), the importer obtains shipping documents upon accepting a usance Bill of Exchange" },
            { id: "d", text: "Mate's Receipt serves as the final negotiable document of title transferred to the importer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Certificate of Origin enables tariff concessions, Shipping Bill is filed by the exporter, and D/A releases documents upon bill acceptance. Mate's Receipt is only an interim loading receipt—the Bill of Lading is the negotiable document of title (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Establishing a Wholly Owned Subsidiary (WOS) abroad involves the lowest capital investment and lowest political risk among all international market entry modes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Exporting requires the lowest capital investment and risk, whereas a Wholly Owned Subsidiary (100% equity via Greenfield plant or acquisition) entails the highest capital commitment and risk in exchange for full control and 100% profits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS11_ECONOMICS: SeedSubjectSpec = {
  name: "Economics",
  description:
    "NCERT Class 11 Economics — Complete dual-part mastery of Statistics for Economics (Data Collection, Central Tendency, Dispersion, Correlation, Index Numbers) and Introductory Microeconomics (PPC, Consumer Equilibrium, Demand & Elasticity, Production, Cost, Revenue, Producer Equilibrium, and Market Price Determination).",
  books: [
    {
      title: "Class 11 Economics — Statistics & Microeconomics Formula & Graph Compendium",
      author: "EduPulse Economics Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering statistical formulas (Mean, Median, Mode, Karl Pearson r, Spearman rho, Laspeyres/Paasche Index) and microeconomic curves (PPC, IC/Budget Line, Elasticity, TP/MP/AP, TC/AC/MC, MR=MC equilibrium).",
      fileName: "class11-economics-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Statistics for Economics (Ch. 1 - 6)",
          lines: [
            "1-2. Data Collection & Organisation: Primary vs Secondary; Census vs Sample; Inclusive vs Exclusive series; Ogive & Histogram.",
            "3. Central Tendency: Mean x_bar = sum(f x)/N; Median = L + [(N/2 - cf)/f]*h; Mode = L + [(f1-f0)/(2f1-f0-f2)]*h; Empirical: Mode = 3 Median - 2 Mean.",
            "4. Dispersion: Range = L - S; QD = (Q3 - Q1)/2; SD sigma = sqrt(sum f d^2 / N - (sum f d / N)^2); CV = (sigma / x_bar)*100.",
            "5. Correlation: Karl Pearson r = sum(x y)/sqrt(sum x^2 * sum y^2) (-1 <= r <= +1); Spearman r_s = 1 - 6 sum(D^2) / [n(n^2 - 1)].",
            "6. Index Numbers: Laspeyres P01 = [sum(p1 q0)/sum(p0 q0)]*100; Paasche P01 = [sum(p1 q1)/sum(p0 q1)]*100; Fisher = sqrt(L * P).",
          ],
        },
        {
          heading: "Part B: Introductory Microeconomics (Ch. 7 - 12)",
          lines: [
            "7. PPC: Concave to origin due to increasing Marginal Opportunity Cost (MOC = Loss/Gain). Shifts right on tech upgrade or resource growth.",
            "8. Consumer Equilibrium & Demand: Cardinal (MU_x/P_x = MU_y/P_y = MU_m); Ordinal (MRS_xy = P_x/P_y + Budget M = Px X + Py Y). Ed = -(dQ/dP)*(P/Q).",
            "9. Production: Law of Variable Proportions — Phase I (TP convex, MP rises), Phase II (TP rises at diminishing rate, MP>0 falls, rational stage!), Phase III (TP falls, MP<0).",
            "10. Cost & Revenue: TC = TFC + TVC; AC = AFC + AVC; MC = dTC/dQ = dTVC/dQ (cuts AVC & AC at their minimum points). Perfect Comp: AR = MR = P.",
            "11-12. Producer Equilibrium (MR = MC & MC rising) & Market Equilibrium (Qd = Qs; Price ceiling vs Price floor).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Economics — Part A: Statistics for Economics Unit Exam",
      description:
        "Exam covering Statistics Introduction, Data Collection/Presentation, Central Tendency, Dispersion, Correlation, and Index Numbers (Chapters 1 to 6).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Introduction to Statistics and Economics",
        "Collection, Organisation and Presentation of Data",
        "Measures of Central Tendency",
        "Measures of Dispersion",
        "Correlation",
        "Index Numbers",
      ],
    },
    {
      title: "Class 11 Economics — Part B: Introductory Microeconomics Unit Exam",
      description:
        "Exam covering PPC, Consumer Equilibrium & Demand, Production Function, Cost & Revenue, Producer Equilibrium, and Market Price Determination (Chapters 7 to 12).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Introduction to Microeconomics and PPC",
        "Consumer's Equilibrium and Demand",
        "Production Function and Returns to a Factor",
        "Concepts of Cost and Revenue",
        "Producer's Equilibrium",
        "Forms of Market and Price Determination",
      ],
    },
  ],
  chapters: [
    {
      title: "Introduction to Statistics and Economics",
      description:
        "Part A, Ch. 1 — Scarcity as the root of economic problems (Smith, Marshall, Robbins), Consumption/Production/Distribution, Statistics in Plural vs Singular sense, Functions & Limitations.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Economic Problem of Scarcity</h2>
        <p>Human wants are unlimited, while the resources (land, labour, capital, entrepreneurship) to satisfy them are scarce and possess <strong>alternative uses</strong>. This tension creates the universal problem of <strong>choice</strong>. Economics studies three core activities: <strong>Consumption</strong> (using goods to satisfy wants), <strong>Production</strong> (transforming inputs into output), and <strong>Distribution</strong> (sharing national income as rent, wages, interest, and profit).</p>

        <h2>2. Classical Definitions &amp; Dual Meaning of Statistics</h2>
        <table>
          <thead>
            <tr>
              <th>Economist</th>
              <th>Core Emphasis</th>
              <th>Famous Work</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Adam Smith (1776)</td>
              <td>Wealth Definition (<em>Wealth of Nations</em>)</td>
              <td>Enquiry into nature &amp; causes of wealth</td>
            </tr>
            <tr>
              <td>Alfred Marshall (1890)</td>
              <td>Material Welfare Definition</td>
              <td><em>Principles of Economics</em></td>
            </tr>
            <tr>
              <td>Lionel Robbins (1932)</td>
              <td><strong>Scarcity &amp; Choice</strong> (most widely accepted)</td>
              <td><em>Nature and Significance of Economic Science</em></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Statistics: Plural Sense (Data) vs Singular Sense (Methods)</span>
          <ul>
            <li><strong>Plural Sense (Numerical Facts):</strong> Statistics are <em>aggregates of facts</em>, numerically expressed, affected by a multiplicity of causes, collected systematically for a predetermined purpose, and placed in relation to each other (Bowley / Horace Secrist).</li>
            <li><strong>Singular Sense (Statistical Methods):</strong> Five sequential stages — <strong>C-O-P-A-I</strong>: <em>Collection, Organisation, Presentation, Analysis, and Interpretation</em> of numerical data!</li>
          </ul>
        </div>

        <h2>3. Functions, Importance &amp; Limitations of Statistics</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why a Single Figure Is Not "Statistics"</span>
          <p><strong>Statement:</strong> "Ram is 175 cm tall" or "Today's milk price is Rs. 60/litre" — are these Statistics?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> Single, isolated figures cannot be compared or analysed for trends. However, "Average height of Class 11 boys is 172 cm vs Class 11 girls is 161 cm" IS Statistics because it is an aggregate, comparable fact!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Role in Policy &amp; Business</span>
          <p>Governments use CPI inflation, GDP growth, and NSSO unemployment statistics to frame RBI repo rates and budgets; businesses use demand-forecasting and quality-control statistics to cut inventory waste.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Distrust of Statistics</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Limitations &amp; "Lies, Damned Lies, and Statistics"</span>
          <ul>
            <li><strong>Only Quantitative:</strong> Qualitative traits (honesty, beauty, intelligence) cannot be studied directly unless converted to numerical scores.</li>
            <li><strong>No Individual Study:</strong> Focuses on aggregates, masking individual extremes (e.g., high average income can hide deep inequality).</li>
            <li><strong>True Only on Average:</strong> Statistical laws lack the universal exactness of physics; improper sampling or biased framing breeds distrust.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 1 Quick Revision — COPAI Stages & Statistics Characteristics",
          description: "Quick reference for Plural vs Singular Statistics, Economic activities, and Limitations.",
          htmlContent: `
            <h2>Intro to Statistics Rapid Sheet</h2>
            <ul>
              <li><strong>5 Stages (Singular):</strong> Collection &rarr; Organisation &rarr; Presentation &rarr; Analysis &rarr; Interpretation (COPAI).</li>
              <li><strong>Robbins' Definition:</strong> Unlimited ends + Scarce means + Alternative uses = Choice.</li>
              <li><strong>3 Core Activities:</strong> Consumption, Production, Distribution.</li>
              <li><strong>Key Limitation:</strong> Ignores individuals &amp; unquantified qualitative traits; true only on average.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who defined Economics as the science that studies human behaviour as a relationship between ends and scarce means which have alternative uses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Adam Smith" },
            { id: "b", text: "Alfred Marshall" },
            { id: "c", text: "Lionel Robbins" },
            { id: "d", text: "Paul Samuelson" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lionel Robbins (1932) gave the classic scarcity-choice definition of Economics.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is the correct sequence of five stages under the SINGULAR sense of Statistics?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Analysis -> Collection -> Presentation -> Organisation -> Interpretation" },
            { id: "b", text: "Collection -> Organisation -> Presentation -> Analysis -> Interpretation" },
            { id: "c", text: "Presentation -> Organisation -> Collection -> Interpretation -> Analysis" },
            { id: "d", text: "Collection -> Presentation -> Analysis -> Organisation -> Interpretation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "COPAI: Collection, Organisation, Presentation, Analysis, and Interpretation of numerical data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements describe genuine limitations of Statistics?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It does not study individual isolated items" },
            { id: "b", text: "It cannot directly study qualitative attributes like honesty or intelligence without quantification" },
            { id: "c", text: "Its results are true only on an average" },
            { id: "d", text: "It can never be used to formulate economic policy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statistics is indispensable for economic policy formulation (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the singular sense, 'Statistics' refers to systematic methods of collecting, presenting, and analyzing numerical data.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Plural = numerical facts/data; Singular = statistical methodology.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A single isolated numerical fact such as 'Rohan scored 92 marks in Economics' qualifies as Statistics in the plural sense.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Statistics must be an aggregate of comparable facts, not an isolated single observation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Collection, Organisation and Presentation of Data",
      description:
        "Part A, Ch. 2 — Primary vs Secondary data (NSSO/Census), Census vs Sampling methods, Frequency distributions (inclusive vs exclusive), Histogram, Frequency Polygon, Pie Chart, and Ogives.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Collection of Data</h2>
        <p>Statistical enquiry begins with gathering data. <strong>Primary Data</strong> are collected first-hand by the investigator for a specific purpose (via <em>Direct Personal Investigation</em>, <em>Indirect Oral Investigation</em>, <em>Mailed Questionnaire</em>, <em>Telephone Interview</em>, or <em>Schedules through Enumerators</em>). <strong>Secondary Data</strong> are already collected and published by agencies such as the <strong>Census of India</strong> (decennial), <strong>NSSO / NSO</strong>, RBI Bulletins, and Economic Survey.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Census vs Sample Survey &amp; Errors</span>
          <ul>
            <li><strong>Census Method:</strong> Every unit of the population is surveyed (high accuracy &amp; cost; best for heterogeneous, small populations or national Census).</li>
            <li><strong>Sample Method:</strong> Representative subset studied (economical &amp; fast; Random Sampling like Lottery/Random Tables vs Non-Random Convenience/Quota sampling).</li>
            <li><strong>Sampling vs Non-Sampling Errors:</strong> Sampling error decreases as sample size grows; <strong>Non-sampling errors</strong> (recording mistakes, respondent bias, non-response) occur even in a 100% Census and are harder to eliminate!</li>
          </ul>
        </div>

        <h2>2. Organisation of Data: Frequency Distributions</h2>
        <p>Raw data are grouped into <strong>Discrete</strong> (exact values) or <strong>Continuous</strong> (class intervals) frequency series:</p>
        <ul>
          <li><strong>Exclusive Series (e.g., 10–20, 20–30):</strong> Upper limit is excluded from that class and counted in the next class (20 enters 20–30!).</li>
          <li><strong>Inclusive Series (e.g., 10–19, 20–29):</strong> Both limits are included. To compute Median/Mode or draw Histograms, convert to Exclusive using correction factor <span class="note-formula">d / 2 = (20 &minus; 19) / 2 = 0.5</span> &rarr; <strong>9.5–19.5, 19.5–29.5</strong>!</li>
        </ul>

        <h2>3. Tabular, Diagrammatic &amp; Graphic Presentation</h2>
        <table>
          <thead>
            <tr>
              <th>Visual Tool</th>
              <th>Best Used For</th>
              <th>Key Construction Rule / Estimate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pie Diagram</td>
              <td>Component shares of a whole</td>
              <td>Central Angle = <span class="note-formula">(Component / Total) &times; 360&deg;</span></td>
            </tr>
            <tr>
              <td>Histogram</td>
              <td>Continuous frequency distribution</td>
              <td>Adjacent bars; if class widths differ, adjust height using <strong>Frequency Density = Frequency / Class Width</strong>; locates <strong>Mode</strong>!</td>
            </tr>
            <tr>
              <td>Frequency Polygon</td>
              <td>Comparing two distributions on one graph</td>
              <td>Join mid-points of class intervals (must close ends on X-axis!)</td>
            </tr>
            <tr>
              <td>Ogive (Cumulative Freq. Curve)</td>
              <td>Cumulative totals (&lt; or &gt; limits)</td>
              <td>Plot Less-than vs Upper limits &amp; More-than vs Lower limits; intersection gives <strong>Median</strong>!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Pie Chart Angle Calculation</span>
          <p><strong>Problem:</strong> A family spends monthly income of Rs. 36,000 as: Food Rs. 15,000, Rent Rs. 9,000, Education Rs. 6,000, Savings Rs. 6,000. Find central angles.</p>
          <p><strong>Solution:</strong> Factor = <span class="note-formula">360&deg; / 36,000 = 0.01&deg; per rupee</span>. Food = <span class="note-formula">150&deg;</span>, Rent = <span class="note-formula">90&deg;</span>, Education = <span class="note-formula">60&deg;</span>, Savings = <span class="note-formula">60&deg;</span> (Check: 150 + 90 + 60 + 60 = 360&deg;!).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Adjusting Unequal Class Widths for Histogram</span>
          <p>Class 20–30 (width 10) has frequency 12; Class 30–50 (width 20) has frequency 18. Minimum width = 10. Adjusted height for 30–50 = <span class="note-formula">(18 / 20) &times; 10 = 9</span> (NOT 18, otherwise area visually exaggerates the bar!).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Bar Diagram vs Histogram:</strong> Bar diagrams have <em>gaps</em> between bars and represent discrete/categorical items; Histograms have <em>no gaps</em> and represent continuous class intervals.</li>
            <li><strong>Arithmetic Line Graph (Time Series):</strong> Uses time on X-axis (years/months) and variable values on Y-axis—distinct from frequency curves!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 2 Quick Revision — Data Series, Pie & Ogive Rules",
          description: "Quick rules for Inclusive-to-Exclusive conversion, Histogram density, and Ogive Median.",
          htmlContent: `
            <h2>Data Collection &amp; Presentation Rapid Sheet</h2>
            <ul>
              <li><strong>Inclusive &rarr; Exclusive:</strong> Subtract <span class="note-formula">d/2</span> from lower limit, add <span class="note-formula">d/2</span> to upper limit.</li>
              <li><strong>Pie Angle:</strong> <span class="note-formula">(Value / Total) &times; 360&deg;</span>.</li>
              <li><strong>Ogive Plotting:</strong> Less-than against <em>Upper</em> limits; More-than against <em>Lower</em> limits &rarr; Intersection = <strong>Median</strong>.</li>
              <li><strong>Histogram:</strong> Area (not just height) is proportional to frequency &rarr; Locates <strong>Mode</strong>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which measure of central tendency can be located graphically from the intersection of 'Less-than' and 'More-than' Ogives?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Arithmetic Mean" },
            { id: "b", text: "Median" },
            { id: "c", text: "Mode" },
            { id: "d", text: "Standard Deviation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The X-coordinate of the intersection of the less-than and more-than cumulative frequency curves (ogives) gives the Median (Mode is found from a Histogram).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When converting an inclusive class series (10-19, 20-29) into an exclusive continuous series, what is the correction factor applied to lower and upper limits?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Subtract 1 from lower, add 1 to upper" },
            { id: "b", text: "Subtract 0.5 from lower, add 0.5 to upper" },
            { id: "c", text: "Add 0.5 to both limits" },
            { id: "d", text: "No adjustment needed" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gap d = 20 - 19 = 1; d/2 = 0.5. Subtract 0.5 from lower limits and add 0.5 to upper limits to get 9.5-19.5, 19.5-29.5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately distinguish a Histogram from a Bar Diagram?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Histogram is drawn for continuous grouped frequency distributions" },
            { id: "b", text: "Rectangles in a Histogram are adjacent without gaps between them" },
            { id: "c", text: "Histogram bar heights must be adjusted by frequency density when class widths are unequal" },
            { id: "d", text: "Histogram can be used to locate the Arithmetic Mean graphically" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A Histogram locates Mode (not Arithmetic Mean; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Data published by the Census of India and National Sample Survey Office (NSSO) are Secondary Data for an independent researcher.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Data collected originally by another agency and reused by a researcher are Secondary Data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Non-sampling errors (such as recording mistakes or biased questions) are completely eliminated when a 100% Census is conducted.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Only sampling error is zero in a Census; non-sampling errors actually tend to increase in large Census operations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Measures of Central Tendency",
      description:
        "Part A, Ch. 3 — Arithmetic Mean (direct, assumed-mean, step-deviation, combined & corrected mean), Weighted Mean, Median & Quartiles (Q1, Q3), Mode (inspection & grouping), and empirical relation.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Types of Averages</h2>
        <p>A <strong>Measure of Central Tendency</strong> condenses an entire dataset into a single representative central value. Mathematical averages include the <strong>Arithmetic Mean (<span class="note-formula">x&#772;</span>)</strong> and Weighted Mean; Positional averages include the <strong>Median (<span class="note-formula">M</span>)</strong>, Quartiles (<span class="note-formula">Q<sub>1</sub>, Q<sub>3</sub></span>), and <strong>Mode (<span class="note-formula">Z</span>)</strong>.</p>

        <h2>2. Continuous Series Formulas &amp; Properties</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Master Formulas (Continuous Series)</span>
          <ul>
            <li><strong>Direct Mean:</strong> <span class="note-formula">x&#772; = &Sigma; f m / N</span> (where <span class="note-formula">m</span> = class mid-point, <span class="note-formula">N = &Sigma; f</span>).</li>
            <li><strong>Step-Deviation Mean:</strong> <span class="note-formula">x&#772; = A + (&Sigma; f d' / N) &times; c</span>, where <span class="note-formula">d' = (m &minus; A) / c</span>.</li>
            <li><strong>Combined Mean:</strong> <span class="note-formula">x&#772;<sub>12</sub> = (N<sub>1</sub> x&#772;<sub>1</sub> + N<sub>2</sub> x&#772;<sub>2</sub>) / (N<sub>1</sub> + N<sub>2</sub>)</span>.</li>
            <li><strong>Median &amp; Quartiles:</strong> <span class="note-formula">M = L + [(N/2 &minus; c.f.) / f] &times; h</span>; <span class="note-formula">Q<sub>1</sub> = L + [(N/4 &minus; c.f.) / f] &times; h</span>; <span class="note-formula">Q<sub>3</sub> = L + [(3N/4 &minus; c.f.) / f] &times; h</span>.</li>
            <li><strong>Mode (Grouping + Interpolation):</strong> <span class="note-formula">Z = L + [(f<sub>1</sub> &minus; f<sub>0</sub>) / (2f<sub>1</sub> &minus; f<sub>0</sub> &minus; f<sub>2</sub>)] &times; h</span>.</li>
            <li><strong>Empirical Relationship (moderately skewed):</strong> <span class="note-formula">Mode = 3 Median &minus; 2 Mean</span>.</li>
          </ul>
        </div>

        <h3>Comparison of Mean, Median &amp; Mode</h3>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Key Properties</th>
              <th>Best Suited When</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Arithmetic Mean</td>
              <td><span class="note-formula">&Sigma;(x &minus; x&#772;) = 0</span>; <span class="note-formula">&Sigma;(x &minus; x&#772;)<sup>2</sup></span> is minimum; affected by origin &amp; scale; distorted by outliers</td>
              <td>Symmetric data without open-ended classes</td>
            </tr>
            <tr>
              <td>Median</td>
              <td>Unaffected by extreme values; works for open-ended classes; <span class="note-formula">&Sigma;|x &minus; M|</span> is minimum</td>
              <td>Income/wealth distributions or open-ended classes</td>
            </tr>
            <tr>
              <td>Mode</td>
              <td>Most frequent value; unaffected by outliers; can be multi-modal or ill-defined</td>
              <td>Readymade garment/shoe sizes (most common size!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Continuous Series Mean, Median &amp; Mode</span>
          <p><strong>Data:</strong> Marks 0–10 (f=4), 10–20 (f=6), 20–30 (f=10), 30–40 (f=8), 40–50 (f=2). Total <span class="note-formula">N = 30</span>.<br>
          &bull; <strong>Step-Deviation Mean (take A=25, c=10):</strong> mid-points m = 5,15,25,35,45; d' = &minus;2,&minus;1,0,1,2; f d' = &minus;8,&minus;6,0,8,4 &rArr; &Sigma;f d' = &minus;2.<br>
          <span class="note-formula">x&#772; = 25 + (&minus;2 / 30) &times; 10 = 25 &minus; 0.67 = 24.33</span>.<br>
          &bull; <strong>Median:</strong> c.f. = 4, 10, 20, 28, 30. <span class="note-formula">N/2 = 15</span> lies in 20–30 (<span class="note-formula">L=20, c.f.=10, f=10, h=10</span>).<br>
          <span class="note-formula">M = 20 + [(15 &minus; 10) / 10] &times; 10 = 20 + 5 = 25</span>.<br>
          &bull; <strong>Mode:</strong> Modal class is 20–30 (<span class="note-formula">f<sub>1</sub>=10, f<sub>0</sub>=6, f<sub>2</sub>=8, L=20, h=10</span>).<br>
          <span class="note-formula">Z = 20 + [(10 &minus; 6) / (20 &minus; 6 &minus; 8)] &times; 10 = 20 + (4 / 6) &times; 10 = 26.67</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Correcting Wrongly Copied Mean &amp; Combined Mean</span>
          <p><strong>(a) Corrected Mean:</strong> Mean of 50 items was 40, later 65 was misread as 15. Correct &Sigma;X = <span class="note-formula">(50 &times; 40) &minus; 15 + 65 = 2050</span> &rArr; Correct Mean = <span class="note-formula">2050 / 50 = 41</span>.<br>
          <strong>(b) Combined Mean:</strong> Class A (40 students, mean 60) + Class B (60 students, mean 70) &rArr; <span class="note-formula">(40&times;60 + 60&times;70) / 100 = 66</span>.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Grouping Table &amp; N/2 vs (N+1)/2</span>
          <ul>
            <li><strong>Discrete vs Continuous Median:</strong> Use <span class="note-formula">(N+1)/2</span> for Individual &amp; Discrete series, but strictly <span class="note-formula">N/2</span> for Continuous series!</li>
            <li><strong>Inclusive Series Alert:</strong> Always convert inclusive limits (10–19, 20–29) to exclusive (9.5–19.5, 19.5–29.5) before substituting <strong>L</strong> in Median, Quartiles, or Mode!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 3 Quick Revision — Mean, Median, Mode & Quartiles Formula Sheet",
          description: "All continuous formulas, empirical link, and mathematical properties of Arithmetic Mean.",
          htmlContent: `
            <h2>Central Tendency Rapid Sheet</h2>
            <ul>
              <li><strong>Mean:</strong> <span class="note-formula">A + (&Sigma;fd'/N)&times;c</span>; <strong>Combined:</strong> <span class="note-formula">(N<sub>1</sub>x&#772;<sub>1</sub>+N<sub>2</sub>x&#772;<sub>2</sub>)/(N<sub>1</sub>+N<sub>2</sub>)</span>.</li>
              <li><strong>Median:</strong> <span class="note-formula">L + [(N/2 &minus; c.f.)/f]&times;h</span>.</li>
              <li><strong>Mode:</strong> <span class="note-formula">L + [(f<sub>1</sub>&minus;f<sub>0</sub>)/(2f<sub>1</sub>&minus;f<sub>0</sub>&minus;f<sub>2</sub>)]&times;h</span>.</li>
              <li><strong>Empirical:</strong> <span class="note-formula">Mode = 3 Median &minus; 2 Mean</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "For a moderately asymmetrical distribution, if Mean = 24 and Median = 26, what is the estimated Mode using the empirical formula?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "28" },
            { id: "c", text: "30" },
            { id: "d", text: "22" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mode = 3 Median - 2 Mean = 3(26) - 2(24) = 78 - 48 = 30.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The average marks of 25 students were calculated as 52. Later, it was found that one score of 78 was misread as 28. What is the correct Mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50" },
            { id: "b", text: "53" },
            { id: "c", text: "54" },
            { id: "d", text: "55" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Wrong sum = 25 * 52 = 1300. Corrected sum = 1300 - 28 + 78 = 1350. Correct Mean = 1350 / 25 = 54.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which mathematical properties hold true for the Arithmetic Mean?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sum of deviations taken from the Arithmetic Mean is always zero: sum(x - x_bar) = 0" },
            { id: "b", text: "Sum of squared deviations is minimum when measured from the Arithmetic Mean" },
            { id: "c", text: "It is completely unaffected by extreme outliers" },
            { id: "d", text: "It is affected by both change of origin and change of scale" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Arithmetic mean IS strongly distorted by extreme values (outliers), unlike Median (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Median can be calculated even for open-ended frequency distributions without knowing the extreme class limits.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Median depends only on cumulative frequencies and the median class limits, not the lowest/highest open-ended extremes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If every observation in a dataset is increased by 5, the Arithmetic Mean remains unchanged.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Arithmetic Mean is dependent on change of origin—adding 5 to every item increases the Mean by 5 as well.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Measures of Dispersion",
      description:
        "Part A, Ch. 4 — Absolute vs Relative dispersion: Range & Coefficient of Range, Quartile Deviation, Mean Deviation, Standard Deviation, Variance & Coefficient of Variation (CV), and Lorenz Curve.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Absolute vs Relative Dispersion</h2>
        <p>Two series can share the exact same Mean (say, 50) yet have completely different spreads (e.g., 48–52 vs 0–100). <strong>Dispersion</strong> measures the extent of scatter around the central value. <strong>Absolute measures</strong> carry original units (Rs., cm), whereas <strong>Relative measures (Coefficients)</strong> are pure ratios/percentages used to compare datasets with different units or means.</p>

        <h2>2. Master Dispersion Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Absolute Formula</th>
              <th>Relative Coefficient</th>
              <th>Key Trait</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Range</td>
              <td><span class="note-formula">L &minus; S</span></td>
              <td><span class="note-formula">(L &minus; S) / (L + S)</span></td>
              <td>Fastest, depends solely on extremes</td>
            </tr>
            <tr>
              <td>Quartile Deviation (Semi-IQR)</td>
              <td><span class="note-formula">(Q<sub>3</sub> &minus; Q<sub>1</sub>) / 2</span></td>
              <td><span class="note-formula">(Q<sub>3</sub> &minus; Q<sub>1</sub>) / (Q<sub>3</sub> + Q<sub>1</sub>)</span></td>
              <td>Best for open-ended series; covers middle 50%</td>
            </tr>
            <tr>
              <td>Mean Deviation (MD)</td>
              <td><span class="note-formula">&Sigma; f |x &minus; A| / N</span></td>
              <td><span class="note-formula">MD / Average</span></td>
              <td>Uses absolute signs (ignores +/-); least about Median</td>
            </tr>
            <tr>
              <td>Standard Deviation (<span class="note-formula">&sigma;</span>) &amp; Variance (<span class="note-formula">&sigma;<sup>2</sup></span>)</td>
              <td><span class="note-formula">&sigma; = &radic;[&Sigma; f d'<sup>2</sup> / N &minus; (&Sigma; f d' / N)<sup>2</sup>] &times; c</span></td>
              <td><strong>CV</strong> = <span class="note-formula">(&sigma; / x&#772;) &times; 100</span></td>
              <td>Algebraically soundest; lower CV = greater consistency!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Origin vs Scale Property of Standard Deviation &amp; Lorenz Curve</span>
          <ul>
            <li><strong>Origin Independence:</strong> Adding/subtracting a constant <span class="note-formula">k</span> to every observation leaves <strong>Range, QD, MD, and SD completely unchanged!</strong></li>
            <li><strong>Scale Dependence:</strong> Multiplying/dividing every observation by <span class="note-formula">c</span> multiplies/divides <strong>SD</strong> by <span class="note-formula">|c|</span> (and Variance by <span class="note-formula">c<sup>2</sup></span>!).</li>
            <li><strong>Lorenz Curve:</strong> A cumulative percentage graph comparing actual income/wealth distribution against the <strong>45&deg; Line of Equal Distribution</strong>. Farther the Lorenz curve bends away from the 45&deg; line, greater is the inequality!</li>
          </ul>
        </div>

        <h2>3. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Standard Deviation &amp; Variance (Step-Deviation)</span>
          <p><strong>Problem:</strong> Calculate SD for observations <span class="note-formula">x = 10, 20, 30, 40, 50</span>.<br>
          <strong>Solution:</strong> Mean <span class="note-formula">x&#772; = 150 / 5 = 30</span>. Deviations <span class="note-formula">(x &minus; x&#772;) = &minus;20, &minus;10, 0, 10, 20</span>. Squares = <span class="note-formula">400, 100, 0, 100, 400</span> &rArr; <span class="note-formula">&Sigma;(x &minus; x&#772;)<sup>2</sup> = 1000</span>.<br>
          Variance <span class="note-formula">&sigma;<sup>2</sup> = 1000 / 5 = 200</span>; Standard Deviation <span class="note-formula">&sigma; = &radic;200 &approx; 14.14</span>.<br>
          <em>Shortcut check using step-deviation (<span class="note-formula">A=30, c=10</span>):</em> <span class="note-formula">d' = &minus;2,&minus;1,0,1,2</span> &rArr; <span class="note-formula">&Sigma;d'=0, &Sigma;d'<sup>2</sup>=10</span> &rArr; <span class="note-formula">&sigma; = &radic;(10/5) &times; 10 = &radic;2 &times; 10 = 14.14</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Comparing Consistency via Coefficient of Variation (CV)</span>
          <p><strong>Problem:</strong> Firm A has mean salary Rs. 40,000 and SD Rs. 6,000; Firm B has mean salary Rs. 50,000 and SD Rs. 10,000. Which firm has more uniform wages?</p>
          <p><strong>Solution:</strong><br>
          &bull; <span class="note-formula">CV<sub>A</sub> = (6,000 / 40,000) &times; 100 = 15%</span>.<br>
          &bull; <span class="note-formula">CV<sub>B</sub> = (10,000 / 50,000) &times; 100 = 20%</span>.<br>
          Since <span class="note-formula">CV<sub>A</sub> &lt; CV<sub>B</sub></span>, <strong>Firm A</strong> has more consistent/uniform wage distribution!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Common Multiplier Mistake:</strong> In Step-Deviation SD, students forget to multiply the square root by <span class="note-formula">c</span> (outside the radical!). Remember: <span class="note-formula">&sigma; = c &times; &radic;[...]</span>.</li>
            <li><strong>Range for Continuous Series:</strong> Taken as Upper limit of highest class minus Lower limit of lowest class!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 4 Quick Revision — Dispersion Formulas & Lorenz Curve",
          description: "Quick sheet for Range, QD, SD, Variance, CV, and origin/scale rules.",
          htmlContent: `
            <h2>Dispersion Rapid Sheet</h2>
            <ul>
              <li><strong>QD:</strong> <span class="note-formula">(Q<sub>3</sub>&minus;Q<sub>1</sub>)/2</span>; <strong>Coeff. of QD:</strong> <span class="note-formula">(Q<sub>3</sub>&minus;Q<sub>1</sub>)/(Q<sub>3</sub>+Q<sub>1</sub>)</span>.</li>
              <li><strong>SD:</strong> Independent of origin; depends on scale (<span class="note-formula">&sigma;<sub>new</sub> = |c|&sigma;<sub>old</sub></span>).</li>
              <li><strong>CV:</strong> <span class="note-formula">(&sigma; / x&#772;) &times; 100</span> (Lower CV = Higher consistency).</li>
              <li><strong>Lorenz Curve:</strong> Gap from 45&deg; line = Degree of inequality.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Player A has a Coefficient of Variation (CV) of 18%, while Player B has a CV of 32%. Which player is more consistent in scoring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Player B" },
            { id: "b", text: "Player A" },
            { id: "c", text: "Both are equally consistent" },
            { id: "d", text: "Cannot be determined" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lower Coefficient of Variation (CV = sigma/mean * 100) indicates smaller relative variability and hence greater consistency.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Mean = 50 and Standard Deviation = 10, what is the Coefficient of Variation (CV)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5%" },
            { id: "b", text: "20%" },
            { id: "c", text: "50%" },
            { id: "d", text: "10%" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "CV = (SD / Mean) * 100 = (10 / 50) * 100 = 20%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Standard Deviation and the Lorenz Curve?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Standard Deviation is completely unaffected if a constant is added to every observation" },
            { id: "b", text: "Variance equals the square of Standard Deviation" },
            { id: "c", text: "The greater the distance of the Lorenz Curve from the 45-degree line, the greater the inequality" },
            { id: "d", text: "Standard Deviation can frequently take negative values" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Standard Deviation is always non-negative (>= 0), since it is the positive square root of average squared deviations (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Coefficient of Variation is a unit-free relative measure of dispersion suitable for comparing series with different units.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Dividing SD by Mean cancels units, making CV pure percentage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Quartile Deviation (QD) is heavily distorted by extreme open-ended values at the ends of a distribution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. QD = (Q3 - Q1)/2 uses only the middle 50% of data, making it immune to open-ended extremes (unlike Range).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Correlation",
      description:
        "Part A, Ch. 5 — Positive/negative/zero correlation, Scatter Diagram, Karl Pearson's Coefficient of Correlation (r) & properties, Spearman's Rank Correlation (distinct & tied ranks), and Causation.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Types of Correlation</h2>
        <p><strong>Correlation</strong> measures the direction and strength of co-variation between two or more variables (e.g., Price &amp; Demand, Study Hours &amp; Marks). It may be <strong>Positive</strong> (move together), <strong>Negative</strong> (move oppositely), or <strong>Zero</strong> (no linear relationship), as well as <strong>Linear</strong> vs <strong>Non-Linear</strong>.</p>

        <h2>2. Scatter Diagram, Karl Pearson (<span class="note-formula">r</span>) &amp; Spearman (<span class="note-formula">r<sub>s</sub></span>)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Formulas &amp; Mathematical Properties</span>
          <ul>
            <li><strong>Bounds:</strong> <span class="note-formula">&minus;1 &le; r &le; +1</span> (<span class="note-formula">+1</span> = perfect positive straight line; <span class="note-formula">&minus;1</span> = perfect negative line; <span class="note-formula">0</span> = no linear link).</li>
            <li><strong>Karl Pearson Actual Mean Formula:</strong> <span class="note-formula">r = &Sigma;(x<sub>i</sub> &minus; x&#772;)(y<sub>i</sub> &minus; y&#772;) / &radic;[&Sigma;(x<sub>i</sub> &minus; x&#772;)<sup>2</sup> &Sigma;(y<sub>i</sub> &minus; y&#772;)<sup>2</sup>]</span>.</li>
            <li><strong>Karl Pearson Direct Formula:</strong> <span class="note-formula">r = [N&Sigma;XY &minus; (&Sigma;X)(&Sigma;Y)] / &radic;{[N&Sigma;X<sup>2</sup> &minus; (&Sigma;X)<sup>2</sup>][N&Sigma;Y<sup>2</sup> &minus; (&Sigma;Y)<sup>2</sup>]}</span>.</li>
            <li><strong>Scale &amp; Origin Invariance:</strong> <span class="note-formula">r</span> is <strong>unit-free</strong> and completely unaffected by adding/subtracting constants or multiplying/dividing by positive constants!</li>
            <li><strong>Spearman Rank Correlation (Distinct Ranks):</strong> <span class="note-formula">r<sub>s</sub> = 1 &minus; [6 &Sigma; D<sup>2</sup>] / [n(n<sup>2</sup> &minus; 1)]</span>, where <span class="note-formula">D = R<sub>1</sub> &minus; R<sub>2</sub></span>.</li>
            <li><strong>Spearman (Repeated/Tied Ranks):</strong> Add <span class="note-formula">(m<sup>3</sup> &minus; m) / 12</span> to <span class="note-formula">&Sigma; D<sup>2</sup></span> for each tie of length <span class="note-formula">m</span>!</li>
          </ul>
        </div>

        <h2>3. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Karl Pearson's <span class="note-formula">r</span> (Actual Mean Method)</span>
          <p><strong>Data:</strong> X = (2, 4, 6, 8, 10), Y = (3, 5, 7, 9, 11).<br>
          &bull; <span class="note-formula">x&#772; = 6</span>, <span class="note-formula">y&#772; = 7</span>.<br>
          &bull; <span class="note-formula">x = X &minus; 6 = (&minus;4, &minus;2, 0, 2, 4)</span>; <span class="note-formula">y = Y &minus; 7 = (&minus;4, &minus;2, 0, 2, 4)</span>.<br>
          &bull; <span class="note-formula">&Sigma;xy = 16 + 4 + 0 + 4 + 16 = 40</span>; <span class="note-formula">&Sigma;x<sup>2</sup> = 40</span>; <span class="note-formula">&Sigma;y<sup>2</sup> = 40</span>.<br>
          &bull; <span class="note-formula">r = 40 / &radic;(40 &times; 40) = +1.0</span> (Perfect positive linear correlation!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Spearman's Rank Correlation (With &amp; Without Ties)</span>
          <p><strong>(a) Distinct Ranks:</strong> 5 students ranked by two judges with <span class="note-formula">&Sigma; D<sup>2</sup> = 4</span> &rArr; <span class="note-formula">r<sub>s</sub> = 1 &minus; (6 &times; 4) / [5(25 &minus; 1)] = 1 &minus; 24/120 = +0.80</span>.<br>
          <strong>(b) Tied Ranks:</strong> Suppose <span class="note-formula">n = 6</span>, one value repeats twice in X (<span class="note-formula">m = 2</span>), giving <span class="note-formula">&Sigma; D<sup>2</sup> = 13.5</span>. Correction = <span class="note-formula">(2<sup>3</sup> &minus; 2)/12 = 0.5</span>. Thus <span class="note-formula">r<sub>s</sub> = 1 &minus; [6 &times; (13.5 + 0.5)] / [6(36 &minus; 1)] = 1 &minus; 84/210 = +0.60</span>!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Correlation &ne; Causation!</span>
          <ul>
            <li><strong>Spurious Correlation:</strong> Ice-cream sales and drowning incidents show high positive <span class="note-formula">r</span>, NOT because ice-cream causes drowning, but because summer heat drives both!</li>
            <li><strong>Zero Correlation Trap:</strong> <span class="note-formula">r = 0</span> means no <em>linear</em> relation—variables could still have a strong curved (parabolic) relationship!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 5 Quick Revision — Pearson r & Spearman Rank Formulas",
          description: "Correlation bounds, invariance rules, and tied-rank correction formula.",
          htmlContent: `
            <h2>Correlation Rapid Cheat Sheet</h2>
            <ul>
              <li><strong>Range:</strong> <span class="note-formula">&minus;1 &le; r &le; +1</span> (pure unit-free number).</li>
              <li><strong>Invariance:</strong> <span class="note-formula">r(a+bX, c+dY) = r(X,Y)</span> if <span class="note-formula">b, d &gt; 0</span> (sign flips if one scale multiplier is negative!).</li>
              <li><strong>Spearman Tied Correction:</strong> Add <span class="note-formula">&Sigma; (m<sup>3</sup>&minus;m)/12</span> to <span class="note-formula">&Sigma; D<sup>2</sup></span> (for <span class="note-formula">m=2</span> add 0.5; for <span class="note-formula">m=3</span> add 2).</li>
              <li><strong>Check:</strong> <span class="note-formula">&Sigma;(R<sub>1</sub> &minus; R<sub>2</sub>)</span> must ALWAYS equal <strong>0</strong>!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What are the theoretical minimum and maximum possible values of Karl Pearson's correlation coefficient r?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 to +1" },
            { id: "b", text: "-1 to +1" },
            { id: "c", text: "-infinity to +infinity" },
            { id: "d", text: "0 to 100" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Correlation coefficient r always lies between -1 (perfect negative) and +1 (perfect positive).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If every X value is increased by 10 and every Y value is multiplied by 2, what happens to Karl Pearson's correlation coefficient r?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It doubles" },
            { id: "b", text: "It increases by 10" },
            { id: "c", text: "It remains completely unchanged" },
            { id: "d", text: "It halves" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Karl Pearson's r is independent of change of origin and positive change of scale.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For 6 students ranked in two tests, sum of squared rank differences sum(D^2) = 7 (no ties). Calculate Spearman's Rank Correlation Coefficient:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+0.80" },
            { id: "b", text: "+0.60" },
            { id: "c", text: "-0.80" },
            { id: "d", text: "+0.90" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "r_s = 1 - (6 * 7) / [6 * (36 - 1)] = 1 - 42 / 210 = 1 - 0.2 = +0.80.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE regarding Scatter Diagrams and Rank Correlation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "If all plotted points lie exactly on an upward-sloping line, r = +1" },
            { id: "b", text: "Spearman's rank correlation is ideal for qualitative traits like beauty or honesty" },
            { id: "c", text: "The sum of rank differences sum(R1 - R2) always equals zero" },
            { id: "d", text: "When 3 observations tie for the same score, each receives the highest rank and the rest are skipped" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Tied observations receive the AVERAGE of the consecutive ranks they occupy, not the highest rank (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A high correlation coefficient (r = +0.95) automatically proves that X causes Y.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Correlation measures statistical co-movement, not causation (could be spurious or driven by a third factor).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Index Numbers",
      description:
        "Part A, Ch. 6 — Price index numbers (Simple Aggregative, Laspeyres, Paasche, Fisher), Consumer Price Index (CPI), Wholesale Price Index (WPI), Industrial Production (IIP), and Sensex.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meaning of Index Numbers</h2>
        <p>An <strong>Index Number</strong> is an "economic barometer" measuring relative percentage changes in a variable (prices, quantities, industrial output) over time relative to a <strong>Base Year (= 100)</strong>. Uses include tracking inflation, adjusting <strong>Dearness Allowance (DA)</strong>, deflating nominal income into real income, and guiding RBI monetary policy.</p>

        <h2>2. Unweighted vs Weighted Price Index Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Index Method</th>
              <th>Formula</th>
              <th>Key Feature / Weights</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Simple Aggregative</td>
              <td><span class="note-formula">(&Sigma; p<sub>1</sub> / &Sigma; p<sub>0</sub>) &times; 100</span></td>
              <td>Unweighted; distorted by price units (Rs./kg vs Rs./quintal!)</td>
            </tr>
            <tr>
              <td>Simple Avg. of Price Relatives</td>
              <td><span class="note-formula">&Sigma; [(p<sub>1</sub> / p<sub>0</sub>) &times; 100] / n</span></td>
              <td>Unit-free, but treats all goods equally important</td>
            </tr>
            <tr>
              <td><strong>Laspeyres' Index</strong> (<span class="note-formula">P<sub>01</sub><sup>L</sup></span>)</td>
              <td><span class="note-formula">(&Sigma; p<sub>1</sub> q<sub>0</sub> / &Sigma; p<sub>0</sub> q<sub>0</sub>) &times; 100</span></td>
              <td>Base-year quantities (<span class="note-formula">q<sub>0</sub></span>) as weights; tends to overstate inflation</td>
            </tr>
            <tr>
              <td><strong>Paasche's Index</strong> (<span class="note-formula">P<sub>01</sub><sup>P</sup></span>)</td>
              <td><span class="note-formula">(&Sigma; p<sub>1</sub> q<sub>1</sub> / &Sigma; p<sub>0</sub> q<sub>1</sub>) &times; 100</span></td>
              <td>Current-year quantities (<span class="note-formula">q<sub>1</sub></span>) as weights; tends to understate inflation</td>
            </tr>
            <tr>
              <td><strong>Fisher's Ideal Index</strong> (<span class="note-formula">P<sub>01</sub><sup>F</sup></span>)</td>
              <td><span class="note-formula">&radic;(P<sub>01</sub><sup>L</sup> &times; P<sub>01</sub><sup>P</sup>)</span></td>
              <td>Geometric mean of L &amp; P; satisfies Time &amp; Factor Reversal tests!</td>
            </tr>
            <tr>
              <td><strong>CPI (Cost of Living)</strong></td>
              <td>Family Budget: <span class="note-formula">&Sigma; R W / &Sigma; W</span> (<span class="note-formula">R = (p<sub>1</sub>/p<sub>0</sub>)&times;100, W = p<sub>0</sub>q<sub>0</sub></span>)</td>
              <td>Measures retail cost for specific consumer groups &amp; DA revision</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Complete Laspeyres, Paasche &amp; Fisher Calculation</span>
          <p><strong>Data:</strong> Item A (<span class="note-formula">p<sub>0</sub>=10, q<sub>0</sub>=5, p<sub>1</sub>=12, q<sub>1</sub>=6</span>); Item B (<span class="note-formula">p<sub>0</sub>=20, q<sub>0</sub>=4, p<sub>1</sub>=25, q<sub>1</sub>=5</span>).<br>
          &bull; <span class="note-formula">&Sigma; p<sub>0</sub>q<sub>0</sub> = (10&times;5) + (20&times;4) = 50 + 80 = 130</span>.<br>
          &bull; <span class="note-formula">&Sigma; p<sub>1</sub>q<sub>0</sub> = (12&times;5) + (25&times;4) = 60 + 100 = 160</span>.<br>
          &bull; <span class="note-formula">&Sigma; p<sub>0</sub>q<sub>1</sub> = (10&times;6) + (20&times;5) = 60 + 100 = 160</span>.<br>
          &bull; <span class="note-formula">&Sigma; p<sub>1</sub>q<sub>1</sub> = (12&times;6) + (25&times;5) = 72 + 125 = 197</span>.<br>
          &bull; <strong>Laspeyres:</strong> <span class="note-formula">(160 / 130) &times; 100 = 123.08</span>.<br>
          &bull; <strong>Paasche:</strong> <span class="note-formula">(197 / 160) &times; 100 = 123.13</span>.<br>
          &bull; <strong>Fisher:</strong> <span class="note-formula">&radic;(123.08 &times; 123.13) = 123.10</span> (Prices rose ~23.1% overall!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Deflating Nominal Income via CPI</span>
          <p><strong>Problem:</strong> A worker's monthly salary rose from Rs. 20,000 in 2015 (CPI = 100) to Rs. 36,000 in 2025 (CPI = 200). Did his <em>real</em> purchasing power rise or fall?</p>
          <p><strong>Solution:</strong> Real Income in 2025 (at 2015 prices) = <span class="note-formula">(36,000 / 200) &times; 100 = Rs. 18,000</span>! Because prices doubled while salary rose only 80%, real purchasing power <strong>fell by Rs. 2,000</strong> (he needed Rs. 40,000 just to stay even!).</p>
        </div>

        <h2>4. WPI, IIP &amp; Sensex + Exam Tips</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Indian Macroeconomic Indices</span>
          <ul>
            <li><strong>CPI vs WPI:</strong> <strong>CPI</strong> tracks retail prices of <em>both goods and services</em> paid by households; <strong>WPI</strong> tracks wholesale bulk prices of <em>goods only</em> (excludes services!).</li>
            <li><strong>IIP (Index of Industrial Production):</strong> Measures physical output growth across Mining, Manufacturing, and Electricity.</li>
            <li><strong>Sensex (BSE):</strong> Free-float market-capitalisation weighted index of <strong>30</strong> blue-chip stocks on Bombay Stock Exchange (Base 1978–79 = 100).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 6 Quick Revision — Index Numbers & CPI/WPI Card",
          description: "Laspeyres/Paasche/Fisher formulas, Real Income deflator, and WPI vs CPI.",
          htmlContent: `
            <h2>Index Numbers Rapid Sheet</h2>
            <ul>
              <li><strong>Laspeyres:</strong> Weights = <span class="note-formula">q<sub>0</sub></span>. <strong>Paasche:</strong> Weights = <span class="note-formula">q<sub>1</sub></span>.</li>
              <li><strong>Fisher Ideal:</strong> <span class="note-formula">&radic;(L &times; P)</span>.</li>
              <li><strong>Real Wage:</strong> <span class="note-formula">(Money Wage / CPI) &times; 100</span>.</li>
              <li><strong>WPI vs CPI:</strong> WPI = Wholesale goods ONLY; CPI = Retail goods + services.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Laspeyres' Price Index uses which quantities as weights?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Current-year quantities (q1)" },
            { id: "b", text: "Base-year quantities (q0)" },
            { id: "c", text: "Average of q0 and q1" },
            { id: "d", text: "Base-year prices only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Laspeyres' index fixes weights at base-year quantities (q0), whereas Paasche's index uses current-year quantities (q1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If CPI rises from 100 in the base year to 250 in the current year, by how much should a worker's nominal wage of Rs. 20,000 rise to keep real purchasing power unchanged?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To Rs. 30,000" },
            { id: "b", text: "To Rs. 50,000 (an increase of Rs. 30,000)" },
            { id: "c", text: "To Rs. 25,000" },
            { id: "d", text: "To Rs. 40,000" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Prices rose 2.5 times (250/100), so nominal wage must rise to 20,000 * 2.5 = Rs. 50,000 (increase of Rs. 30,000).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE about Fisher's Ideal Index Number?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is the geometric mean of Laspeyres' and Paasche's indices" },
            { id: "b", text: "It accounts for both base-year and current-year quantities" },
            { id: "c", text: "It satisfies both the Time Reversal Test and Factor Reversal Test" },
            { id: "d", text: "It is completely unweighted" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Fisher's Ideal Index is a weighted geometric mean of Laspeyres and Paasche satisfying Time & Factor Reversal tests (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Wholesale Price Index (WPI) includes prices of services such as healthcare and education.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. WPI tracks wholesale prices of goods only; CPI captures both goods and services.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: BSE Sensex is a weighted stock market index tracking 30 financially sound, actively traded companies on the Bombay Stock Exchange.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sensex comprises 30 blue-chip companies weighted by free-float market capitalisation (base 1978–79 = 100).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Introduction to Microeconomics and PPC",
      description:
        "Part B, Ch. 7 — Microeconomics vs Macroeconomics, Positive vs Normative economics, Central Problems (What/How/For Whom), Production Possibility Curve (PPC/PPF), MRT/MOC, Shifts vs Rotations.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Micro vs Macro Economics</h2>
        <p><strong>Microeconomics</strong> studies the economic behaviour of individual decision-making units (a single consumer, firm, or market price), famously known as <strong>Price Theory</strong>. <strong>Macroeconomics</strong> studies economy-wide aggregates (National Income, Aggregate Demand, Inflation, Unemployment), known as <strong>Income &amp; Employment Theory</strong>. Also distinguish <strong>Positive Economics</strong> (factual, verifiable "what is") from <strong>Normative Economics</strong> (value judgments "what ought to be").</p>

        <h2>2. Three Central Economic Problems</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Universal Allocation Choices Caused by Scarcity</span>
          <ul>
            <li><strong>What to produce (and in what quantities)?</strong> Consumer goods vs capital goods, civilian vs defence—allocation of scarce resources across competing goods.</li>
            <li><strong>How to produce?</strong> Choice of technique: <em>Labour-intensive</em> (more workers, creates jobs—suits India) vs <em>Capital-intensive</em> (more machines, boosts productivity).</li>
            <li><strong>For whom to produce?</strong> Functional &amp; personal distribution of output among factor owners based on purchasing power.</li>
          </ul>
        </div>

        <h2>3. Production Possibility Curve (PPC / PPF) &amp; Marginal Opportunity Cost</h2>
        <p>The <strong>PPC</strong> shows all maximum feasible combinations of two goods (say, Wheat and Machines) an economy can produce with fixed resources and given technology when resources are <strong>fully and efficiently</strong> utilised. Its slope is the <strong>Marginal Rate of Transformation (MRT)</strong> or <strong>Marginal Opportunity Cost (MOC)</strong>: <span class="note-formula">MOC = &Delta;Good Y sacrificed / &Delta;Good X gained</span>.</p>

        <table>
          <thead>
            <tr>
              <th>Combination</th>
              <th>Good X (Units)</th>
              <th>Good Y (Units)</th>
              <th>MOC (<span class="note-formula">&Delta;Y / &Delta;X</span>)</th>
              <th>Shape Implication</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>A</td><td>0</td><td>15</td><td>—</td><td>All resources in Y</td></tr>
            <tr><td>B</td><td>1</td><td>14</td><td>1Y : 1X</td><td>Increasing sacrifice begins</td></tr>
            <tr><td>C</td><td>2</td><td>12</td><td>2Y : 1X</td><td>MOC rises (1 &rarr; 2)</td></tr>
            <tr><td>D</td><td>3</td><td>9</td><td>3Y : 1X</td><td>MOC rises (2 &rarr; 3)</td></tr>
            <tr><td>E</td><td>4</td><td>5</td><td>4Y : 1X</td><td>MOC rises (3 &rarr; 4)</td></tr>
            <tr><td>F</td><td>5</td><td>0</td><td>5Y : 1X</td><td><strong>PPC is Concave to Origin!</strong></td></tr>
          </tbody>
        </table>

        <h2>4. Detailed Solved Examples: PPC Regions, Shifts &amp; Rotations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Points ON, INSIDE, and OUTSIDE the PPC</span>
          <p><strong>On PPC:</strong> Full employment &amp; productive efficiency. <strong>Inside PPC:</strong> Massive unemployment, recession, or inefficient resource use (e.g., Covid lockdowns). <strong>Outside PPC:</strong> Unattainable with current resources/technology! <em>Shifts Rightward:</em> Skill India training, foreign FDI capital inflow, technological breakthrough. <em>Shifts Leftward:</em> War/earthquake destroying factories. <em>Rotation along X-axis only:</em> Technology improves exclusively in Good X!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Straight-Line vs Concave PPC</span>
          <p>If resources were equally efficient in producing both Good X and Good Y, MOC would stay <strong>constant</strong>, making the PPC a downward-sloping <strong>straight line</strong>. Because specialised resources lose productivity when shifted, MOC rises &rarr; PPC is <strong>concave</strong>!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — "Make in India" &amp; Unemployment on PPC</span>
          <ul>
            <li><strong>Unemployment Trap:</strong> Launching an employment-guarantee scheme moves the economy from a point <em>inside</em> the PPC <em>toward</em> the PPC—it does NOT shift the PPC outward unless total labour skill/capital grows!</li>
            <li><strong>Opportunity Cost vs MOC:</strong> Opportunity cost is the value of the <em>next best alternative foregone</em>; MOC is the marginal ratio <span class="note-formula">&Delta;Loss / &Delta;Gain</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 7 Quick Revision — PPC Slope, Shifts & Central Problems",
          description: "Quick reference for MOC/MRT formula, PPC shape, and Positive vs Normative economics.",
          htmlContent: `
            <h2>Microeconomics &amp; PPC Rapid Sheet</h2>
            <ul>
              <li><strong>PPC Slope:</strong> <span class="note-formula">MRT = &Delta;Y / &Delta;X</span> (Increasing MRT &rArr; Concave; Constant MRT &rArr; Straight Line).</li>
              <li><strong>Inside PPC:</strong> Underutilisation (e.g., unemployment). <strong>Rightward Shift:</strong> Resource growth / tech upgrade.</li>
              <li><strong>Positive vs Normative:</strong> Positive = Verifiable fact ("India's CPI is 5%"); Normative = Opinion ("Govt should cut GST").</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why is a typical Production Possibility Curve (PPC) concave to the origin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Constant Marginal Opportunity Cost" },
            { id: "b", text: "Increasing Marginal Opportunity Cost (MOC)" },
            { id: "c", text: "Decreasing Marginal Opportunity Cost" },
            { id: "d", text: "Unlimited resources" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Resources are not equally efficient in producing all goods, so shifting them causes rising Marginal Opportunity Cost (increasing slope), making the PPC concave.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An economy moves from Combination P (10 units of Good X, 40 units of Good Y) to Combination Q (12 units of Good X, 32 units of Good Y) along its PPC. What is the Marginal Opportunity Cost (MOC) of Good X?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 units of Y" },
            { id: "b", text: "4 units of Y per unit of X" },
            { id: "c", text: "0.25 units of Y" },
            { id: "d", text: "2 units of Y" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "MOC = Delta Y sacrificed / Delta X gained = (40 - 32) / (12 - 10) = 8 / 2 = 4 units of Y per extra unit of X.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which events cause the Production Possibility Curve (PPC) to shift rightward?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Technological breakthrough improving productivity" },
            { id: "b", text: "Discovery of new mineral/energy reserves" },
            { id: "c", text: "Skill-development education raising labour efficiency" },
            { id: "d", text: "Massive unemployment due to recession" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Unemployment moves the economy to a point INSIDE the existing PPC without shifting potential capacity (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: 'India should reduce income inequality through progressive taxation' is a Positive Economic statement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It expresses a value judgment ('should'), making it a Normative statement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If resources were equally efficient in the production of both goods, the Production Possibility Curve would be a downward-sloping straight line.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Equal efficiency yields constant MOC (MRT), producing a linear straight-line PPC.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Consumer's Equilibrium and Demand",
      description:
        "Part B, Ch. 8 — Cardinal utility (TU/MU, Law of DMU), Ordinal Indifference Curves (4 properties, MRS, Budget Line), Law of Demand, Movement vs Shift, and Price Elasticity of Demand (Ed).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Two Utility Frameworks</h2>
        <p>A rational consumer seeks maximum satisfaction from limited money income (<span class="note-formula">M</span>). <strong>Cardinal Approach (Marshall)</strong> assumes utility can be measured in numbers ("utils"), whereas <strong>Ordinal Approach (Hicks &amp; Allen)</strong> assumes consumers only rank bundles by preference using <strong>Indifference Curves</strong>.</p>

        <h2>2. Consumer's Equilibrium: Cardinal vs Ordinal</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Equilibrium Conditions &amp; Indifference Curve Properties</span>
          <ul>
            <li><strong>Cardinal (1 Good):</strong> Buy until <span class="note-formula">MU<sub>x</sub> / P<sub>x</sub> = MU<sub>m</sub></span> (where <span class="note-formula">MU<sub>m</sub></span> = marginal utility of a rupee). If <span class="note-formula">MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>m</sub></span>, buy more!</li>
            <li><strong>Cardinal (2 Goods):</strong> <span class="note-formula">MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub> = MU<sub>m</sub></span> (Law of Equi-Marginal Utility) + DMU holds.</li>
            <li><strong>Ordinal (Indifference Curve + Budget Line <span class="note-formula">P<sub>x</sub>X + P<sub>y</sub>Y = M</span>):</strong> Equilibrium occurs at the <strong>tangency point</strong> where: (1) <span class="note-formula">MRS<sub>xy</sub> = P<sub>x</sub> / P<sub>y</sub></span> (slope of IC = slope of Budget Line), AND (2) <strong>MRS<sub>xy</sub> is diminishing</strong> (IC is strictly convex to the origin!).</li>
            <li><strong>4 IC Properties:</strong> Downward sloping; Convex to origin (diminishing MRS); Higher IC = Higher satisfaction; Two ICs never intersect!</li>
          </ul>
        </div>

        <h2>3. Law of Demand, Shifts &amp; Price Elasticity (<span class="note-formula">E<sub>d</sub></span>)</h2>
        <p><strong>Law of Demand:</strong> <em>Ceteris paribus</em>, quantity demanded varies inversely with own price due to DMU, Substitution Effect, and Income Effect (Exceptions: Giffen goods, Veblen status goods). A change in <strong>own price</strong> causes <em>Movement along</em> the demand curve (Extension/Contraction); changes in income, tastes, or prices of Substitutes/Complements cause a <em>Shift</em> (Increase/Decrease).</p>

        <table>
          <thead>
            <tr>
              <th>Absolute <span class="note-formula">|E<sub>d</sub>|</span></th>
              <th>Degree &amp; Curve Shape</th>
              <th>Total Expenditure (<span class="note-formula">P &times; Q</span>) on Price Fall</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="note-formula">E<sub>d</sub> = &infin;</span></td><td>Perfectly Elastic (Horizontal)</td><td>TE drops to 0 if price rises even slightly</td></tr>
            <tr><td><span class="note-formula">E<sub>d</sub> &gt; 1</span></td><td>Elastic (Flatter; luxuries, close substitutes)</td><td>TE <strong>rises</strong> (inverse move with P)</td></tr>
            <tr><td><span class="note-formula">E<sub>d</sub> = 1</span></td><td>Unitary Elastic (Rectangular hyperbola)</td><td>TE stays <strong>constant</strong></td></tr>
            <tr><td><span class="note-formula">E<sub>d</sub> &lt; 1</span></td><td>Inelastic (Steeper; salt, medicines)</td><td>TE <strong>falls</strong> (same direction as P)</td></tr>
            <tr><td><span class="note-formula">E<sub>d</sub> = 0</span></td><td>Perfectly Inelastic (Vertical)</td><td>TE moves proportionally with P</td></tr>
          </tbody>
        </table>

        <h2>4. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Two-Good Cardinal Equilibrium &amp; Budget Line</span>
          <p><strong>Problem:</strong> Consumer has Rs. 20 to spend on Good X (<span class="note-formula">P<sub>x</sub> = Rs. 4</span>) and Good Y (<span class="note-formula">P<sub>y</sub> = Rs. 2</span>). Currently <span class="note-formula">MU<sub>x</sub> = 24</span> utils and <span class="note-formula">MU<sub>y</sub> = 8</span> utils. Is she in equilibrium? If not, what should she do?</p>
          <p><strong>Solution:</strong> Compute MU per rupee: <span class="note-formula">MU<sub>x</sub>/P<sub>x</sub> = 24/4 = 6</span> utils/Re, while <span class="note-formula">MU<sub>y</sub>/P<sub>y</sub> = 8/2 = 4</span> utils/Re. Since <span class="note-formula">6 &gt; 4</span>, she gets more satisfaction per rupee from X—so she should <strong>buy MORE of X and LESS of Y</strong> until <span class="note-formula">MU<sub>x</sub>/P<sub>x</sub> = MU<sub>y</sub>/P<sub>y</sub></span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Price Elasticity of Demand (<span class="note-formula">E<sub>d</sub></span>)</span>
          <p><strong>Problem:</strong> A consumer buys 100 units at Rs. 10. When price falls to Rs. 8, quantity demanded rises to 150 units. Find <span class="note-formula">E<sub>d</sub></span>.<br>
          <strong>Solution:</strong> <span class="note-formula">&Delta;Q = +50, &Delta;P = &minus;2</span>. Using <span class="note-formula">E<sub>d</sub> = (&Delta;Q / &Delta;P) &times; (P / Q) = (50 / &minus;2) &times; (10 / 100) = &minus;2.5</span> (Elastic demand!). Check Expenditure: Old TE = <span class="note-formula">10 &times; 100 = 1000</span>; New TE = <span class="note-formula">8 &times; 150 = 1200</span> (TE rose as P fell &rArr; confirms <span class="note-formula">|E<sub>d</sub>| &gt; 1</span>!).</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — TU vs MU &amp; Substitutes vs Complements</span>
          <ul>
            <li><strong>TU–MU Link:</strong> When <span class="note-formula">MU &gt; 0</span>, TU rises at a diminishing rate; when <span class="note-formula">MU = 0</span>, TU is <strong>maximum</strong> (Point of Satiety); when <span class="note-formula">MU &lt; 0</span>, TU falls!</li>
            <li><strong>Complements vs Substitutes:</strong> Price of <em>Car/Petrol</em> rises &rarr; Demand for <em>Cars</em> shifts <strong>Left</strong> (inverse); Price of <em>Coffee</em> rises &rarr; Demand for <em>Tea</em> shifts <strong>Right</strong> (direct)!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 8 Quick Revision — Consumer Equilibrium & Elasticity Card",
          description: "Quick sheet for Cardinal/Ordinal conditions, Budget Line, Shifts, and Ed formulas.",
          htmlContent: `
            <h2>Consumer &amp; Demand Rapid Sheet</h2>
            <ul>
              <li><strong>Cardinal Equilibrium:</strong> <span class="note-formula">MU<sub>x</sub>/P<sub>x</sub> = MU<sub>y</sub>/P<sub>y</sub> = MU<sub>m</sub></span>.</li>
              <li><strong>Ordinal Equilibrium:</strong> <span class="note-formula">MRS<sub>xy</sub> = P<sub>x</sub>/P<sub>y</sub></span> + diminishing MRS (convex IC).</li>
              <li><strong>Elasticity Formula:</strong> <span class="note-formula">E<sub>d</sub> = (&Delta;Q / &Delta;P) &times; (P / Q)</span>; Geometric = Lower Segment / Upper Segment.</li>
              <li><strong>Normal vs Inferior Good:</strong> Income rises &rarr; Normal demand shifts Right; Inferior demand shifts Left!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Under the Ordinal (Indifference Curve) approach, a consumer achieves equilibrium when:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MRS_xy > Px / Py" },
            { id: "b", text: "MRS_xy = Px / Py and MRS_xy is diminishing (IC is convex)" },
            { id: "c", text: "Total Utility is zero" },
            { id: "d", text: "Two indifference curves intersect" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tangency between the budget line and a convex indifference curve gives MRS_xy = Px/Py with diminishing MRS.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When the price of a good falls from Rs. 10 to Rs. 8, quantity demanded rises from 100 to 150 units. Calculate Price Elasticity of Demand (percentage method):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-1.0" },
            { id: "b", text: "-2.5" },
            { id: "c", text: "-1.5" },
            { id: "d", text: "-0.4" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "% change in Q = +50/100 = +50%; % change in P = -2/10 = -20%. Ed = 50% / (-20%) = -2.5 (elastic).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE about Indifference Curves (IC)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Indifference curves slope downward from left to right" },
            { id: "b", text: "A higher indifference curve represents a higher level of satisfaction (monotonic preferences)" },
            { id: "c", text: "Indifference curves are convex to the origin due to diminishing MRS" },
            { id: "d", text: "Two indifference curves intersect at the consumer's equilibrium point" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Two indifference curves can NEVER intersect, because intersection violates transitivity and monotonic preferences (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: An increase in the price of a substitute good (e.g., Coffee) shifts the demand curve for Tea to the RIGHT.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Substitutes move together: costlier coffee pushes consumers toward tea at every price of tea.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: When Total Utility (TU) reaches its maximum (Point of Satiety), Marginal Utility (MU) is also at its maximum.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. When Total Utility (TU) is maximum, Marginal Utility (MU) is ZERO!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Production Function and Returns to a Factor",
      description:
        "Part B, Ch. 9 — Short-run vs Long-run production function, TP/AP/MP identities, Complete worked numerical schedule, and the Three Stages of Law of Variable Proportions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Short-Run vs Long-Run Production Function</h2>
        <p>A <strong>Production Function</strong> expresses the technological relationship between physical inputs (Labour <span class="note-formula">L</span>, Capital <span class="note-formula">K</span>) and maximum physical output (<span class="note-formula">Q = f(L, K)</span>). In the <strong>Short Run</strong>, at least one factor (Capital/Land) is fixed while variable factors (Labour) vary—producing <strong>Returns to a Factor</strong>. In the <strong>Long Run</strong>, ALL factors are variable (Returns to Scale).</p>

        <h2>2. TP, AP, MP Identities &amp; Law of Variable Proportions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Production Formulas</span>
          <ul>
            <li><strong>Total Product (TP):</strong> <span class="note-formula">TP = &Sigma; MP = AP &times; L</span></li>
            <li><strong>Average Product (AP):</strong> <span class="note-formula">AP = TP / L</span> (always positive whenever <span class="note-formula">TP &gt; 0</span>)</li>
            <li><strong>Marginal Product (MP):</strong> <span class="note-formula">MP<sub>n</sub> = TP<sub>n</sub> &minus; TP<sub>n-1</sub> = &Delta;TP / &Delta;L</span></li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Total Product (TP)</th>
              <th>Marginal Product (MP)</th>
              <th>Economic Cause &amp; Rationality</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Phase I</strong><br>(Increasing Returns)</td>
              <td>Increases at an <strong>increasing rate</strong> (convex)</td>
              <td>Rises to its maximum (and <span class="note-formula">MP &gt; AP</span>)</td>
              <td>Better utilisation of indivisible fixed factor + division of labour; producer expands further</td>
            </tr>
            <tr>
              <td><strong>Phase II</strong><br>(Diminishing Returns)</td>
              <td>Increases at a <strong>diminishing rate</strong> (concave) to maximum</td>
              <td>Falls while staying positive (<span class="note-formula">MP = 0</span> at max TP)</td>
              <td>Optimal factor ratio reached, then fixed factor becomes scarce; <strong>Rational Stage of Operation!</strong></td>
            </tr>
            <tr>
              <td><strong>Phase III</strong><br>(Negative Returns)</td>
              <td><strong>Declines</strong></td>
              <td>Becomes <strong>negative</strong> (<span class="note-formula">MP &lt; 0</span>)</td>
              <td>Overcrowding &amp; management chaos; totally irrational</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Detailed Worked Numerical Schedule</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Complete TP, AP, MP &amp; Stage Identification</span>
          <table>
            <thead>
              <tr>
                <th>Labour (L)</th>
                <th>TP (Units)</th>
                <th>AP (<span class="note-formula">TP/L</span>)</th>
                <th>MP (<span class="note-formula">TP<sub>n</sub>&minus;TP<sub>n-1</sub></span>)</th>
                <th>Stage</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>10</td><td>10.0</td><td>10</td><td>Phase I (MP rising)</td></tr>
              <tr><td>2</td><td>24</td><td>12.0</td><td>14</td><td>Phase I (MP peak at 14)</td></tr>
              <tr><td>3</td><td>36</td><td>12.0</td><td>12</td><td>Phase II begins (MP = AP = max AP = 12!)</td></tr>
              <tr><td>4</td><td>44</td><td>11.0</td><td>8</td><td>Phase II (TP rises at diminishing rate)</td></tr>
              <tr><td>5</td><td>44</td><td>8.8</td><td>0</td><td>End of Phase II (<strong>TP Max = 44, MP = 0</strong>)</td></tr>
              <tr><td>6</td><td>40</td><td>6.7</td><td>&minus;4</td><td>Phase III (TP falls, MP negative)</td></tr>
            </tbody>
          </table>
        </div>

        <h2>4. AP–MP &amp; TP–MP Geometric Relationships</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">High-Yield Curve Relationships</span>
          <ul>
            <li>When <span class="note-formula">MP &gt; AP</span>, AP rises; when <span class="note-formula">MP = AP</span>, AP is at its <strong>maximum</strong>; when <span class="note-formula">MP &lt; AP</span>, AP falls!</li>
            <li>MP can be positive, zero, or negative; AP is ALWAYS positive (<span class="note-formula">&gt; 0</span>) as long as output is positive.</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Phase I End Boundary:</strong> In strict CBSE NCERT textbooks, Phase I ends where <strong>TP stops increasing at an increasing rate</strong> (point of inflection, where MP peaks)—and Phase II spans from falling positive MP down to <span class="note-formula">MP = 0</span>! (Some classical texts mark Stage I end at <span class="note-formula">MP = AP</span>; follow NCERT inflection point!).</li>
            <li><strong>Never operate in Phase I or III:</strong> Phase I leaves extra marginal output unharvested; Phase III loses total output while paying extra wages!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 9 Quick Revision — TP/AP/MP & Law of Variable Proportions",
          description: "Quick summary of the 3 production stages, inflection point, and AP-MP rules.",
          htmlContent: `
            <h2>Production Function Rapid Sheet</h2>
            <ul>
              <li><strong>Formulas:</strong> <span class="note-formula">TP = &Sigma;MP</span>; <span class="note-formula">AP = TP/L</span>; <span class="note-formula">MP = &Delta;TP/&Delta;L</span>.</li>
              <li><strong>Point of Inflection:</strong> Where MP is maximum (TP switches from increasing rate to diminishing rate).</li>
              <li><strong>Max TP Point:</strong> Where <span class="note-formula">MP = 0</span>.</li>
              <li><strong>Max AP Point:</strong> Where <span class="note-formula">MP = AP</span> (MP cuts AP from above).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "When Total Product (TP) reaches its maximum in the short run, what is the value of Marginal Product (MP)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maximum" },
            { id: "b", text: "Equal to Average Product" },
            { id: "c", text: "Zero" },
            { id: "d", text: "Negative" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "TP peaks exactly where MP cuts the horizontal axis (MP = 0), before turning negative in Phase III.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 4 workers produce 80 units of output and 5 workers produce 95 units, what is the Average Product (AP) of 5 workers and Marginal Product (MP) of the 5th worker?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AP = 19, MP = 15" },
            { id: "b", text: "AP = 20, MP = 15" },
            { id: "c", text: "AP = 15, MP = 19" },
            { id: "d", text: "AP = 19, MP = 20" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "AP at L=5 is 95 / 5 = 19 units; MP of 5th worker = TP_5 - TP_4 = 95 - 80 = 15 units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which relationships hold between Average Product (AP) and Marginal Product (MP)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "When MP > AP, AP rises" },
            { id: "b", text: "When MP = AP, AP is at its maximum" },
            { id: "c", text: "When MP < AP, AP falls" },
            { id: "d", text: "AP can easily become negative while TP is positive" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Since AP = TP/L and TP, L > 0, AP can never be negative (only MP can turn negative; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A rational producer will always choose to operate in Phase II (diminishing returns) of the Law of Variable Proportions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. In Phase I fixed factor is under-used, and in Phase III MP is negative; only Phase II optimizes output.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the Long Run, all factors of production are variable and there are no fixed costs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. By definition, the long run is a period long enough for a firm to vary all inputs (no fixed factors).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Concepts of Cost and Revenue",
      description:
        "Part B, Ch. 10 — Explicit vs Implicit costs, Short-run cost curves (TFC, TVC, TC, AFC, AVC, AC, MC) with full numerical schedule, U-shape & MC intersection rules, and Revenue curves (TR, AR, MR).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Economic Cost Concepts</h2>
        <p>Economists define total cost as the sum of <strong>Explicit Costs</strong> (actual cash outlays on wages, rent, raw materials) and <strong>Implicit Costs</strong> (imputed opportunity cost of owner-supplied inputs like own premises, self-capital, and entrepreneur's normal profit).</p>

        <h2>2. Short-Run Cost Identities &amp; Curve Geometry</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Seven Short-Run Cost Rules</span>
          <ul>
            <li><span class="note-formula">TC = TFC + TVC</span> (At <span class="note-formula">Q = 0</span>, <span class="note-formula">TVC = 0</span> so <span class="note-formula">TC = TFC</span>!).</li>
            <li><strong>TFC:</strong> Horizontal parallel line (rent, permanent staff salaries); <strong>TVC:</strong> Starts at origin and has an <strong>inverse-S shape</strong> (mirrors Law of Variable Proportions!). <strong>TC</strong> runs parallel above TVC by constant vertical gap <span class="note-formula">TFC</span>.</li>
            <li><strong>AFC (<span class="note-formula">TFC / Q</span>):</strong> Falls continuously, never touches X or Y axis &rarr; <strong>Rectangular Hyperbola</strong>!</li>
            <li><strong>AC = AFC + AVC:</strong> Vertical gap <span class="note-formula">AC &minus; AVC = AFC</span> shrinks as <span class="note-formula">Q</span> increases, so AC and AVC get closer but <strong>never intersect</strong>!</li>
            <li><strong>Marginal Cost (<span class="note-formula">MC<sub>n</sub> = TC<sub>n</sub> &minus; TC<sub>n-1</sub> = TVC<sub>n</sub> &minus; TVC<sub>n-1</sub></span>):</strong> Completely independent of Fixed Cost! Area under MC curve = <span class="note-formula">TVC</span> (<span class="note-formula">&Sigma; MC = TVC</span>)!</li>
            <li><strong>U-Shape &amp; Intersection:</strong> MC is U-shaped due to Law of Variable Proportions and cuts both AVC and AC from below at their <strong>minimum points</strong>!</li>
          </ul>
        </div>

        <h2>3. Complete Worked Cost Schedule Numerical</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Filling Missing Cost Columns</span>
          <p>Given TFC = Rs. 60 and TVC at Q = 1, 2, 3, 4 is 30, 50, 75, 112:</p>
          <table>
            <thead>
              <tr>
                <th>Q</th>
                <th>TFC</th>
                <th>TVC</th>
                <th>TC (<span class="note-formula">TFC+TVC</span>)</th>
                <th>AFC (<span class="note-formula">60/Q</span>)</th>
                <th>AVC (<span class="note-formula">TVC/Q</span>)</th>
                <th>AC (<span class="note-formula">TC/Q</span>)</th>
                <th>MC (<span class="note-formula">&Delta;TC</span>)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>0</td><td>60</td><td>0</td><td>60</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
              <tr><td>1</td><td>60</td><td>30</td><td>90</td><td>60</td><td>30</td><td>90</td><td>30</td></tr>
              <tr><td>2</td><td>60</td><td>50</td><td>110</td><td>30</td><td>25</td><td>55</td><td>20</td></tr>
              <tr><td>3</td><td>60</td><td>75</td><td>135</td><td>20</td><td>25</td><td>45</td><td>25</td></tr>
              <tr><td>4</td><td>60</td><td>112</td><td>172</td><td>15</td><td>28</td><td>43</td><td>37</td></tr>
            </tbody>
          </table>
          <p><strong>Notice:</strong> At Q = 3, <span class="note-formula">MC = AVC = 25</span> (minimum of AVC!); while AC is still falling because <span class="note-formula">MC (25) &lt; AC (45)</span>, until Q = 4 where MC rises!</p>
        </div>

        <h2>4. Revenue Concepts: Perfect vs Imperfect Competition</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — TR, AR &amp; MR Comparison</span>
          <ul>
            <li><strong>Perfect Competition (Constant Price <span class="note-formula">P = Rs. 10</span>):</strong> <span class="note-formula">AR = MR = P = 10</span> (horizontal line); <span class="note-formula">TR = P &times; Q</span> is a straight line rising from the origin at 45&deg;-style constant slope!</li>
            <li><strong>Imperfect Competition (Monopoly / Monopolistic — Price must fall to sell more):</strong> Both AR and MR slope downward, with <strong>MR lying below AR</strong> (slope of MR is twice that of AR for linear demand!). When <span class="note-formula">MR &gt; 0</span>, TR rises; when <span class="note-formula">MR = 0</span>, TR is <strong>maximum</strong>; when <span class="note-formula">MR &lt; 0</span>, TR falls!</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Sum of MC Trap:</strong> <span class="note-formula">&Sigma; MC = TVC</span> (NOT TC! You must add TFC to <span class="note-formula">&Sigma; MC</span> to get TC!).</li>
            <li><strong>Minimum of AVC vs Minimum of AC:</strong> AVC hits its minimum at a <em>lower</em> output than AC because AFC keeps pulling AC downward even after AVC begins rising!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 10 Quick Revision — Cost & Revenue Equations Card",
          description: "All 7 cost formulas, MC-AC rules, and Perfect vs Imperfect revenue curves.",
          htmlContent: `
            <h2>Cost &amp; Revenue Rapid Sheet</h2>
            <ul>
              <li><span class="note-formula">TC = TFC + TVC</span>; <span class="note-formula">AC = AFC + AVC</span>; <span class="note-formula">&Sigma;MC = TVC</span>.</li>
              <li><strong>MC &lt; AC &rArr; AC falls; MC = AC &rArr; AC min; MC &gt; AC &rArr; AC rises.</strong></li>
              <li><strong>AFC:</strong> Rectangular hyperbola (<span class="note-formula">AFC &times; Q = TFC</span>).</li>
              <li><strong>Revenue:</strong> Perfect Comp <span class="note-formula">P = AR = MR</span>; Imperfect Comp <span class="note-formula">MR &lt; AR</span>, TR max when <span class="note-formula">MR = 0</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the geometric shape of the Average Fixed Cost (AFC) curve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "U-shaped" },
            { id: "b", text: "Horizontal straight line" },
            { id: "c", text: "Rectangular hyperbola" },
            { id: "d", text: "Upward sloping line" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since AFC * Q = TFC (constant), AFC forms a rectangular hyperbola approaching both axes asymptotically.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At output Q = 0, Total Cost (TC) of a firm is Rs. 100. For Q = 1, 2, 3, Marginal Cost (MC) values are Rs. 40, Rs. 30, and Rs. 50 respectively. What is Total Cost (TC) at Q = 3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 120" },
            { id: "b", text: "Rs. 220" },
            { id: "c", text: "Rs. 150" },
            { id: "d", text: "Rs. 170" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "At Q=0, TC = TFC = 100. TVC at Q=3 = sum(MC) = 40 + 30 + 50 = 120. Therefore, TC = TFC + TVC = 100 + 120 = Rs. 220.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements about Marginal Cost (MC) and Average Cost (AC) are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "When MC < AC, AC falls" },
            { id: "b", text: "MC intersects AC at the minimum point of AC" },
            { id: "c", text: "MC is completely unaffected by changes in Total Fixed Cost (TFC)" },
            { id: "d", text: "The vertical gap between AC and AVC widens as output increases" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gap AC - AVC = AFC, which SHRINKS as Q rises (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Perfect Competition, Marginal Revenue (MR) equals Average Revenue (AR) and Price at all levels of output.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because each extra unit sells at the exact same constant market price, AR = MR = P.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under Imperfect Competition, when Marginal Revenue (MR) is negative, Total Revenue (TR) continues to rise at an increasing rate.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. When MR < 0, selling an extra unit reduces total revenue, so TR declines (TR peaks at MR = 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Producer's Equilibrium",
      description:
        "Part B, Ch. 11 — Profit maximization under Perfect Competition via MR–MC approach (two necessary & sufficient conditions), TR–TC approach, discrete table numericals, and Shutdown Point.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meaning of Producer's Equilibrium</h2>
        <p>A producer achieves <strong>equilibrium</strong> at the output level where total profit (<span class="note-formula">&pi; = TR &minus; TC</span>) is <strong>maximum</strong> (or short-run loss is minimised) and there is no incentive to expand or contract output. Remember: economic TC already includes <em>normal profit</em> (implicit cost of entrepreneurship), so <span class="note-formula">TR &gt; TC</span> indicates abnormal profit!</p>

        <h2>2. Two Approaches: TR–TC vs MR–MC</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Mandatory Conditions Under MR–MC Approach</span>
          <ol>
            <li><strong>First-Order (Necessary) Condition:</strong> <span class="note-formula">MR = MC</span>. Why? If <span class="note-formula">MR &gt; MC</span>, producing one more unit adds more to revenue than to cost (profit rises!); if <span class="note-formula">MR &lt; MC</span>, producing it reduces profit!</li>
            <li><strong>Second-Order (Sufficient) Condition:</strong> <strong>MC must be rising</strong> at/after the equilibrium output (i.e., <span class="note-formula">MC &gt; MR</span> immediately beyond equilibrium, meaning the MC curve cuts the MR curve from below!).</li>
          </ol>
          <p><strong>Discrete Table Rule:</strong> If <span class="note-formula">MR</span> never equals <span class="note-formula">MC</span> exactly in discrete whole units, pick the last unit where <span class="note-formula">MR &gt; MC</span> provided the next unit has <span class="note-formula">MC &gt; MR</span>!</p>
        </div>

        <h2>3. Detailed Worked Numerical Schedule</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Rejecting False Equilibrium &amp; Verifying with TR–TC</span>
          <p>Suppose market price is constant at <span class="note-formula">P = AR = MR = Rs. 12</span>, and TFC = Rs. 10:</p>
          <table>
            <thead>
              <tr>
                <th>Output (Q)</th>
                <th>TR (<span class="note-formula">12&times;Q</span>)</th>
                <th>TC</th>
                <th>MR</th>
                <th>MC</th>
                <th>Profit (<span class="note-formula">TR&minus;TC</span>)</th>
                <th>Decision</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>12</td><td>25</td><td>12</td><td>15</td><td>&minus;13</td><td>Loss</td></tr>
              <tr><td>2</td><td>24</td><td>37</td><td>12</td><td><strong>12</strong></td><td>&minus;13</td><td><strong>NOT Equilibrium!</strong> (MC falling next)</td></tr>
              <tr><td>3</td><td>36</td><td>46</td><td>12</td><td>9</td><td>&minus;10</td><td>MC &lt; MR &rArr; keep expanding</td></tr>
              <tr><td>4</td><td>48</td><td>56</td><td>12</td><td>10</td><td>&minus;8</td><td>MC &lt; MR &rArr; keep expanding</td></tr>
              <tr><td>5</td><td>60</td><td>68</td><td>12</td><td><strong>12</strong></td><td><strong>&minus;8</strong></td><td><strong>EQUILIBRIUM? Check Q=6!</strong></td></tr>
              <tr><td>6</td><td>72</td><td>84</td><td>12</td><td>16</td><td>&minus;12</td><td>MC &gt; MR (16 &gt; 12) &rArr; Profit drops!</td></tr>
            </tbody>
          </table>
          <p><strong>Insight:</strong> Notice <span class="note-formula">MR = MC = 12</span> happens twice—at <span class="note-formula">Q = 2</span> and <span class="note-formula">Q = 5</span>! At <span class="note-formula">Q = 2</span>, MC subsequently falls to 9, so profit improves from &minus;13 to &minus;8 if we expand. At <span class="note-formula">Q = 5</span>, MC rises to 16 (&gt; MR) beyond it—making <strong>Q = 5</strong> the unique profit-maximising (loss-minimising) equilibrium! (Check TR&minus;TC: at Q = 5, &minus;8 is the highest value, matching TR&minus;TC!)</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Short-Run Shutdown Point (<span class="note-formula">P &ge; AVC</span>)</span>
          <p>In the example above, why did the firm stay open at Q = 5 despite a &minus;Rs. 8 loss? Because <span class="note-formula">TR = 60</span> exceeds <span class="note-formula">TVC = TC &minus; TFC = 68 &minus; 10 = 58</span>! By operating, it recovers all variable costs and Rs. 2 of fixed costs (losing Rs. 8 instead of losing full TFC Rs. 10 by shutting down!). A firm shuts down in the short run ONLY when <span class="note-formula">P &lt; AVC</span> (or <span class="note-formula">TR &lt; TVC</span>).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Two-Condition Check:</strong> Never stop after writing only <span class="note-formula">MR = MC</span> in board answers—always prove BOTH <span class="note-formula">MR = MC</span> AND <em>"MC is rising beyond equilibrium"</em>!</li>
            <li><strong>Discrete Profit Tie:</strong> If Q=4 and Q=5 yield the exact same maximum profit (here &minus;8 because <span class="note-formula">MR = MC = 12</span> on the 5th unit), economists select the <strong>higher output Q = 5</strong> where <span class="note-formula">MR = MC</span>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 11 Quick Revision — MR=MC Equilibrium & Shutdown Rule",
          description: "2 equilibrium conditions, discrete table rule, and TR-TC vs Shutdown criteria.",
          htmlContent: `
            <h2>Producer's Equilibrium Rapid Sheet</h2>
            <ul>
              <li><strong>Condition 1:</strong> <span class="note-formula">MR = MC</span> (or last unit with <span class="note-formula">MR &ge; MC</span>).</li>
              <li><strong>Condition 2:</strong> MC is rising (cuts MR from below; <span class="note-formula">MC &gt; MR</span> afterward).</li>
              <li><strong>TR–TC Approach:</strong> Positive vertical gap <span class="note-formula">TR &minus; TC</span> is maximum.</li>
              <li><strong>Shutdown Point:</strong> Close down immediately if <span class="note-formula">P &lt; min AVC</span> (or <span class="note-formula">TR &lt; TVC</span>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Under the MR-MC approach, if MR equals MC at two different output levels (Q=2 where MC is falling, and Q=5 where MC is rising), which is the true profit-maximizing equilibrium output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Q = 2" },
            { id: "b", text: "Q = 5" },
            { id: "c", text: "Both Q = 2 and Q = 5" },
            { id: "d", text: "Neither" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Second condition requires MC to be rising (greater than MR beyond equilibrium). At Q = 2 where MC falls below MR, expanding output adds to profit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At output Q = 4, a competitive firm has TR = Rs. 80, TFC = Rs. 30, and TVC = Rs. 70. Should the firm continue producing in the short run or shut down?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shut down immediately because total loss is Rs. 20" },
            { id: "b", text: "Continue operating because TR (80) > TVC (70), helping cover Rs. 10 of fixed cost" },
            { id: "c", text: "Shut down because price is higher than AVC" },
            { id: "d", text: "Double output regardless of MC" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Shutting down loses full TFC (Rs. 30). Operating yields TR 80 > TVC 70, reducing net loss to Rs. 20 (Rs. 10 less than shutting down!).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which conditions define Producer's Equilibrium under the MR-MC approach?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "MR = MC" },
            { id: "b", text: "MC curve cuts MR curve from below (MC rises after equilibrium)" },
            { id: "c", text: "In the short run, Price >= AVC (shutdown point)" },
            { id: "d", text: "MC must be falling at equilibrium" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "MR = MC with rising MC (and P >= AVC to avoid shutting down) defines equilibrium (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Profit is maximized where the positive vertical gap between Total Revenue (TR) and Total Cost (TC) is widest.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Profit = TR - TC is maximum at the exact same output where MR = MC and MC is rising.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If Marginal Cost (MC) is less than Marginal Revenue (MR) at a given output, the producer can increase profit by producing one less unit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. When MR > MC, each additional unit adds more to revenue than to cost, so the producer should EXPAND output to raise profit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Forms of Market and Price Determination",
      description:
        "Part B, Ch. 12 — Perfect Competition features & price-taker curve, Market Equilibrium (Qd = Qs), Excess Demand/Supply adjustment, Simultaneous Demand/Supply shifts, Price Ceiling, and Price Floor (MSP).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Features of Perfect Competition</h2>
        <p><strong>Perfect Competition</strong> is a market structure with: (1) <strong>Very large number of buyers and sellers</strong> (each negligible &rarr; firm is a <strong>price-taker</strong>, industry is price-maker!); (2) <strong>Homogeneous products</strong> (identical quality &rarr; uniform market price); (3) <strong>Free entry and exit</strong> (only <em>normal profit</em> in the long run); (4) <strong>Perfect knowledge</strong>; (5) <strong>Perfect factor mobility</strong>; and (6) <strong>Zero transport costs</strong>. Consequently, the firm faces a horizontal perfectly elastic demand curve (<span class="note-formula">P = AR = MR</span>).</p>

        <h2>2. Market Equilibrium &amp; Effects of Shifts</h2>
        <p>Market equilibrium occurs where market quantity demanded equals market quantity supplied (<span class="note-formula">Q<sub>d</sub> = Q<sub>s</sub></span>). Above equilibrium price, <strong>Excess Supply</strong> pushes price downward via seller competition; below equilibrium price, <strong>Excess Demand</strong> bids price upward until clearing!</p>

        <table>
          <thead>
            <tr>
              <th>Shift Scenario</th>
              <th>Equilibrium Price (<span class="note-formula">P*</span>)</th>
              <th>Equilibrium Quantity (<span class="note-formula">Q*</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Demand increases (right shift), Supply constant</td><td><strong>Rises</strong></td><td><strong>Rises</strong></td></tr>
            <tr><td>Supply increases (right shift), Demand constant</td><td><strong>Falls</strong></td><td><strong>Rises</strong></td></tr>
            <tr><td>Both Demand &amp; Supply rise equally</td><td><strong>Unchanged</strong></td><td><strong>Rises</strong></td></tr>
            <tr><td>Demand rises MORE than Supply rises</td><td><strong>Rises</strong></td><td><strong>Rises</strong></td></tr>
            <tr><td>Demand rises LESS than Supply rises</td><td><strong>Falls</strong></td><td><strong>Rises</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Government Price Controls: Price Ceiling vs Price Floor</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Binding Price Ceiling vs Binding Price Floor</span>
          <ul>
            <li><strong>Price Ceiling (Maximum Legal Price set BELOW equilibrium <span class="note-formula">P*</span>):</strong> Used on essential staples (wheat, sugar, life-saving medicines) to protect poor consumers. Outcome: creates persistent <strong>Excess Demand (Shortage)</strong>, requiring <em>rationing cards</em> and risking <em>black marketing</em>!</li>
            <li><strong>Price Floor / Support Price (Minimum Legal Price set ABOVE equilibrium <span class="note-formula">P*</span>):</strong> Used for agricultural <strong>Minimum Support Price (MSP)</strong> and Minimum Wage Laws to protect farmers/workers. Outcome: creates <strong>Excess Supply (Surplus)</strong>, requiring government procurement into <em>buffer stocks</em>!</li>
          </ul>
        </div>

        <h2>4. Detailed Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Market Equilibrium &amp; Price Ceiling Shortage</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">Q<sub>d</sub> = 100 &minus; 2P</span> and <span class="note-formula">Q<sub>s</sub> = 20 + 2P</span>.<br>
          (a) Find equilibrium <span class="note-formula">P*</span> and <span class="note-formula">Q*</span>.<br>
          (b) If the government imposes a Price Ceiling at <span class="note-formula">P = Rs. 15</span>, find Excess Demand!<br>
          <strong>Solution:</strong><br>
          (a) Set <span class="note-formula">100 &minus; 2P = 20 + 2P &rArr; 4P = 80 &rArr; P* = Rs. 20</span>, and <span class="note-formula">Q* = 100 &minus; 2(20) = 60</span> units.<br>
          (b) At ceiling <span class="note-formula">P = 15</span>: <span class="note-formula">Q<sub>d</sub> = 100 &minus; 2(15) = 70</span>; <span class="note-formula">Q<sub>s</sub> = 20 + 2(15) = 50</span>.<br>
          <strong>Excess Demand (Shortage)</strong> = <span class="note-formula">70 &minus; 50 = 20 units</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Price Floor Surplus (MSP)</span>
          <p>Using the same market (<span class="note-formula">P* = 20</span>), if government fixes an MSP Price Floor at <span class="note-formula">P = Rs. 25</span>: <span class="note-formula">Q<sub>s</sub> = 20 + 2(25) = 70</span> while <span class="note-formula">Q<sub>d</sub> = 100 &minus; 2(25) = 50</span> &rArr; <strong>Excess Supply (Surplus) = <span class="note-formula">20 units</span></strong> bought by the government!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Ceiling vs Floor Direction</span>
          <ul>
            <li><strong>Intuitive Trick:</strong> Think of a room! You look UP at a <strong>Ceiling</strong>, yet a binding Price Ceiling is effective ONLY when fixed <strong>BELOW</strong> equilibrium (if set above <span class="note-formula">P*</span>, market stays at <span class="note-formula">P*</span>!). Conversely, a binding Price <strong>Floor</strong> is effective ONLY when fixed <strong>ABOVE</strong> equilibrium!</li>
            <li><strong>Chain of Adjustment:</strong> Always write the 4-step equilibrium chain in 6-mark answers: <em>Shift &rarr; Excess Demand/Supply at old P* &rarr; Price pressure &rarr; Contraction/Expansion along curves to new P* and Q*!</em></li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ch. 12 Quick Revision — Market Equilibrium, Shifts & Controls",
          description: "Quick reference for Perfect Competition, simultaneous shift outcomes, Ceiling vs Floor.",
          htmlContent: `
            <h2>Market &amp; Price Determination Rapid Sheet</h2>
            <ul>
              <li><strong>Perfect Competition:</strong> Homogeneous good + free entry/exit (long-run normal profit) + <span class="note-formula">P = AR = MR</span>.</li>
              <li><strong>Equilibrium:</strong> <span class="note-formula">Q<sub>d</sub> = Q<sub>s</sub></span>.</li>
              <li><strong>Binding Price Ceiling (&lt; P*):</strong> Excess Demand &rarr; Rationing &amp; Black Market.</li>
              <li><strong>Binding Price Floor (&gt; P*):</strong> Excess Supply &rarr; MSP / Buffer Stock.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Given market demand Qd = 120 - 3P and supply Qs = 30 + 2P, find the equilibrium price P* and quantity Q*:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P* = 18, Q* = 66" },
            { id: "b", text: "P* = 15, Q* = 75" },
            { id: "c", text: "P* = 20, Q* = 60" },
            { id: "d", text: "P* = 12, Q* = 84" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "120 - 3P = 30 + 2P => 5P = 90 => P* = 18. Q* = 120 - 3(18) = 66 units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If both Market Demand and Market Supply increase simultaneously, and the increase in Supply is GREATER than the increase in Demand, what happens to Equilibrium Price (P*) and Quantity (Q*)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P* rises and Q* rises" },
            { id: "b", text: "P* falls and Q* rises" },
            { id: "c", text: "P* remains unchanged and Q* rises" },
            { id: "d", text: "P* falls and Q* falls" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "When supply shifts right more than demand shifts right, excess supply emerges at the old price, pushing Equilibrium Price (P*) down while Equilibrium Quantity (Q*) rises.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are the economic consequences of a binding Price Ceiling set BELOW the market equilibrium price?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Excess demand (shortage) in the market" },
            { id: "b", text: "Need for rationing coupons to allocate scarce supply" },
            { id: "c", text: "Potential emergence of black marketing" },
            { id: "d", text: "Huge surplus unsold stock piling up with producers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Surplus unsold stock occurs under a binding Price FLOOR (above equilibrium), not a Price Ceiling (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Perfect Competition, an individual firm is a price-taker facing a perfectly elastic horizontal demand curve.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because products are homogeneous and there are very large numbers of buyers/sellers, no single firm can influence the market price.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Free entry and exit of firms under Perfect Competition ensures that firms earn only normal profits in the long run.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Abnormal profits attract new firms (increasing supply and lowering price), while losses drive firms out (lowering supply and raising price) until only normal profits remain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
