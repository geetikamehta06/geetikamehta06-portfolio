import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(ellipse 50% 60% at 20% 0%, rgba(52,211,153,0.16), transparent 60%)",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "#141416",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#34d399",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            GM
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#9a9a9e",
            }}
          >
            {`${profile.role} · ${profile.location}`}
          </div>
        </div>

        <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -2 }}>
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#9a9a9e",
            marginTop: 20,
          }}
        >
          {"Building Generative AI applications — LangChain, Prompt Engineering, Python"}
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 28,
            color: "#34d399",
            fontWeight: 600,
          }}
        >
          400+ coding problems solved · LeetCode &amp; GeeksforGeeks
        </div>
      </div>
    ),
    { ...size },
  );
}
