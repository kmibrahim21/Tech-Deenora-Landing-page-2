import {
  DEENORA_INSTITUTIONS,
  type DeenoraInstitution,
  type InstitutionCategory,
} from './institutions';

export type BangladeshDivisionId =
  | 'dhaka'
  | 'chattogram'
  | 'rajshahi'
  | 'khulna'
  | 'barishal'
  | 'sylhet'
  | 'rangpur'
  | 'mymensingh';

export interface BangladeshDivisionMeta {
  id: BangladeshDivisionId;
  nameBn: string;
  nameEn: string;
  shortBn: string;
  shortEn: string;
  hubTagBn: string;
  hubTagEn: string;
  /** Center node coordinates inside the 460x560 Bangladesh SVG viewBox */
  nodeX: number;
  nodeY: number;
  /** Label offset relative to node */
  labelDx?: number;
  labelDy?: number;
  /** Interlocking SVG path geometry for this division (460x560 viewBox) */
  svgPath: string;
  /** Quadratic Bezier control point for curved network arc from Dhaka hub */
  arcControl?: readonly [number, number];
  /** Matching district & key upazila keywords (Bengali + English spelling variants) */
  keywords: readonly string[];
}

export const BANGLADESH_DIVISIONS: readonly BangladeshDivisionMeta[] = [
  {
    id: 'rangpur',
    nameBn: 'রংপুর বিভাগ',
    nameEn: 'Rangpur Division',
    shortBn: 'রংপুর',
    shortEn: 'Rangpur',
    hubTagBn: 'উত্তরাঞ্চল নেটওয়ার্ক',
    hubTagEn: 'Northern Network',
    nodeX: 132,
    nodeY: 96,
    labelDy: -16,
    svgPath:
      'M68 28 L82 32 L92 50 L114 48 L136 58 L162 56 L186 78 L196 106 L192 138 L178 152 L148 154 L118 148 L88 150 L72 132 L66 102 L54 78 L58 50 Z',
    arcControl: [152, 168],
    keywords: [
      'রংপুর', 'rangpur',
      'দিনাজপুর', 'dinajpur',
      'নীলফামারী', 'নিলফামারী', 'nilphamari', 'জলঢাকা', 'সৈয়দপুর', 'সৈয়দপুর',
      'গাইবান্ধা', 'gaibandha', 'গোবিন্দগঞ্জ', 'সুন্দরগঞ্জ',
      'ঠাকুরগাঁও', 'ঠাকুরগাও', 'thakurgaon',
      'পঞ্চগড়', 'পঞ্চগড়', 'panchagarh',
      'লালমনিরহাট', 'lalmonirhat',
      'কুড়িগ্রাম', 'কুড়িগ্রাম', 'kurigram', 'উলিপুর',
    ],
  },
  {
    id: 'rajshahi',
    nameBn: 'রাজশাহী বিভাগ',
    nameEn: 'Rajshahi Division',
    shortBn: 'রাজশাহী',
    shortEn: 'Rajshahi',
    hubTagBn: 'পশ্চিমাঞ্চল নেটওয়ার্ক',
    hubTagEn: 'Western Network',
    nodeX: 118,
    nodeY: 208,
    labelDy: -15,
    svgPath:
      'M88 150 L118 148 L148 154 L178 152 L188 166 L186 206 L180 236 L168 264 L132 266 L94 256 L68 250 L48 228 L44 198 L62 178 L72 156 Z',
    arcControl: [176, 224],
    keywords: [
      'রাজশাহী', 'রাজশাহি', 'rajshahi', 'গোদাগাড়ী', 'গোদাগাড়ী', 'বাঘা', 'পবা', 'মতিহার',
      'বগুড়া', 'বগুড়া', 'bogura', 'bogra', 'শাজাহানপুর', 'শেরপুর বগু',
      'নাটোর', 'natore', 'লালপুর', 'সিংড়া', 'সিংড়া',
      'পাবনা', 'pabna', 'ঈশ্বরদী', 'সাঁথিয়া', 'সাঁথিয়া',
      'সিরাজগঞ্জ', 'sirajganj', 'উল্লাপাড়া', 'উল্লাপাড়া', 'শাহজাদপুর',
      'নওগাঁ', 'নওগা', 'naogaon',
      'জয়পুরহাট', 'জয়পুরহাট', 'joypurhat',
      'চাঁপাইনবাবগঞ্জ', 'চাপাইনবাবগঞ্জ', 'নবাবগঞ্জ', 'chapainawabganj',
    ],
  },
  {
    id: 'mymensingh',
    nameBn: 'ময়মনসিংহ বিভাগ',
    nameEn: 'Mymensingh Division',
    shortBn: 'ময়মনসিংহ',
    shortEn: 'Mymensingh',
    hubTagBn: 'ব্রহ্মপুত্র নেটওয়ার্ক',
    hubTagEn: 'Brahmaputra Network',
    nodeX: 234,
    nodeY: 180,
    labelDy: -15,
    svgPath:
      'M192 138 L224 142 L256 144 L286 150 L288 182 L284 214 L252 218 L216 216 L186 216 L186 206 L188 166 L178 152 Z',
    arcControl: [222, 224],
    keywords: [
      'ময়মনসিংহ', 'ময়মনসিংহ', 'mymensingh', 'ত্রিশাল', 'ভালুকা', 'ফুলবাড়ীয়া', 'ফুলবাড়ীয়া', 'ফুলবাড়িয়া', 'হালুয়াঘাট', 'হালুয়াঘাট', 'গফরগাঁও', 'মুক্তাগাছা', 'নান্দাইল', 'ঈশ্বরগঞ্জ',
      'জামালপুর', 'jamalpur', 'সরিষাবাড়ী', 'মাদারগঞ্জ', 'ইসলামপুর',
      'শেরপুর', 'sherpur', 'নালিতাবাড়ী', 'নালিতাবাড়ী', 'নকলা',
      'নেত্রকোনা', 'নেত্রকোণা', 'netrokona', 'কেন্দুয়া', 'দুর্গাপুর',
    ],
  },
  {
    id: 'sylhet',
    nameBn: 'সিলেট বিভাগ',
    nameEn: 'Sylhet Division',
    shortBn: 'সিলেট',
    shortEn: 'Sylhet',
    hubTagBn: 'উত্তর-পূর্ব নেটওয়ার্ক',
    hubTagEn: 'Northeast Network',
    nodeX: 342,
    nodeY: 198,
    labelDy: -15,
    svgPath:
      'M286 150 L322 152 L364 150 L398 158 L408 178 L398 206 L386 232 L366 254 L346 264 L314 264 L296 244 L284 214 L288 182 Z',
    arcControl: [302, 212],
    keywords: [
      'সিলেট', 'sylhet', 'বিয়ানীবাজার', 'বিয়ানীবাজার', 'গোলাপগঞ্জ', 'বিশ্বনাথ', 'জকিগঞ্জ', 'কানাইঘাট', 'জৈন্তাপুর',
      'মৌলভীবাজার', 'মৌলভিবাজার', 'moulvibazar', 'শ্রীমঙ্গল', 'কুলাউড়া', 'কুলাউড়া', 'বড়লেখা', 'বড়লেখা', 'কমলগঞ্জ',
      'সুনামগঞ্জ', 'sunamganj', 'ছাতক', 'জগন্নাথপুর', 'দিরাই',
      'হবিগঞ্জ', 'habiganj', 'নবীগঞ্জ', 'চুনারুঘাট', 'মাধবপুর', 'বাহুবল',
    ],
  },
  {
    id: 'dhaka',
    nameBn: 'ঢাকা বিভাগ',
    nameEn: 'Dhaka Division',
    shortBn: 'ঢাকা',
    shortEn: 'Dhaka',
    hubTagBn: 'কেন্দ্রীয় ক্লাউড হাব',
    hubTagEn: 'Central Cloud Hub',
    nodeX: 236,
    nodeY: 274,
    labelDy: -16,
    svgPath:
      'M186 216 L216 216 L252 218 L284 214 L296 244 L314 264 L298 294 L286 322 L262 342 L228 344 L198 338 L184 308 L168 264 L180 236 Z',
    keywords: [
      'ঢাকা', 'dhaka', 'মিরপুর', 'mirpur', 'উত্তরা', 'uttara', 'সাভার', 'savar', 'আশুলিয়া', 'আশুলিয়া', 'ধামরাই', 'কেরানীগঞ্জ', 'কেরাণীগঞ্জ', 'দোহার', 'নবাবগঞ্জ ঢাকা', 'হাজারীবাগ', 'মোহাম্মদপুর', 'ধানমন্ডি', 'যাত্রাবাড়ী', 'যাত্রাবাড়ী', 'ডেমরা', 'বাড্ডা', 'কামরাঙ্গীরচর',
      'গাজীপুর', 'গাজিপুর', 'gazipur', 'টঙ্গী', 'টঙ্গি', 'কোনাবাড়ি', 'কোনাবাড়ি', 'কাপাসিয়া', 'কাপাসিয়া', 'শ্রীপুর', 'কালিয়াকৈর', 'কালীগঞ্জ', 'জয়দেবপুর',
      'নারায়ণগঞ্জ', 'নারায়ণগঞ্জ', 'narayanganj', 'সিদ্ধিরগঞ্জ', 'সোনারগাঁ', 'সোনারগাঁও', 'রূপগঞ্জ', 'ফতু্ল্লা', 'ফতুল্লা', 'আড়াইহাজার', 'বন্দর',
      'টাঙ্গাইল', 'টাংগাইল', 'tangail', 'সখীপুর', 'মির্জাপুর', 'মধুপুর', 'ঘাটাইল', 'কালিহাতী',
      'কিশোরগঞ্জ', 'কিশোরগন্জ', 'kishoreganj', 'ভৈরব', 'বাজিতপুর', 'কটিয়াদী', 'পাকুন্দিয়া',
      'নরসিংদী', 'নরসিংদি', 'narsingdi', 'মাধবদী', 'রায়পুরা', 'শিবপুর', 'মনোহরদী', 'বেলাব',
      'মানিকগঞ্জ', 'manikganj', 'সিংগাইর', 'সাটুরিয়া',
      'মুন্সিগঞ্জ', 'মুন্সীগঞ্জ', 'munshiganj', 'শ্রীনগর', 'সিরাজদিখান', 'টঙ্গীবাড়ী', 'গজারিয়া', 'লৌহজং',
      'ফরিদপুর', 'faridpur', 'ভাঙ্গা', 'বোয়ালমারী', 'আলফাডাঙ্গা', 'মধুখালী',
      'গোপালগঞ্জ', 'gopalganj', 'টুঙ্গিপাড়া', 'কোটালীপাড়া', 'কাশিয়ানী', 'মুকসুদপুর',
      'মাদারীপুর', 'মাদারিপুর', 'madaripur', 'শিবচর', 'কালকিনি', 'রাজৈর',
      'শরীয়তপুর', 'শরিয়তপুর', 'শরিয়তপুর', 'shariatpur', 'নড়িয়া', 'ভেদরগঞ্জ', 'জাজিরা', 'ডামুড্যা',
      'রাজবাড়ী', 'রাজবাড়ী', 'রাজবাড়ি', 'রাজবাড়ি', 'rajbari', 'পাংশা', 'গোয়ালন্দ',
    ],
  },
  {
    id: 'khulna',
    nameBn: 'খুলনা বিভাগ',
    nameEn: 'Khulna Division',
    shortBn: 'খুলনা',
    shortEn: 'Khulna',
    hubTagBn: 'দক্ষিণ-পশ্চিম নেটওয়ার্ক',
    hubTagEn: 'Southwest Network',
    nodeX: 142,
    nodeY: 356,
    labelDy: -15,
    svgPath:
      'M68 250 L94 256 L132 266 L168 264 L184 308 L198 338 L202 372 L198 416 L186 438 L156 446 L124 446 L98 434 L94 396 L84 352 L76 306 L64 276 Z',
    arcControl: [176, 314],
    keywords: [
      'খুলনা', 'khulna', 'ডুমুরিয়া', 'পাইকগাছা', 'রূপসা', 'কয়রা', 'বটিয়াঘাটা', 'ফুলতলা',
      'যশোর', 'jessore', 'jashore', 'চৌগাছা', 'বেনাপোল', 'শার্শা', 'ঝিকরগাছা', 'মনিরামপুর', 'কেশবপুর', 'অভয়নগর',
      'সাতক্ষীরা', 'সাতক্ষিরা', 'satkhira', 'শ্যামনগর', 'কালীগঞ্জ সাতক্ষীরা', 'তালা', 'কলারোয়া', 'আশাশুনি', 'দেবহাটা',
      'বাগেরহাট', 'bagerhat', 'মোংলা', 'মোরেলগঞ্জ', 'ফকিরহাট', 'চিতলমারী', 'রামপাল',
      'কুষ্টিয়া', 'কুষ্টিয়া', 'kushtia', 'ভেড়ামারা', 'কুমারখালী', 'দৌলতপুর', 'মিরপুর কুষ্টিয়া',
      'ঝিনাইদহ', 'jhenaidah', 'কোটচাঁদপুর', 'শৈলকূপা', 'কালীগঞ্জ ঝিনাইদহ', 'মহেশপুর', 'হরিণাকুন্ডু',
      'চুয়াডাঙ্গা', 'চুয়াডাঙ্গা', 'chuadanga', 'আলমডাঙ্গা', 'দামুড়হুদা', 'জীবননগর',
      'মেহেরপুর', 'meherpur', 'গাংনী', 'মুজিবনগর',
      'মাগুরা', 'magura', 'শ্রীপুর মাগুরা', 'মহম্মদপুর', 'শালিখা',
      'নড়াইল', 'নড়াইল', 'narail', 'লোহাগড়া', 'কালিয়া',
    ],
  },
  {
    id: 'barishal',
    nameBn: 'বরিশাল বিভাগ',
    nameEn: 'Barishal Division',
    shortBn: 'বরিশাল',
    shortEn: 'Barishal',
    hubTagBn: 'নদীবিধৌত দক্ষিণাঞ্চল',
    hubTagEn: 'Southern Delta Network',
    nodeX: 242,
    nodeY: 394,
    labelDy: -14,
    svgPath:
      'M198 338 L228 344 L262 342 L286 352 L292 384 L286 420 L264 438 L236 446 L204 438 L198 416 L202 372 Z',
    arcControl: [256, 336],
    keywords: [
      'বরিশাল', 'barishal', 'barisal', 'বাকেরগঞ্জ', 'মেহেন্দিগঞ্জ', 'উজিরপুর', 'গৌরনদী', 'আগৈলঝাড়া', 'বানারীপাড়া', 'মুলাদী', 'বাবুগঞ্জ', 'হিজলা',
      'ভোলা', 'bhola', 'চরফ্যাশন', 'চরফ্যাসন', 'লালমোহন', 'বোরহানউদ্দিন', 'দৌলতখান', 'তজুমদ্দিন', 'মনপুরা',
      'পটুয়াখালী', 'পটুয়াখালী', 'পটুয়াখালি', 'patuakhali', 'বাউফল', 'গলাচিপা', 'কলাপাড়া', 'দশমিনা', 'মির্জাগঞ্জ', 'দুমকি',
      'পিরোজপুর', 'pirojpur', 'মঠবাড়িয়া', 'ভান্ডারিয়া', 'স্বরূপকাঠী', 'নেছারাবাদ', 'কাউখালী', 'নাজিরপুর',
      'বরগুনা', 'barguna', 'আমতলী', 'পাথরঘাটা', 'বেতাগী', 'বামনা', 'তালতলী',
      'ঝালকাঠি', 'ঝালকাঠী', 'jhalokati', 'নলছিটি', 'রাজাপুর', 'কাঁঠালিয়া',
    ],
  },
  {
    id: 'chattogram',
    nameBn: 'চট্টগ্রাম বিভাগ',
    nameEn: 'Chattogram Division',
    shortBn: 'চট্টগ্রাম',
    shortEn: 'Chattogram',
    hubTagBn: 'বন্দর ও উপকূল নেটওয়ার্ক',
    hubTagEn: 'Port & Coastal Network',
    nodeX: 354,
    nodeY: 386,
    labelDx: 6,
    labelDy: -15,
    svgPath:
      'M286 322 L298 294 L314 264 L346 264 L356 296 L378 320 L408 338 L420 374 L424 418 L414 468 L408 518 L398 534 L388 518 L378 486 L356 446 L332 414 L306 392 L292 384 L286 352 Z',
    arcControl: [316, 312],
    keywords: [
      'চট্টগ্রাম', 'চট্রগ্রাম', 'chattogram', 'chittagong', 'পতেঙ্গা', 'মিরসরাই', 'সীতাকুণ্ড', 'সীতাকুন্ড', 'হাটহাজারী', 'ফটিকছড়ি', 'ফটিকছড়ি', 'রাউজান', 'রাঙ্গুনিয়া', 'পটিয়া', 'পটিয়া', 'আনোয়ারা', 'বাঁশখালী', 'সাতকানিয়া', 'সাতকানিয়া', 'লোহাগাড়া', 'বোয়ালখালী', 'চন্দনাইশ', 'সন্দ্বীপ', 'কর্ণফুলী', 'হালিশহর', 'আগ্রাবাদ', 'চকবাজার', 'পাহাড়তলী',
      'কুমিল্লা', 'cumilla', 'comilla', 'দাউদকান্দি', 'চৌদ্দগ্রাম', 'লাকসাম', 'দেবিদ্বার', 'মুরাদনগর', 'হোমনা', 'বরুড়া', 'বুড়িচং', 'চান্দিনা', 'নাঙ্গলকোট', 'মনোহরগঞ্জ', 'মেঘনা', 'তিতাস', 'ব্রাহ্মণপাড়া',
      'চাঁদপুর', 'চাদপুর', 'chandpur', 'হাজীগঞ্জ', 'হাজিগঞ্জ', 'মতলব', 'কচুয়া', 'ফরিদগঞ্জ', 'শাহরাস্তি', 'হাইমচর',
      'নোয়াখালী', 'নোয়াখালী', 'নোয়াখালি', 'noakhali', 'বেগমগঞ্জ', 'চৌমুহনী', 'সোনাপুর', 'সেনবাগ', 'কোম্পানীগঞ্জ', 'চাটখিল', 'সোনাইমুড়ী', 'সুবর্ণচর', 'হাতিয়া', 'কবিরহাট',
      'ফেনী', 'ফেনি', 'feni', 'দাগনভূঞা', 'সোনাগাজী', 'ছাগলনাইয়া', 'পরশুরাম', 'ফুলগাজী',
      'লক্ষ্মীপুর', 'লক্ষীপুর', 'lakshmipur', 'রায়পুর', 'রামগঞ্জ', 'রামগতি', 'কমলনগর',
      'ব্রাহ্মণবাড়িয়া', 'ব্রাহ্মণবাড়িয়া', 'ব্রাহ্মনবাড়িয়া', 'brahmanbaria', 'আশুগঞ্জ', 'কসবা', 'নবীনগর', 'বাঞ্ছারামপুর', 'সরাইল', 'নাসিরনগর', 'আখাউড়া', 'বিজয়নগর',
      'কক্সবাজার', 'কক্স বাজার', 'coxsbazar', "cox's bazar", 'চকরিয়া', 'চকরিয়া', 'টেকনাফ', 'উখিয়া', 'মহেশখালী', 'রামু', 'পেকুয়া', 'কুতুবদিয়া',
      'রাঙ্গামাটি', 'রাঙামাটি', 'rangamati', 'কাপ্তাই',
      'খাগড়াছড়ি', 'খাগড়াছড়ি', 'khagrachari',
      'বান্দরবান', 'bandarban', 'লামা',
    ],
  },
];

