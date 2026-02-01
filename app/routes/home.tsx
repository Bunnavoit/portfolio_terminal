import type { Route } from "./+types/home";
import { Terminal } from "../components/Terminal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio Terminal" },
    { name: "description", content: "Interactive Developer Portfolio" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="scanlines"></div>
      <div className="flicker"></div>
      <Terminal />
    </div>
  );
}
