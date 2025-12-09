import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Main from "../pages/main.jsx";
import "./App.css";
import { io } from "socket.io-client";
function App() {
  const [count, setCount] = useState();
  const [socket, setSocket] = useState(null);
  const [info, setInfo] = useState([]);

  console.log(info);
  useEffect(() => {
    const newSocket = io("http://localhost:5000");

    newSocket.on("connect", () => {
      console.log(`Your Socket.id ${newSocket.id}`);
      setCount(newSocket.id);
    });

    setSocket(newSocket); // Store the socket instance

    return () => {
      newSocket.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!socket) return; // wait until socket exists

    const handleMessage = (msg) => {
      setInfo((prev) => [...prev, { text: msg.text, room: msg.room }]);
    };

    socket.on("message", handleMessage);

    return () => {
      socket.off("message", handleMessage); // cleanup on unmount
    };
  }, [socket]);

  const details = (text, room) => {
    //setInfo([...info, { text, room }]);
    setInfo((prev) => [...prev, { text, room }]);
    // Emitions to server
    if (socket) {
      if (text) {
        socket.emit("message", { text });
      }
      if (room) {
        socket.emit("join-room", room);
      }
    }

    console.log("details:", socket);
  };
  return (
    <>
      <p className=" flex items-center justify-center text-white bg-black border border-white">
        Your Socket id is {count}
      </p>

      <Main details={details} items={info} />
    </>
  );
}

export default App;
