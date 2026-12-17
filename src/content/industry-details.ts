// Longer copy for /industry/[name]. Drafted for the firm: have a CA confirm tax and legal statements when rules change.
// A page whose name is missing here fails the build, so nothing ships half empty.
type Detail = {
  review: string; // "We look at ___ and list what needs fixing first."
  problems: [problem: string, fix: string][];
  faqs: [question: string, answer: string][];
  related: string[]; // service page names
};

export const industryDetails: Record<string, Detail> = {
  ecommerce: {
    review: "your books, VAT position, sales channels and cash cycle",
    problems: [
      ["Margins vanish after fees and returns", "We map your true cost per order, including platform commission, delivery, returns and payment charges, so you price for profit, not just for sales."],
      ["VAT on online and cross-border sales", "We register, file and reconcile VAT across your website, marketplaces and cash-on-delivery partners so every return matches your sales records."],
      ["Cash stuck in stock and COD", "Cash-flow forecasts show when payouts from couriers and marketplaces arrive, so you can order stock before Dashain without a cash crunch."],
      ["Books that investors cannot trust", "Clean monthly accounts and unit-economics reports that are ready for a bank, a PE/VC fund or a due-diligence team."],
    ],
    faqs: [
      ["Do I need to register for VAT if I only sell online?", "The same VAT rules apply online and in a shop. Whether you must register depends on your turnover and what you sell. We check your position and handle the registration if you need it."],
      ["How do you handle cash-on-delivery payments?", "We reconcile courier and marketplace payout reports against your orders, so missing or short payments are caught early and your revenue is recorded correctly."],
      ["Can you work with Daraz, my own website and social selling together?", "Yes. We combine every sales channel into one set of books and show you which channel actually makes money."],
      ["What does monthly support cost?", "It depends on your order volume and how many channels you sell on. We quote after the free discovery call."],
    ],
    related: ["tax-advisory", "bookkeeping", "virtual-cfo", "raising-funds", "cost-revenue"],
  },
  technology: {
    review: "your burn rate, revenue recognition, payroll and share structure",
    problems: [
      ["Runway you can only guess at", "We track burn every month and model best, expected and worst cases, so you know when to hire, when to wait and when to start raising."],
      ["Foreign clients, foreign currency", "We set up invoicing, bank documentation and records for export income so payments from abroad are received and reported properly."],
      ["Share and ESOP promises on paper napkins", "We build a clean cap table, document founder and employee shares and show what each funding round does to everyone's stake."],
      ["Subscription revenue booked the wrong way", "We separate cash received from revenue earned and report MRR, churn and customer acquisition cost the way investors expect to see them."],
    ],
    faqs: [
      ["Are there tax concessions for IT companies in Nepal?", "Concessions for IT and service exports exist, but the conditions are set in the Finance Act and can change each year. We check what applies to you now and keep the paperwork that supports the claim."],
      ["We have no revenue yet. Do we still need accounting?", "Yes. A registered company has filing duties even with no sales, and clean early records make your first funding round much faster."],
      ["Can you prepare us for investor due diligence?", "Yes. We build the financial model, cap table and data room, then help you answer the investor's questions."],
      ["Can you work with the tools we already use?", "Usually, yes. Tell us what you use for billing, payroll and expenses, and we will fit the bookkeeping around it where we can."],
    ],
    related: ["raising-funds", "investor", "virtual-cfo", "global", "compliance"],
  },
  manufacturing: {
    review: "your product costing, stock records, loans and duty payments",
    problems: [
      ["Not knowing what a unit really costs", "We build product costing that includes raw material, labor, power, wastage and overhead, so you can see which products earn and which ones drain cash."],
      ["Raw material prices that move faster than yours", "We model price changes against your margins and stock levels, so you can decide early when to buy, hold or reprice."],
      ["Large orders that need cash up front", "We plan working capital around each big order and prepare the figures a bank needs for a short-term facility."],
      ["Machinery decisions made on instinct", "We compare buying, leasing and upgrading with payback and cash-flow figures before you sign."],
    ],
    faqs: [
      ["Can you help us get a machinery loan?", "Yes. We prepare the project report, projections and supporting documents, and work with you through the bank's questions."],
      ["How do you handle stock and work in progress?", "We set a counting routine and a consistent valuation method, then reconcile physical stock with your books so year-end holds no surprises."],
      ["Are there tax benefits for manufacturers?", "Some industries and locations qualify for concessions. The conditions matter, so we check your registration, location and product before you rely on one."],
      ["Do you visit the factory?", "Where the work needs it, such as costing or a stock review, yes. We agree visits with you at the start."],
    ],
    related: ["cost-revenue", "acquiring-loans", "tax-advisory", "compliance", "business"],
  },
  education: {
    review: "your fee collection, payroll, scholarships and grant records",
    problems: [
      ["Fees arrive late, salaries do not wait", "We build a term-by-term cash plan and a fee follow-up report, so you can see gaps months before payday."],
      ["Scholarships nobody has costed", "We show what each scholarship and discount really costs and help you set a budget the school can sustain."],
      ["Grants with strict reporting rules", "We track each grant separately from day one, so donor reports come straight from your books."],
      ["Expansion plans without a financial plan", "We model a new building, branch or program with enrolment scenarios, so the board can decide with real numbers."],
    ],
    faqs: [
      ["Do schools and colleges have to deal with VAT?", "Many education services are treated differently from ordinary sales, but canteens, shops, rentals and training can change the picture. We review each income stream separately."],
      ["Can you run payroll for teachers and part-time staff?", "Yes. We set up payroll with tax deducted at source and the retirement or social security contributions that apply."],
      ["Can you report to our board or school committee?", "Yes. We prepare a short, plain-language report with income, costs and cash position that non-accountants can follow."],
      ["Do you work with edtech companies too?", "Yes. Edtech businesses usually need a mix of our education and technology work, including subscription reporting and fundraising support."],
    ],
    related: ["bookkeeping", "compliance", "business", "acquiring-loans", "virtual-cfo"],
  },
  goods: {
    review: "your stock, supplier terms, receivables and VAT records",
    problems: [
      ["Money sitting on warehouse shelves", "We show which items move and which do not, so you can cut slow stock and free up cash for what sells."],
      ["Dealers who pay late", "We build receivables ageing, credit limits and a follow-up routine, so sales turn into cash and not just invoices."],
      ["Fuel and transport eating the margin", "We cost each route and customer, so you can see where delivery makes money and where the price needs to change."],
      ["VAT credits lost to missing paperwork", "We match purchase bills with your VAT records as you go, so credits you are entitled to are not missed."],
    ],
    faqs: [
      ["Can you help us get working capital finance?", "Yes. We prepare stock, receivables and cash-flow statements in the form banks ask for, and help you compare the offers."],
      ["We have several warehouses. Can you combine them?", "Yes. We track stock and profit by location and also give you one combined view."],
      ["How often should we count stock?", "Fast-moving and high-value items need frequent small counts. A full count once a year is rarely enough. We set a schedule that fits your size."],
      ["Can you help with import costs?", "Yes. We work out the full landed cost, including duty, freight and clearing, so your selling price covers it."],
    ],
    related: ["acquiring-loans", "bookkeeping", "cost-revenue", "tax-advisory", "global"],
  },
  health: {
    review: "your billing, insurance claims, equipment and department costs",
    problems: [
      ["Insurance claims that take months", "We track every claim from submission to payment, so rejected and overdue ones are chased and not forgotten."],
      ["Expensive equipment, unclear returns", "We compare leasing and buying, plan depreciation and show how many procedures a machine needs to pay for itself."],
      ["Not knowing which department earns", "We split income and cost by department, doctor or location, so decisions rest on facts."],
      ["Doctor payments that are hard to reconcile", "We set up clear fee-sharing calculations and tax deductions, so consultants are paid correctly and on time."],
    ],
    faqs: [
      ["Are health services exempt from VAT?", "Many are treated differently from ordinary sales, but pharmacy sales, cosmetic services and rentals may not be. We go through your income streams one by one."],
      ["Can you help us open a new clinic?", "Yes. We prepare the business plan, investment estimate and loan documents, and set up the accounts before you open."],
      ["Do you see patient information?", "We only need billing and payment figures. We agree with you what data we receive and ask you to leave medical details out."],
      ["Can you support grant-funded health projects?", "Yes. We track each grant's budget and spending separately and prepare the financial reports funders ask for."],
    ],
    related: ["virtual-cfo", "acquiring-loans", "bookkeeping", "compliance", "cost-revenue"],
  },
  travel: {
    review: "your bookings, advance payments, foreign currency and seasonal costs",
    problems: [
      ["A full season, then empty months", "We spread peak-season income across the year in a cash plan, so rent, loans and core staff are covered in the quiet months."],
      ["Advance payments treated as profit", "We keep customer deposits separate until the trip happens, so you never spend money you may need to refund."],
      ["Rates that move between booking and travel", "We record foreign-currency bookings properly and show how rate changes affect each package's margin."],
      ["Guides, porters and seasonal staff", "We set up simple payroll and contractor records with the right tax deductions, even when the team changes every month."],
    ],
    faqs: [
      ["How is VAT handled on tour packages?", "It depends on what is in the package, who buys it and how it is paid for. We review your typical packages and set up invoices that treat each part correctly."],
      ["Can you reconcile online booking platforms?", "Yes. We match platform payouts, commission and cancellations to your own booking list."],
      ["We run a hotel and a trekking agency. Can you handle both?", "Yes. We keep separate results for each business so you can see how each one performs."],
      ["Can you help us finance a new property or vehicles?", "Yes. We prepare seasonal cash-flow projections that show the lender how repayments fit your busy and quiet months."],
    ],
    related: ["bookkeeping", "tax-advisory", "acquiring-loans", "business", "compliance"],
  },
  energy: {
    review: "your project costs, loan terms, licenses and revenue contracts",
    problems: [
      ["Project costs that drift past budget", "We track spending against budget by contract and milestone, so overruns show up while you can still act."],
      ["Long paybacks that are hard to explain", "We build a full-life project model with returns, debt cover and sensitivity cases that lenders and investors can test."],
      ["Deciding what counts as an asset", "We separate capital costs from running costs and set depreciation schedules that hold up in an audit."],
      ["Many partners, many reports", "We prepare one set of reliable figures and shape it for shareholders, lenders, donors and regulators."],
    ],
    faqs: [
      ["Can you build a model for a hydropower or solar project?", "Yes. We model construction, financing, generation and tariff assumptions, and show which ones matter most to your return."],
      ["Do you help with bank consortium loans?", "Yes. We prepare the financial information package and support you through the lenders' questions."],
      ["Are there tax concessions for energy projects?", "Concessions have been offered for some energy projects, with conditions on dates and license type. We check what applies to yours before it goes into the model."],
      ["Can you take an energy company towards an IPO?", "Yes. We help clean up the financial statements, governance and disclosures before you appoint an issue manager."],
    ],
    related: ["acquiring-loans", "ipo", "business", "raising-funds", "compliance"],
  },
  retail: {
    review: "your POS data, stock, supplier credit and shop-level costs",
    problems: [
      ["Busy tills, thin profit", "We compare margin by product and shop, so you promote what earns and stop discounting what does not."],
      ["Stock that disappears", "We reconcile POS sales with purchases and stock counts, so shrinkage is found and measured."],
      ["Festive buying that ties up cash", "We plan Dashain and Tihar purchasing around supplier credit and expected sales, so January does not hurt."],
      ["Every branch keeps books its own way", "We set up one chart of accounts and one closing routine, so you can compare branches fairly."],
    ],
    faqs: [
      ["Can you use data from our POS system?", "In most cases, yes. If your POS can export sales, we can reconcile it with your bank, wallet payments and stock."],
      ["Should each branch be a separate company?", "Usually not, but ownership, risk and tax can change the answer. We explain the options before you register anything."],
      ["How do loyalty points and gift vouchers work in the books?", "They are promises you still have to keep, so they need to be recorded as such. We set this up and show what the program really costs."],
      ["Can you help us decide whether to open another shop?", "Yes. We model rent, staffing, stock and break-even sales, so you know what the new shop must achieve."],
    ],
    related: ["bookkeeping", "cost-revenue", "tax-advisory", "business", "acquiring-loans"],
  },
};
