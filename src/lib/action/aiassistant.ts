export const askAIAssistant = async (message: string) => {
  const res = await fetch("/api/ai-assistant", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.message || "AI Assistant request failed");
  }

  return data;
};