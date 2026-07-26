export default function Message({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xl rounded-xl px-4 py-3 ${
          isUser
            ? "bg-emerald-500 text-black"
            : "bg-slate-800 text-white"
        }`}
      >
        {text}
      </div>
    </div>
  );
}