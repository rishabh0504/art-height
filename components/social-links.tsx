import { cn } from "@/lib/utils";
import { Facebook, Instagram, Linkedin, YoutubeIcon } from "lucide-react";
import Link from "next/link";

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
  variant?: "default" | "circle" | "outline";
  color?: "primary" | "white" | "black";
}

export function SocialLinks({
  className,
  iconSize = 20,
  variant = "default",
  color = "primary",
}: SocialLinksProps) {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/people/ART-Heights-Real-Estate/61562049697102/",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/artheightsllc",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/company/art-heights-real-estate",
    },
    {
      name: "Youtube",
      icon: YoutubeIcon,
      url: "https://www.youtube.com/@artheightsllc",
    },
    // { name: "Twitter", icon: Twitter, url: "https://twitter.com" },
    // { name: "YouTube", icon: Youtube, url: "https://youtube.com" },
  ];

  const getVariantClasses = () => {
    switch (variant) {
      case "circle":
        return "h-10 w-10 rounded-full flex items-center justify-center";
      case "outline":
        return "h-10 w-10 rounded-full border flex items-center justify-center";
      default:
        return "";
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case "white":
        return variant === "default"
          ? "text-white hover:text-white/80"
          : "bg-white/10 text-white hover:bg-white/20";
      case "black":
        return variant === "default"
          ? "text-black hover:text-black/80"
          : "bg-black text-white hover:bg-black/80";
      default:
        return variant === "default"
          ? "text-primary hover:text-primary/80"
          : "bg-primary/10 text-primary hover:bg-primary/20";
    }
  };

  const baseClasses = getVariantClasses();
  const colorClasses = getColorClasses();

  return (
    <div className={cn("flex gap-4", className)}>
      {socialLinks.map((social) => (
        <Link
          key={social.name}
          href={social.url}
          className={cn(baseClasses, colorClasses, "transition-colors")}
          aria-label={social.name}
          target="_blank"
          rel="noopener noreferrer"
        >
          <social.icon size={iconSize} />
        </Link>
      ))}
    </div>
  );
}
