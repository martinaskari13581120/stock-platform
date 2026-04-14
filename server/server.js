const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected");

  // 🔥 join a room (stock symbol)
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log("Joined room:", room);
  });

  // 🔥 send message to specific room
  socket.on("send_message", ({ room, message }) => {
    io.to(room).emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3001, () => {
  console.log("Server running on port 3001");
});