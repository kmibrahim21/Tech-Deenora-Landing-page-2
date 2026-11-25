export type InstitutionCategory = 'madrasah' | 'school' | 'kindergarten';

export interface DeenoraInstitution {
  id: string;
  name: string;
  address: string;
  type: InstitutionCategory;
  logo_url?: string;
}

type RawInstitutionTuple = [name: string, address: string, logo_url?: string];

function inferCategory(name: string): InstitutionCategory {
  const n = name.toLowerCase();
  if (
    n.includes('কিন্ডারগার্টেন') ||
    n.includes('কিন্ডার গার্টেন') ||
    n.includes('kindergarten')
  ) {
    return 'kindergarten';
  }
  if (
    n.includes('মাদরাসা') ||
    n.includes('মাদ্রাসা') ||
    n.includes('মাদ্‌রাসা') ||
    n.includes('মাদরসা') ||
    n.includes('মাদারিস') ||
    n.includes('মাদরাসায়ে') ||
    n.includes('মাদরাসাতু') ||
    n.includes('মাদরাসাতুর') ||
    n.includes('মাদরাসাতুল') ||
    n.includes('মাদরাসাতুত') ||
    n.includes('মাদ্রাসাতু') ||
    n.includes('madrasa') ||
    n.includes('তাহফিজ') ||
    n.includes('তাহফীজ') ||
    n.includes('তাহফিয') ||
    n.includes('হিফজ') ||
    n.includes('হিফয') ||
    n.includes('নূরানী') ||
    n.includes('নুরানী') ||
    n.includes('কুরআন') ||
    n.includes('কোরআন') ||
    n.includes('জামিয়া') ||
    n.includes('জামিয়া') ||
    n.includes('জামি\'আ') ||
    n.includes('মারকাযু') ||
    n.includes('মারকাজু') ||
    n.includes('markaz') ||
    n.includes('দাখিল') ||
    n.includes('ফাযিল') ||
    n.includes('আলিম') ||
    n.includes('এতিমখানা') ||
    n.includes('ইয়াতিমখানা') ||
    n.includes('দারুল') ||
    n.includes('দারুস') ||
    n.includes('দারুত') ||
    n.includes('দারুন') ||
    n.includes('বাইতুল') ||
    n.includes('বায়তুল') ||
    n.includes('বাইতুন') ||
    n.includes('বাইতুস') ||
    n.includes('কওমি') ||
    n.includes('কওমী') ||
    n.includes('ক্বওমী') ||
    n.includes('ক্বওমি') ||
    n.includes('মহিলা শাখা') ||
    n.includes('বালিকা শাখা') ||
    n.includes('হামিউস সুন্নাহ') ||
    n.includes('সুফফা') ||
    n.includes('মাহাদুস') ||
    n.includes('quran')
  ) {
    if (
      (n.includes('স্কুল') || n.includes('school')) &&
      !n.includes('মাদরাসা') &&
      !n.includes('মাদ্রাসা') &&
      !n.includes('মাদ্‌রাসা')
    ) {
      return 'school';
    }
    return 'madrasah';
  }
  return 'school';
}

/**
 * Real active Deenora institutions from deenora_institutions dataset
 * with verified names, addresses, and live logo URLs.
 * Internal system rows (SYSTEM_GLOBAL_INTERNAL) are excluded.
 */
