"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AgnesChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener("agnes:open", openHandler);
    return () => window.removeEventListener("agnes:open", openHandler);
  }, []);

  const send = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage },
    ];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/agnes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: messages,
        }),
      });

      const data = await res.json();

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            data.response || "Something went wrong. Please try again.",
        },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "I am having trouble connecting right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat with Agnes"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "#4A7C59",
          color: "white",
          border: "none",
          fontSize: 26,
          cursor: "pointer",
          boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.2s",
        }}
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 96,
            right: 24,
            width: 360,
            maxWidth: "calc(100vw - 48px)",
            height: 520,
            background: "white",
            borderRadius: 20,
            boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
            display: "flex",
            flexDirection: "column",
            zIndex: 999,
            overflow: "hidden",
            border: "1px solid #E8E4DC",
          }}
        >
          <div
            style={{
              background: "#4A7C59",
              color: "white",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                flexShrink: 0,
              }}
            >
              🌿
            </div>
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 15,
                  lineHeight: 1.2,
                }}
              >
                Agnes
              </div>
              <div
                style={{
                  fontSize: 11,
                  opacity: 0.85,
                }}
              >
                Georgia IDD Guide · by Dolly&apos;s Day Program
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "24px 16px",
                }}
              >
                <div
                  style={{
                    fontSize: 40,
                    marginBottom: 12,
                  }}
                >
                  🌿
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#1A1A1A",
                    marginBottom: 8,
                  }}
                >
                  Hi, I am Agnes.
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#5A5A5A",
                    lineHeight: 1.6,
                  }}
                >
                  I help Georgia families navigate disability services. Ask me
                  anything about waivers, day programs, or life after high
                  school.
                </div>
                <div
                  style={{
                    marginTop: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  {[
                    "What is the NOW waiver?",
                    "My child just graduated, what do I do?",
                    "How long is the waitlist?",
                  ].map((q) => (
                    <button
                      key={q}
                      onClick={() => {
                        setInput(q);
                      }}
                      style={{
                        background: "#F7F5F0",
                        border: "1px solid #E8E4DC",
                        borderRadius: 10,
                        padding: "8px 12px",
                        fontSize: 12,
                        color: "#4A7C59",
                        cursor: "pointer",
                        textAlign: "left",
                        fontWeight: 500,
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "82%",
                    padding: "10px 14px",
                    borderRadius:
                      msg.role === "user"
                        ? "18px 18px 4px 18px"
                        : "18px 18px 18px 4px",
                    background: msg.role === "user" ? "#4A7C59" : "#F7F5F0",
                    color: msg.role === "user" ? "white" : "#1A1A1A",
                    fontSize: 13,
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div
                style={{
                  display: "flex",
                  gap: 5,
                  padding: "12px 14px",
                  background: "#F7F5F0",
                  borderRadius: "18px 18px 18px 4px",
                  width: "fit-content",
                  alignItems: "center",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "#4A7C59",
                      animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div
            style={{
              padding: "12px 16px",
              borderTop: "1px solid #E8E4DC",
              display: "flex",
              gap: 8,
              flexShrink: 0,
              background: "white",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask Agnes anything..."
              style={{
                flex: 1,
                border: "1px solid #E8E4DC",
                borderRadius: 12,
                padding: "9px 13px",
                fontSize: 13,
                outline: "none",
                background: "#F7F5F0",
                color: "#1A1A1A",
                fontFamily: "inherit",
              }}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: loading || !input.trim() ? "#E8E4DC" : "#4A7C59",
                color: "white",
                border: "none",
                cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                fontSize: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "background 0.15s",
              }}
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
