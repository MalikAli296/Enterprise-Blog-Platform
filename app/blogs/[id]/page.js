import Link from "next/link";
import LikeButton from "@/components/Like_Button";

async function getPost(id) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: "force-cache" }
  );
  return res.json();
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.id);

  return {
    title: `${post.title} – Blog Post`,
    description: post.body.slice(0, 150)
  };
}

export default async function BlogDetail({ params }) {
  const post = await getPost(params.id);

  return (
    <div>
      <h1>{post.title}</h1>

      <p style={{ margin: "20px 0" }}>{post.body}</p>

      <LikeButton />

      <div style={{ marginTop: "25px" }}>
        <Link href="/blogs">← Back to Blogs</Link>
      </div>
    </div>
  );
}
