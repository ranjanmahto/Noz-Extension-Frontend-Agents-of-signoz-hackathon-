import { useState } from "react";
import api from "../services/api";

export default function ChatWindow({ enabled }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
  if (!question.trim() || loading) return;

  const userMessage = {
    role: "user",
    content: question,
  };

  const updatedMessages = [...messages, userMessage];

  setMessages(updatedMessages);

  setQuestion("");
  setLoading(true);

  try {
    const { data } = await api.post("/chat/ask", {
      messages: updatedMessages,
    });

    const assistantMessage = {
      role: "assistant",
      content: data.response,
    };

    setMessages((prev) => [...prev, assistantMessage]);
  } catch (err) {
    console.error(err);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "Something went wrong.",
      },
    ]);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6 overflow-auto scrollbar-hide">
      <h2 className="mb-5 text-xl font-semibold text-white">
        AI Chat
      </h2>

      {!enabled && (
        <div className="mb-5 rounded-lg border border-yellow-600 bg-yellow-950 p-4 text-yellow-300">
          You cannot chat until GitHub and SigNoz are connected and the
          service mapping has been completed.
        </div>
      )}

      <div className="mb-4 h-96 overflow-y-auto rounded-lg bg-slate-950 p-4">
        {messages.length === 0 ? (
          <p className="text-slate-500">
            Ask anything about your services or repositories.
          </p>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`mb-4 flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] rounded-lg px-4 py-3 ${
                  message.role === "user"
                    ? "bg-emerald-500 text-black"
                    : "bg-slate-800 text-white"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="text-slate-400">
            Thinking...
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <input
          disabled={!enabled || loading}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          className="flex-1 rounded-lg bg-slate-800 px-4 py-3 text-white outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Ask anything..."
        />

        <button
          onClick={handleSend}
          disabled={!enabled || loading}
          className="rounded-lg bg-emerald-500 px-6 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}