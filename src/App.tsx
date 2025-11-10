import React from "react";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import Twitter from "./components/Twitter";
import "../globals.scss";

export default function App(): React.ReactElement {
  return (
    <div
      id="portal-root"
      className="w-full h-[100dvh] flex flex-col justify-between items-center lg:items-start relative p-8 overflow-hidden"
    >
      <Header />
      <MainContent />
      <div className="flex portrait:flex-col landscape:flex-row justify-between items-center gap-5 w-full lg:w-auto">
        <Footer />
        <div className="lg:hidden">
          <Twitter />
        </div>
      </div>
    </div>
  );
}
