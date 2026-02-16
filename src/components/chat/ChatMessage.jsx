const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
          isUser
        ? 'bg-electric/10 text-slate-900 shadow-[0_10px_20px_rgba(0,0,0,0.25)]'
            : 'border border-white/20 bg-white/12 text-slate-100'
        }`}
      >
        <span className="whitespace-pre-line">
          {message.content || <span className="animate-pulse text-slate-400">Thinking...</span>}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
