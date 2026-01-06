import React, { useState } from "react";

const API_BASE_URL = "http://127.0.0.1:8000";

interface HoroscopeResponse {
  sign: string;
  horoscope: string;
}

export const App: React.FC = () => {
  const [birthdate, setBirthdate] = useState("");
  const [result, setResult] = useState<HoroscopeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!birthdate) {
      setError("Please select your birthdate.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/horoscope`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ birthdate }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Failed to fetch horoscope.");
      }

      const data: HoroscopeResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at top, #1e3c72 0, #2a5298 35%, #000 100%)",
        color: "#f9fafb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        padding: "1rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          borderRadius: 16,
          padding: "1.75rem",
          boxShadow:
            "0 10px 30px rgba(15, 23, 42, 0.7), 0 0 40px rgba(96, 165, 250, 0.3)",
          border: "1px solid rgba(148, 163, 184, 0.3)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1
          style={{
            fontSize: "1.8rem",
            marginBottom: "0.25rem",
            fontWeight: 700,
            letterSpacing: "0.03em",
            textAlign: "center",
          }}
        >
          Horoscope from Your Birthdate
        </h1>
        <p
          style={{
            fontSize: "0.9rem",
            color: "#e5e7eb",
            marginBottom: "1.75rem",
            textAlign: "center",
          }}
        >
          Enter your birthdate to reveal your zodiac sign and today&apos;s message.
        </p>

        <form onSubmit={handleSubmit} style={{ marginBottom: "1.25rem" }}>
          <label
            htmlFor="birthdate"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.4rem",
              fontWeight: 500,
            }}
          >
            Birthdate
          </label>
          <input
            id="birthdate"
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            max={new Date().toISOString().split("T")[0]}
            style={{
              width: "100%",
              padding: "0.5rem 0.75rem",
              borderRadius: 8,
              border: "1px solid #4b5563",
              backgroundColor: "#020617",
              color: "#f9fafb",
              fontSize: "0.95rem",
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "0.9rem",
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: 999,
              border: "none",
              background:
                "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #22d3ee 100%)",
              color: "white",
              fontWeight: 600,
              fontSize: "0.95rem",
              cursor: loading ? "wait" : "pointer",
              boxShadow:
                "0 10px 20px rgba(59, 130, 246, 0.5), 0 0 30px rgba(94, 234, 212, 0.4)",
              opacity: loading ? 0.7 : 1,
              transition: "transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease",
            }}
          >
            {loading ? "Calculating..." : "Get My Horoscope"}
          </button>
        </form>

        {error && (
          <div
            style={{
              marginBottom: "0.9rem",
              padding: "0.6rem 0.75rem",
              borderRadius: 8,
              backgroundColor: "rgba(248, 113, 113, 0.12)",
              color: "rgb(254, 202, 202)",
              fontSize: "0.85rem",
              border: "1px solid rgba(248, 113, 113, 0.4)",
            }}
          >
            {error}
          </div>
        )}

        {result && (
          <div
            style={{
              padding: "0.9rem 0.85rem 0.95rem",
              borderRadius: 12,
              background:
                "linear-gradient(145deg, rgba(30, 64, 175, 0.95), rgba(8, 47, 73, 0.98))",
              border: "1px solid rgba(191, 219, 254, 0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "0.4rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#bfdbfe",
                }}
              >
                Your Sign
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "#e5e7eb",
                }}
              >
                {birthdate}
              </span>
            </div>
            <h2
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                marginBottom: "0.5rem",
              }}
            >
              {result.sign}
            </h2>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.5,
                color: "#e5e7eb",
              }}
            >
              {result.horoscope}
            </p>
          </div>
        )}

        <p
          style={{
            marginTop: "1rem",
            fontSize: "0.75rem",
            textAlign: "center",
            color: "#9ca3af",
          }}
        >
          For entertainment purposes only ✦
        </p>
      </div>
    </div>
  );
};
