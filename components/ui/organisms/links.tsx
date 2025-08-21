import { LinkCard } from "@/components/ui";
import { StacksCard } from "@/components/ui";
import { cn } from "@/lib";
import { MailIcon, LinkedinIcon } from "lucide-react";
import { GitHubIcon, XIcon } from "@/components/icons";

type SocialLink = {
  url: string;
  platform: string;
  icon?: React.ReactNode;
  label?: string;
};

type LinksProps = {
  className?: string;
  linkClassName?: string;
  showStacks?: boolean;
  stacksCardProps?: React.ComponentProps<typeof StacksCard>;
  socialLinks?: SocialLink[];
  layout?: "split" | "grid";
};

const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  {
    url: "https://linkedin.com",
    platform: "linkedin",
    icon: <LinkedinIcon size={70} className="text-secondary-foreground" />,
    label: "LinkedIn Profile",
  },
  {
    url: "https://github.com",
    platform: "github",
    icon: <GitHubIcon size={70} color="white" />,
    label: "GitHub Profile",
  },
  {
    url: "https://twitter.com",
    platform: "twitter",
    icon: <XIcon size={70} />,
    label: "Twitter Profile",
  },
  {
    url: "mailto:contact@example.com",
    platform: "email",
    icon: <MailIcon size={70} className="text-black" />,
    label: "Email Me",
  },
];

const getIconForPlatform = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "linkedin":
      return <LinkedinIcon size={70} />;
    case "github":
      return <GitHubIcon size={70} />;
    case "twitter":
      return <XIcon size={70} />;
    case "email":
      return <MailIcon size={70} />;
    default:
      return null;
  }
};

export const Links = ({
  className,
  linkClassName,
  showStacks = true,
  stacksCardProps,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  layout = "split",
}: LinksProps) => {
  const processedLinks = socialLinks.map((link) => ({
    ...link,
    icon: link.icon || getIconForPlatform(link.platform),
    label:
      link.label ||
      `${
        link.platform.charAt(0).toUpperCase() + link.platform.slice(1)
      } Profile`,
  }));

  const [linkedin, github, twitter, email] = processedLinks;

  if (layout === "grid") {
    return (
      <div className={cn("grid grid-cols-2 gap-6", className)}>
        {processedLinks.map((link) => (
          <LinkCard
            key={link.platform}
            href={link.url}
            Icon={link.icon}
            className={linkClassName}
            aria-label={link.label}
          />
        ))}
        {showStacks && <StacksCard {...stacksCardProps} />}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-[1.3fr_1.7fr] gap-6", className)}>
      <div className="grid grid-cols-1 gap-6">
        {linkedin && (
          <LinkCard
            href={linkedin.url}
            Icon={linkedin.icon}
            className={linkClassName}
            aria-label={linkedin.label}
          />
        )}
        {github && (
          <LinkCard
            href={github.url}
            Icon={github.icon}
            className={linkClassName}
            aria-label={github.label}
          />
        )}
        {twitter && (
          <LinkCard
            href={twitter.url}
            Icon={twitter.icon}
            className={linkClassName}
            aria-label={twitter.label}
          />
        )}
      </div>
      <div className="grid grid-cols-1 gap-6">
        {showStacks && <StacksCard {...stacksCardProps} />}
        {email && (
          <LinkCard
            href={email.url}
            Icon={email.icon}
            className={linkClassName}
            aria-label={email.label}
          />
        )}
      </div>
    </div>
  );
};

type SocialsProps = {
  className?: string;
  linkClassName?: string;
  exclude?: string[];
  socialLinks?: SocialLink[];
  columns?: number;
};

export const Socials = ({
  className,
  linkClassName,
  exclude = [],
  socialLinks = DEFAULT_SOCIAL_LINKS,
  columns = 2,
}: SocialsProps) => {
  const filteredLinks = socialLinks
    .filter((link) => !exclude.includes(link.platform))
    .map((link) => ({
      ...link,
      icon: link.icon || getIconForPlatform(link.platform),
      label:
        link.label ||
        `${
          link.platform.charAt(0).toUpperCase() + link.platform.slice(1)
        } Profile`,
    }));

  return (
    <div className={cn(`grid grid-cols-${columns} gap-6`, className)}>
      {filteredLinks.map((link) => (
        <LinkCard
          key={link.platform}
          href={link.url}
          Icon={link.icon}
          className={linkClassName}
          aria-label={link.label}
        />
      ))}
    </div>
  );
};
