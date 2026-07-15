import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <div className="flex items-center justify-between bg-gray-500 p-4">
      <h1>E-Com</h1>
      <div className="flex items-center gap-4 font-semibold">
        <Link href="/home">Home</Link>
        <Link href="/products">Products</Link>
      </div>
      <div>Login</div>
    </div>
  );
};

export default NavBar;
