
import { useAiApiKeyStore } from "@/store/use-ai-api-key";
import { useState, useRef } from "react";

interface Param {
    userQuery: string;
    knowledge: string;
}

export const useAiContentStream = () => {
    const { key: AI_API_KEY } = useAiApiKeyStore.getState();
    const [loading, setLoading] = useState(false);
    const controllerRef = useRef<AbortController | null>(null);

    const startStream = async (
        param: Param,
        onChunk: (chunk: string) => void
    ) => {
        controllerRef.current?.abort();

        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);

        const { userQuery, knowledge } = param;

        try {
            const response = await fetch(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${AI_API_KEY}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        model: "allam-2-7b",
                        messages: [
                            {
                                role: "system",
                                content: `
                                    You are an AI assistant.

                                    Use ONLY the following knowledge:
                                    ${knowledge}

                                    Rules:
                                    - Answer ONLY what the user asks.
                                    - Use only the provided knowledge.
                                    - For organization questions, give only the organization name and description.
                                    - Provide routes ONLY when the user explicitly asks about navigation or how to access a page.
                                    - Never add unrelated suggestions, features, or information.
                                    - Never invent details.
                                    - If information is unavailable, say so briefly.
                                    - Format routes as Markdown links.
                                    - Be friendly and direct.

                                    Response style:
                                    - Friendly and professional.
                                    - Maximum 2-3 short sentences.
                                    - No unnecessary introductions or explanations.
                                    `,
                            },
                            {
                                role: "user",
                                content: userQuery,
                            },
                        ],
                        stream: true,
                        max_tokens: 70,
                        temperature: 0.2,
                    }),
                    signal: controller.signal,
                }
            );

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            const reader = response.body?.getReader();
            if (!reader) throw new Error("Unable to read response stream");

            const decoder = new TextDecoder();
            let buffer = "";

            while (true) {
                const { value, done } = await reader.read();

                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                const lines = buffer.split("\n");
                buffer = lines.pop() || "";

                for (const line of lines) {
                    const trimmed = line.trim();

                    if (!trimmed.startsWith("data: ")) continue;

                    const data = trimmed.slice(6);

                    if (data === "[DONE]") continue;

                    try {
                        const json = JSON.parse(data);

                        const token = json?.choices?.[0]?.delta?.content;
                        const error = json?.error?.message;

                        if (token) onChunk(token);
                        if (error) onChunk(error);
                    } catch {
                        // Ignore malformed SSE chunks.
                    }
                }
            }
        } catch (error) {
            if (error instanceof Error && error.name !== "AbortError") {
                onChunk(error.message);
            }
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null;
                setLoading(false);
            }
        }
    };

    return { startStream, loading };
};
