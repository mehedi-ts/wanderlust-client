import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white flex items-center justify-between py-5">
      <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
        <ul className="flex items-center gap-9">
          <Link href="/">
            <li>Home</li>
          </Link>
          <Link href="/">
            <li>Destinations</li>
          </Link>
          <Link href="/">
            <li>My Bookings</li>
          </Link>
          <Link href="/">
            <li>Admin</li>
          </Link>
        </ul>
        <div className="logo">
          <Image
            src="/assets/Wanderlast.png"
            alt="Logo"
            width={170}
            height={170}
          ></Image>
        </div>
        <ul className="flex items-center gap-9">
          <Link href="/profile">
            <li>Profile</li>
          </Link>
          <Link href="/login">
            <li>Login</li>
          </Link>
          <Link href="/sign-up">
            <li>Sign Up</li>
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
