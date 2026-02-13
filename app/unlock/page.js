"use client";

import { useEffect, useState, useRef } from "react";
import AudioPlayer from "./audioPlayer";
import ImageSlider from "./imageSlider";
import VideoPlayer from "./videoPlayer";

export default function UnlockPage() {

    const [showBox, setShowBox] = useState(false);
    const [messageLines, setMessageLines] = useState([]);
    const [displayedLines, setDisplayedLines] = useState([]);
    const [currentText, setCurrentText] = useState("");
    const [currentLineIndex, setCurrentLineIndex] = useState(0);

    const audioRef = useRef(null);
    const typingTimeoutRef = useRef(null);
    const fullMessage = " أحبّك بكلّ ما تحمله هذه الكلمة من معنى، أحبّك بكلّ إحساس يتلّهف لرؤيتك، أحبّك بكلّ شوق واشتياق لِسماع صوتك، أحبك بكل ما فيها من نغمات موسيقية، أحبك بكلّ ما تخبئها هذه الكلمة من عَناء، أقولها لك وحدك ولا أريد سماعها من أحد غيرك فمهما قيلت لم أشعر بها مثلما شعرت بها معك , فأنت الحب والإحساس يا من علمني كيف الإحساس يكون";
    const handleClick = () => {

        const lines = fullMessage
            .split(",")
            .map(line => line.trim())
            .filter(line => line !== "");
        setMessageLines(lines);
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentText("");
        setShowBox(true);
        startMusicFadeIn();
    };
    useEffect(() => {
        if (!showBox) return;
        if (currentLineIndex >= messageLines.length) return;

        let charIndex = 0;
        const line = messageLines[currentLineIndex];

        function typeLetter() {
            if (charIndex < line.length) {
                setCurrentText(prev => prev + line.charAt(charIndex));
                charIndex++;
                typingTimeoutRef.current = setTimeout(typeLetter, 80);
            } else {
                setTimeout(() => {
                    setDisplayedLines(prev => [...prev, line]);
                    setCurrentText("");
                    setCurrentLineIndex(prev => prev + 1);
                }, 600);
            }
        }

        typeLetter();

        return () => clearTimeout(typingTimeoutRef.current);

    }, [currentLineIndex, messageLines, showBox]);

    useEffect(() => {
        if (!showBox) return;
        const overlay = document.querySelector(".valentine-overlay");
        if (!overlay) return;
        for (let i = 0; i < 25; i++) {
            const heart = document.createElement("div");
            heart.className = "burst-heart";
            heart.innerHTML = "💖";
            heart.style.left = "50%";
            heart.style.top = "50%";
            heart.style.setProperty("--x", (Math.random() - 0.5) * 400 + "px");
            heart.style.setProperty("--y", (Math.random() - 0.5) * 400 + "px");
            overlay.appendChild(heart);
            setTimeout(() => heart.remove(), 1200);
        }
    }, [showBox]);

    const startMusicFadeIn = async () => {
        if (!audioRef.current) return;

        try {
            await audioRef.current.play();
        } catch (err) {
            console.log("Autoplay blocked");
            return;
        }

        audioRef.current.volume = 0;

        let volume = 0;
        const fade = setInterval(() => {
            if (volume < 1) {
                volume += 0.05;
                audioRef.current.volume = volume;
            } else {
                clearInterval(fade);
            }
        }, 200);
    };

    const handleClose = () => {
        setShowBox(false);
        setDisplayedLines([]);
        setMessageLines([]);
        setCurrentText("");
        setCurrentLineIndex(0);
    };

    useEffect(() => {
        const container = document.getElementById("hearts-bg");
        if (!container) return;

        const heartIcons = ["❤", "💖", "💗", "💕"];

        for (let i = 0; i < 35; i++) {
            const heart = document.createElement("div");
            heart.innerHTML =
                heartIcons[Math.floor(Math.random() * heartIcons.length)];
            heart.className = "floating-heart";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = Math.random() * 25 + 10 + "px";
            heart.style.animationDuration = Math.random() * 8 + 8 + "s";
            heart.style.animationDelay = Math.random() * 1 + "s";
            container.appendChild(heart);
        }
        const startDate = new Date("2026-01-09T20:00:00"); // CHANGE THIS 💘

        function updateTimer() {
            const now = new Date();
            let diff = now - startDate;
            const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
            diff -= years * 1000 * 60 * 60 * 24 * 365;
            const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
            diff -= months * 1000 * 60 * 60 * 24 * 30;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            diff -= days * 1000 * 60 * 60 * 24;
            const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
            diff -= hours * 1000 * 60 * 60;
            const minutes = Math.floor(diff / (1000 * 60)) % 60;
            diff -= minutes * 1000 * 60;
            const seconds = Math.floor(diff / 1000) % 60;

            document.getElementById("seconds").textContent = seconds;
            document.getElementById("minutes").textContent = minutes;
            document.getElementById("hours").textContent = hours;
            document.getElementById("days").textContent = days;
            document.getElementById("months").textContent = months;
            document.getElementById("years").textContent = years;
        }

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);

    }, []);
    const [showOverlay, setShowOverlay] = useState(false);

    return (
        <div className="unlock">
            <div id="hearts-bg"></div>
            {/* Glass Card */}
            <div className=" main-card">
                <h2 className="section-title">Mohamed ❤ Omnia</h2>
                <h2 className="section-title">09/01/2026</h2>
                <h3 className="section-title"> اليوم ده كانت </h3>
                <div className="section">
                    <h1 className="section-title">💖 بدايه حكايتنا</h1>
                    <div className="grid-boxes">
                        <div className="box">
                            <span className="time-number" id="days"></span>
                            <span className="time-label">ايام</span>
                        </div>
                        <div className="box">
                            <span className="time-number" id="months"></span>
                            <span className="time-label">شهور</span>
                        </div>
                        <div className="box">
                            <span className="time-number" id="years"></span>
                            <span className="time-label">سنين</span>
                        </div>
                        <div className="box">
                            <span className="time-number" id="seconds"></span>
                            <span className="time-label">ثواني</span>
                        </div>
                        <div className="box">
                            <span className="time-number" id="minutes"></span>
                            <span className="time-label">دقائق</span>
                        </div>
                        <div className="box">
                            <span className="time-number" id="hours"></span>
                            <span className="time-label">ساعات</span>
                        </div>
                    </div>
                </div>
                <div className="section">
                    <AudioPlayer />
                </div>
                <div className="space">
                    <h5 className="audio-title" >
                        🌹💖 أهـديـكِ قـلـبـاً لا يـنـبـض إلا بـاسـمـكِ 💖🌹
                    </h5>
                </div>
                <div className="box">
                    <img src="words.jpeg" />
                </div>
                <div className="space">
                    <h5 className="audio-title">💎✨ يـا فـاتـنـةً فـي عـيـنـي، كـيـف لا أهـواكِ؟ ✨💎
                    </h5>
                </div>
                <div className="box">
                    <img src="love.jpeg" />
                </div>
                <div className="space">
                    <h6 className="audio-title">
                        🌸👑حـبـيـبـتـي الـجـمـيـلـة .. أنتِ نـوري بـيـن الـنـاس👑🌸
                    </h6>
                </div>
                <ImageSlider />
                <h1></h1>
                <div className="box">
                    <img src="to my love omnia.jpg" />
                </div>
                <h1></h1>
                <div className="box">
                    <button className="valentine-button" onClick={handleClick}>
                        دوسي هنا ما تستعجليش
                    </button>
                </div>
                <h1></h1>
                <div className="section">
                    <VideoPlayer />
                </div>
                <h3 className="audio-title">
                    💕 أنا عندي لعينكي كلام
                </h3>
                <div className="box love-end">
                    <p className="audio-title">
                        ✨ كُلُّ نَبْضَةٍ فِي قَلْبِي تَنْادِي اسْمَكِ ✨
                        <br></br>🌙 و كُلُّ لَحْظَةٍ بِدُونِكِ تَبْدُو كَالدهر الطويل 🌙
                        <br></br>💫 أُحِبُّكِ بِقَدْرِ النُّجُوم فِي السَّمَاءِ 💫
                        <br></br>💗 أُحِبُّكِ بِلَا حُدُود، بِلَا قُيُود، بِلَا انْتِهَاء 💗
                        <br></br>🌹 أَنْتِ الأَمَل، أَنْتِ الحُلْم، أَنْتِ قَلْبِي وَرُوحِي 🌹
                        <br></br>🌟 سَأَظَلُّ أُحِبُّكِ دَائِمًا 🌟
                        <br></br>💛 مَهْمَا كَانَتِ الظُّرُوف، مَهْمَا كَانَتِ المَسَافَات 💛
                        <br></br>🌷 فَالْحُبُّ الَّذِي فِي قَلْبِي لَكِ خَالِدٌ لا يَمُوت 🌷
                    </p>
                </div>
                <h1></h1>
                <div className="box">
                    <h1 className="audio-title">
                        The End ❤
                    </h1>
                </div>
            </div>
            {showBox && (
                <div className="valentine-overlay">
                    <div className="message-box glowing-border">
                        {displayedLines.map((line, idx) => (
                            <div key={idx} className="animated-line">
                                {line}
                            </div>
                        ))}
                        {currentText && (
                            <div className="animated-line typing">
                                {currentText}
                                <span className="cursor">|</span>
                            </div>
                        )}
                        <button className="close-button" onClick={handleClose}>
                            ✖
                        </button>
                    </div>
                </div>
            )}
        </div >
    );
}
