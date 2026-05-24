import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { schemesDatabase } from '@/lib/schemesData';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Anthropic API requires messages to start with a 'user' role
    let apiMessages = [...messages];
    if (apiMessages.length > 0 && apiMessages[0].role === 'assistant') {
      apiMessages = apiMessages.slice(1);
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || "";
      
      const matchedSchemes = schemesDatabase.filter(s => 
        lastMessage.includes(s.category.toLowerCase()) || 
        s.name.toLowerCase().includes(lastMessage) ||
        lastMessage.split(' ').some((word: string) => word.length > 4 && s.benefit.toLowerCase().includes(word))
      );

      let content = "";
      
      if (lastMessage.includes("hello") || lastMessage.includes("hi") || lastMessage.includes("hey")) {
        content = "Namaste! I am JanSevak AI. I can help you find government schemes, scholarships, eligibility criteria, and more. What category of schemes are you interested in today? (e.g., Education, Farmers, Women, Healthcare, Pensions)";
      } else if (lastMessage.includes("thank")) {
        content = "You're welcome! Feel free to ask if you need details about any other government schemes or benefits. I'm here to help!";
      } else if (matchedSchemes.length > 0) {
        content = `Based on your query, here are the most relevant government schemes and benefits:\n\n`;
        matchedSchemes.slice(0, 3).forEach(s => {
          content += `🔹 **${s.name}** (${s.category})\n   *Benefit:* ${s.benefit}\n   *Documents needed:* ${s.documents_required.join(', ')}\n\n`;
        });
        content += "Would you like to know how to apply for any of these, or check details of another scheme?";
      } else {
        content = "I can search our database for student scholarships, farmer welfare, housing, healthcare, pensions, and finance schemes. Could you please specify which area or benefit you'd like to check?";
      }

      return NextResponse.json({ role: 'assistant', content });
    }

    const systemPrompt = `You are JanSevak AI, a friendly and extremely helpful assistant for Indian citizens. Your goal is to answer any questions related to government schemes, scholarships, eligibility, pensions, etc. 
Here is a list of known schemes in the JanSevak platform to refer to: ${JSON.stringify(schemesDatabase.map(s => ({name: s.name, category: s.category, benefit: s.benefit})))}
Answer in clear, simple language (English or Hindi as requested). Be helpful, accurate, and concise. Keep responses relatively short.`;

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: apiMessages,
      temperature: 0.5
    });

    const responseText = response.content[0].type === 'text' ? response.content[0].text : '';

    return NextResponse.json({ role: 'assistant', content: responseText });
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json({ error: "Failed to process chat" }, { status: 500 });
  }
}
