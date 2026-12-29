import { protectedMutation } from "../core/server";

export const askAIAssistant = async (message: string) => {
  const api = `${process.env.BACKEND_URL}/ai-assistant`;

  const res = await protectedMutation(api, "POST", { message });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.message || "AI Assistant request failed");
  }

  return data;
};