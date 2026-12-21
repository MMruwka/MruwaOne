import { Ajv } from "ajv";


const ajv = new Ajv({ allErrors: true });

export interface ExtractorInput {
  markdown: string;
  instruction: string;
  outputSchema: Record<string, any>; // Dziedziczone z kolejnego klocka lub podane ręcznie
}

export async function executeExtractorBlock<T = any>(
  input: ExtractorInput,
  llamaEndpoint = process.env.LLAMA_ADRESS ? process.env.LLAMA_ADRESS : "http://127.0.0.1:8080/v1/chat/completions"
): Promise<T> {
  const validate = ajv.compile<T>(input.outputSchema);

  const res = await fetch(llamaEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json"},
    body: JSON.stringify({
      stream: false,
      signal: AbortSignal.timeout(10000),
      messages: [
        {
          role: "system",
          content: `Jesteś precyzyjnym ekstraktorem danych. ${input.instruction}. Zwróć wyłącznie poprawny JSON zgodny ze schematem.`,
        },
        {
          role: "user",
          content: input.markdown,
        },
      ],
      temperature: 0.1,
      max_tokens: 1500,
      repeat_penalty: 1.15,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "extracted_output",
          strict: true,
          schema: input.outputSchema,
        },
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Llama.cpp HTTP ${res.status}: ${errText}`);
  }

  const data: any = await res.json();
  const rawContent = data?.choices?.[0]?.message?.content;

  if (!rawContent) {
    throw new Error("Pusta odpowiedź z llama.cpp");
  }

  const parsed = JSON.parse(rawContent);

  if (!validate(parsed)) {
    throw new Error(`Walidacja schematu nieudana: ${ajv.errorsText(validate.errors)}`);
  }

  return parsed;
}