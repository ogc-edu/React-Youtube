function ChatMessage({ message, sender }) {
  const isUser = sender === "user";
  const avatarSrc = isUser ? "/src/assets/jy.png" : "/src/assets/gc.png";
  const altText = isUser ? "User" : "Chatbot";

  return (
    <div className={`chat-message ${isUser ? "user" : "chatbot"}`}>
      <img className="avatar" src={avatarSrc} alt={altText} />
      <div className="bubble">{message}</div>
    </div>
  );
}

export default ChatMessage;
