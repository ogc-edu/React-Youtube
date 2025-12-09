import "./ChatInput.css";

function ChatInput({ messageInput, setMessageInput, sendMessage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <form className="chat-input-bar" onSubmit={handleSubmit}>
      <input
        className="chat-input"
        type="text"
        placeholder="Enter your message"
        value={messageInput}
        onChange={(e) => setMessageInput(e.target.value)}
      />
      <button type="submit" className="send-button">
        Send
      </button>
    </form>
  );
}

export default ChatInput;
