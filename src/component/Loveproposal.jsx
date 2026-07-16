import { useState, useRef, useCallback, useEffect } from "react";

const WINE = "#7a1f3d";
const WINE_LIGHT = "#a13454";
const WINE_PALE = "#c9a0ae";
const TEAL = "#5dcaa5";

const TAUNTS = [
  "nice try",
  "wrong answer",
  "catch me if you can",
  "getting warmer... or colder",
  "so close, yet so far",
  "this button only knows one answer",
  "just say so much already",
  "this is a workout for both of us",
  "impressive reflexes, still no",
  "the button has trust issues",
  "ok this is just cardio now",
  "at this point it's personal",
];

function Sunflower({ size = 40 }) {
  const petals = [];
  for (let i = 0; i < 12; i++) {
    petals.push(
      <ellipse
        key={i}
        cx="0"
        cy="-13.5"
        rx="5.5"
        ry="9.5"
        fill="#f0b429"
        transform={`rotate(${i * 30})`}
      />
    );
  }
  const seeds = [];
  for (let ring = 1; ring <= 2; ring++) {
    const count = ring * 6;
    const r = ring * 2.6;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * 2 * Math.PI;
      seeds.push(
        <circle
          key={`${ring}-${i}`}
          cx={(Math.cos(ang) * r).toFixed(2)}
          cy={(Math.sin(ang) * r).toFixed(2)}
          r="0.8"
          fill="#3a2415"
        />
      );
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <g transform="translate(20,20)">
        {petals}
        <circle cx="0" cy="0" r="8" fill="#6b3d1f" />
        {seeds}
      </g>
    </svg>
  );
}

function FallingFlower({ left, duration, size, direction }) {
  return (
    <div
      style={{
        position: "absolute",
        top: -30,
        left: `${left}%`,
        animation: `fall-${direction} ${duration}s linear forwards`,
      }}
    >
      <Sunflower size={size} />
    </div>
  );
}

export default function LoveProposal() {
  const [stage, setStage] = useState("ask");
  const [taunt, setTaunt] = useState("");
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noPos, setNoPos] = useState({ top: 48, left: "50%", rot: 0, custom: false });
  const [flowers, setFlowers] = useState([]);
  const stageRef = useRef(null);
  const flowerIdRef = useRef(0);

  const dodge = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const maxLeft = Math.max(20, rect.width - 120 - 20);
    const maxTop = Math.max(20, rect.height - 44 - 20);
    const newLeft = Math.random() * maxLeft;
    const newTop = Math.random() * maxTop;
    const wobble = Math.random() * 30 - 15;
    setNoPos({ top: newTop, left: `${newLeft}px`, rot: wobble, custom: true });
    setDodgeCount((c) => {
      const next = c + 1;
      setTaunt(TAUNTS[Math.min(next - 1, TAUNTS.length - 1)]);
      return next;
    });
    setTimeout(() => {
      setNoPos((p) => ({ ...p, rot: 0 }));
    }, 220);
  }, []);

  const spawnFlower = useCallback(() => {
    const flower = {
      id: flowerIdRef.current++,
      left: Math.random() * 92,
      duration: 3.5 + Math.random() * 2.5,
      size: 22 + Math.random() * 20,
      direction: Math.random() > 0.5 ? "a" : "b",
    };
    setFlowers((prev) => [...prev.slice(-60), flower]);
    setTimeout(() => {
      setFlowers((prev) => prev.filter((f) => f.id !== flower.id));
    }, (flower.duration + 0.3) * 1000);
  }, []);

  const celebrate = useCallback(() => {
    setStage("yes");
    for (let i = 0; i < 35; i++) {
      setTimeout(spawnFlower, i * 60);
    }
  }, [spawnFlower]);

  useEffect(() => {
    if (stage !== "yes") return;
    const interval = setInterval(spawnFlower, 350);
    return () => clearInterval(interval);
  }, [stage, spawnFlower]);

  return (
    <div
      ref={stageRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "1.5rem 1rem",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: "#fdf6f8",
        borderRadius: 16,
      }}
    >
      <style>{`
        @keyframes fall-a { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(470px) rotate(35deg); opacity: 0; } }
        @keyframes fall-b { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(470px) rotate(-30deg); opacity: 0; } }
        @keyframes bigpulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12); } }
        @keyframes heartbeat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.07); } 30% { transform: scale(1); } 45% { transform: scale(1.07); } 60% { transform: scale(1); } }
        @keyframes bloom-in { 0% { transform: scale(0) rotate(-30deg); opacity: 0; } 70% { transform: scale(1.2) rotate(8deg); opacity: 1; } 100% { transform: scale(1) rotate(0deg); opacity: 1; } }
      `}</style>

      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {stage === "yes" &&
          flowers.map((f) => <FallingFlower key={f.id} {...f} />)}
      </div>

      {stage === "ask" && (
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", width: "100%" }}>
          <div
            style={{
              fontSize: 60,
              lineHeight: 1,
              color: WINE,
              display: "inline-block",
              animation: "bigpulse 1.3s ease-in-out infinite",
            }}
          >
            ♥
          </div>
          <p style={{ fontSize: 23, fontWeight: 600, margin: "10px 0 6px" ,color:"#7a1f3d"}}>
            How much do you like me?
          </p>
          <p style={{ fontSize: 14, color: "#8a7a7f", minHeight: 20, margin: "0 0 4px" }}>
            {taunt || "\u00A0"}
          </p>
          <p style={{ fontSize: 12, color: "#b0a3a8", minHeight: 16, margin: "0 0 18px" }}>
            {dodgeCount > 0 ? `dodge attempts: ${dodgeCount}` : "\u00A0"}
          </p>

          <div style={{ position: "relative", height: 150 }}>
            <button
              onClick={celebrate}
              style={{
                position: "relative",
                zIndex: 3,
                fontSize: 17,
                fontWeight: 600,
                padding: "12px 32px",
                borderRadius: 12,
                border: `1.5px solid ${WINE}`,
                background: WINE,
                color: "#fdf1f5",
                cursor: "pointer",
                animation: "heartbeat 1.4s ease-in-out infinite",
              }}
            >
              So much
            </button>
            <button
              onMouseEnter={dodge}
              onClick={(e) => {
                e.preventDefault();
                dodge();
              }}
              onTouchStart={(e) => {
                e.preventDefault();
                dodge();
              }}
              style={{
                position: "absolute",
                top: noPos.top,
                left: noPos.left,
                transform: noPos.custom
                  ? `rotate(${noPos.rot}deg)`
                  : `translateX(24px) rotate(${noPos.rot}deg)`,
                fontSize: 15,
                fontWeight: 400,
                padding: "10px 26px",
                borderRadius: 12,
                border: "0.5px solid #e0d3d8",
                background: "#fff",
                color: "#8a7a7f",
                cursor: "pointer",
                transition: "top 0.22s ease, left 0.22s ease, transform 0.22s ease",
              }}
            >
              Not much
            </button>
          </div>
        </div>
      )}

      {stage === "yes" && (
        <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <div style={{ animation: "bloom-in 0.6s ease-out forwards" }}>
            <Sunflower size={120} />
          </div>
          <p style={{ fontSize: 30, fontWeight: 600, margin: "6px 0 0", color: WINE }}>
            I love you
          </p>
          <p style={{ fontSize: 20, color: "#8a7a7f", margin: "6px 0 0" }}>
            so much, <b>Sudanthira 😘</b>
          </p>
        </div>
      )}
    </div>
  );
}