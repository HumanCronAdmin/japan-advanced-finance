// Decision tree graph
const decisionTree = {
  start: {
    id: "start",
    question: "Are you a US citizen or green card holder?",
    options: [
      { label: "Yes", next: "us_rsu" },
      { label: "No", next: "nonus_rsu" }
    ]
  },
  us_rsu: {
    id: "us_rsu",
    question: "Do you receive RSU or stock compensation from your employer?",
    options: [
      { label: "Yes", next: "us_rsu_nisa" },
      { label: "No", next: "us_nisa_maxed" }
    ]
  },
  us_rsu_nisa: {
    id: "us_rsu_nisa",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["us-nisa", "rsu", "post-nisa"] },
      { label: "No", result: ["us-nisa", "rsu"] },
      { label: "Not sure", result: ["us-nisa", "rsu"] }
    ]
  },
  us_nisa_maxed: {
    id: "us_nisa_maxed",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["us-nisa", "post-nisa"] },
      { label: "No", result: ["us-nisa"] },
      { label: "Not sure", result: ["us-nisa"] }
    ]
  },
  nonus_rsu: {
    id: "nonus_rsu",
    question: "Do you receive RSU or stock compensation from your employer?",
    options: [
      { label: "Yes", next: "nonus_rsu_years" },
      { label: "No", next: "nonus_years" }
    ]
  },
  nonus_rsu_years: {
    id: "nonus_rsu_years",
    question: "How long have you lived in Japan?",
    options: [
      { label: "Less than 5 years", result: ["rsu"] },
      { label: "5 to 10 years", next: "nonus_rsu_visa" },
      { label: "More than 10 years", next: "nonus_rsu_visa_long" }
    ]
  },
  nonus_rsu_visa: {
    id: "nonus_rsu_visa",
    question: "What is your visa type?",
    options: [
      { label: "Table 1 (work visa: Engineer, Humanities, etc.)", result: ["rsu"] },
      { label: "Table 2 (PR, Spouse of Japanese National)", result: ["rsu", "inheritance"] },
      { label: "Other / Not sure", result: ["rsu"] }
    ]
  },
  nonus_rsu_visa_long: {
    id: "nonus_rsu_visa_long",
    question: "What is your visa type?",
    options: [
      { label: "Table 1 (work visa: Engineer, Humanities, etc.)", result: ["rsu", "inheritance"] },
      { label: "Table 2 (PR, Spouse of Japanese National)", result: ["rsu", "inheritance", "post-nisa"] },
      { label: "Other / Not sure", result: ["rsu", "inheritance"] }
    ]
  },
  nonus_years: {
    id: "nonus_years",
    question: "How long have you lived in Japan?",
    options: [
      { label: "Less than 5 years", next: "nonus_nisa_short" },
      { label: "5 to 10 years", next: "nonus_visa_mid" },
      { label: "More than 10 years", next: "nonus_visa_long" }
    ]
  },
  nonus_nisa_short: {
    id: "nonus_nisa_short",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["post-nisa"] },
      { label: "No", result: ["post-nisa"] },
      { label: "Not sure", result: ["post-nisa"] }
    ]
  },
  nonus_visa_mid: {
    id: "nonus_visa_mid",
    question: "What is your visa type?",
    options: [
      { label: "Table 1 (work visa: Engineer, Humanities, etc.)", next: "nonus_nisa_mid_t1" },
      { label: "Table 2 (PR, Spouse of Japanese National)", next: "nonus_nisa_mid_t2" },
      { label: "Other / Not sure", next: "nonus_nisa_mid_t1" }
    ]
  },
  nonus_nisa_mid_t1: {
    id: "nonus_nisa_mid_t1",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["post-nisa"] },
      { label: "No", result: ["post-nisa"] },
      { label: "Not sure", result: ["post-nisa"] }
    ]
  },
  nonus_nisa_mid_t2: {
    id: "nonus_nisa_mid_t2",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["inheritance", "post-nisa"] },
      { label: "No", result: ["inheritance"] },
      { label: "Not sure", result: ["inheritance"] }
    ]
  },
  nonus_visa_long: {
    id: "nonus_visa_long",
    question: "What is your visa type?",
    options: [
      { label: "Table 1 (work visa: Engineer, Humanities, etc.)", next: "nonus_nisa_long_t1" },
      { label: "Table 2 (PR, Spouse of Japanese National)", next: "nonus_nisa_long_t2" },
      { label: "Other / Not sure", next: "nonus_nisa_long_t1" }
    ]
  },
  nonus_nisa_long_t1: {
    id: "nonus_nisa_long_t1",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["inheritance", "post-nisa"] },
      { label: "No", result: ["inheritance"] },
      { label: "Not sure", result: ["inheritance"] }
    ]
  },
  nonus_nisa_long_t2: {
    id: "nonus_nisa_long_t2",
    question: "Have you maxed your NISA contributions?",
    options: [
      { label: "Yes", result: ["inheritance", "post-nisa"] },
      { label: "No", result: ["inheritance"] },
      { label: "Not sure", result: ["inheritance"] }
    ]
  }
};

