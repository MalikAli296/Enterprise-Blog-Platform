import Link from "next/link";

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export const metadata = {
  title: "Blogs – Enterprise Blog Platform"
};

export default async function BlogsPage() {
  const posts = await getPosts();

  return (
    <div style={{
      maxWidth: 980,
      margin: "28px auto",
      padding: "0 20px",
      color: "#111827",
      background: "white"
    }}>
      <header style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Enterprise Blog Platform</h1>
        <p style={{ margin: "8px 0 0", color: "#6b7280" }}>
          Fresh enterprise-focused posts — server-rendered, SEO-friendly and easy to manage.
        </p>
      </header>

      <main>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 18
        }}>
          {posts.map(post => (
            <article key={post.id} style={{
              background: "#ffffff",
              border: "1px solid #e6e9ee",
              borderRadius: 10,
              padding: 18,
              boxShadow: "0 6px 18px rgba(15,23,42,0.04)",
              minHeight: 140,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}>
              <div>
                <h3 style={{ fontSize: 18, margin: "0 0 8px", color: "#0f172a" }}>
                  {post.title}
                </h3>
                <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.5 }}>
                  {post.body.slice(0, 120)}{post.body.length > 120 ? "…" : ""}
                </p>
              </div>

              <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link href={`/blogs/${post.id}`} style={{
                  padding: "8px 14px",
                  background: "#2563eb",
                  color: "white",
                  borderRadius: 8,
                  textDecoration: "none",
                  fontWeight: 600
                }}>
                  Read post
                </Link>

                <span style={{ color: "#9ca3af", fontSize: 13 }}>ID #{post.id}</span>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
