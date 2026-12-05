import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="nf">
      <div className="container">
        <b>404</b>
        <h1>This page could not be found</h1>
        <p>The page may have moved. Try the home page, explore features, or book a demo.</p>
        <div className="phero__cta">
          <Link href="/" className="btn btn--solid">Go to home</Link>
          <Link href="/features" className="btn btn--line">Explore features</Link>
          <Link href="/contact" className="btn btn--line">Book a demo</Link>
        </div>
      </div>
    </section>
  );
}
