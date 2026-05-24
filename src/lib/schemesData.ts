export type SchemeCategory = 
  | "Scholarship"
  | "Housing"
  | "Health"
  | "Pension"
  | "Employment"
  | "Finance"
  | "Women/Child Welfare"
  | "Agriculture"
  | "Disability"
  | "Other";

export interface SchemeRules {
  age?: { min?: number; max?: number };
  gender?: string[];
  maritalStatus?: string[];
  religion?: string[];
  casteCategory?: string[];
  isDisabled?: boolean;
  state?: string[];
  areaType?: string[];
  income_max?: number;
  bplCard?: boolean;
  employmentStatus?: string[];
  land_max?: number;
  educationLevel?: string[];
  stream?: string[];
  percentage_min?: number;
  isHosteller?: boolean;
  isSingleParent?: boolean;
  isWidow?: boolean;
  custom_condition?: string;
}

export interface Scheme {
  id: string;
  name: string;
  category: SchemeCategory;
  benefit: string;
  apply_link: string;
  documents_required: string[];
  rules: SchemeRules;
}

export const schemesDatabase: Scheme[] = [
  // ================= SCHOLARSHIPS (Central Govt) =================
  {
    id: "nsp_pre_matric_sc",
    name: "Pre-Matric Scholarship for SC Students",
    category: "Scholarship",
    benefit: "Day Scholar: ₹150–₹350/month | Hosteller: ₹350–₹750/month",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Caste Certificate", "Income Certificate", "Previous Marksheet", "Bank Passbook", "School Certificate"],
    rules: {
      casteCategory: ["SC"],
      educationLevel: ["Primary", "Secondary (Class 9-10)"],
      income_max: 250000
    }
  },
  {
    id: "nsp_pre_matric_st",
    name: "Pre-Matric Scholarship for ST Students",
    category: "Scholarship",
    benefit: "Day Scholar: ₹150–₹350/month | Hosteller: ₹350–₹750/month",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Tribe Certificate", "Income Certificate", "Previous Marksheet", "Bank Passbook"],
    rules: {
      casteCategory: ["ST"],
      educationLevel: ["Secondary (Class 9-10)"],
      income_max: 250000
    }
  },
  {
    id: "nsp_pre_matric_minority",
    name: "Pre-Matric Scholarship for Minority Students",
    category: "Scholarship",
    benefit: "Day Scholar: ₹1,000/year + ₹500 books | Hosteller: ₹3,000/year",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Minority Community Certificate", "Income Certificate", "Marksheet", "Bank Passbook"],
    rules: {
      religion: ["Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Parsi"],
      educationLevel: ["Primary", "Secondary (Class 9-10)"],
      income_max: 100000,
      percentage_min: 50
    }
  },
  {
    id: "nsp_pre_matric_obc",
    name: "Pre-Matric Scholarship for OBC Students",
    category: "Scholarship",
    benefit: "₹25–₹100/month maintenance + book allowance",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "OBC Certificate", "Income Certificate", "Marksheet", "Bank Passbook"],
    rules: {
      casteCategory: ["OBC"],
      educationLevel: ["Primary", "Secondary (Class 9-10)"],
      income_max: 100000
    }
  },
  {
    id: "nsp_pre_matric_disabled",
    name: "Pre-Matric Scholarship for Students with Disabilities",
    category: "Scholarship",
    benefit: "₹800–₹1,200/month",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Disability Certificate (40%+)", "Income Certificate", "Marksheet", "Bank Passbook"],
    rules: {
      isDisabled: true,
      educationLevel: ["Primary", "Secondary (Class 9-10)"],
      income_max: 250000
    }
  },
  {
    id: "nsp_post_matric_sc",
    name: "Post-Matric Scholarship for SC Students",
    category: "Scholarship",
    benefit: "Maintenance: ₹1,200–₹2,250/month | Course fee reimbursement",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "SC Certificate", "Income Certificate", "Marksheet (55%+)", "Admission Letter", "Bank Passbook"],
    rules: {
      casteCategory: ["SC"],
      educationLevel: ["Higher Secondary (Class 11-12)", "Diploma", "Undergraduate", "Postgraduate"],
      income_max: 250000
    }
  },
  {
    id: "nsp_post_matric_st",
    name: "Post-Matric Scholarship for ST Students",
    category: "Scholarship",
    benefit: "Maintenance + tuition fee reimbursement",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Tribe Certificate", "Income Certificate", "Marksheet", "Admission Letter", "Bank Passbook"],
    rules: {
      casteCategory: ["ST"],
      educationLevel: ["Higher Secondary (Class 11-12)", "Diploma", "Undergraduate", "Postgraduate"],
      income_max: 250000
    }
  },
  {
    id: "nsp_post_matric_obc",
    name: "Post-Matric Scholarship for OBC Students",
    category: "Scholarship",
    benefit: "Maintenance allowance + fee reimbursement",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "OBC Certificate", "Income Certificate", "Marksheet", "Bank Passbook"],
    rules: {
      casteCategory: ["OBC"],
      educationLevel: ["Higher Secondary (Class 11-12)", "Diploma", "Undergraduate", "Postgraduate"],
      income_max: 100000
    }
  },
  {
    id: "nsp_post_matric_minority",
    name: "Post-Matric Scholarship for Minority Students",
    category: "Scholarship",
    benefit: "₹5,000–₹20,000/year + maintenance",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Minority Certificate", "Income Certificate", "Marksheet", "Admission Proof", "Bank Passbook"],
    rules: {
      religion: ["Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Parsi"],
      educationLevel: ["Higher Secondary (Class 11-12)", "Diploma", "Undergraduate", "Postgraduate"],
      income_max: 200000,
      percentage_min: 50
    }
  },
  {
    id: "nsp_post_matric_disabled",
    name: "Post-Matric Scholarship for Students with Disabilities",
    category: "Scholarship",
    benefit: "₹2,000–₹4,500/month + fee reimbursement",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Disability Certificate", "Income Certificate", "Marksheet", "Bank Passbook"],
    rules: {
      isDisabled: true,
      educationLevel: ["Higher Secondary (Class 11-12)", "Diploma", "Undergraduate", "Postgraduate"],
      income_max: 250000
    }
  },
  {
    id: "css_central_sector",
    name: "Central Sector Scheme of Scholarships (CSSS)",
    category: "Scholarship",
    benefit: "₹10,000/year (UG) | ₹20,000/year (PG)",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Class 12 Marksheet (80%+)", "Income Certificate", "Admission Letter", "Bank Passbook"],
    rules: {
      educationLevel: ["Undergraduate", "Postgraduate"],
      income_max: 450000,
      percentage_min: 80,
      custom_condition: "Must be in top 20 percentile of respective board"
    }
  },
  {
    id: "pm_yasasvi",
    name: "PM YASASVI Scholarship",
    category: "Scholarship",
    benefit: "Class 9–10: ₹75,000/year | Class 11–12: ₹1,25,000/year",
    apply_link: "https://yet.nta.ac.in",
    documents_required: ["Aadhaar", "OBC/EBC/DNT Certificate", "Income Certificate", "YET Score Card", "School Certificate", "Bank Passbook"],
    rules: {
      casteCategory: ["OBC"],
      educationLevel: ["Secondary (Class 9-10)", "Higher Secondary (Class 11-12)"],
      income_max: 250000,
      custom_condition: "Clear YASASVI Entrance Test (YET) by NTA"
    }
  },
  {
    id: "begum_hazrat_mahal",
    name: "Begum Hazrat Mahal National Scholarship",
    category: "Scholarship",
    benefit: "₹5,000/year (Class 9–10) | ₹6,000/year (Class 11–12)",
    apply_link: "https://maef.net.in",
    documents_required: ["Aadhaar", "Minority Certificate", "Income Certificate", "Marksheet", "School Bonafide", "Bank Passbook"],
    rules: {
      gender: ["Female"],
      religion: ["Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Parsi"],
      educationLevel: ["Secondary (Class 9-10)", "Higher Secondary (Class 11-12)"],
      income_max: 200000,
      percentage_min: 50
    }
  },
  {
    id: "inspire_scholarship",
    name: "INSPIRE Scholarship (SHE Component)",
    category: "Scholarship",
    benefit: "₹80,000/year for 5 years",
    apply_link: "https://online-inspire.gov.in",
    documents_required: ["Aadhaar", "Class 12 Marksheet (top 1% proof)", "UG Admission Letter", "Bank Passbook"],
    rules: {
      stream: ["Science"],
      educationLevel: ["Undergraduate", "Postgraduate"],
      percentage_min: 75,
      custom_condition: "Top 1 percentile in 12th Board Exam"
    }
  },
  {
    id: "ishan_uday",
    name: "Ishan Uday Special Scholarship for NE Region",
    category: "Scholarship",
    benefit: "₹5,400–₹7,800/month",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Domicile Certificate (NE State)", "Income Certificate", "Admission Letter", "Bank Passbook"],
    rules: {
      state: ["Arunachal Pradesh", "Assam", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura"],
      educationLevel: ["Undergraduate"],
      income_max: 450000
    }
  },
  {
    id: "aicte_pragati_girls",
    name: "AICTE Pragati Scholarship for Girls",
    category: "Scholarship",
    benefit: "₹50,000/year + contingency ₹30,000",
    apply_link: "https://www.aicte-pragati-saksham-gov.in",
    documents_required: ["Aadhaar", "Income Certificate", "Admission Proof", "Previous Marksheet", "Bank Passbook", "AICTE Institution Code"],
    rules: {
      gender: ["Female"],
      educationLevel: ["Diploma", "Undergraduate"],
      income_max: 800000,
      custom_condition: "Admitted to AICTE approved technical institution"
    }
  },
  {
    id: "aicte_saksham",
    name: "AICTE Saksham Scholarship for Differently-Abled",
    category: "Scholarship",
    benefit: "₹50,000/year + contingency ₹30,000",
    apply_link: "https://www.aicte-pragati-saksham-gov.in",
    documents_required: ["Aadhaar", "Disability Certificate (40%+)", "Income Certificate", "Admission Proof", "Bank Passbook"],
    rules: {
      isDisabled: true,
      educationLevel: ["Diploma", "Undergraduate"],
      income_max: 800000,
      custom_condition: "Admitted to AICTE approved technical institution"
    }
  },
  {
    id: "moma_merit_minority",
    name: "Merit-cum-Means Scholarship for Minority Students",
    category: "Scholarship",
    benefit: "₹20,000/year course fee + ₹10,000/year maintenance",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Minority Certificate", "Income Certificate", "Marksheet", "Admission Proof", "Bank Passbook"],
    rules: {
      religion: ["Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Parsi"],
      educationLevel: ["Undergraduate", "Postgraduate"],
      income_max: 250000,
      percentage_min: 50,
      custom_condition: "Professional or Technical courses"
    }
  },
  {
    id: "swami_vivekananda_ugc",
    name: "Swami Vivekananda Single Girl Child Scholarship",
    category: "Scholarship",
    benefit: "₹36,200/year for PG single girl child",
    apply_link: "https://frg.ugc.ac.in",
    documents_required: ["Aadhaar", "Single Girl Child Affidavit", "UG Marksheet", "Admission Letter", "Bank Passbook"],
    rules: {
      gender: ["Female"],
      educationLevel: ["Postgraduate"],
      custom_condition: "Must be a single girl child of the family"
    }
  },
  {
    id: "national_means_cum_merit",
    name: "National Means-cum-Merit Scholarship (NMMS)",
    category: "Scholarship",
    benefit: "₹12,000/year (₹1,000/month)",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "NMMS Score Card", "Income Certificate", "Class 8 Marksheet", "School Certificate", "Bank Passbook"],
    rules: {
      educationLevel: ["Secondary (Class 9-10)", "Higher Secondary (Class 11-12)"],
      income_max: 150000,
      custom_condition: "Cleared NMMS Examination, Govt/Govt-aided school"
    }
  },
  {
    id: "gate_fellowship",
    name: "GATE/GPAT Fellowship for PG Students",
    category: "Scholarship",
    benefit: "₹12,400/month for 2 years",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "GATE Score Card", "Admission Letter", "Bank Passbook"],
    rules: {
      educationLevel: ["Postgraduate"],
      custom_condition: "Valid GATE/GPAT score, enrolled in AICTE approved PG program"
    }
  },

  // ================= HOUSING SCHEMES =================
  {
    id: "pmay_urban",
    name: "Pradhan Mantri Awas Yojana (Urban)",
    category: "Housing",
    benefit: "Subsidy up to ₹2.67 lakh on home loan interest",
    apply_link: "https://pmaymis.gov.in",
    documents_required: ["Aadhaar", "Income Certificate", "No-house affidavit", "Bank Account", "Property documents"],
    rules: {
      areaType: ["Urban"],
      income_max: 1800000,
      custom_condition: "Applicant family must not own a pucca house in India"
    }
  },
  {
    id: "pmay_gramin",
    name: "Pradhan Mantri Awas Yojana Gramin (PMAY-G)",
    category: "Housing",
    benefit: "Plains: ₹1,20,000 | Hills/NE: ₹1,30,000 for house construction",
    apply_link: "https://pmayg.nic.in",
    documents_required: ["Aadhaar", "BPL Card", "SECC Data verification", "Bank Passbook", "Land documents"],
    rules: {
      areaType: ["Rural"],
      bplCard: true,
      custom_condition: "Must not own a pucca house, listed in SECC 2011 data"
    }
  },

  // ================= HEALTH SCHEMES =================
  {
    id: "ayushman_bharat_pmjay",
    name: "Ayushman Bharat PM-JAY",
    category: "Health",
    benefit: "₹5,00,000 free health insurance per family per year",
    apply_link: "https://beneficiary.nha.gov.in",
    documents_required: ["Aadhaar", "Ration Card", "SECC/Deprivation data"],
    rules: {
      income_max: 250000,
      custom_condition: "Name must be in SECC 2011 database or hold valid ration card scheme"
    }
  },
  {
    id: "pm_jan_arogya",
    name: "Pradhan Mantri Jan Arogya Yojana",
    category: "Health",
    benefit: "Cashless treatment at empanelled hospitals up to ₹5 lakh",
    apply_link: "https://pmjay.gov.in",
    documents_required: ["Aadhaar", "Ration Card"],
    rules: {
      bplCard: true
    }
  },
  {
    id: "rsby",
    name: "Rashtriya Swasthya Bima Yojana (RSBY)",
    category: "Health",
    benefit: "₹30,000 health insurance for BPL families",
    apply_link: "https://www.rsby.gov.in",
    documents_required: ["Aadhaar", "BPL Card", "Bank Passbook"],
    rules: {
      bplCard: true,
      employmentStatus: ["Unemployed", "Farmer", "Laborer"]
    }
  },
  {
    id: "pm_suraksha_bima",
    name: "Pradhan Mantri Suraksha Bima Yojana",
    category: "Health",
    benefit: "₹2,00,000 accidental death/disability insurance at ₹20/year",
    apply_link: "https://jansuraksha.gov.in",
    documents_required: ["Aadhaar", "Bank Account linked to Aadhaar"],
    rules: {
      age: { min: 18, max: 70 }
    }
  },
  {
    id: "pm_jeevan_jyoti",
    name: "Pradhan Mantri Jeevan Jyoti Bima Yojana",
    category: "Health",
    benefit: "₹2,00,000 life insurance at ₹436/year",
    apply_link: "https://jansuraksha.gov.in",
    documents_required: ["Aadhaar", "Bank Account"],
    rules: {
      age: { min: 18, max: 50 }
    }
  },

  // ================= WOMEN & CHILD WELFARE =================
  {
    id: "pm_matru_vandana",
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    category: "Women/Child Welfare",
    benefit: "₹5,000 in 3 installments for first pregnancy",
    apply_link: "https://pmmvy.wcd.gov.in",
    documents_required: ["Aadhaar", "MCP Card", "Bank Passbook", "Pregnancy Certificate from ANM"],
    rules: {
      gender: ["Female"],
      age: { min: 19 },
      custom_condition: "Must be pregnant or lactating, first child"
    }
  },
  {
    id: "sukanya_samriddhi",
    name: "Sukanya Samriddhi Yojana (SSY)",
    category: "Women/Child Welfare",
    benefit: "8.2% interest p.a. — girl child savings scheme, tax exempt",
    apply_link: "https://www.indiapost.gov.in",
    documents_required: ["Aadhaar of guardian", "Girl child birth certificate", "Guardian ID proof", "Address proof"],
    rules: {
      custom_condition: "Girl child under 10 years of age"
    }
  },
  {
    id: "beti_bachao_beti_padhao",
    name: "Beti Bachao Beti Padhao (BBBP)",
    category: "Women/Child Welfare",
    benefit: "Girl child welfare, education support & scholarships",
    apply_link: "https://wcd.nic.in/bbbp-schemes",
    documents_required: ["Aadhaar", "Birth Certificate"],
    rules: {
      custom_condition: "Targeted towards families with girl children"
    }
  },
  {
    id: "pm_ujjwala",
    name: "Pradhan Mantri Ujjwala Yojana 2.0",
    category: "Women/Child Welfare",
    benefit: "Free LPG connection + first refill free + hotplate free",
    apply_link: "https://www.pmuy.gov.in",
    documents_required: ["Aadhaar", "BPL/Ration Card", "Address Proof", "Self-declaration (no LPG connection)"],
    rules: {
      gender: ["Female"],
      bplCard: true,
      age: { min: 18 },
      custom_condition: "No existing LPG connection in the household"
    }
  },
  {
    id: "icds_anganwadi",
    name: "Integrated Child Development Services (ICDS)",
    category: "Women/Child Welfare",
    benefit: "Free nutrition, health check, immunization for children under 6",
    apply_link: "https://icds-wcd.nic.in",
    documents_required: ["Aadhaar", "Birth Certificate", "Ration Card"],
    rules: {
      age: { max: 6 }
    }
  },
  {
    id: "poshan_abhiyaan",
    name: "POSHAN Abhiyaan",
    category: "Women/Child Welfare",
    benefit: "Nutrition support for children 0–6, pregnant & lactating women",
    apply_link: "https://poshanabhiyaan.gov.in",
    documents_required: ["Aadhaar", "MCP Card"],
    rules: {
      custom_condition: "Targeted for children 0-6 years, pregnant or lactating women"
    }
  },
  {
    id: "widow_remarriage",
    name: "Widow Remarriage Scheme",
    category: "Women/Child Welfare",
    benefit: "₹2,00,000 incentive for widow remarriage",
    apply_link: "https://socialjustice.gov.in",
    documents_required: ["Aadhaar", "Death Certificate of husband", "Remarriage proof", "Bank Passbook"],
    rules: {
      gender: ["Female"],
      isWidow: true
    }
  },

  // ================= FARMER SCHEMES =================
  {
    id: "pm_kisan",
    name: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    benefit: "₹6,000/year directly to bank in 3 installments of ₹2,000",
    apply_link: "https://pmkisan.gov.in",
    documents_required: ["Aadhaar", "Land records (Khasra/Khatauni)", "Bank Passbook", "Mobile number"],
    rules: {
      employmentStatus: ["Farmer"],
      custom_condition: "Must possess cultivable land holding"
    }
  },
  {
    id: "pm_fasal_bima",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    category: "Agriculture",
    benefit: "Crop insurance — premium as low as 2% for Kharif, 1.5% for Rabi",
    apply_link: "https://pmfby.gov.in",
    documents_required: ["Aadhaar", "Land records", "Bank Passbook", "Sowing Certificate"],
    rules: {
      employmentStatus: ["Farmer"]
    }
  },
  {
    id: "kisan_credit_card",
    name: "Kisan Credit Card (KCC)",
    category: "Agriculture",
    benefit: "Credit up to ₹3 lakh at 4% interest for farming needs",
    apply_link: "https://www.nabard.org",
    documents_required: ["Aadhaar", "Land records", "Bank Account", "Two passport photos"],
    rules: {
      employmentStatus: ["Farmer"],
      custom_condition: "Must own cultivable land"
    }
  },
  {
    id: "pm_kisan_maan_dhan",
    name: "PM Kisan Maan-Dhan Yojana",
    category: "Agriculture",
    benefit: "₹3,000/month pension after age 60",
    apply_link: "https://maandhan.in",
    documents_required: ["Aadhaar", "Land records", "Bank Passbook", "Age proof"],
    rules: {
      employmentStatus: ["Farmer"],
      age: { min: 18, max: 40 },
      income_max: 200000,
      land_max: 5
    }
  },
  {
    id: "soil_health_card",
    name: "Soil Health Card Scheme",
    category: "Agriculture",
    benefit: "Free soil testing and crop recommendation card",
    apply_link: "https://soilhealth.dac.gov.in",
    documents_required: ["Aadhaar", "Land records"],
    rules: {
      employmentStatus: ["Farmer"]
    }
  },
  {
    id: "nfsm",
    name: "National Food Security Mission (NFSM)",
    category: "Agriculture",
    benefit: "Subsidized seeds, fertilizers, farm implements",
    apply_link: "https://nfsm.gov.in",
    documents_required: ["Aadhaar", "Land records", "Bank Account"],
    rules: {
      employmentStatus: ["Farmer"]
    }
  },

  // ================= EMPLOYMENT & SELF-EMPLOYMENT =================
  {
    id: "pm_mudra_shishu",
    name: "PM Mudra Yojana — Shishu",
    category: "Employment",
    benefit: "Loan up to ₹50,000 for small businesses at low interest",
    apply_link: "https://www.mudra.org.in",
    documents_required: ["Aadhaar", "PAN", "Business plan", "Address proof", "Bank Passbook"],
    rules: {
      employmentStatus: ["Unemployed", "Self-Employed"],
      age: { min: 18 }
    }
  },
  {
    id: "pm_mudra_kishore",
    name: "PM Mudra Yojana — Kishore",
    category: "Employment",
    benefit: "Loan ₹50,000–₹5,00,000",
    apply_link: "https://www.mudra.org.in",
    documents_required: ["Aadhaar", "PAN", "Business proof", "Bank statements 6 months", "Address proof"],
    rules: {
      employmentStatus: ["Self-Employed", "Business Owner"]
    }
  },
  {
    id: "pm_mudra_tarun",
    name: "PM Mudra Yojana — Tarun",
    category: "Employment",
    benefit: "Loan ₹5,00,000–₹10,00,000",
    apply_link: "https://www.mudra.org.in",
    documents_required: ["Aadhaar", "PAN", "Business proof", "IT Returns", "Bank statements"],
    rules: {
      employmentStatus: ["Self-Employed", "Business Owner"]
    }
  },
  {
    id: "pm_vishwakarma",
    name: "PM Vishwakarma Yojana",
    category: "Employment",
    benefit: "₹15,000 toolkit + ₹1–2 lakh loan at 5% + skill training",
    apply_link: "https://pmvishwakarma.gov.in",
    documents_required: ["Aadhaar", "Bank Account", "Trade/Craft proof", "Mobile number"],
    rules: {
      age: { min: 18 },
      custom_condition: "Artisan or traditional craftsman"
    }
  },
  {
    id: "pm_svanidhi",
    name: "PM SVANidhi (PM Street Vendor's AtmaNirbhar Nidhi)",
    category: "Employment",
    benefit: "₹10,000 → ₹20,000 → ₹50,000 collateral-free working capital loan",
    apply_link: "https://pmsvanidhi.mohua.gov.in",
    documents_required: ["Aadhaar", "Vending Certificate / Letter of Recommendation", "Bank Account"],
    rules: {
      areaType: ["Urban"],
      age: { min: 18 },
      custom_condition: "Must be a street vendor"
    }
  },
  {
    id: "mnrega",
    name: "MNREGA — Mahatma Gandhi National Rural Employment Guarantee",
    category: "Employment",
    benefit: "100 days guaranteed wage employment/year at state minimum wage",
    apply_link: "https://nrega.nic.in",
    documents_required: ["Aadhaar", "Job Card", "Bank Passbook"],
    rules: {
      areaType: ["Rural"],
      age: { min: 18 }
    }
  },
  {
    id: "pmegp",
    name: "PM Employment Generation Programme (PMEGP)",
    category: "Employment",
    benefit: "15–35% subsidy on project cost for new micro enterprises",
    apply_link: "https://www.kviconline.gov.in",
    documents_required: ["Aadhaar", "PAN", "Project Report", "Education Certificate", "Bank Account"],
    rules: {
      age: { min: 18 },
      custom_condition: "Starting a new business project"
    }
  },
  {
    id: "standup_india",
    name: "Stand-Up India",
    category: "Employment",
    benefit: "Loan ₹10 lakh–₹1 crore for SC/ST/Women entrepreneurs",
    apply_link: "https://www.standupmitra.in",
    documents_required: ["Aadhaar", "PAN", "Caste/Gender Certificate", "Business Plan", "Bank Account"],
    rules: {
      age: { min: 18 },
      custom_condition: "Must be SC, ST or Female starting a greenfield enterprise"
    }
  },

  // ================= FINANCIAL INCLUSION & PENSION =================
  {
    id: "atal_pension",
    name: "Atal Pension Yojana (APY)",
    category: "Pension",
    benefit: "Guaranteed pension ₹1,000–₹5,000/month after age 60",
    apply_link: "https://enps.nsdl.com",
    documents_required: ["Aadhaar", "Bank Account linked to Aadhaar", "Mobile number"],
    rules: {
      age: { min: 18, max: 40 },
      employmentStatus: ["Unemployed", "Farmer", "Laborer", "Self-Employed"]
    }
  },
  {
    id: "nsap_old_age",
    name: "National Social Assistance Programme — Old Age Pension",
    category: "Pension",
    benefit: "₹200–₹500/month (central) + state top-up",
    apply_link: "https://nsap.nic.in",
    documents_required: ["Aadhaar", "Age Proof", "BPL Certificate", "Bank Passbook"],
    rules: {
      age: { min: 60 },
      bplCard: true
    }
  },
  {
    id: "nsap_widow_pension",
    name: "National Social Assistance — Widow Pension",
    category: "Pension",
    benefit: "₹300–₹500/month",
    apply_link: "https://nsap.nic.in",
    documents_required: ["Aadhaar", "Husband's death certificate", "Age Proof", "BPL Certificate", "Bank Passbook"],
    rules: {
      gender: ["Female"],
      isWidow: true,
      age: { min: 40 },
      bplCard: true
    }
  },
  {
    id: "nsap_disability_pension",
    name: "National Social Assistance — Disability Pension",
    category: "Pension",
    benefit: "₹300/month central + state share",
    apply_link: "https://nsap.nic.in",
    documents_required: ["Aadhaar", "Disability Certificate (80%+)", "BPL Certificate", "Bank Passbook"],
    rules: {
      isDisabled: true,
      age: { min: 18, max: 79 },
      bplCard: true,
      custom_condition: "Minimum 80% disability"
    }
  },
  {
    id: "pm_jan_dhan",
    name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
    category: "Finance",
    benefit: "Zero balance bank account + ₹10,000 overdraft + ₹2 lakh insurance",
    apply_link: "https://pmjdy.gov.in",
    documents_required: ["Aadhaar", "Any address proof"],
    rules: {
      age: { min: 10 }
    }
  },
  {
    id: "nfbs",
    name: "National Family Benefit Scheme (NFBS)",
    category: "Finance",
    benefit: "₹20,000 one-time payment on death of breadwinner",
    apply_link: "https://nsap.nic.in",
    documents_required: ["Aadhaar", "Death Certificate of breadwinner", "BPL Certificate", "Bank Passbook"],
    rules: {
      bplCard: true,
      custom_condition: "Primary breadwinner of family aged 18-59 passed away"
    }
  },

  // ================= DISABILITY SCHEMES =================
  {
    id: "dbt_assistive_devices",
    name: "ADIP Scheme — Assistive Devices for Disabled",
    category: "Disability",
    benefit: "Free assistive devices (wheelchair, hearing aid, artificial limb etc.)",
    apply_link: "https://alimco.in",
    documents_required: ["Aadhaar", "Disability Certificate (40%+)", "Income Certificate", "Age Proof"],
    rules: {
      isDisabled: true,
      income_max: 240000
    }
  },
  {
    id: "scholarship_top_class_disabled",
    name: "Scholarship for Top Class Education for Students with Disabilities",
    category: "Scholarship",
    benefit: "Full tuition + ₹3,000/month maintenance",
    apply_link: "https://scholarships.gov.in",
    documents_required: ["Aadhaar", "Disability Certificate", "Income Certificate", "Admission Letter", "Marksheet", "Bank Passbook"],
    rules: {
      isDisabled: true,
      educationLevel: ["Undergraduate", "Postgraduate"],
      income_max: 600000
    }
  }
];
