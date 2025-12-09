import ChatMessages from "./components/ChatMessages";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <div className="chat-wrapper">
        <header className="chat-header">
          <h1>Chat Demo</h1>
        </header>
        <div className="chat-body">
          <ChatMessages />
        </div>
      </div>
    </div>
  );
}

export default App;
