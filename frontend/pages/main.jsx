import { Component, useState } from "react";
import Inputbar from "../components/inputbar.jsx";
import ChatInterface from "../components/chatInterace.jsx";
export default function Main({ details, items }) {
  return (
    <>
      <ChatInterface items={items} />
      <Inputbar details={details} />
    </>
  );
}
