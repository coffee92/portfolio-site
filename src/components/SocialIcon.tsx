import { Youtube, Facebook, Music4, Film, Link2 } from "lucide-react";

const map: Record<string, React.ElementType> = {
  tiktok: Music4,
  youtube: Youtube,
  facebook: Facebook,
  capcut: Film,
};

export default function SocialIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = map[name] ?? Link2;
  return <Icon size={size} />;
}
