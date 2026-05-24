import { UserProfile } from "../lib/eligibilityEngine";
import { Scheme } from "../lib/schemesData";

const BASE_URL = 'https://api.myscheme.gov.in/search/v4/schemes';

// Map your form's education values to API format
const educationMap: Record<string, string> = {
  'No Formal Education': '0',
  'Primary (Class 1-5)': '5',
  'Middle (Class 6-8)': '8',
  'Secondary (Class 9-10)': '10',
  'Senior Secondary (Class 11-12)': '12',
  'Diploma': 'diploma',
  'Undergraduate': 'graduate',
  'Postgraduate': 'post-graduate',
  'PhD': 'doctorate'
};

// Map your form's caste values to API format
const casteMap: Record<string, string> = {
  'General': 'general',
  'OBC': 'obc',
  'SC': 'sc',
  'ST': 'st',
  'EWS': 'ews'
};

// Map your form's employment values to API format
const employmentMap: Record<string, string> = {
  'Employed': 'employed',
  'Unemployed': 'unemployed',
  'Self-Employed': 'self-employed',
  'Farmer': 'farmer',
  'Student': 'student'
};

export async function fetchLiveSchemesFromGovt(userProfile: UserProfile): Promise<Scheme[]> {
  try {
    const params = new URLSearchParams();
    
    params.set('lang', 'en');
    params.set('keyword', '');
    
    if (userProfile.state) params.set('state', userProfile.state);
    if (userProfile.age) params.set('age', String(userProfile.age));
    if (userProfile.gender) params.set('gender', userProfile.gender.toLowerCase());
    if (userProfile.casteCategory) params.set('caste', casteMap[userProfile.casteCategory] || 'general');
    if (userProfile.income) params.set('income', String(userProfile.income));
    if (userProfile.education) params.set('education_level', educationMap[userProfile.education] || '');
    if (userProfile.employment) params.set('employment_status', employmentMap[userProfile.employment] || '');
    
    params.set('differently_abled', userProfile.isDisabled ? 'true' : 'false');
    params.set('minority', 
      ['Muslim','Christian','Sikh','Buddhist','Jain','Parsi'].includes(userProfile.religion || '') ? 'true' : 'false'
    );

    const response = await fetch(`${BASE_URL}?${params.toString()}`, {
      headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) return [];
    
    const data = await response.json();
    const rawSchemes = data?.data?.schemes || [];
    
    // Convert API format to your app's format
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return rawSchemes.map((scheme: any) => ({
      id: scheme.schemeId || scheme.slug || Math.random().toString(),
      name: scheme.schemeName || scheme.name,
      state: scheme.state || 'ALL',
      category: scheme.tags?.[0] || 'Other',
      benefit: scheme.benefit || 'See official portal for details',
      documents_required: scheme.documents || [],
      apply_link: scheme.applicationLink || `https://www.myscheme.gov.in/schemes/${scheme.slug}`,
      rules: {} // Since the API already filtered it, we don't need local rules for it to match
    }));

  } catch (error) {
    // API failed — silently return empty, local DB covers it
    console.error('myScheme API error:', error);
    return [];
  }
}
