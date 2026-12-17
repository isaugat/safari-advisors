// Longer copy for /services/[name]. Drafted for the firm: have a CA confirm tax and legal statements when rules change.
// A page whose name is missing here fails the build, so nothing ships half empty.
type Detail = {
  audience: [who: string, why: string][];
  needs: string[];
  timeline: [when: string, what: string][];
  timelineNote?: string;
  faqs: [question: string, answer: string][];
};

export const serviceDetails: Record<string, Detail> = {
  registration: {
    audience: [
      ["First-time founders", "You have an idea and maybe a co-founder. We recommend the right structure, reserve your name and take you from zero to a registered company."],
      ["Foreign investors", "Setting up a subsidiary or joint venture in Nepal. We guide you through foreign investment approval, company registration and opening a bank account."],
      ["NGOs and non-profits", "We help with registration at the District Administration Office and the Social Welfare Council, and the governance documents your donors will ask for."],
    ],
    needs: [
      "Citizenship certificate copies of every shareholder and director",
      "Recent passport-size photos of each shareholder",
      "Three proposed company names, in order of preference",
      "Registered office address and the owner's consent or rent agreement",
      "Share structure: who owns what, and the authorized capital",
      "For foreign shareholders: passport copy and investment approval",
    ],
    timeline: [
      ["Week 1", "Structure advice, name approval and MOA/AOA drafting"],
      ["Week 2", "Company registration with the Office of the Company Registrar"],
      ["Week 3", "PAN/VAT registration, ward registration and bank account"],
    ],
    timelineNote: "Most companies are ready to trade in two to three weeks once documents are in. Government processing times can vary.",
    faqs: [
      ["Should I register a private limited company or a partnership?", "A private limited company separates your personal assets from the business and is easier to raise investment into. A partnership or proprietorship is simpler to run for very small businesses. We explain the trade-off for your case on the first call."],
      ["Can you register my company if I live outside Nepal?", "Often, yes. Many steps can be handled with the right signed documents and a power of attorney. We tell you early if anything needs you in person."],
      ["What does registration cost?", "Government fees depend on your authorized capital. We quote our fee once we know your structure and share capital."],
      ["What happens after the company is registered?", "You need to keep books, file tax returns and submit annual documents. Our Compliance and Bookkeeping services take care of this."],
    ],
  },
  compliance: {
    audience: [
      ["New companies", "You are registered and now the deadlines begin. We set up a calendar and handle the filings from the start."],
      ["Businesses that have fallen behind", "Missed returns or old notices? We list what is overdue, estimate the exposure and clear it in a sensible order."],
      ["Growing employers", "More staff means payroll tax, contributions and contracts. We keep the routine work correct as you hire."],
    ],
    needs: [
      "Company registration, PAN and VAT certificates",
      "Access to your tax portal account, or copies of past returns",
      "Sales and purchase records for the open period",
      "Payroll list and employment contracts",
      "Last audit report and annual filings",
      "Any letters or notices from the tax office or registrar",
    ],
    timeline: [
      ["First", "We review past filings and list anything overdue or at risk"],
      ["Every month", "VAT, tax deducted at source and payroll filings"],
      ["Every year", "Income tax return, audit support and annual company filings"],
    ],
    faqs: [
      ["What if I have already missed a deadline?", "Tell us early. Late fees and interest usually grow with time, so we work out what is due and file the most urgent returns first."],
      ["Do I need to file if I had no sales?", "Often, yes. A registered business can still have filing duties in a month or year with no income. We confirm which ones apply to you."],
      ["Do you carry out our statutory audit?", "We prepare your books and documents so the audit runs smoothly. Whether we can act as auditor depends on independence rules, which we explain before starting."],
      ["How will I know that filings are done?", "You receive a confirmation for each filing and a note of what is coming next."],
    ],
  },
  bookkeeping: {
    audience: [
      ["Founders doing it themselves", "Your evenings go into spreadsheets. Hand over the routine and keep the overview."],
      ["Businesses with messy records", "We sort out old entries, missing bills and unreconciled accounts, then keep them tidy."],
      ["Teams without a senior accountant", "Your staff record the day-to-day. We review, correct and close the month."],
    ],
    needs: [
      "Bank and digital wallet statements",
      "Sales invoices and purchase bills",
      "Expense receipts, photos are fine",
      "Payroll details",
      "Loan agreements and repayment schedules",
      "Your latest trial balance or accounting backup, if you have one",
    ],
    timeline: [
      ["First", "We set up the chart of accounts and bring in opening balances"],
      ["Every week", "Entries are recorded and bank accounts reconciled"],
      ["Every month", "We close the books and send you a clear report"],
    ],
    faqs: [
      ["Which software do you use?", "We commonly work in Tally or Tigg. If you already use something else, we look at whether it makes sense to keep it."],
      ["Can you clean up last year's accounts?", "Yes. We start with a short review, tell you how much work is involved and agree the scope before we begin."],
      ["Do I need to send paper bills?", "Clear photos or scans are enough for our work. Keep the originals safe, because you may need them for an audit."],
      ["Who owns the data?", "You do. If you ever move on, you take your records with you."],
    ],
  },
  "tax-advisory": {
    audience: [
      ["Owners paying more than expected", "We look for missed credits, deductions and poor timing, then fix the cause."],
      ["Businesses facing a tax audit", "We prepare the file, explain the issues and represent you in discussions with the tax office."],
      ["Founders planning a sale or restructure", "Tax is easiest to plan before the deal. We compare the options while you still have them."],
    ],
    needs: [
      "Tax returns and assessments from recent years",
      "Financial statements or trial balance",
      "VAT returns with sales and purchase books",
      "Contracts for large or unusual transactions",
      "Details of any planned sale, investment or restructure",
      "Any tax office letters you have received",
    ],
    timeline: [
      ["First", "We review your returns and the transactions that matter most"],
      ["Next", "You get a short written summary of risks, savings and options"],
      ["Ongoing", "We put the agreed changes in place and review them when the law changes"],
    ],
    faqs: [
      ["Is tax planning legal?", "Yes. We use the rules as they are written and document the reasoning. We do not recommend hiding income or inventing expenses."],
      ["Can you talk to the Inland Revenue Department for me?", "Yes. With your written authority we can prepare submissions and represent you."],
      ["When is the best time to plan?", "Before the fiscal year ends and before you sign a large contract. After that, the choices shrink quickly."],
      ["Can I claim VAT on everything I buy?", "No. Some purchases are restricted, and every claim needs a valid bill. We set up a simple check so that claims hold up later."],
    ],
  },
  "acquiring-loans": {
    audience: [
      ["Small businesses seeking a first loan", "You have a working business but no bank-ready file. We build it with you."],
      ["Companies that are expanding", "New equipment, premises or stock. We match the type of loan to what you are buying."],
      ["Women and youth entrepreneurs", "Subsidized schemes can have specific conditions. We check which ones are open and whether you fit."],
    ],
    needs: [
      "Company registration and tax documents",
      "Audited financial statements, if available",
      "Recent bank statements",
      "Details of existing loans",
      "Collateral documents, where a lender asks for them",
      "Quotations for what the loan will pay for",
    ],
    timeline: [
      ["First", "We work out how much you need and what you can comfortably repay"],
      ["Next", "We prepare the project report, projections and application file"],
      ["Then", "We support you through the bank's questions, offer and terms"],
    ],
    faqs: [
      ["Can you guarantee that my loan is approved?", "No. The decision is always the bank's. A complete, realistic file gives you a better chance and saves time."],
      ["Can I get a loan without collateral?", "Some schemes and lenders offer it, usually with limits and conditions. We tell you honestly whether it is realistic for you."],
      ["Which bank is best?", "It depends on your sector, amount and security. We compare rates, fees and conditions, not only the headline interest rate."],
      ["My last application was rejected. What now?", "Find out why first. We review the old file, fix the weak points and advise whether to reapply or try another route."],
    ],
  },
  "raising-funds": {
    audience: [
      ["Startups raising a first round", "We turn your plan into numbers investors can test, and help you understand what you are giving away."],
      ["Growing companies seeking PE/VC", "Larger investors look deeper. We get your accounts, model and documents ready for that."],
      ["Founders with an offer on the table", "We explain the valuation and terms in plain language before you sign."],
    ],
    needs: [
      "Pitch deck or business plan, even a rough one",
      "Financial statements and management accounts",
      "Current share register or cap table",
      "Key customer, supplier and staff contracts",
      "How much you want to raise and what it will pay for",
      "Any earlier investment agreements",
    ],
    timeline: [
      ["First", "We review your numbers and tell you what investors will question"],
      ["Next", "We build the model, valuation range and data room"],
      ["Then", "We support you through due diligence and term-sheet talks"],
    ],
    faqs: [
      ["How is my company valued?", "There is no single correct number. We use several methods to reach a range you can defend, then help you negotiate within it."],
      ["Will you introduce us to investors?", "Our main work is getting you ready and supporting the deal. Where an introduction makes sense, we discuss it with you first."],
      ["How much equity should I give up?", "Enough to fund the next clear milestone, and no more than you need. We show what each scenario leaves you with after later rounds."],
      ["Do we need a lawyer as well?", "Yes, for the investment agreements. We handle the financial side and work alongside your lawyer."],
    ],
  },
  investor: {
    audience: [
      ["First-time pitchers", "You know the product inside out. We help you tell the business story in the order investors think."],
      ["Founders getting polite rejections", "We find where the deck loses people and rebuild those parts."],
      ["Competition and accelerator applicants", "Short slots need sharp stories. We cut to what the judges score."],
    ],
    needs: [
      "Your current pitch deck, if you have one",
      "Sales, user or pilot figures",
      "Pricing and cost information",
      "Who your customers and competitors are",
      "Short background on the founding team",
      "The date and format of your pitch",
    ],
    timeline: [
      ["First", "We listen to your pitch and mark what is unclear or unsupported"],
      ["Next", "We rebuild the story, numbers and slides with you"],
      ["Then", "You rehearse with tough questions until the answers are ready"],
    ],
    faqs: [
      ["How long should my deck be?", "Short enough that every slide earns its place. A first meeting usually needs only the core story, with detail kept in an appendix."],
      ["What if we have no revenue yet?", "Show the evidence you do have, such as pilots, waiting lists or signed interest, and be open about what is still an assumption."],
      ["Do you design the slides too?", "Yes. We deliver a clean, editable deck that you can keep updating yourself."],
      ["How is this different from Raising Funds?", "This service prepares you to present. Raising Funds covers the wider process, including the model, valuation, due diligence and terms."],
    ],
  },
  business: {
    audience: [
      ["People with a new idea", "We test whether the numbers work before you spend your savings on it."],
      ["Businesses at a turning point", "A new product, branch or partner. We compare the options side by side."],
      ["Owners who need a plan for a bank or investor", "We write a plan that answers the reader's questions, not a template."],
    ],
    needs: [
      "A short description of the idea or change",
      "Expected prices and main costs",
      "What you know about customers and competitors",
      "Past financial results, if you are already trading",
      "How much you can invest yourself",
      "Who will read the plan and when they need it",
    ],
    timeline: [
      ["First", "We agree the goal, the reader and the questions the plan must answer"],
      ["Next", "We research the market and build the financial model"],
      ["Then", "We write the plan, go through it with you and finalize it"],
    ],
    faqs: [
      ["Do I need a business plan if I am not borrowing?", "A short one still helps. It shows how many sales you need to break even and what to do if things go slower than hoped."],
      ["How accurate can projections be?", "They are estimates, not promises. We write down every assumption, so you can see what changes when one is wrong."],
      ["Can I update the model myself?", "Yes. You receive the spreadsheet and a walk-through of how it works."],
      ["What if the plan shows the idea will not work?", "Then we tell you, and look at what would have to change. Finding out on paper is much cheaper."],
    ],
  },
  ipo: {
    audience: [
      ["Established private companies", "You are considering a listing and want to know how far away you really are."],
      ["Companies that must offer shares to the public", "Some sectors and licenses come with public share requirements. We help you prepare in time."],
      ["Boards that want an outside view", "We give directors an honest readiness check before advisers and fees are committed."],
    ],
    needs: [
      "Audited financial statements for recent years",
      "Company registration documents, MOA and AOA",
      "Current shareholding and any share agreements",
      "Board and general meeting minutes",
      "Major contracts, loans and legal cases",
      "Business plan and use of the IPO money",
    ],
    timeline: [
      ["Phase 1", "Readiness review covering accounts, governance and share structure"],
      ["Phase 2", "Fixing the gaps and preparing disclosures"],
      ["Phase 3", "Working with your issue manager through the regulator's review"],
    ],
    timelineNote: "Preparing for an IPO is a long project. How long depends mostly on the state of your accounts and on regulatory review.",
    faqs: [
      ["Can you guarantee approval?", "No. Approval is the regulator's decision. Our job is to make sure your application is complete, consistent and ready for questions."],
      ["Do you replace the issue manager?", "No. A licensed issue manager runs the offer. We prepare your company and support you throughout."],
      ["Does a private company need to convert first?", "Shares are offered to the public by a public company, so conversion is normally one of the early steps. We plan it with you."],
      ["What usually causes delays?", "Weak accounting records, unclear shareholdings and related-party transactions. We look at these first."],
    ],
  },
  global: {
    audience: [
      ["Exporters of goods", "Tea, textiles, handicrafts and more. We help with registration, costing and the paperwork behind each payment."],
      ["IT and service companies", "Your clients are abroad. We set up invoicing, contracts and tax treatment for foreign income."],
      ["Businesses opening abroad", "We compare structures and explain what Nepali rules allow before you commit money."],
    ],
    needs: [
      "Company registration, PAN and VAT certificates",
      "Countries you sell to, or plan to",
      "Sample contracts and invoices",
      "Bank details for foreign receipts",
      "Product details and shipping terms, for goods",
      "Agreements with any related company abroad",
    ],
    timeline: [
      ["First", "We map where you sell, how you are paid and which rules apply"],
      ["Next", "We arrange registrations and set up pricing, invoices and records"],
      ["Ongoing", "We support filings, foreign receipts and new markets"],
    ],
    faqs: [
      ["Do I need an EXIM code?", "Businesses that import or export goods through customs generally need one. We check your case and handle the application."],
      ["Will I be taxed twice?", "Sometimes a tax treaty or foreign tax credit reduces this. It depends on the country and the type of income, so we check before you sign."],
      ["Can my Nepali company invest abroad?", "Foreign investment by Nepali residents is restricted and needs care. We explain what is currently allowed for your type of business before you plan around it."],
      ["Do you work with advisers in other countries?", "Local law needs local advice. We can work alongside an adviser you choose there and keep both sides consistent."],
    ],
  },
  "virtual-cfo": {
    audience: [
      ["Owners making big decisions alone", "Pricing, hiring, borrowing. You get a senior finance partner to think it through with."],
      ["Companies that have outgrown bookkeeping", "Your records are fine, but nobody explains what they mean. We do."],
      ["Businesses with investors or a board", "We prepare the reports and join the meetings where the questions get asked."],
    ],
    needs: [
      "Recent financial statements and management accounts",
      "Bank and loan position",
      "Budget or targets, if you have them",
      "Sales pipeline and main contracts",
      "Headcount and hiring plans",
      "The two or three decisions on your mind right now",
    ],
    timeline: [
      ["First", "We review your finances and agree the numbers to watch"],
      ["Every month", "Results, forecast and a working session with your adviser"],
      ["Every quarter", "A deeper look at strategy, funding and risk"],
    ],
    faqs: [
      ["How is this different from bookkeeping?", "Bookkeeping records what happened. A CFO explains why, shows what is likely next and helps you decide what to do."],
      ["Do I still need an accountant?", "Someone has to keep the books. It can be your own team or our bookkeeping service, with the CFO work built on top."],
      ["How much time do we get?", "It depends on your size and what is going on. We agree the scope at the start and adjust it when your needs change."],
      ["Is our information kept confidential?", "Yes. We share your figures only with the people you name."],
    ],
  },
  "cost-revenue": {
    audience: [
      ["Businesses with sales but no cash", "Revenue looks healthy, yet the account is empty. We find where it goes."],
      ["Owners who suspect leakage", "Discounts, duplicate payments, missing stock. We check it quietly and with evidence."],
      ["Companies setting new prices", "We show the real cost of each product or service before you change the price list."],
    ],
    needs: [
      "Profit and loss for the last one to two years",
      "Supplier invoices and contracts",
      "Price lists and discount rules",
      "Sales reports by product, customer or branch",
      "Payroll summary",
      "Stock reports, if you hold stock",
    ],
    timeline: [
      ["First", "We gather data and agree which areas to examine"],
      ["Next", "We test costs, prices and revenue records and talk to your team"],
      ["Then", "You get a ranked list of fixes with the expected effect of each"],
    ],
    faqs: [
      ["Is this the same as a statutory audit?", "No. A statutory audit gives an opinion on your financial statements. This review looks for ways to improve profit."],
      ["Will it disrupt our staff?", "We need some documents and a few short conversations. We plan them around your busy times."],
      ["How much will we save?", "We cannot promise a figure before looking. After the first review we tell you where the real potential is, or that there is little to find."],
      ["Do you help put the changes in place?", "Yes, if you want us to. We can set up the tracking and check the results with you afterwards."],
    ],
  },
};
