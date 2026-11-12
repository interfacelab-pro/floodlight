import { ImageResponse } from "next/og";

// Square logo: used for phone home-screen icons and as the logo search engines show.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#f6f3ea" }}>
        <svg width="130" height="130" viewBox="0 0 26 26">
          <path d="M13 2 L21.5 21 H4.5 Z" fill="#f26a21" />
          <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
          <rect x="2" y="21" width="22" height="3" rx="1.5" fill="#b9460c" />
        </svg>
      </div>
    ),
    size,
  );
}
