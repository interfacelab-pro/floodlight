import { ImageResponse } from "next/og";

// The picture shown when someone shares a Floodlight link (WhatsApp, Facebook, iMessage, X…).
export const alt = "Floodlight: free youth soccer practice plans for volunteer coaches";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const cone = (s: number) => (
  <svg width={s} height={s} viewBox="0 0 26 26">
    <path d="M13 2 L21.5 21 H4.5 Z" fill="#f26a21" />
    <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
    <rect x="2" y="21" width="22" height="3" rx="1.5" fill="#b9460c" />
  </svg>
);

export default function OgImage() {
  const rows = [
    ["0–10", "Warm-up", "#f26a21"],
    ["10–22", "Activity 1", "#1d5a34"],
    ["24–36", "Activity 2", "#2f7a4a"],
    ["38–56", "Game time", "#123a22"],
    ["56–60", "Huddle", "#ffd166"],
  ];
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f6f3ea", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {cone(52)}
            <span style={{ fontSize: 40, fontWeight: 800, color: "#16241b" }}>Floodlight</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.02, color: "#16241b", letterSpacing: -2 }}>
              Free soccer practice plans for volunteer coaches.
            </span>
            <span style={{ marginTop: 24, fontSize: 30, color: "#56645a" }}>U6 to U12 · Timed · Field diagrams</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: "auto", width: 400, background: "#123a22", borderRadius: 32, padding: 36, color: "#fff" }}>
          <span style={{ fontSize: 22, letterSpacing: 3, color: "rgba(255,255,255,0.7)" }}>U8 · 60 MIN · DRIBBLING</span>
          <div style={{ display: "flex", marginTop: 24, height: 18, borderRadius: 9, overflow: "hidden" }}>
            {[10, 12, 2, 12, 2, 18, 4].map((m, i) => (
              <div key={i} style={{ width: `${(m / 60) * 100}%`, background: ["#f26a21", "#1d5a34", "#8ec5e8", "#2f7a4a", "#8ec5e8", "#4f9a6a", "#ffd166"][i] }} />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, gap: 18 }}>
            {rows.map(([t, label, c]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: c, border: "2px solid rgba(255,255,255,0.5)" }} />
                <span style={{ width: 100, color: "rgba(255,255,255,0.7)" }}>{t}</span>
                <span style={{ fontWeight: 700 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
