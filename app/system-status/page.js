export const dynamic = "force-dynamic"; // Disable caching completely

export const metadata = {
  title: "System Status – Live Server Time"
};

export default async function SystemStatusPage() {
  const now = new Date().toISOString();

  return (
    <div style={{
      maxWidth: 820,
      margin: "28px auto",
      padding: "0 20px",
      color: "#0f172a",
      background: "white"
    }}>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>System Status</h1>
      <p style={{ margin: "0 0 18px", color: "#6b7280" }}>
        Live server information — refresh to update the timestamp.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16
      }}>
        <div style={{
          border: "1px solid #e6e9ee",
          padding: 14,
          borderRadius: 10,
          background: "#fff",
          boxShadow: "0 6px 18px rgba(15,23,42,0.03)"
        }}>
          <h3 style={{ margin: "0 0 6px", fontSize: 16 }}>Server Time (UTC)</h3>
          <div style={{
            border: "1px solid #f1f5f9",
            padding: 10,
            borderRadius: 8,
            background: "#fbfdff",
            fontSize: 15
          }}>{now}</div>
        </div>

        <div style={{
          border: "1px solid #e6e9ee",
          padding: 14,
          borderRadius: 10,
          background: "#fff",
          boxShadow: "0 6px 18px rgba(15,23,42,0.03)"
        }}>
          <h3 style={{ margin: "0 0 6px", fontSize: 16 }}>Overall Health</h3>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: 6,
              background: "#10b981"
            }}></span>
            <span style={{ color: "#065f46", fontWeight: 600 }}>Operational</span>
          </div>
        </div>
      </div>

      <p style={{ marginTop: 18, color: "#6b7280" }}>
        For deeper details, check logs or the system monitoring dashboard.
      </p>
    </div>
  );
}
