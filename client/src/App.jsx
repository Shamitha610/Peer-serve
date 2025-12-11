// src/App.jsx
import React, { useState, useEffect } from "react";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Marketplace from "./pages/Marketplace.jsx";
import ServiceForm from "./pages/ServiceForm.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";
import Chat from "./pages/Chat.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  const [page, setPage] = useState("loading");
  const [selectedId, setSelectedId] = useState(null);
  const [bookingId, setBookingId] = useState(null);

  const go = (newPage) => {
    console.log("Navigating to:", newPage);
    setPage(newPage);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setPage(token ? "market" : "login");
  }, []);

  if (page === "loading") return <p>Loading...</p>;

  switch (page) {
    case "login":
      return <Login go={go} />;
    case "register":
      return <Register onRegister={() => go("market")} />;
    case "market":
      return (
        <>
          <Navbar go={go} />
          <Marketplace
            go={go}
            onOpen={(id) => {
              setSelectedId(id);
              go("detail");
            }}
          />
        </>
      );
    case "detail":
      return (
        <>
          <Navbar go={go} />
          <ServiceDetail
            id={selectedId}
            go={go}
            onBook={(id) => {
              console.log("Booking created, navigating to chat with ID:", id);
              setBookingId(id);
              go("chat");
            }}
          />
        </>
      );
    case "chat":
      return (
        <>
          <Navbar go={go} />
          <Chat bookingId={bookingId} go={go} />
        </>
      );
    case "serviceform":
      return (
        <>
          <Navbar go={go} />
          <ServiceForm go={go} />
        </>
      );
    default:
      return <p>404 Page not found</p>;
  }
}
