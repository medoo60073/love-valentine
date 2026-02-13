"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()

    const correctPassword = "30/1/2026"

    const handleSubmit = () => {
        if (password === correctPassword) {
            localStorage.setItem("unlocked", "true")
            router.push("/unlock")
        } else {
            setError("That’s not it… take your time 🤍")
        }
    }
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
            heart.style.animationDuration = Math.random() * 16 + 8 + "s";
            heart.style.animationDelay = Math.random() * 10 + "s";
            container.appendChild(heart);
        }
    }, []);


    return (

        <main className="intro">
            <div id="hearts-bg"></div>
            <div className="center">
                <h1 className="love-title">
                    Mohamed & Omnia
                </h1>
                <div className="card">
                    <h1> كل عام وانتي معايا</h1>
                    <h2>💖 عيد الحب </h2>
                    <h3>💕 جاهزه يقلبي </h3>
                    <input type="password" placeholder="💗 اكتبي الباسورد هنا ي"
                        value={password} onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-pink-400 text-white text-lg"
                        onClick={handleSubmit}>
                        دوسي هنا لفتح قلبي
                    </button>

                    {error && <p style={{ opacity: 0.7 }}>{error}</p>}
                </div>
            </div>

        </main>
    )
}
