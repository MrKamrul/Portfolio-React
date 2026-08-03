import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {profile.name} · Built with{" "}
      <a href={profile.github} target="_blank" rel="noopener noreferrer">
        React
      </a>
      , Java, and a bit of Python
    </footer>
  );
}
