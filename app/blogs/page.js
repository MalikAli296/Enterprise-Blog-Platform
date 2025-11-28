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
    <div>
      <h1>Blogs</h1>
      <ul style={{ marginTop: "20px" }}>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: "20px" }}>
            <h3>{post.title}</h3>
            <p>{post.body.slice(0, 30)}...</p>

            <Link href={`/blogs/${post.id}`} style={{ color: "blue" }}>
              Read More →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
