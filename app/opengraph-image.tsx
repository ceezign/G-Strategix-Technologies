import { ImageResponse } from "next/og";

export const alt = "G-Strategix: Greatness, Engineered.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M70.4 21.4A40 40 0 1 0 100 60H66" stroke="#FFFFFF" stroke-width="14"/><path d="M66 60L96 30M80 30H96V46" stroke="#00C2F2" stroke-width="9"/></svg>')}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#0B1F3F", padding: 80, color: "white", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={220} height={220} alt="" />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 60 }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: 6 }}>G-STRATEGIX</div>
          <div style={{ fontSize: 26, color: "#00C2F2", letterSpacing: 6, marginTop: 6 }}>GREATNESS STRATEGIX TECH</div>
          <div style={{ fontSize: 40, marginTop: 36 }}>Greatness, Engineered.</div>
        </div>
      </div>
    ),
    size,
  );
}
