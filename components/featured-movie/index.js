import React from "react"
import Link from "next/link"
import Image from "next/image";
import { FaPlus } from "react-icons/fa";

import styles from "./styles.module.css"

function FeaturedMovie({movie = {}, isDetail}) {
    const { primaryTitle, plot, primaryImage, id } = movie;
    return (
        <div className={styles.movieWrapper}>
            <h1 className={styles.movieTitle}>{primaryTitle}</h1>
            <p
                className={`${styles.overview} ${isDetail ? styles.shortOverview : ""
                    }`}
            >
                {plot}
            </p>
            <div className={styles.actionButtons}>
                <Link className={styles.playButton} href={`/movie`}>
                    Play
                </Link>
                <button className={styles.addButton}>
                    <FaPlus />
                </button>
            </div>
            <div className={styles.moviePoster}>
                <div className={styles.moviePosterOverlay}></div>
                <Image
                    unoptimized
                    src={primaryImage.url}
                    alt={primaryTitle}
                    fill
                />
            </div>
        </div>
    )
}

export { FeaturedMovie };