const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  let id = 1;
  const send = () => {
    const payload = {
      id: Date.now(),
      title: `Новый пост #${id}`,
      body: `SSE обновление: ${new Date().toLocaleTimeString()}`
    };
    res.write(`id: ${id}\n`);
    res.write(`event: newpost\n`);
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
    id++;
  };

  send();
  const timer = setInterval(send, 5000);

  req.on("close", () => {
    clearInterval(timer);
  });
});

io.on("connection", (socket) => {
  socket.emit("system", { text: "Подключено к чату" });

  socket.on("chat:msg", (msg) => {
    const clean = String(msg || "").slice(0, 300);
    if (!clean.trim()) return;
    io.emit("chat:msg", { text: clean, time: new Date().toLocaleTimeString() });
  });

  socket.on("disconnect", () => {});
});

server.listen(3000, () => {
  console.log("http://localhost:3000");
});
