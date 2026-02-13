"use client";

import { useRef, useState, useEffect } from "react";

export default function AudioPlayer() {
    const audioRef = useRef(null);
    const wasPlayingBeforeVideo = useRef(false);

    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    // ✅ Play / Pause Button (real check)
    const togglePlay = async () => {
        if (!isPlaying) {
            try {
                await audioRef.current.play();
                setIsPlaying(true);
            } catch (err) {
                console.log("Playback blocked");
            }
        } else {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        if (isMuted) {
            audioRef.current.volume = volume || 1;
            setIsMuted(false);
        } else {
            audioRef.current.volume = 0;
            setIsMuted(true);
        }
    };

    const handleVolumeChange = (e) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        audioRef.current.volume = vol;
        setIsMuted(vol === 0);
    };

    // ✅ Progress bar
    useEffect(() => {
        const interval = setInterval(() => {
            if (audioRef.current?.duration) {
                setProgress(
                    (audioRef.current.currentTime /
                        audioRef.current.duration) *
                    100
                );
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);

    // ✅ Sync with Video
    useEffect(() => {
        const stopMusic = () => {
            if (!audioRef.current.paused) {
                wasPlayingBeforeVideo.current = true;
                audioRef.current.pause();
                setIsPlaying(false);
            }
        };

        const resumeMusic = async () => {
            if (wasPlayingBeforeVideo.current) {
                try {
                    await audioRef.current.play();
                    setIsPlaying(true);
                } catch (err) { }
                wasPlayingBeforeVideo.current = false;
            }
        };

        window.addEventListener("video-playing", stopMusic);
        window.addEventListener("video-hidden", resumeMusic);

        return () => {
            window.removeEventListener("video-playing", stopMusic);
            window.removeEventListener("video-hidden", resumeMusic);
        };
    }, []);

    return (
        < div className="sound-box">
            <div className="audio-top-row">
                <button className="audio-play-btn" onClick={togglePlay}>
                    {isPlaying ? "❚❚" : "▶"}
                </button>
                <div className="audio-music-bubble">
                    <span className="audio-music-icon">🎵</span>
                </div>
            </div>

            <div className="audio-info">
                <p className="audio-title">꧁✿🌸إلى مـلـكـة قـلـبـي🌸✿꧂</p>
                <p className="audio-subtitle">
                    ✨🤍أحـبـكِ بـحـجـم كـونٍ لا يـنـتـهـي🤍✨
                </p>
            </div>

            <div className="audio-progress-bar">
                <div
                    className="audio-progress"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            <div className="audio-volume-row">
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="audio-volume-slider"
                />
                <button className="audio-mute-btn" onClick={toggleMute}>
                    {isMuted ? "🔇" : "🔊"}
                </button>
            </div>

            <audio ref={audioRef}>
                <source src="love-music.mp3" type="audio/mpeg" />
            </audio>
        </div>
    );
}
