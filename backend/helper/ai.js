import { AiResultFailureZodSchema,AiResultSuccessZodSchema } from "../validators/aiResultValidator.js";
import { ZodError } from "zod";
import { withTimeout } from "../utils/withTimeout.js";
import calculateNoOfDays from "../utils/calculateNoOfDays.js";

export const getAIResponse = async (userPrompt,SYSTEM_PROMPT,groq) => {
  const messages=[
    {
      role:"system",
      content:SYSTEM_PROMPT
    },
    {
      role:"user",
      content:userPrompt
    }
  ]
  for(let i=0;i<3;i++){
      try {
        const completion =await withTimeout(groq.chat.completions.create({
        "model": "openai/gpt-oss-20b",
        temperature: 0.2,        // low = stable JSON
        response_format: { type: "json_object" },
        messages: messages,
        }),60000)
        const raw = completion.choices[0].message.content;
        // Safety cleanup (rarely needed with Groq)
        const cleaned = raw
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        
        const parsed = JSON.parse(cleaned);
        if(!parsed?.status) {
          const missingStatusError = new Error("Invalid AI response: Missing 'status' field");
          missingStatusError.raw = cleaned;
          throw missingStatusError;
        }
        const status=parsed.status;
        if(status==="error") {
          return AiResultFailureZodSchema.parse(parsed);
        }
        const validatedAiSuccessResult= AiResultSuccessZodSchema.parse(parsed);
        return validatedAiSuccessResult;
      }
      catch (error) {
        console.error(`AI call attempt ${i+1} failed:`, error.message, error?.error?.code);

        // 413 / rate_limit — prompt is too large; retrying won't help
        const isRateLimitError =
          error?.status === 413 ||
          error?.error?.code === "rate_limit_exceeded" ||
          String(error?.message).startsWith("413");

        if (isRateLimitError) throw error;
        
        // Handle Groq's forceful JSON validation API rejection
        const isGroqJsonError = error?.error?.code === "json_validate_failed";
        
        if(error instanceof SyntaxError || error instanceof ZodError || isGroqJsonError || error.message?.includes("Missing 'status' field")){
          console.log('Parsing error, retrying:',i+1)
          const failedText = isGroqJsonError ? error.error.failed_generation : (error.raw || "");
          
          messages.push(
              {
                role:"assistant",
                content: failedText || "{}"
              },
              {
                role:"user",
                content: `Your previous response failed JSON validation. The response MUST be valid JSON with a top-level "status" field ("success" or "error"). Ensure costBreakdown.total equals transport+stay+food+activities exactly.\n\nReturn ONLY valid JSON.`
              }
          );
        }
        // network errors, timeouts, Groq outages — throw immediately
        else {
          console.error("Non-retryable error, throwing:", error.message);
          throw error;
        }
      }

        
  }
   throw new Error(
        "AI failed after multiple retries"
      );
  
}
export const generateTitle = (tripInput) => {
    const days=calculateNoOfDays(tripInput);

  const title =
    tripInput.destinations
      .map(d => d.placeName)
      .join(" → ");

  return `${title} - ${days} Day${
    days > 1 ? "s" : ""
  }`;
};


