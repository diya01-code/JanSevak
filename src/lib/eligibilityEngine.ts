import { Scheme, schemesDatabase } from "./schemesData";
import { fetchLiveSchemesFromGovt } from "../services/mySchemeAPI";

export interface UserProfile {
  age?: number;
  gender?: string;
  maritalStatus?: string;
  religion?: string;
  casteCategory?: string;
  isDisabled?: boolean;
  state?: string;
  district?: string;
  areaType?: string;
  pincode?: string;
  income?: number;
  bplCard?: boolean;
  employment?: string;
  landAcres?: number;
  education?: string;
  percentage?: number;
  stream?: string;
  isHosteller?: boolean;
  familyMembers?: number;
  numChildren?: number;
  isSingleParent?: boolean;
  isWidow?: boolean;
}

export interface EligibilityResult {
  eligibleSchemes: (Scheme & { matchScore: number })[];
  ineligibleSchemes: { scheme: Scheme; reason: string }[];
}

export function checkEligibility(user: UserProfile): EligibilityResult {
  const eligibleSchemes: (Scheme & { matchScore: number })[] = [];
  const ineligibleSchemes: { scheme: Scheme; reason: string }[] = [];

  for (const scheme of schemesDatabase) {
    const rules = scheme.rules;
    let isEligible = true;
    let failReason = "";
    let rulesMatched = 0;
    const totalRules = Object.keys(rules).length;

    // Age
    if (rules.age) {
      if (user.age === undefined) {
        // If age is required but not provided
        // We will assume they fail, or we can skip strict check. Let's be strict.
        isEligible = false;
        failReason = "Age information required.";
      } else {
        if (rules.age.min && user.age < rules.age.min) {
          isEligible = false;
          failReason = `Minimum age requirement is ${rules.age.min}.`;
        }
        if (rules.age.max && user.age > rules.age.max) {
          isEligible = false;
          failReason = `Maximum age requirement is ${rules.age.max}.`;
        }
      }
      if (isEligible) rulesMatched++;
    }

    // Gender
    if (isEligible && rules.gender && rules.gender.length > 0) {
      if (!user.gender || !rules.gender.includes(user.gender)) {
        isEligible = false;
        failReason = `Available only for ${rules.gender.join("/")}.`;
      } else {
        rulesMatched++;
      }
    }

    // Income
    if (isEligible && rules.income_max !== undefined) {
      if (user.income === undefined || user.income > rules.income_max) {
        isEligible = false;
        failReason = `Family income exceeds ₹${rules.income_max}.`;
      } else {
        rulesMatched++;
      }
    }

    // Caste Category
    if (isEligible && rules.casteCategory && rules.casteCategory.length > 0) {
      if (!user.casteCategory || !rules.casteCategory.includes(user.casteCategory)) {
        isEligible = false;
        failReason = `Available for ${rules.casteCategory.join(", ")} categories only.`;
      } else {
        rulesMatched++;
      }
    }

    // State
    if (isEligible && rules.state && rules.state.length > 0) {
      if (!user.state || !rules.state.includes(user.state)) {
        isEligible = false;
        failReason = `Specific to residents of ${rules.state.join(", ")}.`;
      } else {
        rulesMatched++;
      }
    }

    // Education
    if (isEligible && rules.educationLevel && rules.educationLevel.length > 0) {
      if (!user.education || !rules.educationLevel.includes(user.education)) {
        isEligible = false;
        failReason = `Requires education level: ${rules.educationLevel.join(", ")}.`;
      } else {
        rulesMatched++;
      }
    }

    // Employment
    if (isEligible && rules.employmentStatus && rules.employmentStatus.length > 0) {
      if (!user.employment || !rules.employmentStatus.includes(user.employment)) {
        isEligible = false;
        failReason = `Targeted for: ${rules.employmentStatus.join(", ")}.`;
      } else {
        rulesMatched++;
      }
    }

    // BPL
    if (isEligible && rules.bplCard === true) {
      if (!user.bplCard) {
        isEligible = false;
        failReason = `Requires BPL (Below Poverty Line) card.`;
      } else {
        rulesMatched++;
      }
    }

    // Disability
    if (isEligible && rules.isDisabled === true) {
      if (!user.isDisabled) {
        isEligible = false;
        failReason = `Specific to differently-abled citizens.`;
      } else {
        rulesMatched++;
      }
    }

    // Widow
    if (isEligible && rules.isWidow === true) {
      if (!user.isWidow) {
        isEligible = false;
        failReason = `Specific to widows.`;
      } else {
        rulesMatched++;
      }
    }

    // Land Acres (Farmers)
    if (isEligible && rules.land_max !== undefined) {
      if (user.landAcres !== undefined && user.landAcres > rules.land_max) {
        isEligible = false;
        failReason = `Land ownership exceeds maximum limit of ${rules.land_max} acres.`;
      } else {
        rulesMatched++;
      }
    }

    if (isEligible) {
      // Calculate a match score based on how many rules matched + 50 base points
      // Total rules can be 0 (meaning open for all)
      const matchScore = totalRules === 0 ? 100 : Math.min(100, Math.round(50 + (rulesMatched / totalRules) * 50));
      eligibleSchemes.push({ ...scheme, matchScore });
    } else {
      ineligibleSchemes.push({ scheme, reason: failReason });
    }
  }

  // Sort eligible schemes by matchScore descending
  eligibleSchemes.sort((a, b) => b.matchScore - a.matchScore);

  return {
    eligibleSchemes,
    ineligibleSchemes
  };
}

export async function fetchAllEligibleSchemes(user: UserProfile) {
  const localResults = checkEligibility(user);
  
  let liveResults: Scheme[] = [];
  try {
    liveResults = await fetchLiveSchemesFromGovt(user);
  } catch (error) {
    console.error("Failed to fetch live schemes", error);
  }

  const combined = [...localResults.eligibleSchemes, ...liveResults];

  const seen = new Set();
  const deduplicated = combined.filter(scheme => {
    const key = scheme.name.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return deduplicated;
}
