import Link from "next/link";

export default function Header() {
  return (
    <header style={{
      padding: "15px",
      borderBottom: "1px solid #ddd",
      marginBottom: "20px",
      display: "flex",
      gap: "20px"
    }}>
      <Link href="/">Home</Link>
      <Link href="/blogs">Blogs</Link>
      <Link href="/system-status">System Status</Link>
    </header>
  );
}
