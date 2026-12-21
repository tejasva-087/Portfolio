"use client";

import SectionLink from "@/app/_components/ui/SectionLink";

import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  PhoneIcon,
} from "@phosphor-icons/react";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tejasavkhandelwal",
    icon: LinkedinLogoIcon,
    external: true,
    color: "#0077B5",
    className: "text-neutral-50!",
  },
  {
    label: "GitHub",
    href: "https://github.com/tejasva-087",
    icon: GithubLogoIcon,
    external: true,
    color: "#393E3B",
    className: "text-neutral-50!",
  },
  {
    label: "Email",
    href: "mailto:tejasva.khandelwal2009@gmail.com",
    icon: EnvelopeSimpleIcon,
    external: false,
    color: "#EA4335",
    className: "text-neutral-50!",
  },
  {
    label: "Phone",
    href: "tel:+919479827658",
    icon: PhoneIcon,
    external: false,
    color: "#22C55E",
    className: "text-neutral-50!",
  },
];

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(
        ({ label, href, icon: Icon, external, color, className }) => (
          <SectionLink
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            bgHex={color}
            className={className}
          >
            <Icon className="text-xl" weight="bold" />
          </SectionLink>
        ),
      )}
    </div>
  );
}
