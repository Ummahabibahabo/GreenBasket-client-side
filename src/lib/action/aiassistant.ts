"use server";

export const askAIAssistant = async (message: string) => {
  const backendUrl = process.env.BACKEND_URL;

  if (!backendUrl) {
    throw new Error("BACKEND_URL is missing");
  }

  const res = await fetch(
    `${backendUrl}/ai-assistant`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
      cache: "no-store",
    }
  );

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(
      data.message || "AI Assistant request failed"
    );
  }

  return data;
};