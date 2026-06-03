import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "wss://lanjigrah-csr-dcf22d808bc6.herokuapp.com";

const useSocket = () => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL, {
      transports: ["websocket"], // Force WebSocket connection
      perMessageDeflate: false,
    });

    setSocket(newSocket);

    newSocket.on("connect", () => {
      console.log("Connected to WebSocket server");
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from WebSocket server");
    });

    // Handle connection errors
    newSocket.on("connect_error", (err) => {
      console.error("Connection error:", err.message);
    });

    // Handle generic errors
    newSocket.on("error", (err) => {
      console.error("Socket error:", err);
    });

    return () => {
      // newSocket.disconnect();
      newSocket.off("connect");
      newSocket.off("disconnect");
    };
  }, []);

  return socket;
};

export default useSocket;
