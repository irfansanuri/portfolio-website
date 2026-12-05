import Head from "next/head";
import Link from "next/link";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found — Irfan Sanuri</title>
      </Head>
      <Navbar />
      <main className="band band--cream">
        <div className="container notfound">
          <div>
            <p className="notfound__code">404</p>
            <p className="label muted" style={{ margin: "1rem 0 2rem" }}>
              This route doesn&apos;t exist.
            </p>
            <Link href="/" className="btn btn--solid">
              Back home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
