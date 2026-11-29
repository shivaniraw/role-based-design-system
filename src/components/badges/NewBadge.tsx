import { BaseBadge } from "./BaseBadge";

/** Marks an item created since the user last looked. Always reads "New". Figma: 38 x 21 #FFCC00 pill, white 12 Bold. */
export function NewBadge() {
  return <BaseBadge look="attention">New</BaseBadge>;
}
