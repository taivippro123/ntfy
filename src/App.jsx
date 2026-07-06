import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendNotification = async () => {
    if (!message.trim()) {
      alert("Vui lòng nhập nội dung thông báo!");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("https://ntfy.sh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: "taivippro123",
          title: "Thông báo",
          message: message,
          priority: 4,
          tags: ["bell"],
        }),
      });

      if (!response.ok) {
        throw new Error("Gửi thất bại");
      }

      alert("Đã gửi thông báo!");
      setMessage("");
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi gửi thông báo!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Gửi thông báo</h1>

        <textarea
          placeholder="Nhập nội dung..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
          rows={5}
        />

        <button
          style={styles.button}
          onClick={sendNotification}
          disabled={loading}
        >
          {loading ? "Đang gửi..." : "Gửi"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    background: "#f0f0f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "450px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "42px",
    color: "#000",
  },
  textarea: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    fontSize: "16px",
    resize: "none",
    marginBottom: "16px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#1677ff",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
  },
};

export default App;