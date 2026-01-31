"use client";

import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const cartItems = useSelector((state: any) => state.cart.items);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      
      <Link href="/" className={styles.brand}>
        Shopora
      </Link>

      
      <div className={`${styles.links} ${menuOpen ? styles.active : ""}`}>
        <Link href="/" className={styles.link} onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link
          href="/products"
          className={styles.link}
          onClick={() => setMenuOpen(false)}
        >
          Products
        </Link>
        <Link
          href="/about"
          className={styles.link}
          onClick={() => setMenuOpen(false)}
        >
          About
        </Link>
        <Link
          href="/contact"
          className={styles.link}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>

        <Link
          href="/cart"
          className={styles.cart}
          onClick={() => setMenuOpen(false)}
        >
          <FiShoppingCart size={20} />
          <span>({cartItems.length})</span>
        </Link>
      </div>

      
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
    </nav>
  );
}
