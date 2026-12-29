
"use client";

import { askAIAssistant } from "@/lib/action/aiassistant";
import { useState } from "react";
import {
  FiSend,
  FiShoppingCart,
  FiMessageCircle,
} from "react-icons/fi";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setMessage("");

    const data = await askAIAssistant(userMessage);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.reply,
      },
    ]);
  };

  const suggestions = [
    "Suggest fruits within 500 BDT",
    "Create a weekly shopping list",
    "Suggest healthy vegetables",
  ];

  return (
    <div className="mx-auto flex min-h-[700px] max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#172b29]">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#123D32] to-[#168f76] px-6 py-6 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
            <FiShoppingCart size={25} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              GreenBasket AI Assistant
            </h2>

            <p className="mt-1 text-sm text-white/80">
              Your smart grocery shopping partner
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-sm text-green-100">
          <span className="h-2 w-2 rounded-full bg-green-300"></span>
          AI Assistant is ready to help you
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto bg-gray-50 p-5 sm:p-6 dark:bg-[#132421]">

        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-green-700 dark:bg-green-400/10 dark:text-green-400">
              <FiShoppingCart size={38} />
            </div>

            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              Welcome to GreenBasket!
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
              I am your AI Grocery Shopping Assistant.
              Ask me anything about grocery shopping,
              product recommendations and weekly shopping lists.
            </p>

            {/* Suggested Questions */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {suggestions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setMessage(item)}
                  className="rounded-xl border border-green-200 bg-white px-4 py-3 text-sm font-medium text-green-800 transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:border-white/10 dark:bg-[#243b38] dark:text-green-300 dark:hover:border-green-400/40 dark:hover:bg-[#2c4944]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((item, index) => (
          <div
            key={index}
            className={`flex ${
              item.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                item.role === "user"
                  ? "rounded-br-sm bg-gradient-to-r from-[#123D32] to-[#168f76] text-white"
                  : "rounded-bl-sm border border-gray-200 bg-white text-gray-800 dark:border-white/10 dark:bg-[#243b38] dark:text-gray-100"
              }`}
            >
              {item.role === "assistant" && (
                <div className="mb-2 flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">
                  <FiMessageCircle size={16} />
                  GreenBasket AI
                </div>
              )}

              {item.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#172b29]">
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2 dark:border-white/10 dark:bg-[#243b38]">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSendMessage();
              }
            }}
            placeholder="Ask your grocery question..."
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-400"
          />

          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123D32] to-[#168f76] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:from-[#168f76] hover:to-[#15A1BF] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiSend size={16} />
            <span className="hidden sm:inline">
              Send
            </span>
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-gray-400 dark:text-gray-500">
          GreenBasket AI Assistant • Your smart grocery partner
        </p>
      </div>
    </div>
  );
}
