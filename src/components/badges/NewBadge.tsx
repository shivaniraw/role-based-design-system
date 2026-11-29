import { BaseBadge } from "./BaseBadge";

/** Marks an item created since the user last looked. Always reads "New". Yellow, so it differs from the green "updated" marker. */
export function NewBadge() {
  return <BaseBadge look="attention">New</BaseBadge>;
}
