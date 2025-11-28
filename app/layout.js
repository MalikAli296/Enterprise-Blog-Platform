import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Enterprise Blog Platform",
  description: "Blog system with Server Side rendering, caching & interactivity."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
