import { pageMetadata } from "@/lib/metadata";

const CHANNELS = [
  {
    label: "Email",
    value: "davydov.workbox@gmail.com",
    href: "mailto:davydov.workbox@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/yury-davydov",
    href: "https://www.linkedin.com/in/yury-davydov",
  },
  {
    label: "GitHub",
    value: "https://github.com/vexing-shusher",
    href: "https://github.com/vexing-shusher",
  },
  {
    label: "Google Scholar",
    value: "https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en",
    href: "https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en",
  },
  {
    label: "ORCID",
    value: "https://orcid.org/0000-0002-8596-4196",
    href: "https://orcid.org/0000-0002-8596-4196",
  },
] as const;

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to reach me: email works best.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <article className="stack">
      <h1>Contact</h1>
      <p className="measure">Email is the fastest way to reach me. I’m also on these:</p>
      <ul className="menu">
        {CHANNELS.map((channel) => (
          <li key={channel.label}>
            <a href={channel.href}>
              <span>{channel.label}</span>
              <span>{channel.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
