export default function Footer() {
  return (
    <footer style={{
      marginTop: "40px",
      padding: "15px",
      borderTop: "1px solid #ddd",
      textAlign: "center"
    }}>
      © {new Date().getFullYear()} Enterprise Blog Platform
    </footer>
  );
}
