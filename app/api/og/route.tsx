import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "default";

  const fontData = await fetch(
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Space+Grotesk:wght@700;900&display=swap"
  ).then((r) => r.text());

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column" as const,
      width: "100%",
      height: "100%",
      background: "#09090b",
      padding: "48px 64px",
      position: "relative" as const,
    },
    glow: {
      position: "absolute" as const,
      top: "-120px",
      right: "-120px",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(185,28,28,0.15) 0%, transparent 70%)",
    },
    brand: {
      position: "absolute" as const,
      bottom: 48,
      left: 64,
      display: "flex",
      alignItems: "center",
      gap: 12,
    },
    footer: {
      color: "#a8a29e",
      fontSize: 18,
      fontFamily: "DM Sans",
    },
  };

  if (type === "match") {
    const home = searchParams.get("home") || "";
    const away = searchParams.get("away") || "";
    const score = searchParams.get("score") || "";
    const status = searchParams.get("status") || "";
    const homeCrest = searchParams.get("homeCrest") || "";
    const awayCrest = searchParams.get("awayCrest") || "";

    return new ImageResponse(
      <div style={styles.container}>
        <div style={styles.glow} />
        <div style={{ color: "#a8a29e", fontSize: 14, fontFamily: "DM Sans", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>
          FIFA World Cup 2026
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flex: 1 }}>
          {/* Home team */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "35%" }}>
            {homeCrest && <img src={homeCrest} width={100} height={100} />}
            <div style={{ color: "#f5f5f4", fontSize: 36, fontFamily: "DM Sans", fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>
              {home}
            </div>
          </div>

          {/* Score / vs */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            {score ? (
              <div style={{ color: "#f5f5f4", fontSize: 72, fontFamily: "Space Grotesk", fontWeight: 900, letterSpacing: "-0.03em" }}>
                {score}
              </div>
            ) : (
              <div style={{ color: "#525252", fontSize: 48, fontFamily: "Space Grotesk", fontWeight: 700 }}>VS</div>
            )}
            {status && (
              <div style={{ color: status === "LIVE" ? "#22c55e" : status === "Full Time" ? "#a8a29e" : "#a8a29e", fontSize: 16, fontFamily: "DM Sans", fontWeight: 600 }}>
                {status}
              </div>
            )}
          </div>

          {/* Away team */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "35%" }}>
            {awayCrest && <img src={awayCrest} width={100} height={100} />}
            <div style={{ color: "#f5f5f4", fontSize: 36, fontFamily: "DM Sans", fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>
              {away}
            </div>
          </div>
        </div>
        <div style={styles.brand}>
          <div style={{ color: "#b91c1c", fontSize: 24, fontFamily: "Space Grotesk", fontWeight: 900, letterSpacing: "-0.02em" }}>F</div>
          <div style={styles.footer}>Floodlight — Live scores, fixtures &amp; standings</div>
        </div>
      </div>,
      { width: 1200, height: 630 }
    );
  }

  if (type === "article") {
    const title = searchParams.get("title") || "";
    const date = searchParams.get("date") || "";
    const category = searchParams.get("category") || "";

    return new ImageResponse(
      <div style={styles.container}>
        <div style={styles.glow} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: "90%" }}>
          {category && (
            <div style={{ color: "#a8a29e", fontSize: 14, fontFamily: "DM Sans", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>
              {category}
            </div>
          )}
          <div style={{ color: "#f5f5f4", fontSize: 48, fontFamily: "Space Grotesk", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            {title}
          </div>
          {date && (
            <div style={{ color: "#a8a29e", fontSize: 18, fontFamily: "DM Sans", marginTop: 20 }}>
              {date}
            </div>
          )}
        </div>
        <div style={styles.brand}>
          <div style={{ color: "#b91c1c", fontSize: 24, fontFamily: "Space Grotesk", fontWeight: 900, letterSpacing: "-0.02em" }}>F</div>
          <div style={styles.footer}>Floodlight — World Cup 2026</div>
        </div>
      </div>,
      { width: 1200, height: 630 }
    );
  }

  // Default OG image (homepage, standings, etc.)
  return new ImageResponse(
    <div style={styles.container}>
      <div style={styles.glow} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 16 }}>
        <div style={{ color: "#b91c1c", fontSize: 64, fontFamily: "Space Grotesk", fontWeight: 900, letterSpacing: "-0.03em" }}>
          Floodlight
        </div>
        <div style={{ color: "#a8a29e", fontSize: 24, fontFamily: "DM Sans" }}>
          FIFA World Cup 2026 — Live Scores, Fixtures &amp; Standings
        </div>
        <img src="https://crests.football-data.org/wm26.png" width={80} height={80} />
      </div>
      <div style={styles.brand}>
        <div style={{ color: "#b91c1c", fontSize: 24, fontFamily: "Space Grotesk", fontWeight: 900, letterSpacing: "-0.02em" }}>F</div>
        <div style={styles.footer}>playfloodlight.com</div>
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}