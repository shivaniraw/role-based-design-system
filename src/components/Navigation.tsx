// BASE: LeftNav (its nav items) and TopBar draws its own native controls on purpose and is the base for itself (no other component
// may draw one). Listed in BASE_FILES in eslint.config.js.
import type { ReactNode } from "react";
import { Icon, type IconName } from "../icons";
import { cx } from "../lib/cx";
import { Box } from "../primitives/Box";
import { Split } from "../primitives/Split";
import { Stack } from "../primitives/Stack";
import { BaseText } from "../primitives/text/BaseText";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";
import { ProfileMenu } from "./Profile";
import { Listbox, type SelectOption } from "./select/Listbox";

/** Figma: Logo (32:60) + brand name. Blue 36 x 34 tile, radius 8, white translate mark; name Title/18 Medium. */
export function Logo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-attached">
      <span className="flex h-logo-h w-logo-w shrink-0 items-center justify-center rounded-field bg-action text-on-action" aria-hidden="true">
        <Icon name="translate" />
      </span>
      <BaseText variant="title" tracking="nav">
        {name}
      </BaseText>
    </div>
  );
}

export interface AppSelectorProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
}

/** Figma: App Selector (32:56). 46 tall. The pill dropdown at the top of the nav (language). */
export function AppSelector({ value, options, onChange, ariaLabel }: AppSelectorProps) {
  return <Listbox look="selector" options={options} value={value} onChange={onChange} ariaLabel={ariaLabel} />;
}

export interface NavEntry {
  id: string;
  label: string;
  icon: IconName;
}

/**
 * Figma: Nav tabs (32:55). 46 tall, 16 side padding, 20 icon + 12 gap + 14px Medium #424242 (`text-nav-item`).
 * Selected: #F2F7FF fill, radius 8, blue text and icon.
 */
function NavItem({ entry, selected, onSelect }: { entry: NavEntry; selected: boolean; onSelect: (id: string) => void }) {
  return (
    <button
      type="button"
      aria-current={selected ? "page" : undefined}
      onClick={() => onSelect(entry.id)}
      className={cx(
        "flex h-nav-item-h w-full cursor-pointer items-center gap-icon-label rounded-field px-inset-container-x text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-action",
        selected ? "bg-action-subtle text-action" : "text-text-secondary hover:bg-neutral-surface",
      )}
    >
      <Icon name={entry.icon} size="field" />
      <span className="min-w-zero grow truncate text-nav-item font-medium tracking-nav">{entry.label}</span>
    </button>
  );
}

export interface LeftNavProps {
  appName: string;
  language: string;
  languageOptions: SelectOption[];
  onLanguageChange: (value: string) => void;
  /** Heading above the items, for example "All Apps". */
  sectionLabel: string;
  items: NavEntry[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/**
 * Figma: Left Nav bar (32:63). 330 wide, white, 1px right border, inset 16 across / 14 down.
 * Brand, selector, "All Apps" and the list are `group` apart (Figma shows ~30); items are `subtext` apart (6).
 */
export function LeftNav({
  appName,
  language,
  languageOptions,
  onLanguageChange,
  sectionLabel,
  items,
  selectedId,
  onSelect,
}: LeftNavProps) {
  return (
    <aside className="flex w-nav-w shrink-0 flex-col border-r border-border-tab bg-surface-card px-inset-container-x py-inset-container-y">
      <Stack relation="group">
        <Box inset="control">
          <Logo name={appName} />
        </Box>
        {/* Language selector, "All Apps" and the nav list are 12 apart (`related`); the "All Apps" frame has 8 on top. */}
        <Stack relation="related">
          <AppSelector value={language} options={languageOptions} onChange={onLanguageChange} ariaLabel="Language" />
          <div className="px-inset-control-x pt-nav-label-top">
            <BaseText variant="label" tone="muted">
              {sectionLabel}
            </BaseText>
          </div>
          <Stack relation="subtext" as="nav" aria-label={sectionLabel}>
            {items.map((entry) => (
              <NavItem key={entry.id} entry={entry} selected={entry.id === selectedId} onSelect={onSelect} />
            ))}
          </Stack>
        </Stack>
      </Stack>
    </aside>
  );
}

export interface TopBarProps {
  breadcrumb: BreadcrumbItem[];
  userName: string;
  userSubtitle: string;
}

/** The 56px top bar. Content is centered, so there is no vertical padding. */
export function TopBar({ breadcrumb, userName, userSubtitle }: TopBarProps) {
  return (
    <header className="flex h-topbar-h shrink-0 items-center bg-surface-card px-inset-page">
      <div className="w-full">
        <Split
          start={<Breadcrumb items={breadcrumb} />}
          end={<ProfileMenu name={userName} subtitle={userSubtitle} />}
        />
      </div>
    </header>
  );
}

export interface AppShellProps {
  nav: ReactNode;
  header: ReactNode;
  children: ReactNode;
}

/** Left nav on the left; top bar and page on the right. */
export function AppShell({ nav, header, children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      {nav}
      <div className="flex min-w-zero grow flex-col">
        {header}
        {children}
      </div>
    </div>
  );
}
