// INTERNAL. Not exported. One row in a pop-up action menu (for example PublishButton's Prod / Pre-Prod list).
// A new kind of menu row is a new role component that wraps BaseMenuItem.
import type { ReactNode } from "react";

/** Figma: menu row. 40 tall, 12 side padding, Body/14 #333333, tint on hover and keyboard focus. */
export function BaseMenuItem({ children, onSelect }: { children: ReactNode; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onSelect}
      className="flex h-field-h w-full cursor-pointer items-center px-inset-field-x text-left text-body text-text hover:bg-action-tint focus-visible:bg-action-tint"
    >
      {children}
    </button>
  );
}
