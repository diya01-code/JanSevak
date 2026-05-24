import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { checkEligibility, UserProfile } from '@/lib/eligibilityEngine';
import { schemesDatabase } from '@/lib/schemesData';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const userProfile: UserProfile = await req.json();

    // Hybrid Approach: Step 1 - Rule-based filter
    const ruleBasedResults = checkEligibility(userProfile);

    // If no API key is set, fallback to pure rule-based results
    if (!process.env.ANTHROPIC_API_KEY) {
      console.warn("ANTHROPIC_API_KEY is not set. Falling back to rule-based engine.");
      
      const formatRuleBasedToResponse = {
        eligible: ruleBasedResults.eligibleSchemes.map(s => ({
          scheme_name: s.name,
          category: s.category,
          benefit: s.benefit,
          documents_required: s.documents_required,
          apply_link: s.apply_link,
          eligibility_reason: "Matched via rule-based filter."
        })),
        not_eligible: ruleBasedResults.ineligibleSchemes.map(s => ({
          scheme_name: s.scheme.name,
          reason: s.reason
        })),
        message: "We found some matching schemes based on our rule engine. (Provide ANTHROPIC_API_KEY in .env.local for full AI analysis)."
      };

      return NextResponse.json(formatRuleBasedToResponse);
    }

    // Step 2 - Claude API for borderline cases and explanation generation
    const systemPrompt = `You are JanSevak's eligibility engine — an expert on Indian government schemes and scholarships.`;

    const userMessage = `
A user has submitted the following profile:

USER PROFILE:
- Age: ${userProfile.age || 'Not provided'}
- Gender: ${userProfile.gender || 'Not provided'}
- Marital Status: ${userProfile.maritalStatus || 'Not provided'}
- State: ${userProfile.state || 'Not provided'}
- Religion: ${userProfile.religion || 'Not provided'}
- Caste Category: ${userProfile.casteCategory || 'Not provided'}
- Annual Family Income: ₹${userProfile.income || 'Not provided'}
- BPL Card: ${userProfile.bplCard ? 'Yes' : 'No'}
- Employment Status: ${userProfile.employment || 'Not provided'}
- Land Owned: ${userProfile.landAcres ? `${userProfile.landAcres} acres` : 'Not provided'}
- Differently-Abled: ${userProfile.isDisabled ? 'Yes' : 'No'}
- Education Level: ${userProfile.education || 'Not provided'}
- Stream: ${userProfile.stream || 'Not provided'}
- Is Widow/Widower: ${userProfile.isWidow ? 'Yes' : 'No'}

TASK:
Based on this profile, analyze ALL of the following real Indian government schemes and scholarships:
${JSON.stringify(schemesDatabase, null, 2)}

Return your response in this exact JSON format without any markdown wrappers or additional text:
{
  "eligible": [
    {
      "scheme_name": "",
      "category": "Scholarship / Financial Aid / Housing / Health / Pension / Employment / Other",
      "benefit": "",
      "documents_required": [],
      "apply_link": "",
      "eligibility_reason": ""
    }
  ],
  "not_eligible": [
    {
      "scheme_name": "",
      "reason": ""
    }
  ],
  "message": "Summary message for the user in simple, friendly language in English and Hindi both"
}
`;

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
      temperature: 0.2
    });

    const responseText = response.content[0].type === 'text' ? response.content[0].text : '{}';
    
    // Extract JSON block in case Claude adds markdown
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse JSON from Claude response.");
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("Error calling Claude API:", error);
    return NextResponse.json({ error: "Failed to process eligibility" }, { status: 500 });
  }
}
