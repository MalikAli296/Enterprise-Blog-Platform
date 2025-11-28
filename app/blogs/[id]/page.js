import Link from "next/link";
import LikeButton from "@/components/Like_Button";

async function getPost(id) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: "force-cache" }
  );

  if (!res.ok) {
    return { title: "Post not found", body: "This post could not be loaded." };
  }

  return res.json();
}

export default async function BlogDetail({ params }) {
  const { id } = await params;  
  const post = await getPost(id);

  return (
    <div style={{
      maxWidth: 820,
      margin: "28px auto",
      padding: "0 20px",
      color: "#0f172a",
      background: "white"
    }}>
      <article style={{
        background: "#fff",
        border: "1px solid #e6e9ee",
        borderRadius: 12,
        padding: 22,
        boxShadow: "0 8px 28px rgba(15,23,42,0.04)"
      }}>
        <header style={{ marginBottom: 14 }}>
          <h1 style={{ margin: 0, fontSize: 26 }}>{post.title}</h1>
          <div style={{ marginTop: 8, color: "#6b7280", fontSize: 14 }}>
            <span>By <strong>Author {post.userId ?? "—"}</strong></span>
            <span style={{ marginLeft: 12 }}>•</span>
            <span style={{ marginLeft: 8 }}>ID #{id}</span>
          </div>
        </header>

        <section style={{ marginTop: 18, color: "#374151", lineHeight: 1.8 }}>
          <p style={{ margin: 0 }}>{post.body}</p>
        </section>

        <footer style={{ marginTop: 22, display: "flex", gap: 12, alignItems: "center" }}>
          <LikeButton />

          <Link href="/blogs" style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #e6e9ee",
            color: "#111827",
            textDecoration: "none",
            background: "#fff"
          }}>
            ← Back to Blogs
          </Link>
        </footer>
      </article>
    </div>
  );
}
