import React from "react";
import { FaPlayCircle } from "react-icons/fa";
import Link from "next/link"
import styles from "./styles.module.css"

function Header() {
    return (
        <header className={`${styles.header} container fluid`}>
            <div className={styles.headerWrapper}>
                <Link className={styles.logo} href="/">
                    <FaPlayCircle /> NETFILMS
                </Link>
                <nav className={styles.navigationMenu}>
                    <Link href="/">HOME</Link>
                    <Link href="#">MOVIES</Link>
                    <Link href="#">SERIES</Link>
                    <Link href="#">KIDS</Link>
                </nav>
            </div>
        </header>
    );
}

export {Header};