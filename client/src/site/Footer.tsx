import { Link } from "wouter";
import Letter from "./Letter";

const NAV = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="foot">
      <Letter />
      <nav aria-label="Footer">
        {NAV.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        <a href="https://github.com/AbhiKrish07" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/abhinav-krish-639bab314/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
      <small>© 2026 Quiet Studio</small>
    </footer>
  );
}