export const DIVISION_BY_ID: Record<BangladeshDivisionId, BangladeshDivisionMeta> =
  BANGLADESH_DIVISIONS.reduce(
    (acc, div) => {
      acc[div.id] = div;
      return acc;
    },
    {} as Record<BangladeshDivisionId, BangladeshDivisionMeta>,
  );

/**
 * Deterministically infers the official Bangladesh division from an institution's
 * address and name using comprehensive 64-district Bengali + English matching.
 */
export function inferInstitutionDivision(
  institution: DeenoraInstitution,
): BangladeshDivisionId | null {
  const haystack = `${institution.address} ${institution.name}`.toLowerCase();
  if (!haystack.trim()) return null;

  // Prefer matching inside address first (higher geographic precision), then fallback to full text
  const addr = institution.address.toLowerCase();
  for (const div of BANGLADESH_DIVISIONS) {
    for (const kw of div.keywords) {
      if (addr.includes(kw)) {
        return div.id;
      }
    }
  }
  for (const div of BANGLADESH_DIVISIONS) {
    for (const kw of div.keywords) {
      if (haystack.includes(kw)) {
        return div.id;
      }
    }
  }
  return null;
}

export interface DivisionStatsSummary {
  division: BangladeshDivisionMeta;
  total: number;
  byCategory: Record<InstitutionCategory, number>;
  institutions: DeenoraInstitution[];
  featured: DeenoraInstitution[];
}

