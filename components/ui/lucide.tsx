import type { SVGProps } from "react";
import { ICON_SPRITE } from "@/lib/icon-sprite";
import type { SpriteIconName } from "@/lib/sprite-icons";

/*
 * Drop-in stand-ins for the lucide-react icons the site uses, with the same names and props
 * and the same <svg> around each icon (size, stroke, fill, class). The drawing itself sits once
 * in public/icons.svg and is placed with <use>, so a page with 60 icons no longer carries about
 * 250 drawing tags, and the icons need no browser code (lucide-react's are client components).
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string;
  color?: string;
  absoluteStrokeWidth?: boolean;
};
export type LucideIcon = (props: IconProps) => React.JSX.Element;

const kebab = (n: string) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Za-z])([0-9])/g, "$1-$2").toLowerCase();

function make(name: SpriteIconName): LucideIcon {
  const id = kebab(name);
  function SpriteIcon({ size, color, strokeWidth = 2, absoluteStrokeWidth, width, height, children, ...rest }: IconProps) {
    const labelled = Boolean(children) || Object.keys(rest).some((k) => k.startsWith("aria-") || k === "role" || k === "title");
    const box = width ?? size ?? 24;
    const stroke = absoluteStrokeWidth ? (Number(strokeWidth) * 24) / Number(size ?? width ?? 24) : strokeWidth;
    return (
      <svg
        width={box}
        height={height ?? size ?? 24}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color ?? "currentColor"}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(labelled ? {} : { "aria-hidden": "true" as const })}
        {...rest}
      >
        <use href={`${ICON_SPRITE}#${id}`} />
        {children}
      </svg>
    );
  }
  SpriteIcon.displayName = name;
  return SpriteIcon;
}

export const ArrowRight = make("ArrowRight");
export const BadgeCheck = make("BadgeCheck");
export const Bug = make("Bug");
export const CalendarDays = make("CalendarDays");
export const Check = make("Check");
export const ChevronDown = make("ChevronDown");
export const ChevronRight = make("ChevronRight");
export const ChevronUp = make("ChevronUp");
export const Clock = make("Clock");
export const HelpCircle = make("HelpCircle");
export const Leaf = make("Leaf");
export const Mail = make("Mail");
export const MapPin = make("MapPin");
export const Menu = make("Menu");
export const Phone = make("Phone");
export const Plus = make("Plus");
export const Search = make("Search");
export const ShieldCheck = make("ShieldCheck");
export const Sparkle = make("Sparkle");
export const SprayCan = make("SprayCan");
export const Square = make("Square");
export const Star = make("Star");
export const Tag = make("Tag");
export const UserRound = make("UserRound");
export const Users = make("Users");
export const Volume2 = make("Volume2");
export const Wrench = make("Wrench");
export const X = make("X");
