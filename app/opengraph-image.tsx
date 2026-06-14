import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Eturf — Book Indoor Sports Venues in Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0a 0%, #131313 50%, #1c1c1c 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(204,255,0,0.15) 0%, transparent 65%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-80px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(172,244,164,0.1) 0%, transparent 65%)",
            display: "flex",
          }}
        />

        {/* Logo icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "20px",
            background: "#ccff00",
            marginBottom: "32px",
          }}
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            style={{ color: "black" }}
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="black"
              strokeWidth="2"
            />
            <path
              d="M12 3v18M3.5 9.5h17M3.5 14.5h17"
              stroke="black"
              strokeWidth="1.5"
              opacity="0.6"
            />
          </svg>
        </div>

        {/* Brand name */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              fontSize: "52px",
              fontWeight: 800,
              color: "white",
              letterSpacing: "-0.03em",
            }}
          >
            E
          </span>
          <span
            style={{
              fontSize: "52px",
              fontWeight: 800,
              color: "#ccff00",
              letterSpacing: "-0.03em",
            }}
          >
            turf
          </span>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: "24px",
            color: "#9ba39b",
            textAlign: "center",
            maxWidth: "700px",
            lineHeight: "1.5",
            margin: "0",
          }}
        >
          Book Indoor Sports Venues in Bangladesh — Without Endless Phone Calls
        </p>

        {/* Badges */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "36px",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              borderRadius: "999px",
              background: "rgba(204,255,0,0.1)",
              border: "1px solid rgba(204,255,0,0.25)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#ccff00",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
            }}
          >
            🇧🇩 Built for Bangladesh
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              borderRadius: "999px",
              background: "rgba(172,244,164,0.1)",
              border: "1px solid rgba(172,244,164,0.25)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#acf4a4",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
            }}
          >
            MVP in Development
          </span>
        </div>

        {/* URL */}
        <p
          style={{
            position: "absolute",
            bottom: "24px",
            fontSize: "16px",
            color: "rgba(255,255,255,0.3)",
            margin: "0",
          }}
        >
          eturf.app
        </p>
      </div>
    ),
    {
      ...size,
    }
  );
}