const RAW_INSTITUTIONS: RawInstitutionTuple[] = [
  [
    'মিরপুর দারুল হুদা মডেল মাদরাসা',
    'বাড়ি ১৪, এ ব্লক, রোড ৮, শেখ রাসেল মাঠ সংলগ্ন, মিরপুর-১, ঢাকা ১২১৬।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6f230612-3e51-4e7b-9e6e-03e2c78055fa_1776222052718',
  ],
  [
    'মাহাতাব উদ্দিন মডেল মাদরাসা',
    'BABRIJHAR HAT KABARSTHAN ROAD, KISAMAT CHARAIKHOLA, BATTALA, NILPHAMARI',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_246b64a2-9f81-414d-b5ce-d83035c3b1af_1788349361727.webp',
  ],
  [
    'দারুল হেদায়াহ্ ইসলামিয়া মাদরাসা',
    'কামার পুকুরিয়া, রাজাপুর, দাগনভূঞা, ফেনী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_12a8ff3c-f921-439f-8031-b522edffabae_1779546538034',
  ],
  [
    'সোনামণি ইসলামী একাডেমি',
    'ফুলতলা, পঞ্চগড়',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_193b2a10-2bc2-405c-a9d2-69331c8f8704_1788871956125.webp',
  ],
  [
    'কাজি কড়িয়াল মারকাযুস সুন্নাহ মডেল মাদরাসা',
    '',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_5b8589b8-8edb-4a64-ae6d-8f71dd64802d_1776725177340',
  ],
  [
    'শালমারা সরকারবাড়ী বাইতুন নুর নূরানী ও হাফিজিয়া মাদরাসা',
    'ভেলাবাড়ী, আদিতমারী, লালমনিরহাট',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_20c0603f-a747-4b52-bf0e-c3bac8dd69a6_1778949370975',
  ],
  [
    'চড়ানল ইসলামিয়া ইউনুছিয়া হাফেজিয়া মাদরাসা',
    'চড়ানল, বুড়িচং, কুমিল্লা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f275c8b6-755d-48d4-b6f2-10c20649b8bc_1778502963354',
  ],
  [
    'SUKHDHON PRINCIPALPARA NOORANI MODEL MADRASA',
    'Village: Sukhdhan, Post: Ramganj, Police Station: Nilphamari, District: Nilphamari.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_93eee1fb-6879-4c53-bd27-0e9825d3467b_1794333867462.webp',
  ],
  [
    'জামিয়া ইসলামিয়া দারুলউলুম মুহাম্মাদিয়া মাদ্রাসা ও এতিম খানা',
    'গাজিপুর কোনাবাড়ি আমবাগ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d4ce1a6a-dc81-43e0-a9f5-776aa3f67376_1776744014662',
  ],
  [
    'মারকাযুত তারবিয়্যাহ্ লিল বানাতিল মুসলিমাহ্ হিলি বালিকা মাদরাসা',
    'দক্ষিণ বাসুদেবপুর (চুড়িপট্টি জামে মসজিদ সংলগ্ন), বাংলাহিলি, হাকিমপুর, দিনাজপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ce459f21-f81e-4556-9f28-26fc5db16f5e_1780648027280.webp',
  ],
  [
    'কালিয়া ইসলামিয়া ক্যাডেট মাদ্রাসা',
    'কালিয়া, নড়াইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f032e6c5-d01a-42fc-8460-2bc67393ae95_1780404585233.webp',
  ],
  [
    'Dhoji Hamidia Fazil Madrasah',
    '',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_debdd9f1-a079-4c05-b132-1db285503e81_1781713328060.webp',
  ],
  [
    'দারুল কুরআন ইসলামিক একাডেমী',
    'শরৎনগর বাজার, ভাঙ্গুড়া, পাবনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_4ce09e89-0615-4802-8767-1aa60c0a99f3_1777348863204',
  ],
  [
    'শাইনিং স্টার পাবলিক মডেল স্কুল',
    'রামকলা বাজার, খানসামা, দিনাজপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_a05ae0ad-c752-46a7-931e-080da0305fc0_1786724964843.webp',
  ],
  [
    'বাইতুন নূর মডেল মাদরাসা',
    'রসূলপুর, জগন্নাথ, ঠাকুরগাঁও সদর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_faeb599a-cd1c-4e85-a4e7-a946b58be44d_1777123697761',
  ],
  [
    'মাদ্রাসাতুস সুফফা আল-ইসলামিয়ায়',
    'শ্রীপুর, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_8c376129-c75d-4240-9e85-daddd0c158e0_1777298933755',
  ],
  [
    'বাইতুল হামদ কুরআন একাডেমি',
    'বাহেরচর, পাঁচ্চর, শিবচর, মাদারীপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_fbc8d517-2858-428f-ad22-4ff5991d84ac_1777394494795',
  ],
  [
    'তারবিয়াতুল উম্মাহ মহিলা মাদরাসা',
    'দেওটুকোন (স্টেশন রোড), পূর্বধলা, নেত্রকোণা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_08f84d60-533d-4d95-937e-ef5f0e106be9_1777482118675',
  ],
  [
    'হামিউস সুন্নাহ কওমি মাদ্রাসা ( কিতাব বিভাগ )',
    'একডালা (দক্ষিণ পাড়া), সিরাজগঞ্জ সদর, সিরাজগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_986d64cb-ce07-4917-9896-8b9177dbc7c0_1777485911471',
  ],
  [
    'দারুল আমান মাদরাসা',
    'বাংলাবাজার, মুছাপুর, কোম্পানীগঞ্জ, নোয়াখালী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_fbcc79d8-85d0-48ed-b60b-0d1101280445_1777550027612',
  ],
  [
    'মা আয়েশা সিদ্দিকা (রাঃ) দাওরায়ে হাদিস মহিলা মাদ্রাসা',
    'বড়ভিটা, কিশোরগঞ্জ, নীলফামারী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f541ff13-382c-44a7-a90d-0d8f46ecf05c_1784371701925.webp',
  ],
  [
    "জামি'আ হাকিমিয়া দারুল উলুম হাতিমারা মাদ্রাসা",
    'মুন্সিগঞ্জ সদর, রামপাল, হাতিমারা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_518354a7-d671-49f3-a92f-ef0e1ae75aab_1777526849788',
  ],
  [
    'গাউছিয়া মুজাদ্দেদিয়া সুন্নিয়া মডেল মাদ্রাসা।',
    'নিউমুরিং আবাসিক এলাকা, ৬ নং রোড, বড়পোল, হালিশহর, চট্টগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6b78b13c-127a-428d-85e1-6e5d171f995a_1777478529026',
  ],
  [
    'সিদলা ফয়জুল উলুম মাদ্রাসা',
    'বলাখান, হাজিগঞ্জ, চাঁদপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c4c5cf06-582d-4bb6-b7c2-925d4e9ba680_1794850534970.webp',
  ],
  [
    'আলফাজুল উলুম ইসলামিয়া মাদ্রাসা।',
    'ঘোড়াদিয়া, সাকুরঘাট, নরসিংদী সদর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_23f4ccf2-f800-4600-a919-9ce0944a3f7e_1777563358351',
  ],
  [
    'তাকওয়া প্রি-ক্যাডেট মহিলা মাদ্রাসা।',
    'ডিক্রিরচর, মেমানিয়া, হিজলা, বরিশাল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_0da45a65-ab3d-43f0-b48f-2df228558e0a_1777613889401',
  ],
  [
    'মাখযানুল উলুম রহমতপুর মাদ্রাসা',
    'পশ্চিম তালুক মেখলী, বড়ভিটা, ফুলবাড়ি, কুড়িগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_fb547276-1ef1-43dd-aa8f-7e72462e1faf_1777630558946',
  ],
  [
    'নলেজ কোচিং সেন্টার',
    'উত্তর নারায়ণপুর ত্রিমোহনী, সোহাগ টাওয়ার ২য় তলা, ঝিনাইদহ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_563326c0-6144-45f2-bda7-6fce13265b8d_1778076564490',
  ],
  [
    'মিসবাহুল উলূম মাদরাসা | দারুস সালাম গার্লস মাদরাসা',
    'তোরাবগঞ্জ, কমলনগর, লক্ষ্মীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b085a7de-02fa-4579-bcd1-2976a63dc261_1777919852024',
  ],
  [
    'নবীপুর পাঞ্জেরী কিন্ডারগার্টেন',
    'নবীপুর, (মধ্যপাড়া) নরসিংদী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d07ad895-178a-4ce9-b2cd-502f55ac1de7_1778853820411',
  ],
  [
    'তাহফিজুল কোরআন মাদ্রাসা',
    'নয়াপাড়া, নুরু মার্কেট সংলগ্ন ভাওয়াল, মির্জাপুর, গাজীপুর সদর, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_fca11bcb-fb5c-466c-8f62-495b7d827f11_1793529883804.webp',
  ],
  [
    'মদিনার ফুল ইসলামীয়া একাডেমী',
    'কাশিপুর, হবিগঞ্জ সদর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d9e68307-d4c6-44c6-9527-de5ac935c3a5_1778252869504',
  ],
  [
    'AMIN SCHOOL & COLLEGE, RANGPUR',
    'চায়না মোড়, সাতমাথা, রংপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_35dde14c-d092-4a15-9d53-d995e1dcc0bc_1779019434733',
  ],
  [
    'আল-আকসা ইসলামিক ইনস্টিটিউট',
    'ছাতিয়ানতলা, বাঘারপাড়া, যশোর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_4b641df2-fd11-4800-b5a9-3a7098e1b607_1778640571532',
  ],
  [
    'মারকাযুল উলূম সঠিখোলা নূরানী ও হাফেজি মাদ্রাসা',
    'সঠিখোলা, চরামদ্দি, বাকেরগঞ্জ, বরিশাল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_5092d858-6801-4409-904c-1114b890d5a4_1778397623638',
  ],
  [
    'মাদরাসাতুর রহমান আল-আরাবিয়া',
    'আমিন আবাসিক এলাকা, বন্দর, নারায়ণগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1d23f854-4ab9-429f-a476-4e1b6e08e4e8_1778476967711',
  ],
  [
    'ইক্বরা তাহফীজুল কুরআন ইন্টারন্যাশনাল মাদ্রাসায়।',
    'আজাদ নগর বাজার, মোশাররফ প্রফেসর বিল্ডিংয়ের ৩য় তলা, রামগতি, লক্ষীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_19d611ab-3582-4d8d-9616-4c1a7b28b390_1778398629126',
  ],
  [
    "তা'লীমুল কোরআন ইসলামিয়া মাদরাসা",
    'কদমতলী, আদমজীনগর, সিদ্ধিরগঞ্জ, নারায়ণগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_72823a41-e762-4e6b-9403-51aa864adc2f_1779236826770',
  ],
  [
    'খাগড়াছড়ি বায়তুল করিম মাদ্রাসা কমপ্লেক্স ও এতিমখানা।',
    'নিছের বাজার, মেহেদীবাগ, খাগড়াছড়ি জেলা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_2e1e927c-ff65-47a4-a286-c09aa7419e6f_1778690330205',
  ],
  [
    'ফরাজিকান্দী দারুল হুদা কওমী মাদরাসা।',
    'দক্ষিণ চরপাতা, পশ্চিম ইলিশা, ভোলা সদর, ভোলা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_58301b1b-b284-4068-8499-1dba495bb934_1783919620928.webp',
  ],
  [
    'যুন নুরাইন ইন্টারন্যাশনাল মাদরাসা',
    '২৭১/৪/৪, চারতলা গলি, সিপাহীবাগ, খিলগাঁও, ঢাকা-১২১৯।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_16836de6-6d9c-43f2-8970-c784a54a7a61_1784994076024.webp',
  ],
  [
    'দারুল কুরআন মডেল মাদরাসা',
    'রয়হাটি, সলঙ্গা, সিরাজগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_a000a7f3-8459-4fad-bbbb-ad1845bf52a9_1785164554349.webp',
  ],
  [
    'SSP ACADEMY',
    'রতনগঞ্জ, আমিনপুর, বেড়া, পাবনা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d1ef3f69-5774-42d7-9209-31062d97350e_1795253601655.webp',
  ],
  [
    'অম্বরপুর উত্তরপাড়া জামিয়া ইসলামিয়া মদিনাতুল উলুম মাদ্রাসা',
    'অম্বরপুর, চান্দিনা, কুমিল্লা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1c1f9049-297b-495e-9935-8c389e4ad3c8_1778856699414',
  ],
  [
    'দারুল হাদীছ সালাফিইয়াহ মাদ্‌রাসা',
    'বাঁশদহা বাজার, সাতক্ষীরা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_eb72f3d6-f79d-482c-b272-81ae4d347c73_1783216754837.webp',
  ],
  [
    'ইকরা আইডিয়াল মাদরাসা',
    'মির্জাপুর হাইস্কুল মাঠ সংলগ্ন, শেরপুর, বগুড়া',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_7ecb2d3e-76b7-4818-a676-85ff48a7682b_1795195015786.webp',
  ],
  [
    'ফাতেমাতুয যাহরা ইসলামি একাডেমি (বালিকা মাদরাসা)',
    'দরগারচালা চৌরাস্তা, সাতখামাইর, শ্রীপুর, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_55447e4c-42f8-4ba5-a723-9cd3851f854a_1792819363929.webp',
  ],
  [
    'দারসুল কুরআন মডেল একাডেমী',
    'রুদ্রেশ্বর, কাকিনা, কালিগঞ্জ, লালমনিরহাট',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d434eca0-56ba-4fb7-a1c6-13a2d934f8f8_1781452632988.webp',
  ],
  [
    'দারুল উলূম মডেল মাদরাসা',
    'কুমেদপুর, মনোহরপুর, পলাশবাড়ী, গাইবান্ধা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_2a5dd46f-7cb2-46a0-9200-89786e2563e5_1791311949490.webp',
  ],
  [
    'কারিমিয়া মডেল দাখিল মাদ্রাসা',
    'দক্ষিণ মিটাছড়ি, রামু, কক্সবাজার',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_68f6e8e5-975a-4859-bb05-617c2c066f6e_1779305438661',
  ],
  [
    'হাবিলদার বাসা নূরানী ও হাফেজিয়া মাদ্রাসা।',
    'হাবিলদার বাসা, করের হাট, মিরসরাই, চট্টগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_bd3fc434-f191-483e-bf16-4bf89dd5da18_1779341294027',
  ],
  [
    'এ.বি.টিউটোরিয়াল স্কুল',
    'আলীপুর, ফরিদপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f47e5b59-3e96-46b3-b23e-c3c8538e14dc_1779376116311',
  ],
  [
    'আন-নূর সায়েন্টিফিক মাদ্রাসা',
    'গোলাবাড়ী, মধুপুর, টাংগাইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_bc6110d6-d136-4fdf-9560-8234f4773109_1779386709493',
  ],
  [
    'মাহাদুস সুন্নাহ ক্যাডেট মাদরাসা',
    'বিসিক শিল্পনগরী সংলগ্ন, খেয়াঘাট রোড, ভোলা সদর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_21d7fa43-2a49-4bf0-811c-a7429cb5fef0_1791725059582.webp',
  ],
  [
    'মাসুমা খানম মডেল মাদ্রাসা',
    'তজুমদ্দিন, শশীগঞ্জ উত্তর বাজার, তালুকদার ভবন।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b5eff1f5-9437-4121-add8-29b7df31a4eb_1779701084246.webp',
  ],
  [
    'মাদরাসা উম্মুল কুরা পাবনা',
    'সিংগা, পাবনা সদর, পাবনা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_776cfe13-1a03-4bb3-82c1-e781bb15f4e1_1780681820858.webp',
  ],
  [
    'অর্জুনডারা জামিয়া রাহমানিয়া কেরামতিয়া মাদ্রাসা',
    'অর্জুনডারা, পাঁচপীর, উলিপুর, কুড়িগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c2a23b9c-d328-4bb5-9d90-3e6d84dca0f0_1780914234741.webp',
  ],
  [
    'ইক্বরা ইন্টারন্যাশনাল স্কুল অ্যান্ড হিফয মাদরাসা',
    'মাঝিরা, শাজাহানপুর, বগুড়া',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9b899b3a-8fb0-4705-bdc3-5fa19b112715_1781662445084.webp',
  ],
  [
    'মাস্টারমাইন্ড কলেজিয়েট স্কুল',
    'অভয়নগর, যশোর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6326eecb-548b-48f6-971b-2fdb63e2ad44_1781923745982.webp',
  ],
  [
    'হুসাইনিয়া দীনিয়া মাদ্রাসা',
    'বন্দর প্রাইমারি সংলগ্ন ৪নং ওয়ার্ড, আমতলী, বরগুনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f0a73d6f-0f22-47cd-8e28-5d31c7fa85c8_1781947892641.webp',
  ],
  [
    'মহামনি দারুল কুরআন বালক-বালিকা মাদরাসা।',
    'মহামুনি, মানিকছড়ি, খাগড়াছড়ি',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_7aad3a8d-8a85-4a12-9f54-33587b37ac43_1782952909953.webp',
  ],
  [
    'ফজলুল হক দারুল আবরার মহিলা ও হাফেজী (বালক) মাদরাসা',
    'উত্তর দিঘলদী (৬নং ওয়ার্ড), রাড়ির হাট বাজার সংলগ্ন, ভোলা সদর, ভোলা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ac3017d8-1762-40a6-92d5-ceedd9df87e9_1782304903525.webp',
  ],
  [
    'মারকাযুল হুফফায ইসলামিয়া মাদরাসা',
    'চরছিফলী, ৩নং ওয়ার্ড, চরসামাইয়া, ভোলা সদর, ভোলা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_0f61edb8-3f2b-42d3-ac3c-25dae00ef074_1788149103929.webp',
  ],
  [
    'Markazus Suffah Academy Chattogram',
    'Mistripara, Dewanhat, Doublemooring, Chattogram',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_4f8069b9-6f48-409c-b9c9-e3fff49e98d7_1783609557283.webp',
  ],
  [
    'দুরাকুটি নূরানী ও হাফিজিয়া মাদ্রাসা',
    'দুরাকুটি, সদর, লালমনিরহাট।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_09a2545f-8f86-4311-92b3-3a8c1d9c985c_1785332534875.webp',
  ],
  [
    'দারুল হুদা মাদরাসা',
    'নিরিবিলি, নবীনগর, আশুলিয়া, ঢাকা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d7142f75-aa2c-4196-b6ff-b8f4efcc176f_1783862945885.webp',
  ],
  [
    'দারুত তাকওয়া মহিলা মাদ্রাসা',
    'ফুলতলা বাজার, নীলফামারী সদর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e19c04fe-88cb-4d5b-a01b-e84fbe71aaf4_1783779702405.webp',
  ],
  [
    'বোয়ালিয়া নূরানী হাফিজিয়া মাদ্রাসা ও এতিমখানা',
    'উত্তর বিষুরবন্ধ, কাজী বাড়ি, রুপসা, ফরিদগঞ্জ, চাঁদপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e8313c0b-917c-4609-ab5a-66ad0be03abe_1786501315613.webp',
  ],
  [
    'রোয়াচালা নুরানিয়া হাফিজিয়া মাদ্রাসা কমপ্লেক্স',
    'রোয়াচালা, বাংগরা, কুমিল্লা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d016ccfc-ed81-4026-b72c-31b63c0ddae6_1783985674870.webp',
  ],
  [
    'Chechua Laboratory School.',
    'Chechua Bazar, Muktagachha, Mymensingh.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_68990f4b-ee74-4074-8ee7-80af52c6669f_1789269627660.webp',
  ],
  [
    'দারুল ইলম আল-ইসলামিয়া উজিলাব শ্রীপুর',
    'মুন্সিবাড়ি, উজিলাব, শ্রীপুর, গাজিপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_7761f614-b733-4bb1-bba2-18137436da03_1783962833660.webp',
  ],
  [
    'বাইতুল ইসলাম মাদ্রাসা, ঢাকা।',
    'বাড়ি #১৫, রোড #০২, দক্ষিণগাঁও, সবুজবাগ, বাসাবো, ঢাকা - ১২১৪।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d5bfdc3c-baad-4ece-bbdd-15e07ae841e3_1785043605362.webp',
  ],
  [
    'উম্মুল কুরা কওমি মহিলা মাদরাসা',
    'ঘাটাইল কলেজপাড়া, ঘাটাইল, টাঙ্গাইল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_2f1f75a2-1905-428d-b9d8-a7a8ab732911_1783998859722.webp',
  ],
  [
    'কাজলা রিয়াজুল জান্নাহ নুরানীয়া হাফিজিয়া মাদরাসা',
    'হোসেন মার্কেট, ঘাটাইল, টাঙ্গাইল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_7e50ac67-ba1f-4798-9513-167fcbbc61c1_1784093673914.webp',
  ],
  [
    'প্রাগপুর দারুস সুন্নাহ বহুমূখী মাদ্রাসা',
    'প্রাগপুর দক্ষিণপাড়া, হারদী, আলমডাঙ্গা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_a3069547-5aa9-42f5-9967-0401986087fc_1784128525892.webp',
  ],
  [
    'আল ইহ্‌দা ইসলামিক একাডেমি',
    'চাঁদনি বজরা চৌরাস্তার মোড়, উলিপুর, কুড়িগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_95fa662c-0081-412d-bfb8-55e3c5fa7523_1785164915184.webp',
  ],
  [
    'জোতপাড়া হাফিজিয়া ক্বওমি মাদ্রাসা এতিমখানা ও লিল্লাহ বোডিং',
    'খাতামধুপুর জোতপাড়া, পোষ্ট ময়দানপুর, থানা সৈয়দপুর, জেলা নীলফামারী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_63267423-d3b5-4c5c-855d-77a87b2085fd_1784138441803.webp',
  ],
  [
    'মহজমপুর বায়তুল হাবিব মাদ্রাসা',
    'হাবিবিয়া মঞ্জিল শরীফ, সদর, ময়মনসিংহ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1cc64f6e-ddd2-41fe-b115-1118eaa8f16c_1785568945559.webp',
  ],
  [
    'যাকারিয়া আরাবিয়া দারুল উলুম মাদ্রাসা ও এতিমখানা।',
    'সেনহাটি, দীঘলিয়া, খুলনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_86e4c635-16b0-4999-8b2f-a96d0f0602d7_1784295277997.webp',
  ],
  [
    'দক্ষিণ আইচা ক্যাডেট মাদ্রাসা',
    'দক্ষিণ আইচা, চরফ্যাশন, ভোলা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_7ff8741b-f0cd-4e6d-a5f5-3075921bb7bb_1784804016728.webp',
  ],
  [
    'কেশতলা দারুল ইহসান দাখিল মাদরাসা',
    'কেশতলা, তিলিপ, নাঙ্গলকোট, কুমিল্লা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6203dc3e-5e8f-45df-8f9c-23c7392c3756_1784612770013.webp',
  ],
  [
    'মাদরাসাতুত তাহফিজ নড়াইল',
    'আউড়িয়া চৌরাস্তা বিশ্বরোড সংলগ্ন, নড়াইল সদর, নড়াইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_0d6cd160-fdb1-4c72-94b4-5cb863be9529_1784823916973.webp',
  ],
  [
    'মারকাজুত তাকওয়া মডেল মাদ্রাসা',
    'আগ্রা আশার ডাঙ্গা, কাচিনীয়া, খানসামা, দিনাজপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ee6a3b12-ac59-4ea9-a171-27cf4ef2a37c_1785735336235.webp',
  ],
  [
    'ঘাটাইল উপজেলা মহিলা মাদরাসা শিক্ষাবৃত্তি পরিষদ',
    'ঘাটাইল, টাঙ্গাইল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6318e979-6ab0-419e-809b-54839be505e1_1784655811556.webp',
  ],
  [
    'H.B Secondary School',
    'Village+Post-Harabhanga, Thana-Gangni, District-Meherpur',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_cf67aab9-d2fd-4e93-b65f-d3d861dcf9e8_1794924934304.webp',
  ],
  [
    'Al-Kawsar Merit Madrasah',
    'College Mor, Nageswari, Kurigram',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_92947108-6d7b-4d2e-853d-6f60ff9b0c1b_1784802203890.webp',
  ],
  [
    'ফেইথ কোচিং হোম',
    'এস.বি.নগর, ঝাউতলা, দক্ষিণ খুলশী, চট্টগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_1fa3e28e-6811-481d-8886-493b7e40dece_1784803489840.webp',
  ],
  [
    'মাদরাসাতুল মোবারক ও এতিমখানা',
    'যোগানিয়া, নড়াগাতী, নড়াইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_4feac713-f35c-4049-b8cd-87c9d7288921_1784736505684.webp',
  ],
  [
    'Naba Diganta Bidyapeeth',
    'Madhyanagar, Sunamgonj.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_fcb6ade0-a2a8-4299-80f2-bc03d4d364af_1788202202576.webp',
  ],
  [
    'ইসলামী আন্দোলন বাংলাদেশ মেহেরপুর জেলা শাখা',
    'মেহেরপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_42e86718-2006-4748-bc6f-a93d8d89cdfb_1786597970678.webp',
  ],
  [
    'ফাতিহা আদর্শ বিদ্যানিকেতন',
    'ঝাউগড়া, ওয়ার্ড নং ০৭, নান্দাইল পৌর এলাকা, ময়মনসিংহ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c687f6c9-90d4-487d-8af9-b786c8a4a2e1_1785305985721.webp',
  ],
  [
    'al-awon',
    'ন‌ওদাপাড়া, আমচত্তর, রাজশাহী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ab81584f-8e4b-4575-aa01-bbe6d21a4c46_1784821108752.webp',
  ],
  [
    'মাদরাসাতু ছওতিল কুরআন',
    '৮৮/৯ উত্তর যাত্রাবাড়ি, কলাপট্টি, ঢাকা-১২০৪',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9758dac9-ba3c-4ae8-b988-f0db52b68795_1784815833523.webp',
  ],
  [
    'Genesis Public School',
    'Sharai Poddar Para, Haragach, Kaunia, Rangpur.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_00a9da3d-a877-41db-8f56-278b0a12f57b_1784824576427.webp',
  ],
  [
    'চাইল্ড কেয়ার নূরানী একাডেমী',
    'সন্তোষপুর, কাজীর হাট, বদরগঞ্জ, রংপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ed91021b-2982-4213-bdf8-10615df8e28e_1784956616918.webp',
  ],
  [
    'মাস্টার ফাউন্ডেশন স্কুল',
    'শিবেরবাজার, পাগলাপীর, রংপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b8cc853b-6fff-477d-b526-0df31a7277a5_1785577127646.webp',
  ],
  [
    'আস-সাহাবাহ মহিলা মাদরাসা',
    'নারায়নপুর মোড়, জীবননগর, চুয়াডাঙ্গা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_dc273088-fd7d-4233-baed-8a4b7edcf30b_1785258392436.webp',
  ],
  [
    "তা'লীমুল কুরআন নূরানী মডেল মাদ্রাসা",
    'নেহালপুর, মনিরামপুর, যশোর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_10b69a0c-60a4-4004-9936-ee939ee05411_1785346961103.webp',
  ],
  [
    'Al-Hasanah School and College (Class Eight)',
    'Campus two, Pirganj, Thakurgaon',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_81d4615c-4c33-46e8-9e85-7d2fd1314db0_1785152886537.webp',
  ],
  [
    'মুহিউস সুন্নাহ মাদরাসা',
    '৫৮৫/৩, ব্লক সি, মিজমিজি মাদ্রাসা রোড, সিদ্ধিরগঞ্জ, নারায়ণগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f8de7d71-75e3-45f5-ae65-b9c77995443a_1794104304240.webp',
  ],
  [
    'দারুস সুন্নাহ নূরানী মাদ্রাসা',
    '৩৫০/১-এ আহাম্মদ নগর, পাইকপাড়া, মিরপুর ১, ঢাকা ১২১৬',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_45b6e99e-7391-4c2c-bd08-7e84d5e28e5a_1790865526125.webp',
  ],
  [
    'TAHFIZUL QURAN INTERNATIONAL DHAKA',
    'Mijmiji, Al Amin Nogor, Siddirgang, Narayanganj.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_daea3234-129a-4229-8d31-71219e796d56_1794057100687.webp',
  ],
  [
    "জামি'আ হুসাইনিয়া বালক-বালিকা মাদরাসা",
    'মীরবক্সপ্লাজা, পঞ্চবটি, এনায়েতনগর, ফতুল্লা, নারায়ণগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_58957e9f-77f6-435f-9db4-6d330b4a485b_1785749377601.webp',
  ],
  [
    'কাশিফুল উলুম কওমি মাদ্রাসা',
    'মহেশ্বর, রাকসা, লালপুর, নাটোর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_01e5f8f4-cec0-4e16-8b6a-f2829f0bb9a6_1785906690240.webp',
  ],
  [
    'তাজবীদুল কোরআন সাইয়েদিয়া মাদ্রাসা ও এতিমখানা।',
    'প্রিন্সিপাল আলী হোছাইন পাড়া, উত্তর পশ্চিম জাঙ্গালীয়া (১নং ওয়ার্ড), হাজির হাট, কমলনগর, লক্ষ্মীপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_eb4c4f24-358d-4cbf-b8fc-3221177fa623_1785842538210.webp',
  ],
  [
    'হাজী মকবুল আহমেদ তাহফিজুল কুরআন মাদরাসা',
    'দক্ষিণ চরপাতা, ইলিশা, ভোলা সদর, ভোলা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_76ebb888-ac18-45da-8588-252538d4194b_1795054208400.webp',
  ],
  [
    'আলীগ্রাম মা-রাবেয়া ক্যাডেট মাদরাসা',
    'আলীগ্রাম, শাখাহার, গোবিন্দগঞ্জ, গাইবান্ধা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_88c84145-1c36-4a87-9683-f6a26f6a5feb_1786709616309.webp',
  ],
  [
    'মাদীনাহ্ এডুকেশন এন্ড হিফয',
    'মাসকাটা হাউজিং, পাতারহাট, মেহেন্দিগঞ্জ, বরিশাল।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_2c160bf0-e48b-429f-a65f-fbd66f6f7116_1793664448199.webp',
  ],
  [
    'Central Model School Sylhet',
    'নালিয়া এয়ারপোর্ট রোড, টুকের বাজার, সিলেট',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_24a7551f-7c51-4c2a-85db-48f7a08c1943_1786704127173.webp',
  ],
  [
    'মোহাম্মদীয়া মডেল মাদ্রাসা',
    'আব্দুল্লাহ মিয়ার হাট, কবিরহাট, নোয়াখালী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f743cdaa-744e-4ba0-81d5-79081d304fe9_1786729536159.webp',
  ],
  [
    'আল্-জামিয়াহ আত্-ত্বাইয়িবাহ',
    'মধ্যম মাগুরা/শ্রীহরি বিহরি, নবাবগঞ্জ/ঘোড়াঘাট, দিনাজপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e8c22eaa-ec64-45d0-9b6e-e7af18f6afc0_1786849202303.webp',
  ],
  [
    'আল ফাতাহ মহিলা মাদ্রাসা',
    'ফারুক নিবাস, কাশিপুর, সোনাইমুড়ি, নোয়াখালী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d112e174-29a7-4f54-a341-264923377dab_1786961805590.webp',
  ],
  [
    'লতিফপুর আল-জামেয়াতুল ইসলামিয়া মাদ্রাসা',
    'রাজাপুর, দাগনভূঞা, ফেনী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_6cfdf808-f6e0-45f6-bae9-2d3ebe4b8d4c_1786815169737.webp',
  ],
  [
    'রশিদপুর ভাটিপাড়া নূরানী মডেল মাদরাসা',
    'রশিদপুর ভাটিপাড়া, জামালপুর সদর, জামালপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c0e99e56-4e80-4319-ab12-9ba0e5f7a3bd_1786855852964.webp',
  ],
  [
    'তারতীলুল কোরআন আল আযহার ইন্টারন্যাশনাল মাদরাসা',
    'বরগুনা সদর, বরগুনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d6e7164f-5a80-42bd-9a7e-6fdb46a0535e_1787569203738.webp',
  ],
  [
    'দারুত তাক্বওয়া মাদরাসা',
    'কুরগাও, নবীনগর, সাভার, আশুলিয়া, ঢাকা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_37fc5094-a29e-4ebd-be93-afd89f938046_1787052091898.webp',
  ],
  [
    'রাহমানিয়া ইন্টারন্যাশনাল বালক বালিকা মডেল মাদ্রাসা',
    'নয়ারহাট, আশুলিয়া, সাভার, ঢাকা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e17304f3-00b9-4d11-a43c-816dd3b83a6c_1787259174905.webp',
  ],
  [
    'সাজিদাতুন নিসা মহিলা মাদরাসা',
    'মাওনা, চন্নাপাড়া, শ্রীপুর, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ce6605fa-c821-45ba-bdee-8c1c939c2fb1_1787757805084.webp',
  ],
  [
    'আল-মাদরাসাতুল ইসলামিয়া দারুল কুরআন',
    'বান্দুটিয়া, মানিকগঞ্জ সদর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_614f3756-7a68-43ff-916a-f9088ce73725_1787709636469.webp',
  ],
  [
    'শালবাহান দারুল কোরআন মডেল মাদ্রাসা',
    'শালবাহান বাজার, তেঁতুলিয়া, পঞ্চগড়।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_714fefb6-b82c-4b85-af19-69ec188c587b_1788003773043.webp',
  ],
  [
    'হযরত সুমাইয়া (রাঃ) বালিকা মাদ্রাসা',
    'শালবাহান তেল কোম্পানি, তেঁতুলিয়া, পঞ্চগড়।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_824cea86-8934-415c-b01b-932682893583_1788224725335.webp',
  ],
  [
    'ইকরা নুরানী তালিমুল কুরআন একাডেমি',
    'হিজলি গোপপাড়া (ঠুটিয়ার), নতুন অনন্তপুর, উলিপুর, কুড়িগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_53ebb867-af9b-4748-9a7e-019072f6f76b_1788174776804.webp',
  ],
  [
    'মাহমূ‌দিয়া নূরা‌নিয়া হা‌ফি‌জিয়া মাদরাসা',
    'রশু‌নিয়া, সিরাজ‌দিখান, মুন্সীগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_3234dd9d-605b-4532-bff8-39917daefa3b_1788057751019.webp',
  ],
  [
    'Value of time Coaching Center',
    'Ekdala, Sirajganj Sadar, Sirajganj.',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_c85eb2dc-2581-4e5c-bb53-2d143e3c963e_1792037885083.webp',
  ],
  [
    'গাগলা মেমোরিয়াল স্কুল',
    'গাগলা বাজার, নাগেশ্বরী, কুড়িগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_711abd95-5a28-4d40-8f80-9b058f04e701_1789631662849.webp',
  ],
  [
    'আদর্শ শিশু কানন কিন্ডারগার্টেন ও মাধ্যমিক বিদ্যালয়',
    '১০২/১, পবনকুল, তারাবো পৌরসভা, যাত্রামুড়া, রুপগঞ্জ, নারায়ণগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_270a945e-ab1a-42d7-b667-81251f6ec578_1788292044408.webp',
  ],
  [
    'ইকরা মডেল মাদরাসা',
    'ডহরপাড়া, কোটালীপাড়া, গোপালগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_7dbc2bf4-1b32-49ba-b614-329f646a2fb4_1792768803778.webp',
  ],
  [
    'হযরত সুমাইয়া কওমী মহিলা মাদ্রাসা',
    'আমতলী মোড়, নোমান গেট সংলগ্ন, মাওনা, শ্রীপুর, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_90c5c772-5a76-45dd-a05c-b39e9b7a727d_1788321640300.webp',
  ],
  [
    'রাজবাড়ী মডেল স্কুল (RMS)',
    'টেপামধুপুর, কাউনিয়া, রংপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_cc4f2be0-1019-495e-a765-540e5e21a50a_1788408807083.webp',
  ],
  [
    'পালাসুতা হিফজুল কুরআন মাদ্রাসা',
    'পালাসুতা গাবতলী, মুরাদনগর, কুমিল্লা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_49383138-656f-436d-9d87-dfa5e2b76541_1789710609520.webp',
  ],
  [
    'আল-হিকমাহ তাহফিজুল কুরআন মাদ্রাসা',
    '৩ নং ওয়ার্ড, পূর্ব এনায়েতপুর কাশিমপুর, গাজীপুর মহানগর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_0a797856-ac9c-439e-b967-a7bbed996301_1794404631915.webp',
  ],
  [
    'নতুন কুঁড়ি কিন্ডারগার্টেন',
    'মধ্যনগর, সুনামগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_a9492656-f31c-4205-84d0-e783524fc55f_1788713764508.webp',
  ],
  [
    'মধ্যম কুমেদপুর নূরে জান্নাত বালিকা মাদ্রাসা',
    'মধ্যম কুমেদপুর, বল্লমঝাড়, গাইবান্ধা সদর, গাইবান্ধা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_8525814c-9abd-475b-866d-88bd4d0f0d1a_1794673812951.webp',
  ],
  [
    'জামিয়া শারইয়্যাহ বালিকা মাদরাসা',
    'চাঁচড়া মধ্যপাড়া, সদর, যশোর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_749263be-88a4-4683-a520-79b7da6d6d4c_1789318804839.webp',
  ],
  [
    'মারকাযুত তাহসিন মডেল মাদরাসা - গাইবান্ধা',
    'বালুয়া (বটেরতল), কুপতলা, গাইবান্ধা সদর, গাইবান্ধা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c977e563-22e4-4c60-a518-e81aa6d5d7ba_1791208254665.webp',
  ],
  [
    'পশ্চিম সোনামুখী কুরআনের আলো মাদ্রাসা (এতিমখানা ও লিল্লাহ বোর্ডিং)',
    'পশ্চিম সোনামুখী, সুবচনী হাট, সদর, শরীয়তপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_b3bee6a4-eb53-4b1d-81be-b46982a68225_1789908033744.webp',
  ],
  [
    'ইক্বরা মাল্টিমিডিয়া ইসলামিক স্কুল',
    'মালিপাড়া, শাজাহানপুর, বগুড়া।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_78ea1556-1cdc-4fe2-874f-4a5faf421152_1789842976503.webp',
  ],
  [
    'ক্বারী মুসলিম উদ্দিন (রহ.) মডেল একাডেমি',
    'পুরাতন সেটেলমেন্ট অফিস, ডিসি অফিস সংলগ্ন, গাইবান্ধা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_684e2499-ed8f-4392-8a92-f482dee753b2_1791695334135.webp',
  ],
  [
    'হযরত ফাতেমাতুয যাহরা রা: মহিলা মাদরাসা ও নূরানী কিন্ডারগার্টেন',
    'গুধিবাড়ি উত্তরপাড়া, শাহজাদপুর, সিরাজগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1be08d8e-51b9-4f7b-81f7-180b3e587513_1790121690224.webp',
  ],
  [
    'দারুর রাশাদ ইসলামিয়া মাদরাসা',
    'বাইপাস, সোনাইমুড়ী, নোয়াখালী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_01359d11-f539-4284-ad64-14b07fa4e04c_1790640367975.webp',
  ],
  [
    'মারকাযুল ইলমি ওয়াদ্দিন বালিকা মাদরাসা',
    '৬/৩ লাগালিয়া, ২৮নং ওয়ার্ড, গাজীপুর সিটি, গাজীপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_438a85b6-645a-4661-8abe-3a364e4c892f_1790237278501.webp',
  ],
  [
    'তালিমুস সুন্নাহ মাদ্রাসা',
    'বেকরিবিল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_333e0518-1411-415e-ba16-daa4a15863b1_1790408729836.webp',
  ],
  [
    'দারুন নাজাত ইসলামিয়া মডেল মাদরাসা',
    'ভোগড়া উত্তর পাড়া (শুটিং বাড়ি), ১৫ নং ওয়ার্ড, বাসন, গাজীপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_a9e64afb-0034-4ffa-86cf-564144a14e76_1790616409095.webp',
  ],
  [
    'আল হিদায়া হিফজুল কুরআন মডেল মাদরাসা',
    'সদর, চাঁপাইনবাবগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e7b57d7f-b566-4421-b53e-105b77401aaa_1790318874519.webp',
  ],
  [
    'মাইলস্টোন কোচিং সেন্টার',
    'দুর্গাপুর, উলিপুর, কুড়িগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_cb400816-74f9-43aa-a897-5e9f78feeb80_1791260753895.webp',
  ],
  [
    'মাহফুজুল কোরআন মাদ্রাসা',
    'তিনটহরী গুচ্ছগ্রাম, ৪নং তিনটহরী ইউনিয়ন, মানিকছড়ি, খাগড়াছড়ি',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_ccd92759-ecb1-4d5b-9ac1-37036e7719ec_1790647644028.webp',
  ],
  [
    'স্বপ্ন ছোঁয়া আইডিয়াল একাডেমি',
    'সিংড়াবাজার, শালিখা, মাগুরা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_51434b19-5926-4c07-818d-18dcb473c278_1793038739887.webp',
  ],
  [
    "মারকাযু'ল উম্মাহ্ মাদরাসা যশোর",
    '৭নং সেক্টর, ৬নং রোড, মার্কাজ মসজিদের পশ্চিম পার্শ্বে, নিউমার্কেট, সদর, যশোর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_cafa90ad-230d-42f9-bd0f-6d438b0c635f_1790671854800.webp',
  ],
  [
    'বোয়ালমারী দারুস সুন্নাহ নূরানী ও হাফিজিয়া মাদ্রাসা',
    'খানগঞ্জ, রাজবাড়ী সদর, রাজবাড়ী',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e81f13ec-11ca-411c-a585-506a756f03ca_1790763201266.webp',
  ],
  [
    'দারুল আহকাম আল-ইসলামিয়া মাদরাসা',
    'পূর্ব গোপালনগর, বক্তাবলী, ফতুল্লা, নারায়ণগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_a687da8e-39fb-4a70-8d5a-4748d286a204_1790770708056.webp',
  ],
  [
    'নূরে মদিনা নূরানী একাডেমি মাদ্‌রাসা',
    'জাকেরগঞ্জ বাজার, পার্বতীপুর, দিনাজপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_666d6432-500e-4454-be41-1ef3ece26a3f_1792423150186.webp',
  ],
  [
    'সওতুল ইসলাম নূরানী প্রি-ক্যাডেট মাদ্রাসা',
    'অগ্রণী ব্যাংকের পিছনে, কাকচিড়া বাজার, পাথরঘাটা, বরগুনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_d39f4928-5949-46c3-806d-d95b2511f330_1792897075494.webp',
  ],
  [
    'থ্রি ল্যাঙ্গুয়েজ অ্যারাবিক স্কুল',
    'ত্রিমোহিনী রেলগেট বাজার, গাইবান্ধা সদর, গাইবান্ধা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b4975c12-5afc-4448-9aa5-8dc682699cdc_1791187419268.webp',
  ],
  [
    'শামীম শাহীন বিজ্ঞান একাডেমি',
    '৯০ বাড়ি হতে ৫০ গজ পশ্চিমে, আকুর টাকুর পাড়া, টাঙ্গাইল সদর, টাঙ্গাইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_60522b96-4b42-4f07-aabc-a42f03da555b_1791812503953.webp',
  ],
  [
    'AL QURAN INSTITUTE',
    'আল কুরআন ইনস্টিটিউট (দ্বীনিয়াত স্কুল মাকতাব), পুরাতন হাসপাতাল লেন, খা পাড়া, গাইবান্ধা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c2036ba1-8971-455f-b516-82af2a2585aa_1791465390632.webp',
  ],
  [
    'বর্ডার ব্রাইট ইন্টারন্যাশনাল স্কুল',
    'মালগাড়া (বামনটারি চৌপথি বাজার), লোহাকুচি, কালীগঞ্জ, লালমনিরহাট।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_df3b059f-0adb-4a7b-bc06-2d16b802f7b5_1792003912878.webp',
  ],
  [
    'হাসমত আলী আদর্শ বিদ্যানিকেতন',
    'কুরুয়া উত্তর বাজার, শ্রীবরদী, শেরপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_4d150aa4-0c53-49fe-a9e1-e31063d507ff_1792732817914.webp',
  ],
  [
    'বৈশাখী বাজার তাহ্ফিজুল কোরআন মাদ্রাসা',
    'বৈশাখী বাজার, নালিতাবাড়ী, শেরপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_48ae6b62-5cef-4990-82ff-d47f473563b6_1792660581949.webp',
  ],
  [
    'ফাতিমাতুজ জোহরা কওমী মহিলা মাদরাসা',
    'ডহরপাড়া, কোটালিপাড়া, গোপালগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c3bfdd39-8fba-4b14-94ec-9e24f2a74679_1792826322514.webp',
  ],
  [
    'আল মানার আদর্শ বিদ্যানিকেতন',
    'আব্দুল্লাহপুর, অম্বিকাগঞ্জ বাজার, সদর, ময়মনসিংহ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_47848858-0652-47a0-8d78-e5ecc05364b5_1792775498885.webp',
  ],
  [
    'শামছুল উম্মাহ্ মহিলা মাদ্রাসা',
    'ব্রীজ রোড, কাকচিড়া বাজার, পাথরঘাটা, বরগুনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9f90dff9-618c-4dbb-bc17-9023425703c6_1792896850010.webp',
  ],
  [
    'সওতুল ইসলাম নূরানী ও হাফিজি মাদ্রাসা',
    'অগ্রণী ব্যাংকের পিছনে, কাকচিড়া বাজার, পাথরঘাটা, বরগুনা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9cd70887-2606-4970-9bf0-6bf49a10bf4a_1792897022068.webp',
  ],
  [
    'মাযহারুল উলূম গ্রীনসিটি মাদরাসা',
    'বাসা ৩৭, রোড ০৩, ব্লক বি, গ্রীনসিটি, মোহাম্মদপুর, ঢাকা-১২০৭',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f14760ee-fcec-4374-a439-55094a421360_1792830135478.webp',
  ],
  [
    'মাদরাসা আরবিয়া তাজবীদুল কুরআন মুহিউসসুন্নাহ',
    'রেলওয়ে স্টেশন সংলগ্ন, আইসফ্যাক্টরী রোড, কোতোয়ালী, চট্টগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e97d3ddb-3eb5-46bb-b4be-e2f65b3349fb_1792831661037.webp',
  ],
  [
    'মুজাদ্দেদিয়া আইডিয়াল মাদরাসা',
    'আব্দুল আলী নগর, পাহাড়তলি, চট্টগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_68b93028-48b6-49b1-8be0-d9c4ba9db066_1793026213069.webp',
  ],
  [
    "মাহমুদিয়া তা'লিমুল কুরআন মাদ্রাসা",
    'মিয়ারহাট, দৌলতখান, ভোলা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_f1af5874-0432-4054-a834-946608c367f0_1792919061889.webp',
  ],
  [
    'হালিমাতুস সাদিয়া (রা) বালিকা মাদ্রাসা',
    'পশ্চিম তালুক মেখলি, বড়ভিটা, ফুলবাড়ি, কুড়িগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_fb547276-1ef1-43dd-aa8f-7e72462e1faf_1777630558946',
  ],
  [
    'মারকাযুল কুরআন গাজীপুর',
    '৬/৩ লাগালিয়া, গাজীপুর সিটি, গাজীপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_438a85b6-645a-4661-8abe-3a364e4c892f_1790237278501.webp',
  ],
  [
    'গাইডলাইন শিশু শিক্ষা একাডেমি',
    'টোক নগর, টোক, কাপাসিয়া, গাজীপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_17e793bd-e688-4b93-889e-81cd0665f8c7_1793235627961.webp',
  ],
  [
    'মারকাযুল উলূম আল-ইসলামিয়া মাদরাসা',
    'গাজীরখামার বাজার, শেরপুর সদর, শেরপুর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_c6fa908a-a692-493c-b617-5877688e141e_1793263775822.webp',
  ],
  [
    'মাদ্রাসা কমিটির শাখা',
    'দুরাকুটি, ভেলাবাড়ী, সদর, লালমনিরহাট।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_09a2545f-8f86-4311-92b3-3a8c1d9c985c_1785332534875.webp',
  ],
  [
    'মারকাযুল হিদায়াহ্ লি-উলূমিল ইসলামিয়াহ্',
    'সিংপাড়া, সালন্দর, ঠাকুরগাঁও',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_0a6dae3a-d6a4-44d7-8a06-947c0eb47dc1_1794327010549.webp',
  ],
  [
    'বালিকা শাখা',
    'গাজীপুর সদর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_fca11bcb-fb5c-466c-8f62-495b7d827f11_1793529883804.webp',
  ],
  [
    'তা’লীমুল কুরআন বালিকা মাদরাসা',
    'মুসলিম নগর, ঠাকুরগাঁও সদর, ঠাকুরগাঁও',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e8ede922-d756-4247-86dd-a186b3041a78_1793553464167.webp',
  ],
  [
    'খাদেমুল কোরআন মডেল মাদ্রাসা',
    'হানিফ আলীর মোড়, চেয়ারম্যান বাড়ি রোড, কামারপাড়া, টঙ্গী, তুরাগ, ঢাকা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b0c75d3e-3b8a-4a2d-bd6b-ed48ef175811_1793686986299.webp',
  ],
  [
    'উম্মুল কোরআন ইসলামিয়া মাদরাসা',
    'কদমতলী গ্যাস লাইন, আদমজীনগর, সিদ্ধিরগঞ্জ, নারায়ণগঞ্জ',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_cf3c13b8-87f6-4770-ad6b-af34befa30c9_1793786113718.webp',
  ],
  [
    'Skill Shikho Academy',
    'Noakhali Super Market, 5th floor, Shop no 08',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_40447483-6a14-4d30-9ab3-544e3eb95e93_1793718836627.webp',
  ],
  [
    'রওযাতুল কুরআন ইসলামিক স্কুল',
    'ছোট মনোহরপুর, গাছপাড়া, পাবনা',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_b9dc97ea-b1ad-4ef0-a55f-afd2d8ad64a3_1793722418176.webp',
  ],
  [
    'দারুল হিকমাহ্ আইডিয়াল মাদ্রাসা',
    'কচুকাটা বাজার ভূমি অফিস সংলগ্ন, সদর, নীলফামারী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_222e06e7-c782-483b-a268-0c9b90eebfbd_1794423481327.webp',
  ],
  [
    'আন-নূর ইসলামিক স্কুল চট্টগ্রাম',
    'জাহানারা মঞ্জিল, আসকারাবাদ, ডবলমুরিং, চট্টগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_ee75502d-0049-4bf0-b721-239b7dc65fad_1794797305870.webp',
  ],
  [
    'হামিউস সুন্নাহ কওমি মাদ্রাসা ( নূরাণী বিভাগ )',
    'একডালা (দক্ষিণ পাড়া), সিরাজগঞ্জ সদর, সিরাজগঞ্জ।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_986d64cb-ce07-4917-9896-8b9177dbc7c0_1777485911471',
  ],
  [
    'হলি কোরআন ইন্টারন্যাশনাল ইনস্টিটিউট',
    "বদি'রগাঁও, ধারণ বাজার, ছাতক, সুনামগঞ্জ",
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9f7d15c3-1b58-42b1-8ded-112039d81dcd_1795411155286.webp',
  ],
  [
    'কেরামজানী বাজার দারুল কুরআন নূরানী ও হাফিজিয়া মাদ্রাসা',
    'Keramjani bazar, Dhanbari, Tangail',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e5c1c6cb-d47a-48ed-a286-54aafe50a86d_1794398316992.webp',
  ],
  [
    'আল আসাদ ইসলামিক সেন্টার',
    'মহেশ্বর, রাকসা, লালপুর, নাটোর।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_01e5f8f4-cec0-4e16-8b6a-f2829f0bb9a6_1785906690240.webp',
  ],
  [
    'দিশারি কোচিং সেন্টার',
    'আগলা, জামিরা, বেলপুকুর, রাজশাহী।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logo_09d7f0e0-6171-4642-a870-9159cf7f3466_1795071739050.webp',
  ],
  [
    'আল আজিজ আদর্শ হিফয মাদরাসা',
    'সরাইপাড়া, বনরুপা আবাসিক, পাহাড়তলী, চট্টগ্রাম',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_df4da516-91a5-4570-951e-1b134c943ff7_1794820319482.webp',
  ],
  [
    'নূরুল উলূম একাডেমি ও মহিলা মাদ্‌রাসা',
    'বড় চন্দ্রাইল, ধামরাই, ঢাকা।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e84d3d71-2954-4367-b513-d86d66be7056_1794670377608.webp',
  ],
  [
    'প্রভাতী কিন্ডারগার্টেন',
    'মেহারী, কসবা, ব্রাহ্মণবাড়িয়া।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_280c9b7e-c769-46df-b5f0-68aa76b8cf4f_1794757175432.webp',
  ],
  [
    'গাড়াবাড়িয়া আশরাফুল উলুম ক্বওমী মাদ্রাসা',
    'কাথুলী, গাংনী, মেহেরপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_3db21a86-7157-42b7-b354-2a48a958b75a_1794918529568.webp',
  ],
  [
    'ইক্বরা দারুল কুরআন মাদরাসা',
    'মালাউড়ী, মধুপুর, টাংগাইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_e73f3fd7-b2e5-4f5f-b2e3-9c08354bb241_1794853985537.webp',
  ],
  [
    'সেন্ট্রাল মডেল স্কুল সিলেট নালিয়া শাখা',
    'নালিয়া এয়ারপোর্ট রোড, টুকেরবাজার, সিলেট',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_24a7551f-7c51-4c2a-85db-48f7a08c1943_1786704127173.webp',
  ],
  [
    'সেন্ট্রাল মডেল স্কুল সিলেট লাখাউরা শাখা',
    'লাখাউরা পয়েন্ট, এয়ারপোর্ট রোড, খাদিম নগর, সদর, সিলেট',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_24a7551f-7c51-4c2a-85db-48f7a08c1943_1786704127173.webp',
  ],
  [
    'মাদরাসায়ে লাওহে মাহফুজ',
    'আজাদ ডাক্তার মোড়, জামালপুর',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1e269e6d-f0a1-457f-9a6b-6f3f49d1c70b_1795019113423.webp',
  ],
  [
    'মদিনাতুল উলূম ইন্টারন্যাশনাল ক্যাডেট মাদরাসা',
    'পশ্চিম বাগভান্ডার, ভূরুঙ্গামারী, কুড়িগ্রাম।',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_1c55b290-3cca-4a36-8b9a-75667cc40aaf_1795491133897.webp',
  ],
  [
    'মারকাযুন নূর মাদ্রাসা',
    'ধুলেরচর দক্ষিণপাড়া, এসপি পার্ক সংলগ্ন, পুলিশ লাইন, টাঙ্গাইল',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_0b98b674-8d8f-441a-9dc6-593c0a5a8f73_1795266255594.webp',
  ],
  [
    'দারুল উলুম মাদানিয়া গাজীপুর',
    'নুরু মার্কেট, চান্দনা মধ্যপাড়া, গাজীপুর সিটি',
    'https://wafcgdcgqkmsngwqhded.supabase.co/storage/v1/object/public/madrasah-assets/logos/logo_9e76023a-630e-42d6-9e8f-3c3d77c5e082_1795268481071.webp',
  ],
  ['ইকরা আল জামিয়া শিক্ষা পরিবার', 'বাড়‌ইপাড়া, আশুলিয়া, সাভার, ঢাকা'],
  ['জয়নাল আবেদীন তালিমুল কুরআন মহিলা মাদ্রাসা', ''],
  ['নূরে মাদীনা মডেল মাদরাসা', 'পরানগঞ্জ বাজার, সদর, ময়মনসিংহ'],
  ['ইউনিক কিন্ডারগার্টেন এন্ড হাই স্কুল', 'ডিক্রিকান্দা, বৌলাই, কিশোরগঞ্জ সদর, কিশোরগঞ্জ।'],
  ['বাইতুস সালাম হিফজ মাদরাসা', 'কাঁচা বাজার রোড, ফুলবাড়ি, কুড়িগ্রাম'],
  ['আশরাফুল মাদারিস', 'প্ররজাপারা, পীরগঞ্জ পৌরসভা, রংপুর।'],
  ['উত্তরণ পাবলিক স্কুল এন্ড বি. এম. কলেজ', 'মধুপুর (বড়টেক), ধামসোনা, আশুলিয়া, সাভার, ঢাকা'],
  ['হযরত সুমাইয়া (রা.) বালক-বালিকা মাদরাসা', 'চেয়ারম্যান গলি, ষ্টীলমিল বাজার, পতেঙ্গা, চট্টগ্রাম'],
  ['মুহাম্মাদিয়া শামসুল উলুম ক্যাডেট মাদ্রাসা', 'কাঠি বাজার সংলগ্ন, কাঠি তেলিগাতি সড়ক, গোপালগঞ্জ।'],
  ['অ্যামবিশন পাবলিক স্কুল এন্ড কলেজ', ''],
  ['আতরজান হিফজুল কুরআন নূরানী মাদ্রাসা ও এতিমখানা', 'পশ্চিম হাটিলা দক্ষিণ মজুমদার বাড়ি, হাজীগঞ্জ, চাঁদপুর'],
  ['আদর্শ বিদ্যানিকেতন', 'কুশিয়ারা, বন্দর ইউনিয়ন, ৮নং ওয়ার্ড, বন্দর, নারায়ণগঞ্জ।'],
  ['আল কারীম ইসলামিক ইনস্টিটিউট', 'বইলর, মডেল স্কুল সংলগ্ন, ত্রিশাল, ময়মনসিংহ'],
  ['মতিপুর মাদরাসাতুস সাহাবা', 'সোনাপুর, সদর, নোয়াখালী'],
  ['জামিয়া আরাবিয়া ফাতেমা জান্নাত মহিলা মাদ্রাসা', 'গ্রাম বেকিকুড়া (কাজীবাড়ি), বারমাড়ী, নালিতাবাড়ী, শেরপুর'],
  ['সিরাজ বিশ্বাস ও লাইজু বেগম নূরানী ইসলামিয়া ক্যাডেট মাদ্রাসা', 'ছোট ডালিমা, বাউফল'],
  ['তাহজিব ইসলামিক কিন্ডারগার্টেন এন্ড তারবিয়াতুল উম্মাহ বালিকা মাদ্রাসা।', 'রানিগঞ্জ, কাপাসিয়া, গাজিপুর।'],
  ['তালীমুল কুরআন ইসলামিয়া মাদ্রাসা', '২২/২, হাজারীবাগ লেন, ঢাকা ১২০৯'],
  ['দারুল হাদিস মডেল মাদরাসা', 'কাকড়া চৌপথি, গোলমুন্ডা, জলঢাকা, নীলফামারী'],
  ['মুফীদুল উম্মাহ ইসলামিয়া মাদ্রাসা', 'মিরওয়ারিশপুর, বেগমগঞ্জ, নোয়াখালী।'],
  ['সাদীপুর আমিনা ফাযিল (ডিগ্রী) মাদ্রাসা', 'রাজবাড়ি সদর, রাজবাড়ি।'],
  ['কালাদহ দাখিল মাদ্রাসা', 'ফুলবাড়ীয়া, জেলা: ময়মনসিংহ।'],
  ['রুইগাড়ি উচ্চ বিদ্যালয়', 'গোপালপুর, লালপুর, নাটোর'],
  ['আল বারাকা সঞ্চয় প্রকল্প', '৫৮৫/৩, ব্লক সি, মিজমিজি মাদ্রাসা রোড, সিদ্ধিরগঞ্জ, নারায়ণগঞ্জ'],
  ['দারুন নাজাত মহিলা মাদরাসা', 'আল আকসা মসজিদ রোড (হাজী মার্কেটের তৃতীয় তলায়), টিএন্ডটি বাজার, মরকুন, টঙ্গী, গাজীপুর।'],
  ['বড় সোনামুখী নেছারিয়া আজিজিয়া হাফিজিয়া মাদ্রাসা', 'বড় সোনামুখী, পোস্ট সুবচনীহাট, সদর, শরিয়তপুর'],
  ['ইক্বরা তাহফিযুল কুরআন মাদরাসা', 'পন্ডিত আলী প্লাজা মেডিকেল সংলগ্ন, কাশিমপুর রোড, কোনাবাড়ি, গাজীপুর'],
  ['আল-হাবিব মারকাযুল উলূম মহিলা মাদরাসা', 'ধাইসার, শ্রীনগর, মুন্সিগঞ্জ।'],
  ['বাইতুল উলূম মাদরাসা', 'ভাদাইল দক্ষিণ পাড়া, আশুলিয়া, সাভার, ঢাকা'],
  ['নূরানী তা\'লীমুল কুরআন ইবতেদায়ী মাদরাসা', 'পশ্চিম গোভনীয়া, মিরসরাই, চট্টগ্রাম'],
  ['জাবালে নূর ইসলামিয়া আলিম মাদ্রাসা', 'গৌরীপুর পশ্চিম বাজার জামে মসজিদ সংলগ্ন (পশ্চিম পার্শ্বে), দাউদকান্দি, কুমিল্লা।'],
  ['আল-হেরা ইসলামিক এডুকেশন এন্ড নূরানী কিন্ডারগার্টেন', 'কালমারী চৌরাস্তা মোড়, সূর্যপুর, হালুয়াঘাট, ময়মনসিংহ।'],
  ['মাদরসাতুল আবরার আল আরাবিয়া', 'খোজাপুর, বিনোদপুর বাজার, মতিহার, রাজশাহী।'],
  ['পূর্ব রামজীবন পাইক পাড়া মদিনাতুল কোরআন নূরানী হাফিজিয়া মাদ্রাসা', 'রামজীবন, সুন্দরগঞ্জ, গাইবান্ধা'],
  ['হাদিউল উম্মাহ্ ইসলামিয়া মাদ্রাসা', 'ওমরপুর, চরফ্যাশন, ভোলা।'],
  ['মারকাযুস সুন্নাহ বালক বালিকা মাদ্রাসা', 'নৈকাটি, আজানদগর, শ্যামনগর, সাতক্ষীরা।'],
  ['কলসকাঠী নুরানী তা\'লিমুল কুরআন ও হাফিজী মাদ্রাসা', 'কলসকাঠী, বাকেরগঞ্জ, বরিশাল।'],
  ['আত-তাহফিজ ইন্টারন্যাশনাল মাদরাসা চাঁদপুর', 'টেকনিক্যাল বন বিভাগ সংলগ্ন, কুমিল্লা রোড, চাঁদপুর সদর, চাঁদপুর'],
  ['মাদরাসাতুস সুফফা আল ইসলামিয়া', 'দাতপুর, মেহেন্দিগঞ্জ, বরিশাল।'],
  ['Alpha English Institute', 'কালিবাড়ি মন্দির সংলগ্ন, কালিবাড়ি রোড, পিরোজপুর সদর, পিরোজপুর।'],
  ['খয়রুল মাদারিস', 'কাশিমপুর, যশোর সদর, যশোর'],
  ['পোড়াকোট দারুল হিকমা আইডিয়াল মাদ্রাসা', 'গ্রাম পোড়াকট, থানা কিশোরগঞ্জ, জেলা নীলফামারী'],
  ['বড় বাড়ি দারুল হিকমা আইডিয়াল মাদ্রাসা', 'কচুকাটা বড় বাড়ি, ডাকঘর মেলা কচুকাটা, নীলফামারী সদর, নীলফামারী'],
  ['গোল্ডেন মাইন্ড ইন্টারন্যাশনাল স্কুল', 'দারুশা, কর্ণহার, পবা, রাজশাহী'],
  ['হযরত আয়শা সিদ্দিকা (রা:) বালিকা মাদরাসা', 'মাদ্রাসা পাড়া, সালান্দর, ঠাকুরগাঁও সদর, ঠাকুরগাঁও'],
  ["জামি'আ ইসলামীয়া দারুস সুন্নাহ মহিলা মাদরাসা", 'কোটচাঁদপুর রোড, চৌগাছা বাজার, চৌগাছা, যশোর'],
  ['মাদরাসা মারকাজুত তাজবীদ', 'কাচপুর, সোনাপুর, সোনারগাঁ, নারায়ণগঞ্জ'],
  ['আমিরাবাদ নাতে রাসুল (সা) ইসলামীয়া মাদরাসা', 'যোগিভিটা, হাফিজাবাদ, পঞ্চগড়'],
  ['সওতুল হেরা মহিলা মাদরাসা', 'মধ্য ফলিয়া, বালাসী রোড, গাইবান্ধা।'],
  ['দারুছ্ছুন্নাহ নূরানী হাফেজি মাদ্রাসা ও ইসলামী কিন্ডার গার্টেন', 'বাং রোড, ডি হাট, ভুল্লী, ঠাকুরগাঁও'],
  ['নয়াপাড়া অনির্বাণ মডেল স্কুল', 'মেকুড়াই নয়াপাড়া, নয়াবাজার, চাঁদপাড়া, গোবিন্দগঞ্জ, গাইবান্ধা।'],
  ['আফজাল হুসাইন দারুস সুন্নাহ একাডেমি ও ইয়াতিমখানা', 'চাঁন্দলাই, গোদাগাড়ী, রাজশাহী'],
  ['দারুল কোরআন মহিলা হাফেজিয়া কওমি মাদ্রাসা', 'নয়মাইল, শাজাহানপুর, বগুড়া'],
  ['প্রাইম মডেল স্কুল', 'সার্কিট হাউজ এর সামনে, গাইটাল, কিশোরগঞ্জ।'],
  ['Ilm Academy', 'House no 9, Road no. 4, Block C, Mirpur 12, Dhaka, Bangladesh.'],
];

export const DEENORA_INSTITUTIONS: DeenoraInstitution[] = RAW_INSTITUTIONS.map(
  ([name, address, logo_url], index) => ({
    id: `inst-${index + 1}`,
    name,
    address,
    type: inferCategory(name),
    logo_url: logo_url?.trim() ? logo_url.trim() : undefined,
  })
);
