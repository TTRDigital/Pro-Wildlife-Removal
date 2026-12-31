/* The lucide icons the site uses. Each one is drawn once in public/icons.svg (made by
   scripts/build-icon-sprite.mjs before every build) and placed on a page with <use>, so a page
   carries two small tags per icon instead of the full drawing, and no icon needs browser code.
   To add an icon: add its lucide name here and in components/ui/lucide.tsx, then run the script. */
export const spriteIcons = [
  "ArrowRight",
  "BadgeCheck",
  "Bug",
  "CalendarDays",
  "Check",
  "ChevronDown",
  "ChevronRight",
  "ChevronUp",
  "Clock",
  "HelpCircle",
  "Leaf",
  "Mail",
  "MapPin",
  "Menu",
  "Phone",
  "Plus",
  "Search",
  "ShieldCheck",
  "Sparkle",
  "SprayCan",
  "Square",
  "Star",
  "Tag",
  "UserRound",
  "Users",
  "Volume2",
  "Wrench",
  "X",
] as const;

export type SpriteIconName = (typeof spriteIcons)[number];
