import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3001");

function Chat({ symbol = "GENERAL" }) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  // 🔥 join room when symbol changes
  useEffect(() => {
    socket.emit("join_room", symbol);

    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, [symbol]);

  const sendMessage = () => {
    if (message.trim() !== "") {
      socket.emit("send_message", {
        room: symbol,
        message: message,
      });
      setMessage("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>💬 Chat: {symbol}</h2>

      <div style={styles.chatBox}>
        {chat.map((msg, index) => (
          <p key={index}>🗨️ {msg}</p>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
        style={styles.input}
      />

      <button onClick={sendMessage} style={styles.button}>
        Send
      </button>
    </div>
  );
}

const styles = {
  chatBox: {
    border: "1px solid #ccc",
    height: "200px",
    overflowY: "scroll",
    marginBottom: "10px",
    padding: "10px",
  },
  input: {
    padding: "8px",
    marginRight: "10px",
  },
  button: {
    padding: "8px",
  },
};

export default Chat;