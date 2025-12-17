import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("");

  useEffect(() => {
    socket.on("load_messages", (msgs) => {
      setMessages(msgs);
    });

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.disconnect();
  }, []);

  const sendMessage = () => {
    if (message && sender) {
      socket.emit("send_message", {
        sender,
        content: message
      });
      setMessage("");
    }
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>WhatsApp Demo Chat</h2>

      <input
        placeholder="Your Name"
        value={sender}
        onChange={(e) => setSender(e.target.value)}
      />

      <div style={{ border: "1px solid gray", height: "300px", overflowY: "scroll" }}>
        {messages.map((msg, i) => (
          <p key={i}>
            <b>{msg.sender}:</b> {msg.content}
          </p>
        ))}
      </div>

      <input
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
