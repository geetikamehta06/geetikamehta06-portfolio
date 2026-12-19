import type { NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Coding", href: "#coding" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const footerLinks: NavLink[] = [
  ...navLinks,
  { label: "Achievements", href: "#achievements" },
];
