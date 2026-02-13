"use client";

import { useRef, useEffect, useState } from "react";

export default function VideoPlayer({ videos = ["love-video1.mp4", "love-video2.mp4"] }) {
    const videoRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || videos.length === 0) return;

        // Play the current video
        video.src = videos[currentIndex];
        video.play().catch(() => { });

        // Notify audio to stop when this video plays
        const handlePlay = () => {
            window.dispatchEvent(new Event("video-playing"));
        };

        video.addEventListener("play", handlePlay);

        // Play next video when this one ends
        const handleEnded = () => {
            if (currentIndex < videos.length - 1) {
                setCurrentIndex(currentIndex + 1);
            } else {
                setCurrentIndex(0); // loop back to first video
            }
        };

        video.addEventListener("ended", handleEnded);

        // Intersection observer to pause/resume video on scroll
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => { });
                } else {
                    video.pause();
                    window.dispatchEvent(new Event("video-hidden"));
                }
            },
            { threshold: 0.8 }
        );

        observer.observe(video);

        return () => {
            video.removeEventListener("play", handlePlay);
            video.removeEventListener("ended", handleEnded);
            observer.unobserve(video);
        };
    }, [currentIndex, videos]);

    return (
        <video ref={videoRef} playsInline>
            <source src={videos[currentIndex]} type="video/mp4" />
        </video>
    );
}
