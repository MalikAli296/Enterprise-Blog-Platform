"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      style={{
        padding: "10px 15px",
        border: "1px solid #555",
        borderRadius: "6px",
        cursor: "pointer",
        backgroundColor: liked ? "#d1ffd1" : "white"
      }}
      onClick={() => setLiked(!liked)}
    >
      {liked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}