// Case study content
const caseStudies = [
  {
    id: "us-nisa",
    title: "US Citizens & NISA/iDeCo",
    anchor: "us-nisa",
    problem: "There is a widespread belief that Americans in Japan cannot use NISA at all. The reality is more nuanced — and getting it wrong means missing significant tax-advantaged investment opportunities.",
    keyFacts: [
      "US citizens are subject to PFIC (Passive Foreign Investment Company) rules, which make holding most Japanese mutual funds in NISA extremely costly from a US tax perspective. Annual PFIC reporting on Form 8621 is required, and the default Section 1291 \"excess distribution\" regime can result in punitive US tax rates.",
      "However, Interactive Brokers Securities Japan (IBSJ) offers NISA accounts that can hold US-domiciled ETFs (e.g., VT, VTI, VXUS). Since these are US funds, they are not PFICs — avoiding the entire problem.",
      "iDeCo presents a different challenge: the US-Japan Tax Treaty (Article 17) provides some guidance on pension treatment, but the IRS has not issued definitive rulings on whether iDeCo contributions are deductible for US tax purposes. Most US-licensed CPAs advise contributing anyway for the Japanese tax deduction while reporting the account on FBAR and Form 8938.",
      "US citizens must also file FBAR (FinCEN 114) for all foreign accounts exceeding $10,000 in aggregate, and Form 8938 (FATCA) if thresholds are met. NISA and iDeCo accounts count toward these thresholds."
    ],
    sources: "r/JapanFinance wiki, RetireJapan, Japan Times, Bogleheads non-US investing forum",
    cta: { text: "NISA Investment Guide \u2192", href: "https://humancronadmin.github.io/nisa-investment-guide/" }
  },
  {
    id: "rsu",
    title: "RSU Tax Filing Step-by-Step",
    anchor: "rsu",
    problem: "When Restricted Stock Units vest, they become employment income in Japan — taxable at your marginal rate. Many tech workers at global companies fail to declare this, risking back taxes, penalties, and interest from the NTA.",
    keyFacts: [
      "RSU vesting creates employment income (kyuyo shotoku) on the vest date. The taxable amount is: Fair Market Value on vest date \u00d7 TTS rate (telegraphic transfer selling rate published by your bank) \u00d7 number of shares vested. This must be reported as salary income even if your employer did not withhold Japanese tax.",
      "You must file a kakutei shinkoku (final tax return) using Form B. RSU income goes on Schedule 9 Section 3 (\u7d66\u4e0e\u6240\u5f97\u306e\u5185\u8a33\u66f8). If your employer is a foreign entity with no Japanese payroll, you are responsible for the full tax payment.",
      "Yotei nozei (prepaid tax installments) applies: if your tax bill exceeds \u00a5150,000 from income without withholding, the NTA will send payment notices for estimated tax in July and November following the filing year.",
      "When you later sell the shares, capital gains tax applies at 20.315% (income tax 15.315% + resident tax 5%) on the difference between sale price and the FMV on vest date. The vest-date FMV becomes your cost basis.",
      "Double taxation relief: if your US employer withheld US federal tax on the RSU income, you can claim a foreign tax credit (gaikoku zeiaku kojo) on your Japanese return, subject to limitations."
    ],
    sources: "Shimada & Associates, RetireJapan, Baker McKenzie Japan tax guides",
    cta: { text: "Japan Tax Calculator \u2192", href: "https://humancronadmin.github.io/japan-tax-calculator/" }
  },
  {
    id: "inheritance",
    title: "Inheritance Tax for Foreign Residents",
    anchor: "inheritance",
    problem: "Japan's inheritance tax (sozokuzei) can reach 55% on large estates. Whether worldwide or Japan-only assets are taxed depends on your visa type, how long you have lived in Japan, and the domicile of the deceased — a complex matrix that catches many long-term residents off guard.",
    keyFacts: [
      "Unlimited taxpayer (all worldwide assets taxed): You become an unlimited taxpayer if you have a domicile (jusho) in Japan AND have lived in Japan for more than 10 of the past 15 years. Permanent residents and long-term Table 2 visa holders almost always qualify.",
      "Limited taxpayer (only Japan-situs assets taxed): If you hold a Table 1 visa (work visa like Engineer/Specialist in Humanities) and have lived in Japan for less than 10 of the past 15 years, you are generally treated as a limited taxpayer for inheritance/gift tax purposes.",
      "The 10-year rule: Even after leaving Japan, if both the deceased and the heir had a domicile in Japan within 10 years before the date of death, worldwide assets may still be subject to Japanese inheritance tax.",
      "Rates are progressive: 10% on the first \u00a510M of each statutory heir's share, rising through brackets to 55% on amounts exceeding \u00a5600M. A basic deduction of \u00a530M + (\u00a56M \u00d7 number of statutory heirs) applies.",
      "Spouse deduction: a surviving spouse can inherit up to \u00a5160M or their statutory share (whichever is greater) tax-free. This is one of the most powerful deductions available."
    ],
    sources: "r/JapanFinance wiki, PwC Japan, Vialto Partners (formerly PwC Global Mobility)",
    cta: null
  },
  {
    id: "post-nisa",
    title: "After Maxing NISA: What Next?",
    anchor: "post-nisa",
    problem: "The new NISA system (2024\u2013) has a lifetime contribution cap of \u00a518 million (\u00a53.6M tsumitate + \u00a514.4M growth). Once you reach this cap, where should additional investments go?",
    keyFacts: [
      "Tokutei koza (specific account / \u7279\u5b9a\u53e3\u5ea7): The standard taxable brokerage account in Japan. Capital gains and dividends are taxed at 20.315% (15.315% income tax + 5% resident tax). If you choose \"withholding at source\" (gensen chosu ari), your broker handles the tax automatically and you may not need to file a return for this income.",
      "iDeCo top-up: If you haven't maxed your iDeCo contributions, this is the next most tax-efficient option. Employee contribution limits vary by employment type (\u00a512,000\u2013\u00a568,000/month). Contributions are fully deductible from income tax. Withdrawals after 60 are taxed favorably as retirement income (taishoku shotoku) or pension income (zatsu shotoku).",
      "Interactive Brokers Securities Japan (IBSJ): For access to global markets, IBSJ offers a tokutei koza with access to US-listed ETFs, individual stocks, bonds, and options. Useful for diversifying beyond the limited fund selection at major Japanese brokers.",
      "Japanese Government Bonds (JGBs / Kojin muke kokusai): The 10-year variable-rate JGB (hendobi) offers a guaranteed minimum yield of 0.05% with inflation protection. Low risk, high liquidity (redeemable after 1 year). Interest is taxed at 20.315%. Suitable for the bond/cash allocation of your portfolio."
    ],
    sources: "RetireJapan, Bogleheads non-US investing forum",
    cta: { text: "NISA Investment Guide \u2192", href: "https://humancronadmin.github.io/nisa-investment-guide/" }
  }
];

// Cross-link data
const crossLinks = [
  {
    title: "Japan Tax Calculator",
    description: "Calculate your Japanese income tax, resident tax, and social insurance with RSU support.",
    href: "https://humancronadmin.github.io/japan-tax-calculator/"
  },
  {
    title: "NISA Investment Guide",
    description: "Compare NISA-eligible funds, understand tsumitate vs growth, and build your allocation.",
    href: "https://humancronadmin.github.io/nisa-investment-guide/"
  },
  {
    title: "Money Transfer Japan",
    description: "Compare international transfer services for sending money to and from Japan.",
    href: "https://humancronadmin.github.io/money-transfer-japan/"
  }
];

const DISCLAIMER = "This site provides general information only and does not constitute tax, legal, or financial advice. It is not a substitute for professional consultation with a licensed zeirishi (tax accountant) or other qualified professional. The authors are not licensed tax practitioners under Japan\u2019s Zeirishi Act. Always verify information with official sources (NTA, treaty texts) before making financial decisions.";
