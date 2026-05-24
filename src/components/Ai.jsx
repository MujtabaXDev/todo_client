import { useState, useRef, useEffect } from "react";
import axios from "axios";

const Ai = ({ onTaskChange }) => {
  const [open, setOpen] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([]);
  const endRef = useRef(null);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const requestMessage = async (message) => {
    console.log("Requesting message with:", message);
    try {
      const response = await axios.post(
        "https://todo-server-t3os.onrender.com/chat",
        {
          message,
        },
      );
      const data = response.data || {};
      const reply = data.reply || data.message || String(data);
      setMessages((m) => [...m, { role: "ai", text: reply }]);

      setThinking(false);
      onTaskChange(); // Call the callback function to trigger a re-render in Home
      return;
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        { role: "ai", text: "Sorry, I couldn't get a response." },
      ]);
      setThinking(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || thinking) return;
    const userMessage = input;
    setMessages((m) => [...m, { role: "user", text: userMessage }]);
    setThinking(true);
    setInput("");
    requestMessage(userMessage);
  };

  const TypingDots = () => (
    <div style={{ display: "flex", gap: 4 }}>
      <span
        style={{
          width: 6,
          height: 6,
          background: "#7F77DD",
          borderRadius: "90%",
        }}
      />
      <span
        style={{
          width: 6,
          height: 6,
          background: "#7F77DD",
          borderRadius: "50%",
          opacity: 0.6,
        }}
      />
      <span
        style={{
          width: 6,
          height: 6,
          background: "#7F77DD",
          borderRadius: "50%",
          opacity: 0.35,
        }}
      />
    </div>
  );
  return (
    <div>
      <>
        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Syne:wght@700&display=swap');
        @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(127,119,221,0.45)} 60%{box-shadow:0 0 0 10px rgba(127,119,221,0)} }
        .ai-bubble { animation: slideUp 0.25s ease; }
      `}</style>

        <div
          style={{
            position: "fixed",
            bottom: 28,
            right: 28,
            zIndex: 9999,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {/* Floating Button */}
          {!open && (
            <button
              onClick={() => setOpen(true)}
              title="Open AI Assistant"
              style={{
                width: 50,
                height: 58,
                borderRadius: "50%",
                border: "none",
                background: "linear-gradient(135deg, #8A2BE2, #6A0DAD )",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 20px rgba(127,119,221,0.5)",
                animation: "pulse 2.5s infinite",
                transition: "transform 0.2s",
                position: "relative",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.1)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
              {/* Online dot */}
              <span
                style={{
                  position: "absolute",
                  top: 2,
                  right: 2,
                  width: 13,
                  height: 13,
                  borderRadius: "60%",
                  background: "#6A0DAD",
                  border: "2.5px solid white",
                }}
              />
            </button>
          )}

          {/* Chat Panel */}
          {open && (
            <div
              style={{
                width: 340,
                height: 490,
                borderRadius: 22,
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                animation: "slideUp 0.3s ease",
                boxShadow:
                  "0 16px 56px rgba(83,74,183,0.22), 0 2px 12px rgba(0,0,0,0.06)",
                border: "1px solid #e8e5fd",
              }}
            >
              {/* Header */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, #6A0DAD  0%, #534AB7 100%)",
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 15,
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    AI Assistant
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.65)",
                      fontSize: 11.5,
                      marginTop: 1,
                    }}
                  >
                    {thinking ? "⏳ Thinking..." : "● Online · Task helper"}
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    borderRadius: 8,
                    width: 30,
                    height: 30,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Messages */}
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "14px 14px 8px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className="ai-bubble"
                    style={{
                      display: "flex",
                      justifyContent:
                        msg.role === "user" ? "flex-end" : "flex-start",
                      alignItems: "flex-end",
                      gap: 7,
                    }}
                  >
                    {msg.role === "ai" && (
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #EEEDFE, #d5d2f5)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#7F77DD"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        >
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
                        </svg>
                      </div>
                    )}
                    <div
                      style={{
                        maxWidth: "75%",
                        padding: "9px 13px",
                        borderRadius:
                          msg.role === "user"
                            ? "16px 16px 4px 16px"
                            : "16px 16px 16px 4px",
                        background:
                          msg.role === "user"
                            ? "linear-gradient(135deg, #7F77DD, #534AB7)"
                            : "#f5f3ff",
                        color: msg.role === "user" ? "#fff" : "#2e2b5f",
                        fontSize: 13.5,
                        lineHeight: 1.55,
                        boxShadow:
                          msg.role === "user"
                            ? "0 2px 10px rgba(127,119,221,0.3)"
                            : "none",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {thinking && (
                  <div
                    className="ai-bubble"
                    style={{ display: "flex", alignItems: "flex-end", gap: 7 }}
                  >
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #EEEDFE, #d5d2f5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#7F77DD"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
                      </svg>
                    </div>
                    <div
                      style={{
                        background: "#f5f3ff",
                        borderRadius: "16px 16px 16px 4px",
                        padding: "10px 14px",
                      }}
                    >
                      <TypingDots />
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Input */}
              <div
                style={{
                  padding: "10px 12px 14px",
                  borderTop: "1px solid #f0effe",
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <input
                  style={{
                    flex: 1,
                    border: "1.5px solid #e0ddf7",
                    borderRadius: 12,
                    padding: "10px 14px",
                    fontSize: 13.5,
                    color: "#2e2b5f",
                    background: "#faf9ff",
                    outline: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "border-color 0.2s",
                  }}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onFocus={(e) => (e.target.style.borderColor = "#7F77DD")}
                  onBlur={(e) => (e.target.style.borderColor = "#e0ddf7")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                <button
                  onClick={handleSend}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    border: "none",
                    background: thinking
                      ? "#e0ddf7"
                      : "linear-gradient(135deg, #7F77DD, #534AB7)",
                    cursor: thinking ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: thinking
                      ? "none"
                      : "0 2px 10px rgba(127,119,221,0.4)",
                    transition: "all 0.2s",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </>
    </div>
  );
};

export default Ai;
