export interface LocalityMapping {
  name: string;
  city: string;
  zoneId: string;
  note: string;
}

export const LOCALITIES: LocalityMapping[] = [
  { name: 'Kharadi', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Wagholi', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Manjari Budruk', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Baner', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Balewadi', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Mahalunge', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Sus', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Bavdhan Budruk', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Viman Nagar', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Wadgaon Sheri', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Keshav Nagar (Mundhwa)', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Hadapsar', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Magarpatta / Amanora', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Undri', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Pisoli', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Narhe', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Nanded City', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Dhanori', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Lohegaon', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Kothrud / Warje', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Kondhwa / NIBM', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Shewalewadi', city: 'Pune', zoneId: 'pune_pmc', note: 'PMC limits · 7% men / 6% women' },
  { name: 'Wakad', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Punawale', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Tathawade', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Ravet', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Kiwale', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Moshi', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Pimple Saudagar / Pimple Nilakh', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Charholi Budruk', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Chikhali / Akurdi', city: 'Pune', zoneId: 'pune_pcmc', note: 'PCMC · 7% men / 6% women' },
  { name: 'Manjari Khurd', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO cess' },
  { name: 'Hinjewadi (Phase 1, 2, 3)', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify notified cess' },
  { name: 'Maan', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Marunji', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Jambe / Nere', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Kesnand', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Gahunje / Mamurdi', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Pirangut / Lavale', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Loni Kalbhor / Uruli Kanchan', city: 'Pune', zoneId: 'pune_pmrda', note: 'PMRDA fringe — verify exact SRO rate' },
  { name: 'Talegaon Dabhade', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Chakan', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Alandi', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Lonavala', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Baramati', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Daund / Lingali', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council / rural fringe — verify rate' },
  { name: 'Saswad / Shirur', city: 'Pune', zoneId: 'pune_mc', note: 'Municipal council — verify local rate' },
  { name: 'Shikrapur / Ranjangaon', city: 'Pune', zoneId: 'pune_gp', note: 'Gram panchayat — verify applicable cess' },
  { name: 'Andheri / Bandra / Powai / Goregaon', city: 'Mumbai', zoneId: 'mumbai_bmc', note: 'Mumbai BMC · 6% men / 5% women' },
  { name: 'Borivali / Kandivali / Malad / Mulund', city: 'Mumbai', zoneId: 'mumbai_bmc', note: 'Mumbai BMC · 6% men / 5% women' },
  { name: 'Lower Parel / Worli / Dadar / Chembur', city: 'Mumbai', zoneId: 'mumbai_bmc', note: 'Mumbai BMC · 6% men / 5% women' },
  { name: 'Thane West / Ghodbunder Road / Majiwada', city: 'Thane', zoneId: 'thane_tmc', note: 'Thane TMC — verify applicable local cess' },
  { name: 'Vashi / Nerul / Seawoods / Airoli', city: 'Navi Mumbai', zoneId: 'navi_mumbai_nmmc', note: 'Navi Mumbai / NMMC — verify exact jurisdiction' },
  { name: 'Kharghar / Ulwe / Panvel / Taloja', city: 'Navi Mumbai', zoneId: 'navi_mumbai_nmmc', note: 'CIDCO / Panvel node — verify local charges' },
  { name: 'Whitefield / Varthur / Bellandur', city: 'Bengaluru', zoneId: 'bengaluru_bbmp', note: 'BBMP urban · modeled stamp duty and registration' },
  { name: 'Sarjapur Road / HSR / Electronic City', city: 'Bengaluru', zoneId: 'bengaluru_bbmp', note: 'BBMP / fringe — verify exact jurisdiction' },
  { name: 'Hebbal / Yelahanka / Indiranagar', city: 'Bengaluru', zoneId: 'bengaluru_bbmp', note: 'BBMP urban · modeled stamp duty and registration' },
  { name: 'Devanahalli / Hoskote / Attibele', city: 'Bengaluru', zoneId: 'bengaluru_bmrda', note: 'BMRDA / GP fringe — verify exact Kaveri slab' },
  { name: 'Gachibowli / Kondapur / Madhapur', city: 'Hyderabad', zoneId: 'hyderabad_ghmc', note: 'GHMC urban · verify market value' },
  { name: 'Kokapet / Narsingi / Miyapur / Kompally', city: 'Hyderabad', zoneId: 'hyderabad_ghmc', note: 'GHMC / core urban · verify local authority' },
  { name: 'Tellapur / Kollur / Mokila / Adibatla', city: 'Hyderabad', zoneId: 'hyderabad_hmda', note: 'HMDA fringe — verify registration jurisdiction' },
  { name: 'Dwarka / Rohini / Saket / Vasant Kunj', city: 'Delhi', zoneId: 'delhi_nct', note: 'Delhi NCT · 6% men / 4% women / 5% joint' },
  { name: 'Golf Course Rd / DLF / Sushant Lok / Dwarka Expwy', city: 'Gurgaon', zoneId: 'gurgaon_urban', note: 'MCG urban · verify registration charges' },
  { name: 'Sohna / Farrukh Nagar (Outside MC)', city: 'Gurgaon', zoneId: 'gurgaon_rural', note: 'Outside MCG · verify exact rural jurisdiction' },
  { name: 'Noida Expressway / Sector 150 / Noida Ext', city: 'Noida', zoneId: 'noida_up', note: 'UP · women rebate capped at ₹10,000' },
  { name: 'Greater Noida / Indirapuram (Ghaziabad)', city: 'NCR', zoneId: 'noida_up', note: 'UP · women rebate capped at ₹10,000' },
  { name: 'OMR / Sholinganallur / Velachery / Anna Nagar', city: 'Chennai', zoneId: 'chennai_tn', note: 'Tamil Nadu — verify deed type and fees' },
  { name: 'Tambaram / Porur / Pallavaram', city: 'Chennai', zoneId: 'chennai_tn', note: 'Tamil Nadu — verify deed type and fees' },
];

export function searchLocalities(query: string, limit = 6): LocalityMapping[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery || limit <= 0) return [];

  return LOCALITIES.filter((locality) =>
    [locality.name, locality.city, locality.note]
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  ).slice(0, limit);
}
