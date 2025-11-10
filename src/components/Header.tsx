import React from "react";
import Logo from "./Logo.tsx";
import Twitter from "./Twitter.tsx";


export default function Header(): React.ReactElement {
  return (
    <header className="w-full flex flex-col lg:flex-row justify-between items-center z-10 relative gap-4 lg:gap-0">
      <Logo />
      <div className="hidden lg:block">
        <Twitter />
      </div>
    </header>
  );
}
