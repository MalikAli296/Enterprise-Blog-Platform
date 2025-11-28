export const dynamic = "force-dynamic"; // Disable caching completely

export const metadata = {
  title: "System Status – Live Server Time"
};

export default async function SystemStatusPage() {
  const now = new Date().toISOString();

  return (
    <div>
      <h1>System Status</h1>
      <p>Server Time (UTC):</p>

      <div style={{
        border: "1px solid #aaa",
        padding: "15px",
        marginTop: "10px",
        fontSize: "18px",
        width: "fit-content"
      }}>
        {now}
      </div>

      <p style={{ marginTop: "20px" }}>
        Refresh the page to see the timestamp update.
      </p>
    </div>
  );
}
