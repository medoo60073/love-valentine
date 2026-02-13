"use client";
import { useEffect, useState } from "react";

export default function ImageSlider() {
    const images = ["/img1.jpeg", "/img2.jpeg", "/img3.jpeg", "/img4.jpeg"];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="slider">
            <div className="slides">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        className={`slide ${index === current ? "active" : ""}`}
                    />
                ))}
            </div>

            <div className="slider-dots">
                {images.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === current ? "active" : ""}`}
                        onClick={() => setCurrent(index)}
                    ></span>
                ))}
            </div>
        </div>
    );
}
