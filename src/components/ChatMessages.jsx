import { useEffect, useMemo, useRef, useState } from "react";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

const initialMessages = [
  { message: "How are you", sender: "chatbot", id: "m-0" },
  { message: "I'm fine, thank you!", sender: "user", id: "m-1" },
  { message: "I'm happy to hear that!", sender: "chatbot", id: "m-2" },
  { message: "Thank you!", sender: "user", id: "m-3" },
  { message: "You are welcome!", sender: "chatbot", id: "m-4" },
];

function ChatMessages() {
  const [messageInput, setMessageInput] = useState("");
  const [messageArray, setMessageArray] = useState(initialMessages);
  const messagesEndRef = useRef(null);

  const scrollToBottom = useMemo(
    () => () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  useEffect(() => {
    scrollToBottom();
  }, [messageArray, scrollToBottom]);

  const sendMessage = () => {
    const content =
      messageInput.trim() === "" ? "[empty message]" : messageInput.trim();

    setMessageArray((prev) => [
      ...prev,
      {
        message: content,
        sender: "user",
        id: crypto.randomUUID(),
      },
      {
        message: "Message received",
        sender: "chatbot",
        id: crypto.randomUUID(),
      },
    ]);
    setMessageInput("");
  };

  return (
    <div className="chat-content">
      <div className="chat-messages-container">
        {messageArray.map((message) => (
          <ChatMessage key={message.id} {...message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        sendMessage={sendMessage}
        messageInput={messageInput}
        setMessageInput={setMessageInput}
      />
    </div>
  );
}

export default ChatMessages;
