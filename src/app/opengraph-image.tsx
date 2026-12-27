import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: We build the tech. We drive the growth.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#fff",
          backgroundColor: "#0b0a18",
          backgroundImage:
            "radial-gradient(circle at 10% 100%, rgba(76,141,255,.45), transparent 50%), radial-gradient(circle at 95% 0%, rgba(255,77,106,.4), transparent 50%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.05, letterSpacing: -4 }}>
          <span>We build the tech.</span>
          <span>We drive the growth.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#bda4ff" }}>
          Custom apps · AI automation · Performance marketing
        </div>
      </div>
    ),
    size,
  );
}
