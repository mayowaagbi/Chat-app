const express = require("express");
const app = express();
const port = 5000;
const { createServer } = require("node:http");
const { Server } = require("socket.io");

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log(`A user connected with ID ${socket.id}`);

  socket.on("join-room", (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room ${room}`);
    socket.to(room).emit("user-joined", `${socket.id} joined the room`);
  });

  socket.on("message", (msg, room) => {
    console.log("Message received:", msg.text);
    // Broadcast to all rooms the socket is in
    socket.rooms.forEach((room) => {
      if (room !== socket.id) {
        // Don't send to own room
        socket.to(room).emit("message", msg);
      }
    });
  });

  socket.on("disconnect", () => {
    console.log(`User has Disconnected ${socket.id}`);
  });
});

app.get("/", (req, res) => {
  res.send("Hello Mayovibe1");
});

httpServer.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
