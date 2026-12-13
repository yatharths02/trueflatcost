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

export const ZONES: ZoneConfig[] = [
  {
    id: 'pune_pmc',
    citySlug: 'pune',
    localitySlug: 'wagholi-pmc',
    name: 'Pune — Wagholi / PMC & PCMC',
    state: 'Maharashtra',
    stamp: { male: 7.0, women: 6.0, joint: 7.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,300 NOI + ₹118 CERSAI (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Maharashtra women’s 1% rebate applies ONLY when every purchaser is a woman (GR 1 Apr 2021; 15-yr resale bar deleted 26 May 2023). Pune is a non-GST metro (90 sqm affordable cap).',
    defaultPriceL: 75,
  },
  {
    id: 'pune_gp',
    citySlug: 'pune',
    localitySlug: 'gram-panchayat-fringe',
    name: 'Pune — Rural / Gram Panchayat Fringe',
    state: 'Maharashtra',
    stamp: { male: 3.0, women: 2.0, joint: 3.0 },
    regPct: 1.0,
    regCap: 30000,
    gstMetro: false,
    modtLabel: '0.3% of loan (cap ₹20L) + ₹1,418 (MH Art. 6)',
    portal: 'https://igrmaharashtra.gov.in',
    caveat: 'Statutory Art. 25(b)(i) base is 3% men / 2% women, but Zilla Parishad or Metro Cess notifications push some fringe villages to 4%–5%. Verify on IGR Maharashtra.',
    defaultPriceL: 58,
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
    id: 'bengaluru_bbmp',
    citySlug: 'bengaluru',
    localitySlug: 'bbmp-flat-cost-calculator',
    name: 'Bengaluru — BBMP Urban',
    state: 'Karnataka',
    stamp: { male: 5.6, women: 5.6, joint: 5.6 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% stamp duty + 0.1% registration (Karnataka uncapped)',
    portal: 'https://kaveri.karnataka.gov.in',
    caveat: '5.6% includes urban surcharge/cess; registration is modeled at 1% uncapped (verify exact cap/slab on Kaveri portal).',
    defaultPriceL: 120,
  },
  {
    id: 'hyderabad_ghmc',
    citySlug: 'hyderabad',
    localitySlug: 'ghmc-flat-cost-calculator',
    name: 'Hyderabad — GHMC Urban',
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
    id: 'delhi_nct',
    citySlug: 'delhi',
    localitySlug: 'nct-stamp-duty-calculator',
    name: 'Delhi — NCT',
    state: 'Delhi',
    stamp: { male: 6.0, women: 4.0, joint: 5.0 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '~0.5% estimated mortgage duty (verify with lender)',
    portal: 'https://doris.delhigovt.nic.in',
    caveat: 'Delhi offers 2% lower stamp duty for women-only (4%) and 1% lower for joint male+female (5%) compared to male buyers (6%).',
    defaultPriceL: 140,
  },
  {
    id: 'gurgaon_urban',
    citySlug: 'gurgaon',
    localitySlug: 'haryana-urban-flat-cost',
    name: 'Gurgaon — Haryana Urban',
    state: 'Haryana',
    stamp: { male: 7.0, women: 5.0, joint: 6.0 },
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '~0.5% estimated mortgage duty (verify with lender)',
    portal: 'https://jamabandi.nic.in',
    caveat: 'Urban Haryana stamp duty is 7% men / 5% women / 6% joint. Verify exact urban registration slab on Jamabandi.',
    defaultPriceL: 150,
  },
  {
    id: 'noida_up',
    citySlug: 'noida',
    localitySlug: 'up-stamp-duty-calculator',
    name: 'Noida / Greater Noida — UP',
    state: 'Uttar Pradesh',
    stamp: { male: 7.0, women: 7.0, joint: 7.0 },
    womenFlatDiscount: 10000,
    regPct: 1.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '~0.5% estimated mortgage duty (verify with lender)',
    portal: 'https://igrsup.gov.in',
    caveat: 'Uttar Pradesh offers a 1% women’s stamp duty rebate capped strictly on the first ₹10 lakh (max ₹10,000 discount).',
    defaultPriceL: 110,
  },
  {
    id: 'chennai_tn',
    citySlug: 'chennai',
    localitySlug: 'tamil-nadu-flat-cost',
    name: 'Chennai — Tamil Nadu Urban',
    state: 'Tamil Nadu',
    stamp: { male: 7.0, women: 7.0, joint: 7.0 },
    regPct: 2.0,
    regCap: null,
    gstMetro: true,
    modtLabel: '0.5% stamp (cap ₹30k) + 1% reg (cap ₹6k) (Tamil Nadu)',
    portal: 'https://tnreginet.gov.in',
    caveat: 'Verify exact registration fee slab (1%–4% depending on document type) on TNREGINET before execution.',
    defaultPriceL: 90,
  },
];

export function calcModt(zoneId: string, loanRs: number): number {
  if (loanRs <= 0) return 0;
  if (zoneId.startsWith('pune_') || zoneId === 'mumbai_bmc') {
    return Math.min(loanRs * 0.003, 2000000) + 1418;
  }
  if (zoneId === 'bengaluru_bbmp' || zoneId === 'hyderabad_ghmc') {
    return loanRs * 0.006;
  }
  if (zoneId === 'chennai_tn') {
    return Math.min(loanRs * 0.005, 30000) + Math.min(loanRs * 0.01, 6000);
  }
  return loanRs * 0.005;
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
