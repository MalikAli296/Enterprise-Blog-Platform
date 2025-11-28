import Image from "next/image";
import Link from "next/link";
import hero from "../images/hero.webp";

export default function Home() {
  return (
    <div>
      <section style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        marginBottom: "32px",
        flexWrap: "wrap"
      }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <h1 style={{ fontSize: 32, marginBottom: 12 }}>
            Welcome to the Enterprise Blog Platform
          </h1>

          <p style={{ lineHeight: 1.5 }}>
            A robust blog platform built for enterprises — combining Server Side
            Rendering, dynamic routing, client interactivity, rich metadata,
            and flexible caching strategies. Designed for scale, security, and
            easy content management.
          </p>

          <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              href="/blogs"
              style={{
                padding: "10px 16px",
                background: "#2563eb",
                color: "white",
                borderRadius: 6,
                textDecoration: "none"
              }}
            >
              Browse Blogs
            </Link>

            <Link
              href="/system-status"
              style={{
                padding: "10px 16px",
                border: "1px solid #d1d5db",
                borderRadius: 6,
                textDecoration: "none",
                color: "#111827"
              }}
            >
              System Status
            </Link>
          </div>
        </div>

        <div style={{
          flex: "0 0 420px",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
          minWidth: 280
        }}>
          <Image
            src={hero}
            alt="Enterprise Blog Platform hero banner"
            width={420}
            height={260}
            style={{ display: "block" }}
          />
        </div>
      </section>

 <section>
        <h2 style={{ marginTop: 4 }}>Key features</h2>
        <ul style={{ lineHeight: 1.8, color: "#374151" }}>
          <li><strong>SSR + SEO:</strong> Server-rendered pages and configurable metadata for each post.</li>
          <li><strong>Rich post pages:</strong> Dynamic routing, per-post metadata and social previews.</li>
          <li><strong>Interactivity:</strong> Client-side components for likes, comments and reactions.</li>
          <li><strong>Performance:</strong> Optimized images, caching strategies and incremental rendering.</li>
          <li><strong>Enterprise-ready:</strong> Role workflows, localization and analytics hooks.</li>
        </ul>
      </section>
    </div>
  );
}
