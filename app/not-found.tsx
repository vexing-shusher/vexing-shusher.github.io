import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Signal lost",
  description: "This page doesn't exist.",
  path: "/",
  noindex: true,
});

export default function NotFound() {
  return (
    <article className="stack">
      <h1>SIGNAL LOST</h1>
      <p className="measure">There’s nothing here. Probably a broken link, sorry about that.</p>
      <p>
        <Link href="/">Back to the main page</Link>
      </p>
    </article>
  );
}
