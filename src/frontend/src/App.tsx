import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

const CONFETTI_COLORS = [
  "#ff6b8a",
  "#ffd1dc",
  "#c9706e",
  "#f9b7c4",
  "#e8956d",
  "#ffffff",
  "#f4a261",
  "#ffb347",
];

const BUBBLE_COUNT = 18;

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function launchConfetti() {
  for (let i = 0; i < 140; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    const color =
      CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    el.style.left = `${randomBetween(0, 100)}vw`;
    el.style.background = color;
    el.style.animationDuration = `${randomBetween(1.5, 3.5)}s`;
    el.style.animationDelay = `${randomBetween(0, 1.2)}s`;
    el.style.width = `${randomBetween(7, 13)}px`;
    el.style.height = `${randomBetween(12, 20)}px`;
    el.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}

type Bubble = {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
};

export default function App() {
  const [state, setState] = useState<"question" | "celebration">("question");
  const [noPos, setNoPos] = useState<{ left: number; top: number } | null>(
    null,
  );
  const [bubbles] = useState<Bubble[]>(() =>
    Array.from({ length: BUBBLE_COUNT }, (_, i) => ({
      id: i,
      size: randomBetween(20, 80),
      left: randomBetween(0, 95),
      duration: randomBetween(6, 16),
      delay: randomBetween(0, 10),
    })),
  );

  const noBtnRef = useRef<HTMLButtonElement>(null);

  const teleportNo = useCallback(() => {
    const btnW = 130;
    const btnH = 54;
    const margin = 20;
    const maxLeft = window.innerWidth - btnW - margin;
    const maxTop = window.innerHeight - btnH - margin;
    const newLeft = randomBetween(margin, maxLeft);
    const newTop = randomBetween(margin, maxTop);
    setNoPos({ left: newLeft, top: newTop });
  }, []);

  useEffect(() => {
    const btn = noBtnRef.current;
    if (!btn || state !== "question") return;

    const handleTouch = (e: TouchEvent) => {
      e.preventDefault();
      teleportNo();
    };

    btn.addEventListener("touchstart", handleTouch, { passive: false });
    return () => btn.removeEventListener("touchstart", handleTouch);
  }, [state, teleportNo]);

  const handleYes = () => {
    setState("celebration");
    launchConfetti();
    for (const delay of [2200, 4400, 6600]) {
      setTimeout(launchConfetti, delay);
    }
  };

  return (
    <>
      <div className="bg-animated" aria-hidden />

      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
          aria-hidden
        />
      ))}

      <div className="app-shell">
        <div className="glass-card">
          {state === "question" ? (
            <>
              <div className="bounce-emoji">🎂</div>
              <h1 className="question-heading">
                Aakash Sir, are you ready for your Birthday Surprise? 🎉
              </h1>
              <div className="btn-row">
                <button
                  type="button"
                  className="btn-yes"
                  onClick={handleYes}
                  data-ocid="yes.primary_button"
                >
                  YES 🤩
                </button>
                <button
                  type="button"
                  ref={noBtnRef}
                  className={`btn-no${noPos ? " floating" : ""}`}
                  style={
                    noPos ? { left: noPos.left, top: noPos.top } : undefined
                  }
                  onMouseOver={teleportNo}
                  onFocus={teleportNo}
                  data-ocid="no.button"
                  aria-label="No"
                >
                  NO 😤
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="celeb-emojis">🎉🎂🎊</div>
              <h1 className="celeb-heading">HAPPY BIRTHDAY, AAKASH SIR! 🥂</h1>

              <div className="meme-box" data-ocid="meme.card">
                <p className="meme-label">Greatest Boss / Teacher / Legend</p>
                <span className="meme-crown">👑</span>
                <p className="meme-caption">
                  When Aakash Sir explains once and you understand everything 😂
                </p>
              </div>

              <div className="ticker-wrap">
                <span className="ticker-inner">
                  ✨ The legend, the mentor, the GOAT.&nbsp;&nbsp;&nbsp;Happy
                  Birthday Aakash Sir! 🎂&nbsp;&nbsp;&nbsp;The legend, the
                  mentor, the GOAT. ✨
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
