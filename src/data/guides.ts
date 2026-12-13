export interface CityGuide {
  citySlug: string;
  cityName: string;
  state: string;
  calcPath: string;
  title: string;
  metaDescription: string;
  stampSummary: string;
  regSummary: string;
  gstSummary: string;
  modtSummary: string;
  portalUrl: string;
  portalName: string;
  samplePriceLabel: string;
  sampleBreakdown: { item: string; amount: string }[];
  keyRules: string[];
  faqs: { q: string; a: string }[];
}

export const CITY_GUIDES: CityGuide[] = [
  {
    citySlug: 'pune',
    cityName: 'Pune',
    state: 'Maharashtra',
    calcPath: '/pune/wagholi-pmc',
    title: 'Pune Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'Complete FY 2026–27 Pune flat cost guide: PMC/PCMC 7% (6% women) vs Gram Panchayat stamp duty, ₹30,000 registration cap, 5%/1% GST (90 sqm cap), and Maharashtra MODT.',
    stampSummary: '7.0% Men / Joint · 6.0% Women-Only (PMC & PCMC); 3.0%–5.0% in Rural/GP limits',
    regSummary: '1.0% of Agreement/RR Value, capped at ₹30,000 (properties above ₹30L)',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 90 sqm carpet); 0% Ready (OC) / Resale',
    modtSummary: '0.3% of Loan Amount (capped at ₹20L) + ₹1,300 NOI + ₹118 CERSAI',
    portalUrl: 'https://igrmaharashtra.gov.in',
    portalName: 'IGR Maharashtra',
    samplePriceLabel: '₹75 Lakh Under-Construction 2BHK (PMC/PCMC, Male Buyer)',
    sampleBreakdown: [
      { item: 'Base Agreement Value', amount: '₹75,00,000' },
      { item: 'Stamp Duty (7% incl. LBT + Metro Cess)', amount: '₹5,25,000' },
      { item: 'Registration Fee (Capped)', amount: '₹30,000' },
      { item: 'GST (5% Under-Construction)', amount: '₹3,75,000' },
      { item: 'Section 194-IA TDS (1% — deducted from seller, not extra)', amount: '₹75,000 (part of price)' },
    ],
    keyRules: [
      'Maharashtra’s 1% women’s stamp duty concession applies ONLY when every purchaser on the Agreement for Sale is a woman (joint male + female pays the full 7% rate).',
      'Pune is NOT among the 6 notified GST metros, so the affordable housing 1% GST carpet-area threshold is 90 sqm (approx. 968 sq ft) up to ₹45 lakh.',
      'Stamp duty is always charged on the higher of Agreement Value or Ready Reckoner (ASR) value.',
      'For properties priced at ₹50 lakh or above, the buyer must deduct 1% TDS u/s 194-IA and deposit it via Form 26QB within 30 days from month-end.',
    ],
    faqs: [
      {
        q: 'What is the stamp duty in Pune PMC and PCMC in 2026?',
        a: 'Inside Pune Municipal Corporation (PMC) and PCMC limits (including merged villages like Wagholi), stamp duty is 7% for male or joint (male + female) buyers and 6% for women-only buyers, inclusive of 1% LBT and 1% Metro Cess.',
      },
      {
        q: 'Is GST applicable on ready-to-move or resale flats in Pune?',
        a: 'No. Properties with a valid Occupancy Certificate (OC) and all secondary resale flats attract 0% GST. However, resale brokerage attracts 18% GST on the brokerage fee if the broker is GST-registered.',
      },
      {
        q: 'What is the maximum registration fee in Pune?',
        a: 'Registration fee in Maharashtra is 1% of the property value, capped at ₹30,000 for properties valued above ₹30 lakh.',
      },
    ],
  },
  {
    citySlug: 'mumbai',
    cityName: 'Mumbai',
    state: 'Maharashtra',
    calcPath: '/mumbai/bmc-stamp-duty-calculator',
    title: 'Mumbai Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Mumbai BMC stamp duty (6% men / 5% women), ₹30,000 registration cap, 60 sqm GST metro rule, resale brokerage + 18% GST, and Maharashtra MODT charges.',
    stampSummary: '6.0% Men / Joint · 5.0% Women-Only (5% base + 1% Metro Cess in BMC)',
    regSummary: '1.0% of Agreement/RR Value, capped at ₹30,000',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm carpet); 0% Ready (OC) / Resale',
    modtSummary: '0.3% of Loan Amount (capped at ₹20L) + ₹1,300 NOI + ₹118 CERSAI',
    portalUrl: 'https://igrmaharashtra.gov.in',
    portalName: 'IGR Maharashtra',
    samplePriceLabel: '₹1.65 Cr Resale 2BHK (Mumbai BMC, Male Buyer)',
    sampleBreakdown: [
      { item: 'Base Sale Consideration', amount: '₹1,65,00,000' },
      { item: 'Stamp Duty (6% BMC)', amount: '₹9,90,000' },
      { item: 'Registration Fee (Capped)', amount: '₹30,000' },
      { item: 'GST on Resale Flat', amount: '₹0' },
      { item: 'Resale Brokerage (1% + 18% GST, negotiable)', amount: '₹1,94,700' },
    ],
    keyRules: [
      'Mumbai falls under the 6 notified GST metros, so the 1% affordable housing GST cap is 60 sqm carpet area (up to ₹45 lakh).',
      'Women-only buyers save 1% (₹1.65 lakh on a ₹1.65 Cr flat) under Maharashtra GR dated 1 Apr 2021; the earlier 15-year resale restriction to male buyers was deleted in May 2023.',
      'Verify society transfer fees (capped at ₹25,000 under Maharashtra Co-operative Societies Model Bye-Laws) separately from brokerage.',
    ],
    faqs: [
      {
        q: 'How much is stamp duty in Mumbai BMC for women buyers?',
        a: 'Women-only buyers pay 5% stamp duty in Mumbai BMC (4% base + 1% Metro Cess), saving 1% compared to the 6% rate for male or joint male+female buyers.',
      },
      {
        q: 'Do I pay MODT if I take a home loan in Mumbai?',
        a: 'Yes. Under Article 6 of the Maharashtra Stamp Act, Notice of Intimation / MODT stamp duty is 0.3% of the loan amount (capped at ₹20 lakh) plus ₹1,300 NOI filing and ₹118 CERSAI fee.',
      },
    ],
  },
  {
    citySlug: 'bengaluru',
    cityName: 'Bengaluru',
    state: 'Karnataka',
    calcPath: '/bengaluru/bbmp-flat-cost-calculator',
    title: 'Bengaluru Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Bengaluru BBMP stamp duty (5.6% effective above ₹45L), 1% uncapped registration, GST, and Karnataka MODT charges.',
    stampSummary: '5.6% effective above ₹45L (5% base + 10% surcharge + 2% cess); lower slabs below ₹45L',
    regSummary: '1.0% of property value (no ₹30,000 cap)',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm carpet); 0% Ready (OC) / Resale',
    modtSummary: '0.5% of Loan Amount (Karnataka MODT)',
    portalUrl: 'https://kaveri.karnataka.gov.in',
    portalName: 'Kaveri Online Services',
    samplePriceLabel: '₹1.10 Cr Under-Construction 3BHK (Bengaluru BBMP)',
    sampleBreakdown: [
      { item: 'Base Agreement Value', amount: '₹1,10,00,000' },
      { item: 'Stamp Duty (5.6% BBMP Urban)', amount: '₹6,16,000' },
      { item: 'Registration Fee (1% Uncapped)', amount: '₹1,10,000' },
      { item: 'GST (5% Under-Construction)', amount: '₹5,50,000' },
    ],
    keyRules: [
      'Unlike Maharashtra, Karnataka has NO ₹30,000 cap on registration fees—you pay a flat 1% on the entire registered value.',
      'Bengaluru is one of the 6 GST metros (60 sqm carpet-area cap for 1% affordable GST).',
      'Always cross-check Guidance Value on Kaveri 2.0 before executing the Sale Deed.',
    ],
    faqs: [
      {
        q: 'Is there a women buyer stamp duty discount in Bengaluru?',
        a: 'No. Karnataka applies uniform stamp duty rates for male, female, and joint property buyers.',
      },
      {
        q: 'What is the registration charge for a ₹1 Crore flat in Bengaluru?',
        a: 'At 1% uncapped, registration costs ₹1,00,000 on a ₹1 Crore flat in Bengaluru, in addition to stamp duty and cess.',
      },
    ],
  },
  {
    citySlug: 'hyderabad',
    cityName: 'Hyderabad',
    state: 'Telangana',
    calcPath: '/hyderabad/ghmc-flat-cost-calculator',
    title: 'Hyderabad Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Hyderabad GHMC flat cost guide: 4% stamp duty + 1.5% transfer duty + 0.5% registration (6% total statutory), GST & Telangana MODT.',
    stampSummary: '5.5% combined (4.0% Stamp Duty + 1.5% Transfer Duty in GHMC)',
    regSummary: '0.5% of property value (no ₹30,000 cap)',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm carpet); 0% Ready / Resale',
    modtSummary: '0.5% of Loan Amount (Telangana MODT)',
    portalUrl: 'https://registration.telangana.gov.in',
    portalName: 'IGRS Telangana',
    samplePriceLabel: '₹95 Lakh Under-Construction 3BHK (Hyderabad GHMC)',
    sampleBreakdown: [
      { item: 'Base Agreement Value', amount: '₹95,00,000' },
      { item: 'Stamp + Transfer Duty (5.5%)', amount: '₹5,22,500' },
      { item: 'Registration Fee (0.5%)', amount: '₹47,500' },
      { item: 'GST (5% Under-Construction)', amount: '₹4,75,000' },
    ],
    keyRules: [
      'Telangana splits statutory conveyance charges cleanly into 4% Stamp Duty + 1.5% Transfer Duty + 0.5% Registration = 6% total.',
      'Hyderabad is a notified GST metro (60 sqm carpet-area cap for 1% affordable GST).',
    ],
    faqs: [
      {
        q: 'What is the total stamp duty and registration percentage in Hyderabad?',
        a: 'In Hyderabad GHMC limits, total statutory conveyance cost is 6% (4% stamp duty + 1.5% transfer duty + 0.5% registration), uniform across genders.',
      },
    ],
  },
  {
    citySlug: 'delhi',
    cityName: 'Delhi',
    state: 'Delhi NCT',
    calcPath: '/delhi/nct-stamp-duty-calculator',
    title: 'Delhi Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Delhi NCT stamp duty (6% men, 4% women, 5% joint), 1% registration fee, circle rate rules, and GST.',
    stampSummary: '6.0% Men · 4.0% Women-Only · 5.0% Joint (Male + Female)',
    regSummary: '1.0% of consideration / circle rate value',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm); 0% Ready / Resale',
    modtSummary: 'Per Delhi Stamp Act / Lender Equitable Mortgage norms',
    portalUrl: 'https://doris.delhigovt.nic.in',
    portalName: 'DORIS Delhi',
    samplePriceLabel: '₹1.50 Cr Resale Flat (Delhi NCT, Women Buyer)',
    sampleBreakdown: [
      { item: 'Base Sale Value', amount: '₹1,50,00,000' },
      { item: 'Stamp Duty (4% Women Buyer)', amount: '₹6,00,000' },
      { item: 'Registration Fee (1%)', amount: '₹1,50,000' },
      { item: 'GST (Resale)', amount: '₹0' },
    ],
    keyRules: [
      'Delhi offers one of India’s largest women’s stamp duty rebates: 2% savings (4% vs 6%) for women-only buyers and 1% savings (5%) for joint male + female ownership.',
      'Verify Delhi category-wise circle rates (Category A to H) on DORIS before drafting the Sale Deed.',
    ],
    faqs: [
      {
        q: 'How much stamp duty do joint husband-and-wife buyers pay in Delhi?',
        a: 'Joint male + female ownership attracts 5% stamp duty in Delhi NCT (midway between 6% for men and 4% for women-only), plus 1% registration.',
      },
    ],
  },
  {
    citySlug: 'gurgaon',
    cityName: 'Gurgaon',
    state: 'Haryana',
    calcPath: '/gurgaon/haryana-urban-flat-cost',
    title: 'Gurgaon Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Gurgaon Haryana Urban stamp duty (7% men, 5% women, 6% joint), slab-based registration fees, and NCR GST rules.',
    stampSummary: '7.0% Men · 5.0% Women-Only · 6.0% Joint (Haryana Urban)',
    regSummary: 'Slab-based registration fee (capped up to ₹50,000 on high-value deeds)',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm NCR); 0% Ready / Resale',
    modtSummary: 'Per Haryana Stamp Act & lender mortgage norms',
    portalUrl: 'https://jamabandi.nic.in',
    portalName: 'Jamabandi Haryana',
    samplePriceLabel: '₹1.80 Cr High-Rise Apartment (Gurgaon Urban, Joint Buyers)',
    sampleBreakdown: [
      { item: 'Base Agreement Value', amount: '₹1,80,00,000' },
      { item: 'Stamp Duty (6% Joint Urban)', amount: '₹10,80,000' },
      { item: 'Registration Fee (Slab Cap)', amount: '₹50,000' },
      { item: 'GST (5% Under-Construction)', amount: '₹9,00,000' },
    ],
    keyRules: [
      'Women-only buyers in Gurgaon urban limits save 2% (5% vs 7%), and joint buyers pay 6%.',
      'Gurgaon falls under Delhi NCR for the 60 sqm GST metro affordable-housing cap.',
    ],
    faqs: [
      {
        q: 'What is the stamp duty in Gurgaon for a female buyer?',
        a: 'Female buyers pay 5% stamp duty in Gurgaon urban municipal limits, compared to 7% for male buyers and 6% for joint ownership.',
      },
    ],
  },
  {
    citySlug: 'noida',
    cityName: 'Noida & Greater Noida',
    state: 'Uttar Pradesh',
    calcPath: '/noida/up-stamp-duty-calculator',
    title: 'Noida & Greater Noida Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Noida UP stamp duty (7% with ₹10,000 women rebate on first ₹10L), 1% registration, circle rate checks & NCR GST.',
    stampSummary: '7.0% Men / Joint · 7.0% Women minus ₹10,000 flat rebate (on first ₹10L)',
    regSummary: '1.0% of property value',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm NCR); 0% Ready / Resale',
    modtSummary: 'Per UP Stamp Act & lender mortgage norms',
    portalUrl: 'https://igrsup.gov.in',
    portalName: 'IGRS UP',
    samplePriceLabel: '₹1.20 Cr Apartment (Noida, Women Buyer)',
    sampleBreakdown: [
      { item: 'Base Agreement Value', amount: '₹1,20,00,000' },
      { item: 'Stamp Duty (7% less ₹10k rebate)', amount: '₹8,30,000' },
      { item: 'Registration Fee (1%)', amount: '₹1,20,000' },
      { item: 'GST (5% Under-Construction)', amount: '₹6,00,000' },
    ],
    keyRules: [
      'In Uttar Pradesh, the women’s 1% rebate is capped at ₹10,000 (applying only to the first ₹10 lakh of value), NOT on the full flat price.',
      'Verify Noida Authority / Greater Noida Authority transfer memorandum (TM) charges separately on resale flats.',
    ],
    faqs: [
      {
        q: 'Does UP give a full 1% women stamp duty discount on a ₹1 Cr flat in Noida?',
        a: 'No. The UP women’s rebate is capped at ₹10,000 (1% on the first ₹10 lakh of consideration), so a ₹1 Cr flat incurs ₹6,90,000 stamp duty instead of ₹7,00,000.',
      },
    ],
  },
  {
    citySlug: 'chennai',
    cityName: 'Chennai',
    state: 'Tamil Nadu',
    calcPath: '/chennai/tamil-nadu-flat-cost',
    title: 'Chennai Stamp Duty, Registration & GST Guide (FY 2026–27)',
    metaDescription: 'FY 2026–27 Chennai Tamil Nadu stamp duty (7%), registration charges (4% on conveyance / 2% on construction agreement), and 60 sqm GST metro rules.',
    stampSummary: '7.0% Stamp Duty (uniform across genders)',
    regSummary: '4.0% Registration on Sale Deed (note: split UDS + Construction Agreement structures differ)',
    gstSummary: '5% Under-Construction (1% Affordable up to ₹45L & 60 sqm metro); 0% Ready / Resale',
    modtSummary: '0.5% of Loan Amount (capped per TN Stamp Act)',
    portalUrl: 'https://tnreginet.gov.in',
    portalName: 'TNREGINET',
    samplePriceLabel: '₹90 Lakh Resale Flat (Chennai Urban)',
    sampleBreakdown: [
      { item: 'Base Sale Value', amount: '₹90,00,000' },
      { item: 'Stamp Duty (7%)', amount: '₹6,30,000' },
      { item: 'Registration Fee (4%)', amount: '₹3,60,000' },
      { item: 'GST (Resale)', amount: '₹0' },
    ],
    keyRules: [
      'For under-construction flats in Tamil Nadu, builders typically execute a separate UDS (Undivided Share of Land) Sale Deed and a Construction Agreement—effective combined stamp + registration is lower than 11% on full value. Use our SRO override to match your UDS split.',
      'Chennai is one of the 6 GST metros (60 sqm carpet-area cap for 1% affordable GST).',
    ],
    faqs: [
      {
        q: 'Why does Chennai stamp duty + registration look higher on resale flats?',
        a: 'In Tamil Nadu, conveyance deeds carry 7% stamp duty plus 4% registration (11% total). Under-construction purchases split into UDS + Construction Agreement pay lower effective duty on the construction portion.',
      },
    ],
  },
];

export function getGuideByCity(citySlug: string): CityGuide | undefined {
  return CITY_GUIDES.find((g) => g.citySlug === citySlug);
}
