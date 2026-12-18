export type OwnerType = 'male' | 'women' | 'joint';
export type DealType = 'uc' | 'ready_builder' | 'resale';

export interface ZoneConfig {
  id: string;
  citySlug: string;
  localitySlug: string;
  name: string;
  state: string;
  stamp: Record<OwnerType, number>;
  womenFlatDiscount?: number;
  regPct: number;
  regCap: number | null;
  gstMetro: boolean;
  modtLabel: string;
  portal: string;
  caveat: string;
  defaultPriceL: number;
}

export const DEFAULT_PROPERTY_PRICE_L = 100;

export const ZONES: ZoneConfig[] = [
  {
    id: 'pune_pmc',
    citySlug: 'pune',
    localitySlug: 'wagholi-pmc',
    name: 'Pune — PMC (Kharadi, Baner, Wagholi, Manjari Bk)',
    state: 'Maharashtra',
    stamp: { male: 7.0, women: 6.0, joint: 7.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,300 NOI + ₹118 CERSAI (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'PMC limits (including merged villages such as Wagholi, Manjari Budruk, Mahalunge, and Sus): modeled at 7% (6% women-only). Pune is a non-GST metro (90 sqm affordable cap); confirm jurisdiction and applicable cess with IGR Maharashtra.',
    defaultPriceL: 78,
  },
  {
    id: 'pune_pcmc',
    citySlug: 'pune',
    localitySlug: 'pcmc-wakad-punawale-calculator',
    name: 'Pune — PCMC (Wakad, Punawale, Tathawade, Moshi)',
    state: 'Maharashtra',
    stamp: { male: 7.0, women: 6.0, joint: 7.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'PCMC municipal limits are modeled at 7% (6% women-only), including applicable local surcharges. Verify exact charges and property jurisdiction with IGR Maharashtra.',
    defaultPriceL: 75,
  },
  {
    id: 'pune_pmrda',
    citySlug: 'pune',
    localitySlug: 'pmrda-hinjewadi-manjari-khurd',
    name: 'Pune — PMRDA Village / Fringe (Hinjewadi, Maan, Manjari Khurd)',
    state: 'Maharashtra',
    stamp: { male: 4.0, women: 3.0, joint: 4.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'PMRDA village / Gram Panchayat areas are modeled at 4% (3% rural base + 1% ZP cess; 3% for women-only). Confirm exact village SRO rate and any notified metro cess on IGR Maharashtra.',
    defaultPriceL: 72,
  },
  {
    id: 'pune_mc',
    citySlug: 'pune',
    localitySlug: 'municipal-council-talegaon-chakan',
    name: 'Pune — Municipal Councils (Talegaon, Chakan, Daund, Lonavala)',
    state: 'Maharashtra',
    stamp: { male: 5.0, women: 4.0, joint: 5.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Municipal council rates and applicable local cess vary. This 5% rate is an estimate; verify the exact rate with the local SRO before purchase.',
    defaultPriceL: 48,
  },
  {
    id: 'pune_gp',
    citySlug: 'pune',
    localitySlug: 'gram-panchayat-fringe',
    name: 'Pune — Rural / Gram Panchayat (Outside Metro & MC)',
    state: 'Maharashtra',
    stamp: { male: 4.0, women: 3.0, joint: 4.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Rural Gram Panchayat areas are modeled at 4% for men/joint (3% base + 1% ZP cess) and 3% for women-only registration. Verify exact village SRO rate with IGR Maharashtra.',
    defaultPriceL: 42,
  },
  {
    id: 'mumbai_bmc',
    citySlug: 'mumbai',
    localitySlug: 'bmc-stamp-duty-calculator',
    name: 'Mumbai — BMC Municipal Corporation',
    state: 'Maharashtra',
    stamp: { male: 6.0, women: 5.0, joint: 6.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: true,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Mumbai BMC: 5% base + 1% Metro Cess = 6% (5% women-only). Mumbai is one of the 6 GST metros (60 sqm affordable housing carpet-area cap).',
    defaultPriceL: 165,
  },
  {
    id: 'thane_tmc',
    citySlug: 'mumbai',
    localitySlug: 'thane-tmc-stamp-duty-calculator',
    name: 'Thane — TMC (Ghodbunder Rd, Majiwada, Hiranandani)',
    state: 'Maharashtra',
    stamp: { male: 7.0, women: 6.0, joint: 7.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: true,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Thane local duties vary by jurisdiction and applicable cess. Modeled at 7% (6% women-only); confirm the exact rate with IGR Maharashtra.',
    defaultPriceL: 115,
  },
  {
    id: 'navi_mumbai_nmmc',
    citySlug: 'mumbai',
    localitySlug: 'navi-mumbai-nmmc-panvel-calculator',
    name: 'Navi Mumbai — NMMC / CIDCO (Vashi, Kharghar, Panvel, Ulwe)',
    state: 'Maharashtra',
    stamp: { male: 7.0, women: 6.0, joint: 7.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: true,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 NOI / filing charges (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Navi Mumbai / CIDCO and Panvel nodes can have differing local duties. Modeled at 7% (6% women-only); verify the exact property jurisdiction and charges.',
    defaultPriceL: 98,
  },
  {
    id: 'bengaluru_bbmp',
    citySlug: 'bengaluru',
    localitySlug: 'bbmp-flat-cost-calculator',
    name: 'Bengaluru — BBMP Urban (Whitefield, Sarjapur, Indiranagar)',
    state: 'Karnataka',
    stamp: { male: 5.6, women: 5.6, joint: 5.6 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% stamp duty + 0.1% registration (Karnataka uncapped)',
    portal: 'https://kaveri.karnataka.gov.in',
    caveat: 'BBMP urban stamp duty is modeled at 5.6% for higher-value properties, with 1% uncapped registration. Verify the applicable slab on Kaveri before purchase.',
    defaultPriceL: 110,
  },
  {
    id: 'bengaluru_bmrda',
    citySlug: 'bengaluru',
    localitySlug: 'bmrda-devanahalli-hoskote-fringe',
    name: 'Bengaluru — BMRDA / GP Fringe (Devanahalli, Hoskote, Attibele)',
    state: 'Karnataka',
    stamp: { male: 5.65, women: 5.65, joint: 5.65 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% of loan (Karnataka MODT)',
    portal: 'https://kaveri.karnataka.gov.in',
    caveat: 'BMRDA / panchayat duty depends on the local authority and applicable cess. Modeled at approximately 5.65% plus 1% registration; verify the exact Kaveri slab.',
    defaultPriceL: 78,
  },
  {
    id: 'hyderabad_ghmc',
    citySlug: 'hyderabad',
    localitySlug: 'ghmc-flat-cost-calculator',
    name: 'Hyderabad — GHMC Urban (Gachibowli, Kondapur, Kokapet)',
    state: 'Telangana',
    stamp: { male: 5.5, women: 5.5, joint: 5.5 },
    regPct: 0.5,
    regCap: null,
    gstMetro: true,
    modtLabel: '~0.6% combined mortgage stamp & registration (Telangana)',
    portal: 'https://registration.telangana.gov.in',
    caveat: 'Telangana total is 4% stamp duty + 1.5% transfer duty (5.5%) + 0.5% registration (6.0% combined); no women’s stamp duty concession.',
    defaultPriceL: 95,
  },
  {
    id: 'hyderabad_hmda',
    citySlug: 'hyderabad',
    localitySlug: 'hmda-tellapur-kollur-mokila',
    name: 'Hyderabad — HMDA Fringe (Tellapur, Kollur, Mokila, Adibatla)',
    state: 'Telangana',
    stamp: { male: 5.5, women: 5.5, joint: 5.5 },
    regPct: 0.5,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% of loan (Telangana MODT)',
    portal: 'https://registration.telangana.gov.in',
    caveat: 'HMDA fringe charges can differ by local body and registration jurisdiction. The modeled rates are estimates; verify the applicable amount with IGRS Telangana.',
    defaultPriceL: 82,
  },
  {
    id: 'delhi_nct',
    citySlug: 'delhi',
    localitySlug: 'nct-stamp-duty-calculator',
    name: 'Delhi — NCT (Dwarka, Rohini, Saket, Vasant Kunj)',
    state: 'Delhi',
    stamp: { male: 6.0, women: 4.0, joint: 5.0 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '~₹2,500 equitable mortgage / title-deed deposit estimate (verify with lender)',
    portal: 'https://doris.delhigovt.nic.in',
    caveat: 'Delhi offers 2% lower stamp duty for women-only (4%) and 1% lower for joint male+female (5%) compared to male buyers (6%).',
    defaultPriceL: 140,
  },
  {
    id: 'gurgaon_urban',
    citySlug: 'gurgaon',
    localitySlug: 'haryana-urban-flat-cost',
    name: 'Gurgaon — MCG Urban (Golf Course Rd, DLF, Sectors 1–115)',
    state: 'Haryana',
    stamp: { male: 7.0, women: 5.0, joint: 6.0 },
    regPct: 1.0,
    regCap: 50000,
    gstMetro: true,
    modtLabel: '~₹2,500 equitable mortgage / title-deed deposit estimate (verify with lender)',
    portal: 'https://jamabandi.nic.in',
    caveat: 'MCG urban stamp duty is modeled at 7% men / 5% women / 6% joint. Registration is capped at ₹50,000 in this estimate; verify charges and jurisdiction with Jamabandi.',
    defaultPriceL: 180,
  },
  {
    id: 'gurgaon_rural',
    citySlug: 'gurgaon',
    localitySlug: 'sohna-outside-mc-rural',
    name: 'Gurgaon — Outside MC / Rural (Sohna, Farrukh Nagar, Fringe)',
    state: 'Haryana',
    stamp: { male: 5.0, women: 3.0, joint: 4.0 },
    regPct: 1.0,
    regCap: 50000,
    gstMetro: true,
    modtLabel: 'Per Haryana Stamp Act & lender norms',
    portal: 'https://jamabandi.nic.in',
    caveat: 'Modeled at 5% men / 3% women / 4% joint outside municipal limits. Rates and registration charges depend on property jurisdiction; verify with Jamabandi.',
    defaultPriceL: 105,
  },
  {
    id: 'noida_up',
    citySlug: 'noida',
    localitySlug: 'up-stamp-duty-calculator',
    name: 'Noida / Greater Noida / Ghaziabad — UP',
    state: 'Uttar Pradesh',
    stamp: { male: 7.0, women: 7.0, joint: 7.0 },
    womenFlatDiscount: 10000,
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '~₹2,500 equitable mortgage / title-deed deposit estimate (verify with lender)',
    portal: 'https://igrsup.gov.in',
    caveat: 'UP women’s 1% rebate is capped at ₹10,000 (first ₹10 lakh only). Verify the applicable registration and rebate rules with IGRS UP.',
    defaultPriceL: 120,
  },
  {
    id: 'chennai_tn',
    citySlug: 'chennai',
    localitySlug: 'tamil-nadu-flat-cost',
    name: 'Chennai — Tamil Nadu Urban',
    state: 'Tamil Nadu',
    stamp: { male: 7.0, women: 7.0, joint: 7.0 },
    regPct: 4.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% of loan (Tamil Nadu mortgage duty cap; verify with TNREGINET)',
    portal: 'https://tnreginet.gov.in',
    caveat: 'Resale conveyance deeds may attract 7% stamp duty and 4% registration. Under-construction agreements may be structured differently; verify applicable charges on TNREGINET.',
    defaultPriceL: 90,
  },
];

export function calcModt(zoneId: string, loanRs: number): number {
  if (loanRs <= 0) return 0;
  if (
    zoneId.startsWith('pune_') ||
    zoneId.startsWith('mumbai_') ||
    zoneId.startsWith('thane_') ||
    zoneId.startsWith('navi_mumbai_')
  ) {
    return Math.min(loanRs * 0.003, 2000000) + 1418;
  }
  if (zoneId.startsWith('bengaluru_') || zoneId.startsWith('hyderabad_')) {
    return loanRs * 0.005;
  }
  if (zoneId === 'chennai_tn') {
    return Math.min(loanRs * 0.005, 40000);
  }
  if (zoneId === 'noida_up') return loanRs * 0.005;
  return 2500;
}

export function calcEmi(principal: number, annualRate: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  if (annualRate <= 0) return principal / n;
  const r = annualRate / 12 / 100;
  const pow = Math.pow(1 + r, n);
  return (principal * r * pow) / (pow - 1);
}

export function getZoneByRoute(city: string, locality: string): ZoneConfig | undefined {
  return ZONES.find((z) => z.citySlug === city && z.localitySlug === locality);
}
