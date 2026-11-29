import { useEffect, useRef, useState } from "react";
import { BaseMenuItem } from "../menu/BaseMenuItem";
import { BaseButton } from "./BaseButton";

export interface PublishButtonProps {
  /** The environments the user can publish to, for example ["Prod", "Pre-Prod"]. */
  environments: string[];
  /** Called with the chosen environment. */
  onSelect: (environment: string) => void;
  disabled?: boolean;
}

const LABEL = "Publish";

/**
 * Publishes to an environment the user picks from the menu (Prod, Pre-Prod).
 * Both halves open the menu, because the target must be chosen before anything goes live.
 * Two BaseButtons (filled), joined into one split button; the menu rows are BaseMenuItems.
 */
export function PublishButton({ environments: options, onSelect, disabled }: PublishButtonProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => setOpen((value) => !value);

  return (
    <div ref={root} className="relative inline-flex">
      <BaseButton look="filled" joined="start" disabled={disabled} opensMenu={{ open }} onClick={toggle}>
        {LABEL}
      </BaseButton>
      <BaseButton
        look="filled"
        joined="end"
        disabled={disabled}
        opensMenu={{ open }}
        ariaLabel={`${LABEL}: choose environment`}
        iconLeading="chevronDown"
        onClick={toggle}
      />
      {open ? (
        <div className="absolute top-full right-zero z-10 pt-attached">
          <ul role="menu" className="w-menu-w overflow-hidden rounded-field border border-border bg-surface-card shadow-popover">
            {options.map((option) => (
              <li key={option} role="none">
                <BaseMenuItem
                  onSelect={() => {
                    setOpen(false);
                    onSelect(option);
                  }}
                >
                  {option}
                </BaseMenuItem>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
