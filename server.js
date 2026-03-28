import { WebSocket, WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

//Connnection Event
wss.on("connection", (socket, request) => {
  console.log("Client Connected");
  const ip = request.socket.remoteAddress;

  socket.on("message", (rawData) => {
    const message = rawData.toString();
    console.log(`Received: ${rawData}`);

    wss.clients.forEach((client) => {
      if (client.readyState == WebSocket.OPEN)
        client.send(`Server Broadcast: ${message}`);
    });
  });

  socket.on("error", (error) => {
    console.log(`Error: ${error.message} : ${ip}`);
  });

  socket.on("close", () => {
    console.log(`Client Disconnected: ${ip}`);
  });
  console.log("websocket server is live on ws://localhost:8080");
});
