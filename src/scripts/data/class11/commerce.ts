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
        <h2>1. Accounting Process & Qualitative Attributes</h2>
        <p>Accounting is the systematic process of <strong>identifying, measuring, recording, classifying, summarizing, analyzing, interpreting, and communicating</strong> financial events to stakeholders.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Qualitative Characteristics & Core Terms</span>
          <ul>
            <li><strong>Attributes:</strong> Reliability, Relevance, Understandability, and Comparability.</li>
            <li><strong>Assets:</strong> Non-current (fixed tangible/intangible) vs Current (cash, debtors, stock).</li>
            <li><strong>Capital &amp; Drawings:</strong> Owner's investment vs cash/goods withdrawn for personal use (reduces capital).</li>
            <li><strong>Trade vs Cash Discount:</strong> Trade discount (bulk buying) is <em>deducted in invoice, never recorded in books</em>; Cash discount (prompt payment) IS recorded in books!</li>
          </ul>
        </div>
        <h2>2. Solved Illustration</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Distinguishing Capital vs Revenue Expenditure</span>
          <p><strong>Purchase of delivery van (Rs. 8,00,000)</strong> is Capital Expenditure (Asset on Balance Sheet); <strong>monthly fuel &amp; repairs (Rs. 15,000)</strong> is Revenue Expenditure (Expense in P&amp;L A/c).</p>
        </div>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Trade discount is allowed on bulk purchases and shown as a deduction on the invoice itself; only net value is entered in the books.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Theory Base of Accounting",
      description:
        "Ch. 2 — GAAP, Fundamental Accounting Assumptions (Going Concern, Consistency, Accrual), Accounting Principles (Entity, Dual Aspect, Conservatism, Matching), Cash vs Accrual basis, and GST overview.",
      htmlContent: `
        <h2>1. Fundamental Assumptions & GAAP Principles</h2>
        <table>
          <thead>
            <tr>
              <th>Concept / Principle</th>
              <th>Core Rule &amp; Practical Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Business Entity</td>
              <td>Owner and business are separate legal/accounting entities; owner's capital is a liability of the business!</td>
            </tr>
            <tr>
              <td>Money Measurement</td>
              <td>Only transactions measurable in money are recorded (excludes employee morale or strikes).</td>
            </tr>
            <tr>
              <td>Going Concern</td>
              <td>Assumes business continues indefinitely; justifies charging depreciation over useful life.</td>
            </tr>
            <tr>
              <td>Prudence / Conservatism</td>
              <td><em>"Anticipate no profit, provide for all possible losses"</em> (value closing stock at cost or NRV, whichever is lower!).</td>
            </tr>
            <tr>
              <td>Matching Concept</td>
              <td>Expenses incurred to earn revenue in a period must be matched against that period's revenue.</td>
            </tr>
            <tr>
              <td>Accrual Basis</td>
              <td>Record revenues when earned and expenses when incurred, regardless of cash receipt/payment.</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Principle Identification</span>
          <p>Creating a <strong>Provision for Doubtful Debts</strong> follows <em>Prudence (Conservatism)</em>; recording <strong>Outstanding Salary</strong> at year-end follows <em>Accrual and Matching</em> concepts.</p>
        </div>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Going Concern, Consistency, and Accrual are the three fundamental accounting assumptions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Recording of Transactions – I",
      description:
        "Ch. 3 — Source vouchers, Accounting Equation (A = L + C), Modern & Traditional rules of Debit/Credit, Journalizing (with GST), and Ledger posting & balancing.",
      htmlContent: `
        <h2>1. Accounting Equation & Rules of Debit/Credit</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Accounting Equation & Modern Five-Group Classification</span>
          <p><span class="note-formula">Assets = Liabilities + Capital</span></p>
          <ul>
            <li><strong>Assets &amp; Expenses/Losses:</strong> Increase = <strong>Debit</strong>; Decrease = <strong>Credit</strong>.</li>
            <li><strong>Liabilities, Capital &amp; Revenues/Gains:</strong> Increase = <strong>Credit</strong>; Decrease = <strong>Debit</strong>.</li>
          </ul>
        </div>
        <h2>2. Worked Journal & GST Illustration</h2>
        <table>
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Journal Entry</th>
              <th>Rule Applied</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Started business with cash Rs. 5,00,000</td>
              <td>Cash A/c Dr. 5,00,000 / To Capital A/c 5,00,000</td>
              <td>Asset (+Dr), Capital (+Cr)</td>
            </tr>
            <tr>
              <td>Purchased goods intra-state Rs. 1,00,000 + 18% GST</td>
              <td>Purchases A/c Dr. 1,00,000; Input CGST Dr. 9,000; Input SGST Dr. 9,000 / To Bank 1,18,000</td>
              <td>Input GST = Asset (Dr)</td>
            </tr>
            <tr>
              <td>Sold goods intra-state Rs. 1,50,000 + 18% GST on credit to Raj</td>
              <td>Raj Dr. 1,77,000 / To Sales 1,50,000; To Output CGST 13,500; To Output SGST 13,500</td>
              <td>Output GST = Liability (Cr)</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Assets and Expenses increase on Debit; Liabilities, Capital, and Revenues increase on Credit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Recording of Transactions – II",
      description:
        "Ch. 4 — Special purpose subsidiary books: Single & Double Column Cash Book (Contra entries), Petty Cash Book (Imprest), Purchases/Sales Books, and Return Books.",
      htmlContent: `
        <h2>1. Cash Book & Subsidiary Books</h2>
        <p>Large businesses split the Journal into specialized books for speed and internal control: <strong>Cash Book</strong> (acts as both journal and ledger!), <strong>Purchases Book</strong> (credit purchases of goods ONLY), <strong>Sales Book</strong> (credit sales of goods ONLY), Return Books, and <strong>Journal Proper</strong> (opening/closing/adjustment entries &amp; credit purchase of fixed assets).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Double-Column Cash Book & Contra Entries (C)</span>
          <ul>
            <li><strong>Contra Entry:</strong> Affects BOTH Cash and Bank columns simultaneously (e.g., Cash deposited into Bank: Dr. Bank, Cr. Cash; Cash withdrawn for office use: Dr. Cash, Cr. Bank). Note: Cash withdrawn for <em>personal</em> use is Drawings (NOT contra!).</li>
            <li><strong>Imprest Petty Cash:</strong> Fixed float (e.g., Rs. 2,000) is replenished periodically by exact amount spent.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example — Where is Credit Purchase of Machinery Recorded?</span>
          <p>Purchases Book records ONLY credit purchases of <em>goods meant for resale</em>. Credit purchase of <strong>Machinery</strong> (an asset) goes to <strong>Journal Proper</strong>!</p>
        </div>
      `,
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
          negativeMarks: 0,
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
            { id: "d", text: "Deposited a cheque received three days earlier into the bank" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Cheque held as cash (Cheques in hand/Cash) deposited later, cash deposited, and cash withdrawn for office use affect both Cash and Bank columns (contra). Personal withdrawal debits Drawings, so not contra (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
      ],
    },
    {
      title: "Bank Reconciliation Statement",
      description:
        "Ch. 5 — Causes of difference between Cash Book (bank column) and Pass Book, favourable vs overdraft balances, and step-by-step BRS preparation.",
      htmlContent: `
        <h2>1. Purpose & Causes of Difference</h2>
        <p>A <strong>Bank Reconciliation Statement (BRS)</strong> is prepared periodically by the account holder to reconcile the Cash Book (Bank column) balance with the Bank Pass Book / Statement balance.</p>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Start with Dr. Cash Book (+Favourable)</th>
              <th>Start with Cr. Pass Book (+Favourable)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cheques issued but NOT yet presented for payment</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (-)</td>
            </tr>
            <tr>
              <td>Cheques deposited into bank but NOT yet cleared</td>
              <td><strong>Less (-)</strong></td>
              <td>Add (+)</td>
            </tr>
            <tr>
              <td>Bank charges / interest on overdraft debited by bank</td>
              <td><strong>Less (-)</strong></td>
              <td>Add (+)</td>
            </tr>
            <tr>
              <td>Direct deposit by customer / interest credited by bank</td>
              <td><strong>Add (+)</strong></td>
              <td>Less (-)</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — BRS Calculation</span>
          <p><strong>Problem:</strong> Cash Book (Dr.) = Rs. 40,000. Cheques issued not presented = Rs. 8,000; Cheques deposited not cleared = Rs. 5,000; Bank charges = Rs. 500; Interest credited = Rs. 1,200. Find Pass Book balance.</p>
          <p><strong>Solution:</strong> <span class="note-formula">40,000 + 8,000 - 5,000 - 500 + 1,200 = Rs. 43,700 (Cr. balance as per Pass Book)</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Issuing cheques lowered the Cash Book balance immediately, while the Pass Book has not yet decreased; to match the higher Pass Book balance, add the amount back.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Trial Balance and Rectification of Errors",
      description:
        "Ch. 6 — Preparation of Trial Balance, errors disclosed vs not disclosed by Trial Balance (omission, commission, principle, compensating), and Suspense Account rectification.",
      htmlContent: `
        <h2>1. Trial Balance & Classification of Errors</h2>
        <p>A <strong>Trial Balance</strong> verifies arithmetical accuracy (<span class="note-formula">&Sigma; Debit balances = &Sigma; Credit balances</span>), yet several conceptual errors leave it tallied!</p>
        <table>
          <thead>
            <tr>
              <th>Error Type</th>
              <th>Disclosed by Trial Balance?</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Error of Omission (Complete)</td>
              <td>No</td>
              <td>Credit sale completely omitted from Sales Book</td>
            </tr>
            <tr>
              <td>Error of Principle</td>
              <td>No</td>
              <td>Wages for machine installation debited to Wages A/c instead of Machinery A/c</td>
            </tr>
            <tr>
              <td>Compensating Errors</td>
              <td>No</td>
              <td>Sales Book undercast Rs. 500 AND Purchases Book undercast Rs. 500</td>
            </tr>
            <tr>
              <td>One-Sided Errors</td>
              <td><strong>Yes</strong> (requires Suspense A/c)</td>
              <td>Purchases Book overcast by Rs. 1,000; posting omitted to one ledger A/c</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Rectification Example</span>
          <p><strong>Error:</strong> Rs. 10,000 paid for installing new machinery was debited to Wages A/c. <strong>Rectifying Entry:</strong> <span class="note-formula">Machinery A/c Dr. 10,000 / To Wages A/c 10,000</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Treating a revenue expense (repairs/whitewashing) as a capital asset violates accounting principles—an Error of Principle (and the Trial Balance still tallies!).",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Depreciation, Provisions and Reserves",
      description:
        "Ch. 7 — Straight Line Method (SLM) vs Written Down Value (WDV) method, Asset Disposal Account, Provision for Depreciation, and Provisions vs Reserves (Revenue/Capital/Secret).",
      htmlContent: `
        <h2>1. SLM vs WDV Depreciation & Provisions vs Reserves</h2>
        <table>
          <thead>
            <tr>
              <th>Method / Term</th>
              <th>Formula / Rule</th>
              <th>Key Characteristics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Straight Line Method (SLM)</td>
              <td><span class="note-formula">(Original Cost - Scrap Value) / Useful Life</span></td>
              <td>Annual depreciation stays constant; asset book value can reach zero</td>
            </tr>
            <tr>
              <td>Written Down Value (WDV)</td>
              <td><span class="note-formula">Book Value at start of year &times; Rate%</span></td>
              <td>Annual depreciation decreases every year; book value never reaches zero; Income Tax Act approved</td>
            </tr>
            <tr>
              <td>Provision vs Reserve</td>
              <td>Provision = Charge against profit (mandatory even in loss); Reserve = Appropriation of profit</td>
              <td>General/Dividend Equalisation Reserves strengthen financial position; Capital Reserve cannot distribute cash dividends</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Sale of Depreciated Machine</span>
          <p>Machine bought 1 Apr 2024 for Rs. 1,00,000; depreciated @ 10% p.a. WDV; sold 31 Mar 2026 for Rs. 75,000. Year 1 Dep = 10,000 (BV 90,000); Year 2 Dep = 9,000 (BV 81,000). Loss on sale = <span class="note-formula">81,000 - 75,000 = Rs. 6,000</span> (debited to P&amp;L A/c).</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Annual Depreciation = (2,00,000 - 20,000) / 6 = 1,80,000 / 6 = Rs. 30,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Financial Statements – I",
      description:
        "Ch. 8 — Trading Account (Gross Profit & COGS), Profit & Loss Account (Operating & Net Profit), and Balance Sheet marshalling (liquidity vs permanence).",
      htmlContent: `
        <h2>1. Core Financial Statements</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Equations & Account Placements</span>
          <ul>
            <li><strong>Cost of Goods Sold (COGS):</strong> <span class="note-formula">Opening Stock + Net Purchases + Direct Expenses (Wages, Carriage Inwards, Fuel/Power) - Closing Stock</span>.</li>
            <li><strong>Gross Profit:</strong> <span class="note-formula">Net Sales - COGS</span> (Trading A/c).</li>
            <li><strong>Operating Profit:</strong> <span class="note-formula">Gross Profit - Operating Expenses (Office, Selling, Carriage Outwards, Depreciation)</span>.</li>
            <li><strong>Balance Sheet:</strong> Lists Assets and Liabilities/Capital at a point in time (either Order of Liquidity or Order of Permanence).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Finding COGS & Gross Profit</span>
          <p>Opening Stock = Rs. 30,000; Net Purchases = Rs. 1,40,000; Carriage Inwards = Rs. 10,000; Closing Stock = Rs. 40,000; Net Sales = Rs. 2,00,000. <span class="note-formula">COGS = 30,000 + 1,40,000 + 10,000 - 40,000 = Rs. 1,40,000</span> &rArr; <span class="note-formula">Gross Profit = 2,00,000 - 1,40,000 = Rs. 60,000</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "25% on Cost = 1/4 on Cost = 1/5 on Sales. GP = 3,00,000 / 5 = 60,000 => COGS = 3,00,000 - 60,000 = Rs. 2,40,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
      ],
    },
    {
      title: "Financial Statements – II",
      description:
        "Ch. 9 — Year-end adjustments (dual effect): Closing Stock, Outstanding/Prepaid Expenses, Accrued/Advance Income, Bad Debts & Provision for Doubtful Debts, and Manager's Commission.",
      htmlContent: `
        <h2>1. Dual-Effect Adjustment Table</h2>
        <table>
          <thead>
            <tr>
              <th>Adjustment Item (Outside Trial Balance)</th>
              <th>Trading / P&amp;L Treatment</th>
              <th>Balance Sheet Treatment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Closing Stock</td>
              <td>Cr. Trading A/c</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Outstanding Expense</td>
              <td>Add to Expense (Dr.)</td>
              <td>Current Liability</td>
            </tr>
            <tr>
              <td>Prepaid Expense</td>
              <td>Deduct from Expense (Dr.)</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Accrued Income</td>
              <td>Add to Income (Cr.)</td>
              <td>Current Asset</td>
            </tr>
            <tr>
              <td>Provision for Doubtful Debts</td>
              <td>P&amp;L Dr. (New Prov + Bad Debts + Further BD - Old Prov)</td>
              <td>Deduct from Sundry Debtors (after deducting Further Bad Debts!)</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Manager's Commission After Charging</span>
          <p>Net profit before commission = Rs. 1,10,000; Manager gets 10% <strong>after charging</strong> such commission. <span class="note-formula">Commission = 1,10,000 &times; (10 / 110) = Rs. 10,000</span> (Balance Sheet Current Liability + P&amp;L Debit).</p>
        </div>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Commission = 66,000 * (10 / 110) = Rs. 6,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Accounts from Incomplete Records",
      description:
        "Ch. 10 — Single Entry System features, Statement of Affairs method to compute Opening/Closing Capital and Profit/Loss, and Conversion method.",
      htmlContent: `
        <h2>1. Statement of Affairs Method</h2>
        <p>Small traders often maintain only Cash Book and Personal Accounts (incomplete records). To find profit without full double-entry ledgers, we prepare Opening and Closing <strong>Statements of Affairs</strong> (<span class="note-formula">Capital = Assets - Liabilities</span>).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Statement of Profit or Loss Formula</span>
          <p><span class="note-formula">Net Profit = Closing Capital + Drawings - Additional Capital Introduced - Opening Capital</span></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Profit from Incomplete Records</span>
          <p>Opening Capital = Rs. 1,20,000; Closing Capital = Rs. 1,80,000; Drawings = Rs. 3,000/month (= Rs. 36,000); Fresh Capital introduced = Rs. 20,000. <span class="note-formula">Profit = 1,80,000 + 36,000 - 20,000 - 1,20,000 = Rs. 76,000</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Profit = Closing Capital (1,40,000) + Drawings (15,000) - Additional Capital (25,000) - Opening Capital (90,000) = 1,55,000 - 1,15,000 = Rs. 40,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
        "Ch. 1 — Economic vs non-economic activities, Business vs Profession vs Employment, Industry & Commerce classifications, Auxiliaries to Trade, and Business Risks.",
      htmlContent: `
        <h2>1. Economic Activities & Classification of Business</h2>
        <p><strong>Business</strong> is an economic activity involving regular production or purchase and sale of goods/services to earn profit while satisfying human wants.</p>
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
              <td>Qualification</td>
              <td>No minimum formal degree</td>
              <td>Prescribed professional degree (CA, MBBS)</td>
              <td>As required by employer</td>
            </tr>
            <tr>
              <td>Reward</td>
              <td>Profit (uncertain)</td>
              <td>Professional Fee</td>
              <td>Salary / Wages (fixed)</td>
            </tr>
            <tr>
              <td>Risk &amp; Capital</td>
              <td>High risk; capital needed</td>
              <td>Low risk; limited capital</td>
              <td>Zero capital risk</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Industry & Commerce (Auxiliaries Removing Hindrances)</span>
          <ul>
            <li><strong>Primary Industry:</strong> Extractive (mining, fishing) &amp; Genetic (nurseries, poultry). <strong>Secondary:</strong> Manufacturing &amp; Construction. <strong>Tertiary:</strong> Support services.</li>
            <li><strong>Auxiliaries to Trade:</strong> Transport (place), Banking (finance), Insurance (risk), Warehousing (time), Advertising (information).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case Study — Business Risk</span>
          <p>Speculative risks involve both profit and loss possibilities (price/fashion shifts), whereas pure risks involve only loss or no loss (fire, theft—often insurable).</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Warehousing bridges the time gap between production and consumption; transport removes place hindrance, insurance removes risk, and advertising removes knowledge hindrance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Forms of Business Organisation",
      description:
        "Ch. 2 — Sole Proprietorship, Joint Hindu Family (HUF), Partnership (types of partners, LLP), Cooperative Society, and Joint Stock Company (Private vs Public, OPC, MOA/AOA).",
      htmlContent: `
        <h2>1. Five Business Ownership Structures</h2>
        <table>
          <thead>
            <tr>
              <th>Form</th>
              <th>Governing Act &amp; Members</th>
              <th>Liability &amp; Continuity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sole Proprietorship</td>
              <td>No separate Act; 1 owner</td>
              <td>Unlimited liability; no separate legal entity</td>
            </tr>
            <tr>
              <td>Hindu Undivided Family (HUF)</td>
              <td>Hindu Law; Karta + Coparceners (by birth)</td>
              <td>Karta = Unlimited; Coparceners = Limited to share</td>
            </tr>
            <tr>
              <td>Partnership</td>
              <td>Partnership Act 1932; Min 2, Max 50</td>
              <td>Unlimited joint &amp; several; registration optional (recommended)</td>
            </tr>
            <tr>
              <td>Cooperative Society</td>
              <td>Cooperative Societies Act 1912; Min 10 adults</td>
              <td>Limited liability; "One man, one vote"</td>
            </tr>
            <tr>
              <td>Joint Stock Company</td>
              <td>Companies Act 2013; Pvt (2–200), Pub (7–unlimited), OPC (1)</td>
              <td>Limited liability; perpetual succession; common seal optional</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Partner by Estoppel</span>
          <p>If Ravi holds himself out by words/conduct as a partner of Firm X in front of a lender who relies on it to grant credit, Ravi is liable as a <strong>Partner by Estoppel</strong> even without sharing profits or capital!</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Section 464 of Companies Act 2013 limits partners to 100 max, currently capped at 50 by Companies (Miscellaneous) Rules 2014.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Private, Public and Global Enterprises",
      description:
        "Ch. 3 — Departmental Undertakings, Statutory Corporations, Government Companies, Disinvestment, and Multinational Corporations (MNCs) / Joint Ventures / PPP.",
      htmlContent: `
        <h2>1. Three Forms of Public Sector Enterprises</h2>
        <table>
          <thead>
            <tr>
              <th>Public Enterprise</th>
              <th>Formation &amp; Legal Status</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Departmental Undertaking</td>
              <td>Ministry department; no separate entity; budget-funded; staff are civil servants</td>
              <td>Indian Railways, Posts &amp; Telegraph, Defence</td>
            </tr>
            <tr>
              <td>Statutory Corporation</td>
              <td>Special Act of Parliament/State; financially autonomous; separate legal entity</td>
              <td>RBI, LIC, ONGC, FCI</td>
            </tr>
            <tr>
              <td>Government Company</td>
              <td>Registered under Companies Act 2013; &ge;51% paid-up capital held by Central/State Govt</td>
              <td>BHEL, SAIL, GAIL, NTPC</td>
            </tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Global Enterprises (MNCs) & PPP</span>
          <p>MNCs bring huge capital, advanced technology, and global R&amp;D, operating through branches/subsidiaries or <strong>Joint Ventures</strong> (sharing risk &amp; local distribution) and <strong>Public-Private Partnerships (PPP)</strong> for infrastructure.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "At least 51% of paid-up share capital must be held by Central/State government(s) to qualify as a Government Company.",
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Business Services",
      description:
        "Ch. 4 — Nature of services (5 I's), Banking (deposit types, RTGS/NEFT/UPI, e-banking), Insurance (7 fundamental principles & Life/Fire/Marine), and Postal/Telecom services.",
      htmlContent: `
        <h2>1. Seven Principles of Insurance</h2>
        <table>
          <thead>
            <tr>
              <th>Principle</th>
              <th>Meaning &amp; Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Utmost Good Faith (<em>Uberrimae Fidei</em>)</td>
              <td>Both insurer and insured must disclose all material facts truthfully</td>
            </tr>
            <tr>
              <td>Insurable Interest</td>
              <td>Insured must suffer financial loss if subject matter is damaged (at inception for Life; at inception &amp; loss for Fire; at loss for Marine)</td>
            </tr>
            <tr>
              <td>Indemnity</td>
              <td>Put insured back in same financial position—NO profit from loss! (Does <strong>NOT</strong> apply to Life insurance)</td>
            </tr>
            <tr>
              <td>Proximate Cause (<em>Causa Proxima</em>)</td>
              <td>Only the nearest, direct cause of loss determines insurer liability</td>
            </tr>
            <tr>
              <td>Subrogation</td>
              <td>After settling claim, insurer steps into insured's shoes to claim scrap/third-party recovery</td>
            </tr>
            <tr>
              <td>Contribution</td>
              <td>If double-insured, insurers share loss proportionately</td>
            </tr>
            <tr>
              <td>Mitigation</td>
              <td>Insured must take reasonable steps to minimize damage during disaster</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
          explanation:
            "Human life cannot be valued in money, so Life Insurance is a contract of guarantee/assurance rather than Indemnity.",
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Emerging Modes of Business",
      description:
        "Ch. 5 — E-Business vs E-Commerce, Scope (B2B, B2C, Intra-B, C2C), Benefits & Limitations of Online Transactions, and Digital Payment/Security.",
      htmlContent: `
        <h2>1. E-Business Scope & Traditional vs E-Business</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Domains of E-Business</span>
          <ul>
            <li><strong>B2B (Business-to-Business):</strong> Largest share—orders, EDI inventory sync between manufacturers and suppliers.</li>
            <li><strong>B2C (Business-to-Consumer):</strong> Online retail stores, banking, streaming (24&times;7 convenience).</li>
            <li><strong>Intra-B:</strong> Internal company communication, HR payroll, virtual team collaboration across departments.</li>
            <li><strong>C2C (Consumer-to-Consumer):</strong> Used-goods marketplaces, auctions (OLX, eBay).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — E-Business vs E-Commerce</span>
          <p><strong>E-Business</strong> is the broader umbrella covering online production, HR, finance, and inventory alongside trading, whereas <strong>E-Commerce</strong> refers specifically to buying and selling over the internet.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Internal digital coordination among employees and departments of the same enterprise is Intra-B commerce.",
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Social Responsibilities of Business and Business Ethics",
      description:
        "Ch. 6 — Arguments for/against CSR, four kinds of social responsibility, obligations toward stakeholders, environmental protection, and business ethics.",
      htmlContent: `
        <h2>1. Social Responsibility Toward Stakeholders</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Categories & Stakeholder Obligations</span>
          <ul>
            <li><strong>Categories:</strong> Economic (produce needed goods profitably), Legal (obey laws), Ethical (fair behaviour beyond law), Discretionary (voluntary philanthropy).</li>
            <li><strong>Stakeholders:</strong> Owners (fair return &amp; safety of capital), Workers (fair wages &amp; safe workplace), Consumers (quality &amp; honest ads), Government (timely taxes), Community (pollution control &amp; jobs).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Business Ethics Elements</span>
          <p>Top management commitment, publication of a clear Code of Conduct, compliance mechanisms, employee involvement at all levels, and measuring ethical results.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Fair return on investment, capital safety, and regular transparent information are responsibilities toward owners/shareholders.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Sources of Business Finance",
      description:
        "Ch. 7 — Fixed vs working capital needs, Owner's Funds (Equity Shares, Preference Shares, Retained Earnings, GDR/ADR) vs Borrowed Funds (Debentures, Public Deposits, Trade Credit, Commercial Banks).",
      htmlContent: `
        <h2>1. Owner's Funds vs Borrowed Funds</h2>
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Category &amp; Cost</th>
              <th>Key Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equity Shares</td>
              <td>Owner's Fund</td>
              <td>Voting rights, residual claim, variable dividend, permanent risk capital</td>
            </tr>
            <tr>
              <td>Preference Shares</td>
              <td>Owner's Fund</td>
              <td>Fixed dividend priority &amp; capital repayment priority; normally no voting rights</td>
            </tr>
            <tr>
              <td>Retained Earnings</td>
              <td>Internal Owner's Fund</td>
              <td>"Ploughing back of profits"—zero floatation cost, no dilution of control</td>
            </tr>
            <tr>
              <td>Debentures / Bonds</td>
              <td>Borrowed Fund</td>
              <td>Fixed interest (tax-deductible!), creditor status, often secured on assets</td>
            </tr>
            <tr>
              <td>Trade Credit &amp; Factoring</td>
              <td>Short-Term Borrowed</td>
              <td>Credit extended by suppliers without immediate cash outlay</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
          explanation:
            "Reinvesting undistributed profits (Retained Earnings) avoids floatation costs, interest burden, and dilution of equity control.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "MSME and Business Entrepreneurship",
      description:
        "Ch. 8 — MSME definitions (MSMED Act & revised composite criteria), role in rural India, Startup India initiatives, and Intellectual Property Rights (Patents, Trademarks, Copyright, GI).",
      htmlContent: `
        <h2>1. Role of MSMEs & Intellectual Property Rights (IPR)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">MSME Impact & IPR Categories</span>
          <ul>
            <li><strong>MSME Contribution:</strong> Generates massive employment after agriculture, promotes balanced regional/rural industrialization, and contributes ~45% of Indian exports.</li>
            <li><strong>Startup India Schemes:</strong> Bootstrapping, Angel investors, Venture Capital, Crowdfunding, and incubators.</li>
            <li><strong>IPR Protection:</strong> <strong>Patents</strong> (novel inventions—20 yrs), <strong>Copyright</strong> (literary/artistic/software works), <strong>Trademarks</strong> (brand logos/names), <strong>Geographical Indication (GI)</strong> (Darjeeling Tea, Banarasi Saree).</li>
          </ul>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "A Trademark distinguishes a business's goods/services via logos, names, or symbols; Patents protect technical inventions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Internal Trade",
      description:
        "Ch. 9 — Wholesale vs Retail trade, Itinerant vs Fixed Shop Retailers (Departmental Stores, Chain Stores, Mail Order, Vending Machines), and Goods and Services Tax (GST).",
      htmlContent: `
        <h2>1. Wholesale vs Retail Formats & GST</h2>
        <table>
          <thead>
            <tr>
              <th>Retail Format</th>
              <th>Key Characteristics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Departmental Store</td>
              <td>Large central building under one roof/management offering wide variety from pins to planes (credit &amp; home delivery)</td>
            </tr>
            <tr>
              <td>Chain Stores (Multiple Shops)</td>
              <td>Identical branches across cities selling standardized, branded goods on <strong>cash-only</strong> basis at uniform prices (e.g., Bata)</td>
            </tr>
            <tr>
              <td>GST ("One Nation, One Tax")</td>
              <td>Destination-based multi-stage tax replacing excise/VAT/octroi: <strong>CGST + SGST</strong> (intra-state) and <strong>IGST</strong> (inter-state)</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
          explanation:
            "Chain stores (like Bata) maintain centralized purchasing, uniform store appearance, cash sales, and identical pricing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "International Business",
      description:
        "Ch. 10 — Rationale for international trade, Modes of entry (Exporting, Contract Manufacturing, Licensing/Franchising, Joint Ventures, WOS), Export-Import documentation (Mate's Receipt, Bill of Lading, L/C), and WTO.",
      htmlContent: `
        <h2>1. Modes of Entry & Trade Documents</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Export-Import Documents</span>
          <ul>
            <li><strong>Letter of Credit (L/C):</strong> Guarantee issued by importer's bank assuring payment to exporter upon matching shipping documents.</li>
            <li><strong>Mate's Receipt:</strong> Receipt issued by the commanding officer (mate) of the ship when cargo is loaded aboard.</li>
            <li><strong>Bill of Lading:</strong> Official shipping company receipt AND <em>document of title</em> to goods (exchanged for Mate's Receipt).</li>
            <li><strong>Bill of Entry:</strong> Customs clearance declaration filed by the <strong>importer</strong>.</li>
          </ul>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "After loading cargo, the ship's captain/mate issues a Mate's Receipt, which the exporter surrenders to the shipping company to obtain the Bill of Lading.",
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
          negativeMarks: 0,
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
        "Part A, Ch. 1 — Scarcity as the root of economic problems, Consumption/Production/Distribution, meaning & functions of Statistics, and distrust/limitations.",
      htmlContent: `
        <h2>1. Why Statistics in Economics?</h2>
        <p>Economics studies how scarce resources with alternative uses are allocated among unlimited human wants (Robbins). <strong>Statistics</strong> (in plural: numerical facts; in singular: methods of collection, organization, presentation, analysis, and interpretation) turns vague claims into testable policy insights.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Limitations of Statistics</span>
          <ul>
            <li>Studies aggregates, NOT isolated individuals.</li>
            <li>Deals only with quantitative data (ignores qualitative traits unless scored).</li>
            <li>Statistical laws are true on average, not universally exact; prone to misuse without context.</li>
          </ul>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Lionel Robbins (1932) gave the classic scarcity-choice definition of Economics.",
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Collection, Organisation and Presentation of Data",
      description:
        "Part A, Ch. 2 — Primary vs Secondary data (NSSO/Census), Census vs Sampling methods, Frequency distributions (inclusive vs exclusive), Histogram, Frequency Polygon, and Ogives.",
      htmlContent: `
        <h2>1. Data Collection, Classification & Graphical Tools</h2>
        <table>
          <thead>
            <tr>
              <th>Graphic Tool</th>
              <th>Used For / Key Feature</th>
              <th>Graphic Estimate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Histogram</td>
              <td>Continuous grouped data (adjacent rectangles; adjust height if class widths unequal!)</td>
              <td><strong>Mode</strong> (highest bar intersection)</td>
            </tr>
            <tr>
              <td>Ogive (Cumulative Freq. Curve)</td>
              <td>Less-than (rising) &amp; More-than (falling) curves</td>
              <td><strong>Median</strong> (intersection X-coordinate)</td>
            </tr>
            <tr>
              <td>Pie Diagram</td>
              <td>Percentage breakdown (<span class="note-formula">(Component / Total) &times; 360&deg;</span>)</td>
              <td>Shares of a whole</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Gap d = 20 - 19 = 1; d/2 = 0.5. Subtract 0.5 from lower limits and add 0.5 to upper limits to get 9.5-19.5, 19.5-29.5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Measures of Central Tendency",
      description:
        "Part A, Ch. 3 — Arithmetic Mean (direct, assumed-mean, step-deviation), Weighted Mean, Median & Quartiles, Mode (inspection & grouping), and empirical relation.",
      htmlContent: `
        <h2>1. Mean, Median & Mode Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Continuous Series Formulas & Empirical Link</span>
          <ul>
            <li><strong>Step-Deviation Mean:</strong> <span class="note-formula">x&#772; = A + (&Sigma; f d' / N) &times; c</span> (where <span class="note-formula">d' = (m - A)/c</span>).</li>
            <li><strong>Median:</strong> <span class="note-formula">M = L + [(N/2 - c.f.) / f] &times; h</span>.</li>
            <li><strong>Mode:</strong> <span class="note-formula">Z = L + [(f<sub>1</sub> - f<sub>0</sub>) / (2f<sub>1</sub> - f<sub>0</sub> - f<sub>2</sub>)] &times; h</span>.</li>
            <li><strong>Empirical Relation (moderately skewed):</strong> <span class="note-formula">Mode = 3 Median - 2 Mean</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Combined Mean</span>
          <p>Class A (40 students) has mean 60; Class B (60 students) has mean 70. <span class="note-formula">Combined Mean = (40&times;60 + 60&times;70) / (40 + 60) = (2400 + 4200)/100 = 66</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Mode = 3 Median - 2 Mean = 3(26) - 2(24) = 78 - 48 = 30.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Measures of Dispersion",
      description:
        "Part A, Ch. 4 — Absolute vs Relative dispersion: Range & Coefficient of Range, Quartile Deviation, Mean Deviation, Standard Deviation, Variance & Coefficient of Variation (CV).",
      htmlContent: `
        <h2>1. Absolute vs Relative Dispersion</h2>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Absolute Formula</th>
              <th>Relative Coefficient</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Range</td>
              <td><span class="note-formula">L - S</span></td>
              <td><span class="note-formula">(L - S) / (L + S)</span></td>
            </tr>
            <tr>
              <td>Quartile Deviation</td>
              <td><span class="note-formula">(Q<sub>3</sub> - Q<sub>1</sub>) / 2</span></td>
              <td><span class="note-formula">(Q<sub>3</sub> - Q<sub>1</sub>) / (Q<sub>3</sub> + Q<sub>1</sub>)</span></td>
            </tr>
            <tr>
              <td>Standard Deviation (<span class="note-formula">&sigma;</span>)</td>
              <td><span class="note-formula">&radic;[&Sigma;(x - x&#772;)<sup>2</sup> / N]</span></td>
              <td><strong>CV</strong> = <span class="note-formula">(&sigma; / x&#772;) &times; 100</span> (Consistency!)</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "CV = (SD / Mean) * 100 = (10 / 50) * 100 = 20%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
      ],
    },
    {
      title: "Correlation",
      description:
        "Part A, Ch. 5 — Positive/negative/zero correlation, Scatter Diagram, Karl Pearson's Coefficient of Correlation (r), and Spearman's Rank Correlation.",
      htmlContent: `
        <h2>1. Measuring Linear Association</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Karl Pearson (<span class="note-formula">r</span>) &amp; Spearman Rank (<span class="note-formula">r<sub>s</sub></span>)</span>
          <ul>
            <li><strong>Bounds:</strong> <span class="note-formula">-1 &le; r &le; +1</span> (<span class="note-formula">+1</span> = perfect positive; <span class="note-formula">-1</span> = perfect negative; <span class="note-formula">0</span> = no linear correlation).</li>
            <li><strong>Pearson's Formula:</strong> <span class="note-formula">r = &Sigma;(x<sub>i</sub> - x&#772;)(y<sub>i</sub> - y&#772;) / &radic;[&Sigma;(x<sub>i</sub> - x&#772;)<sup>2</sup> &Sigma;(y<sub>i</sub> - y&#772;)<sup>2</sup>]</span>.</li>
            <li><strong>Scale/Origin Invariance:</strong> <span class="note-formula">r</span> is unaffected by shifting or multiplying by positive constants!</li>
            <li><strong>Spearman Rank (distinct ranks):</strong> <span class="note-formula">r<sub>s</sub> = 1 - [6 &Sigma; D<sup>2</sup>] / [n(n<sup>2</sup> - 1)]</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Spearman's Rank Correlation</span>
          <p>For <span class="note-formula">n = 5</span> students with <span class="note-formula">&Sigma; D<sup>2</sup> = 4</span>: <span class="note-formula">r<sub>s</sub> = 1 - (6 &times; 4) / [5(25 - 1)] = 1 - 24/120 = 1 - 0.2 = +0.8</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Karl Pearson's r is independent of change of origin and positive change of scale.",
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
        "Part A, Ch. 6 — Price index numbers (Simple Aggregative, Laspeyres, Paasche, Fisher), Consumer Price Index (CPI), Wholesale Price Index (WPI), and Sensex.",
      htmlContent: `
        <h2>1. Weighted Price Index Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Index</th>
              <th>Formula</th>
              <th>Weights Used</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Laspeyres (<span class="note-formula">P<sub>01</sub><sup>L</sup></span>)</td>
              <td><span class="note-formula">[&Sigma; p<sub>1</sub> q<sub>0</sub> / &Sigma; p<sub>0</sub> q<sub>0</sub>] &times; 100</span></td>
              <td>Base-year quantities (<span class="note-formula">q<sub>0</sub></span>)</td>
            </tr>
            <tr>
              <td>Paasche (<span class="note-formula">P<sub>01</sub><sup>P</sup></span>)</td>
              <td><span class="note-formula">[&Sigma; p<sub>1</sub> q<sub>1</sub> / &Sigma; p<sub>0</sub> q<sub>1</sub>] &times; 100</span></td>
              <td>Current-year quantities (<span class="note-formula">q<sub>1</sub></span>)</td>
            </tr>
            <tr>
              <td>CPI (Cost of Living)</td>
              <td><span class="note-formula">[&Sigma; R W / &Sigma; W]</span> (<span class="note-formula">R = (p<sub>1</sub>/p<sub>0</sub>)&times;100</span>)</td>
              <td>Used to compute Dearness Allowance (DA) &amp; real wages</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "Prices rose 2.5 times (250/100), so nominal wage must rise to 20,000 * 2.5 = Rs. 50,000 (increase of Rs. 30,000).",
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
      ],
    },
    {
      title: "Introduction to Microeconomics and PPC",
      description:
        "Part B, Ch. 7 — Microeconomics vs Macroeconomics, Positive vs Normative economics, Central Problems (What/How/For Whom), Production Possibility Curve (PPC), and Opportunity Cost.",
      htmlContent: `
        <h2>1. Central Problems & Production Possibility Curve (PPC)</h2>
        <p>Scarcity creates three central economic problems: <strong>What to produce, How to produce, and For whom to produce</strong>. The <strong>PPC</strong> shows maximum combinations of two goods an economy can produce using given resources and technology fully and efficiently.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why is the PPC Concave to Origin?</span>
          <p>Slope of PPC = <strong>Marginal Opportunity Cost (MOC)</strong> = <span class="note-formula">&Delta;Good Y sacrificed / &Delta;Good X gained</span>. As we transfer resources specialized in Y to X, we sacrifice more and more units of Y per additional unit of X (<strong>increasing MOC</strong>), bowing the PPC outward (concave)!</p>
          <ul>
            <li><strong>On PPC:</strong> Full &amp; efficient utilization. <strong>Inside PPC:</strong> Unemployment/inefficiency. <strong>Outside PPC:</strong> Unattainable currently.</li>
            <li><strong>Rightward Shift:</strong> Growth of resources or better technology (e.g., Skill India, FDI).</li>
          </ul>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Resources are not equally efficient in producing all goods, so shifting them causes rising Marginal Opportunity Cost (increasing slope), making the PPC concave.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Consumer's Equilibrium and Demand",
      description:
        "Part B, Ch. 8 — Cardinal utility (TU/MU, Law of DMU), Ordinal Indifference Curves (IC properties, MRS, Budget Line), Law of Demand, Change in Qty vs Shift, and Price Elasticity of Demand.",
      htmlContent: `
        <h2>1. Consumer Equilibrium (Cardinal & Ordinal)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Approaches to Consumer Equilibrium</span>
          <ul>
            <li><strong>Cardinal (2 Goods):</strong> <span class="note-formula">MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub> = MU<sub>m</sub></span> (Law of Equi-Marginal Utility).</li>
            <li><strong>Ordinal (Indifference Curve):</strong> Equilibrium occurs where Budget Line (<span class="note-formula">P<sub>x</sub>X + P<sub>y</sub>Y = M</span>) is <strong>tangent</strong> to the highest possible convex IC: <span class="note-formula">MRS<sub>xy</sub> = P<sub>x</sub> / P<sub>y</sub></span> (and MRS must be diminishing!).</li>
          </ul>
        </div>
        <h2>2. Price Elasticity of Demand (<span class="note-formula">E<sub>d</sub></span>)</h2>
        <table>
          <thead>
            <tr>
              <th>Value of <span class="note-formula">|E<sub>d</sub>|</span></th>
              <th>Type &amp; Curve Shape</th>
              <th>Total Expenditure (<span class="note-formula">P &times; Q</span>) on Price Fall</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">E<sub>d</sub> &gt; 1</span></td>
              <td>Elastic (flatter)</td>
              <td>Total Expenditure <strong>rises</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">E<sub>d</sub> = 1</span></td>
              <td>Unitary elastic (rectangular hyperbola)</td>
              <td>Total Expenditure <strong>unchanged</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">E<sub>d</sub> &lt; 1</span></td>
              <td>Inelastic (steeper; necessities)</td>
              <td>Total Expenditure <strong>falls</strong></td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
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
          negativeMarks: 0,
          explanation:
            "% change in Q = +50/100 = +50%; % change in P = -2/10 = -20%. Ed = 50% / (-20%) = -2.5 (elastic).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
      ],
    },
    {
      title: "Production Function and Returns to a Factor",
      description:
        "Part B, Ch. 9 — Short-run vs Long-run production function, TP/AP/MP relationships, and the Three Phases of Law of Variable Proportions.",
      htmlContent: `
        <h2>1. Law of Variable Proportions (Returns to a Factor)</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Total Product (TP)</th>
              <th>Marginal Product (MP)</th>
              <th>Economic Rationality</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phase I (Increasing Returns)</td>
              <td>Increases at an <strong>increasing rate</strong></td>
              <td>Increases to its maximum</td>
              <td>Fixed factor under-utilized; producer expands further</td>
            </tr>
            <tr>
              <td><strong>Phase II (Diminishing Returns)</strong></td>
              <td>Increases at a <strong>diminishing rate</strong> to max</td>
              <td>Falls while remaining positive (<span class="note-formula">MP = 0</span> at max TP)</td>
              <td><strong>Rational Stage of Operation!</strong></td>
            </tr>
            <tr>
              <td>Phase III (Negative Returns)</td>
              <td>Declines</td>
              <td>Becomes <strong>negative</strong></td>
              <td>Overcrowding of variable factor; irrational</td>
            </tr>
          </tbody>
        </table>
      `,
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
          negativeMarks: 0,
          explanation:
            "TP peaks exactly where MP cuts the horizontal axis (MP = 0), before turning negative in Phase III.",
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Concepts of Cost and Revenue",
      description:
        "Part B, Ch. 10 — Short-run cost curves (TFC, TVC, TC, AFC, AVC, AC, MC), U-shape & MC intersection rule, and Revenue curves (TR, AR, MR) under perfect & imperfect competition.",
      htmlContent: `
        <h2>1. Cost & Revenue Identities</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Short-Run Cost Rules</span>
          <ul>
            <li><span class="note-formula">TC = TFC + TVC</span> (At <span class="note-formula">Q = 0</span>, <span class="note-formula">TC = TFC</span> and <span class="note-formula">TVC = 0</span>).</li>
            <li><span class="note-formula">AFC = TFC / Q</span> is a <strong>rectangular hyperbola</strong> (falls continuously, never touches axes!).</li>
            <li><span class="note-formula">MC<sub>n</sub> = TC<sub>n</sub> - TC<sub>n-1</sub> = TVC<sub>n</sub> - TVC<sub>n-1</sub></span> (independent of fixed cost!; area under MC = TVC!).</li>
            <li><strong>AC–MC Relationship:</strong> MC cuts both AVC and AC from below at their <strong>minimum points</strong>.</li>
            <li><strong>Revenue:</strong> Under Perfect Competition (price-taker): <span class="note-formula">P = AR = MR</span> (horizontal line); <span class="note-formula">TR</span> is an upward straight line from origin.</li>
          </ul>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Since AFC * Q = TFC (constant), AFC forms a rectangular hyperbola approaching both axes asymptotically.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Producer's Equilibrium",
      description:
        "Part B, Ch. 11 — Profit maximization under Perfect Competition via MR–MC approach (two necessary & sufficient conditions) and TR–TC approach.",
      htmlContent: `
        <h2>1. Two Conditions for Producer's Equilibrium (MR–MC Approach)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Profit Maximization (<span class="note-formula">&pi; = TR - TC</span>)</span>
          <ol>
            <li><strong>First Order Condition:</strong> <span class="note-formula">MR = MC</span> (if no exact equality in discrete table, pick last unit where <span class="note-formula">MR &ge; MC</span>).</li>
            <li><strong>Second Order Condition:</strong> <strong>MC must be rising</strong> after the equilibrium output (i.e., <span class="note-formula">MC &gt; MR</span> beyond that output so producing more reduces profit).</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Table — Identifying Equilibrium Output</span>
          <p>At P = Rs. 12: Q=3 (MC=10), Q=4 (MC=12), Q=5 (MC=15). Wait: what if MC=12 occurs twice (at Q=2 while MC falls, and at Q=4 while MC rises)? Equilibrium is ONLY at <strong>Q = 4</strong> where MC rises above MR afterward!</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "Second condition requires MC to be rising (greater than MR beyond equilibrium). At Q = 2 where MC falls below MR, expanding output adds to profit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
    {
      title: "Forms of Market and Price Determination",
      description:
        "Part B, Ch. 12 — Perfect Competition features (free entry/exit, homogeneous product, price-taker), Market Equilibrium (Qd = Qs), shifts in Demand/Supply, Price Ceiling, and Price Floor (MSP).",
      htmlContent: `
        <h2>1. Perfect Competition & Market Equilibrium</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Market Equilibrium, Shifts & Government Controls</span>
          <ul>
            <li><strong>Equilibrium (<span class="note-formula">Q<sub>d</sub> = Q<sub>s</sub></span>):</strong> No excess demand or excess supply.</li>
            <li><strong>Simultaneous Shifts:</strong> If Demand rises more than Supply, equilibrium P and Q both rise; if both rise equally, P stays unchanged and Q rises!</li>
            <li><strong>Price Ceiling (Maximum legal price, below equilibrium):</strong> Protects poor consumers (rationing/essential medicines); creates <strong>excess demand</strong> (risk of black marketing).</li>
            <li><strong>Price Floor (Minimum legal price, above equilibrium):</strong> Protects farmers/workers (<strong>MSP</strong>, minimum wage); creates <strong>excess supply</strong> (buffer stock).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical — Finding Equilibrium Price & Quantity</span>
          <p>Given <span class="note-formula">Q<sub>d</sub> = 100 - 2P</span> and <span class="note-formula">Q<sub>s</sub> = 20 + 2P</span>. Setting <span class="note-formula">100 - 2P = 20 + 2P &rArr; 4P = 80 &rArr; P* = Rs. 20</span>, and <span class="note-formula">Q* = 60 units</span>.</p>
        </div>
      `,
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
          negativeMarks: 0,
          explanation:
            "120 - 3P = 30 + 2P => 5P = 90 => P* = 18. Q* = 120 - 3(18) = 66 units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
          negativeMarks: 0,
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
      ],
    },
  ],
};