export const INSTITUTIONS_BY_DIVISION: Record<BangladeshDivisionId, DivisionStatsSummary> = (() => {
  const buckets = {} as Record<BangladeshDivisionId, DeenoraInstitution[]>;
  for (const div of BANGLADESH_DIVISIONS) {
    buckets[div.id] = [];
  }

  for (const inst of DEENORA_INSTITUTIONS) {
    const divId = inferInstitutionDivision(inst);
    if (divId) {
      buckets[divId].push(inst);
    }
  }

  const summaries = {} as Record<BangladeshDivisionId, DivisionStatsSummary>;
  for (const div of BANGLADESH_DIVISIONS) {
    const list = buckets[div.id];
    const byCategory: Record<InstitutionCategory, number> = {
      madrasah: 0,
      school: 0,
      kindergarten: 0,
    };
    for (const item of list) {
      byCategory[item.type] += 1;
    }
    // Prefer institutions that have full addresses (and logos when present) for the preview card
    const featured = [...list]
      .sort((a, b) => {
        const aScore = (a.logo_url ? 2 : 0) + (a.address.length > 10 ? 1 : 0);
        const bScore = (b.logo_url ? 2 : 0) + (b.address.length > 10 ? 1 : 0);
        return bScore - aScore;
      })
      .slice(0, 3);

    summaries[div.id] = {
      division: div,
      total: list.length,
      byCategory,
      institutions: list,
      featured,
    };
  }

  return summaries;
})();

export function getInstitutionsForDivision(
  division: 'all' | BangladeshDivisionId,
): DeenoraInstitution[] {
  if (division === 'all') return DEENORA_INSTITUTIONS;
  return INSTITUTIONS_BY_DIVISION[division]?.institutions ?? [];
}
