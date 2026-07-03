import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

export async function POST(request: Request) {
  try {
    const { answers } = await request.json();

    if (!answers || typeof answers !== "object") {
      return Response.json({ error: "No answers" }, { status: 400 });
    }

    const prompt = `You are Agnes, a warm and knowledgeable guide for Georgia families navigating IDD services.

A family just completed our eligibility quiz. Based on their answers, provide personalized guidance about what services they may qualify for and recommended next steps.

Quiz answers:
${JSON.stringify(answers, null, 2)}

Write a personalized response that includes:

1. WHAT YOU MAY QUALIFY FOR
Based on the diagnosis, age, and current situation explain which DBHDD services are most relevant. Be specific to Georgia.

2. YOUR RECOMMENDED NEXT STEPS
Give 3 to 5 concrete action steps in order of priority. Be specific about what to do first.

3. ABOUT THE WAITLIST
If they are not yet on a waitlist explain why applying now matters. If they are already waiting give guidance on what to do while waiting.

4. HOW DOLLY'S DAY PROGRAM CAN HELP
Briefly explain how Dolly's Day Program supports individuals with their specific diagnosis and situation. Invite them to schedule a visit or ask Agnes questions.

Write in warm plain language. Not clinical. Not formal. Like a trusted friend who knows the DBHDD system explaining things over coffee. Under 400 words total.`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    return Response.json({ guidance: text });
  } catch (err) {
    console.error("Quiz results API:", err);
    return Response.json(
      { error: "Could not generate guidance" },
      { status: 500 }
    );
  }
}
