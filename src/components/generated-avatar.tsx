import { Style, Avatar } from "@dicebear/core";
import botttsNeutral from "@dicebear/styles/bottts-neutral.json" with { type: "json" };
import initials from "@dicebear/styles/initials.json" with { type: "json" };

import { cn } from "@/lib/utils";
import {
  Avatar as AvatarUI,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

interface GeneratedAvatarProps {
  seed: string;
  className?: string;
  variant: "botttsNeutral" | "initials";
}

export const GeneratedAvatar = ({
  seed,
  className,
  variant,
}: GeneratedAvatarProps) => {
  const style = new Style(
    variant === "botttsNeutral" ? botttsNeutral : initials,
  );

  const avatar = new Avatar(
    style,
    variant === "botttsNeutral" ? { seed } : { seed, fontWeight: 500 },
  );

  return (
    <AvatarUI className={cn(className)}>
      <AvatarImage src={avatar.toDataUri()} alt="Avatar" />
      <AvatarFallback>{seed.charAt(0).toUpperCase()}</AvatarFallback>
    </AvatarUI>
  );
};
