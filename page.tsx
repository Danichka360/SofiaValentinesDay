"use client";

import React, { useState, useEffect } from "react";
import "./hearts.css";

export default function Home() {
  const [showFinal, setShowFinal] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [tryAgain, setTryAgain] = useState(false);

const timelineData = [
  { 
    year: 2023, 
    images: [1, 2],
    dates: ["Sep 13, 2023", "Dec 25-26, 2023"], // add the specific dates
  },
  { 
    year: 2024, 
    images: [3, 4, 5, 6, 7],
    dates: ["Feb 12, 2024", "Feb 14, 2024", "Nov 7, 2024", "Jan 30, 2025", "Dec 10, 2024"],
  },
  { 
    year: 2025, 
    images: [8, 9, 10, 11, 12, 13 , 14, 15],
    dates: ["Jan 2, 2025", "Apr 2, 2025", "Jun 3, 2025", "Jun 27, 2025", "July 13, 2025", "Dec 23, 2025", "Dec 23, 2025", "Dec 23, 2025"],
  },
];

  const messages: Record<number, string> = {
    1: "The day you had hiccups and we were dying of laughter :)",
    2: "The Christmas we spent together with Cecil and you made bigos with sweet potato.",
    3: "You always took photos of us randomly lol",
    4: "This was Valentine’s Day 2024 which was 2 years ago if you didn't want to do the math",
    5: "Sleepy Sofi 😴 (also late sofi😠)",
    6: "Idk what to say I think I was constipated.",
    7: "The dynamic trio as you say",
    8: "Chipotle fattie 🤤",
    9: "The days I used to wait for you to call me so I could help you get your license (because I knew you wouldnt get it without my help🙄)",
    10: "Last day of Reef :(",
    11: "Your final day party WE ATEEEEEE 🥂",
    12: "Top ten saddest days? 💔",
    13: "CHICAGOOOOOOOO WOOOOOOOOO WITH MY TWIN",
    14: "One of my favorite photos of us",
    15: "My two favorite things: Sofia and a Giant Metallic Bean 💖",
  };

  const handleYes = () => {
   // show hearts immediately
  setShowHearts(true);

  // show final message after 3 seconds
  setTimeout(() => {
    setShowFinal(true);
  }, 3000);
  };

  const handleNo = () => {
    setTryAgain(true);
    setTimeout(() => setTryAgain(false), 2000);
  };

if (showFinal) {
    return (
      <>
        {/* Keep the hearts falling here! */}
        {showHearts && <HeartRain />} 
        <main style={styles.main}>
          <h1 style={styles.title}>You make me extremely happy 💖</h1>
          <p style={styles.text}>Can’t wait to make more memories together 💌</p>
        </main>
      </>
    );
  }
  

// --- REPLACE YOUR OLD RETURN WITH THIS ---
  return (
    <>
      {showHearts && <HeartRain />}
      <main style={styles.main}>
        <h1 style={styles.title}>Hey Sofi ❤️</h1>

        <p style={styles.text}>
          I don't think I will ever be able to explain in words how I feel toward
          you and how much I care about you. I created this project in hopes it
          shows even a fraction of how much I care about you.
        </p>

{/* TIMELINE */}
<div style={styles.timeline}>
  {timelineData.map((yearData) => (
    <div key={yearData.year} style={styles.yearBlock}>
      {/* Year heading */}
      <h2 style={styles.year}>{yearData.year}</h2>

      {/* Divider goes here */}
      <div style={styles.divider}></div>

      {/* Photos for this year */}
<div style={styles.imagesColumn}>
  {yearData.images.map((imgNum) => (
    <div key={imgNum} style={styles.imageBlock}>
      {/* Show the date above the photo */}
      <div style={styles.photoDate}>
        {yearData.dates[yearData.images.indexOf(imgNum)]}
      </div>

      <img
        src={`/photos/image${imgNum}.jpeg`}
        alt={`memory ${imgNum}`}
        style={styles.img}
      />

      <div style={styles.captionBox}>{messages[imgNum]}</div>
    </div>
  ))}
</div>
    </div>
  ))}
</div>

        <h2 style={styles.question}>Will you be my Valentine 💘</h2>

        {tryAgain && <p style={styles.tryAgain}>Try again 😏</p>}

        <div style={styles.buttons}>
          <button style={styles.yes} onClick={handleYes}>
            YES 💕
          </button>
          <button style={styles.no} onClick={handleNo}>
            NO 😅
          </button>
        </div>
      </main>
    </>
  );
} // end of Home component

function HeartRain() {
  const [hearts, setHearts] = useState<
    { left: number; size: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 30 }).map(() => ({
      left: Math.random() * 100,
      size: 15 + Math.random() * 25,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 3, // 4s to 7s
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
/* ================= STYLES ================= */
const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    background: "linear-gradient(#ffd1dc, #ff5d5d)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "50px",
    fontFamily: "'Pacifico', cursive",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  },

  title: { fontSize: "3.2rem", marginBottom: "20px" },

  text: { fontSize: "1.35rem", maxWidth: "650px", marginBottom: "60px" },

  timeline: { display: "flex", flexDirection: "column", gap: "120px" },

  yearBlock: { display: "flex", flexDirection: "column", alignItems: "center" },

  year: { fontSize: "4.0rem", marginBottom: "-10px", color: "#ff4d6d" },

  imagesColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "60px",
    alignItems: "center",
  },

  imageBlock: {
    width: "100%",
    maxWidth: "500px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  img: {
    width: "100vw",
    maxWidth: "500px",
    height: "100vw",
    maxHeight: "500px",
    objectFit: "cover",
    borderRadius: "25px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
  },

  captionBox: {
    marginTop: "25px",
    padding: "20px",
    fontSize: "1.1rem",
    background: "rgba(226, 114, 114, 0.9)",
    borderRadius: "25px",
    width: "100%",
  },

  divider: {
  width: "40%",               // how long the line is
  height: "4px",              // thickness of the line
  background: "linear-gradient(to right, #ff4d6d, #ffd1dc)", // pink-red to match theme
  margin: "10px 0",           // space above and below
  borderRadius: "2px",        // optional, for slightly rounded ends
  boxShadow: "0 0 8px rgba(255,77,109,0.6)",
},

photoDate: {
  marginBottom: "10px",
  fontSize: "1rem",
  fontWeight: "500",
  background: "linear-gradient(to right, #d63636, #ff5555)", // light red to white
  WebkitBackgroundClip: "text", // needed for gradient text
  WebkitTextFillColor: "transparent", // needed for gradient text
},


  question: { fontSize: "2.4rem", marginTop: "60px" },

  buttons: { display: "flex", gap: "30px", marginTop: "25px" },

  yes: {
    fontSize: "1.3rem",
    padding: "16px 40px",
    borderRadius: "45px",
    background: "#ff4d6d",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  no: {
    fontSize: "1.3rem",
    padding: "16px 40px",
    borderRadius: "45px",
    background: "#ccc",
    border: "none",
    cursor: "pointer",
  },

  tryAgain: { color: "#ffffff", marginTop: "15px", fontSize: "1.2rem" },
};

