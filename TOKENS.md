# Token status and decisions made in code

## Confirmed
- Spacing: all 8 gap relations and 9 insets and the 6 exceptions, from the OneHub spacing doc.
- Brand blue `#4285F4` (you confirmed).
- `#F6F6F6` neutral surface, `#424242` secondary text, radius 10, "Button/14 Medium" (read from Figma variables on Base Button; was 16 until 29 Nov).
- Heights from Figma components: button 44, tab 56, top bar 56, avatar 30, left nav 232 wide (updated 29 Nov).

## Approximated from screenshots (verify against the Figma variables export)
| Token | Used | Note |
|---|---|---|
| `action-hover`, `action-pressed` | #3B78E7, #3367D6 | Derived; Figma has no hover or pressed for filled buttons |
| `action-disabled` | #A9C7FA | Light blue read from screenshots |
| `action-tint` | #EEF4FE | Active tab band, outline pressed |
| `border` | #DADCE0 | |
| `surface-page`, `surface-subtle` | #F5F5F5, #F8F9FA | |
| `feedback-error / success` and their backgrounds | #D93025 / #FCE8E6, #1E8E3E / #E6F4EA | Google palette |
| Type sizes | title 20, heading 18, nav 16, body 14, table 13, caption 12 | Only Button 16 is confirmed |
| `field-h` 40, `row-h` 60, `modal-w` 784, `upload-h` 140, column widths | | Read from screenshots |
| Radii field 8, badge 6, panel 20 | | |

## Differences from Figma, fixed in code
1. Roles are components, not props: `SaveButton`, `CancelButton`, `PageTitle`... each wraps an internal Base component (`BaseButton`, `BaseText`...) that is never exported.
2. Button icon gap is 8 (`attached`, as in Figma); the spacing doc says icon to label is 12 but does not cover buttons.
3. Buttons have fixed height 44 and no vertical padding (the doc's rule). Figma showed padding 10.
4. Nav items and the language selector are a fixed 46 high, and nav items are 6 apart (`subtext`, 29 Nov). Logo → language selector is `group` (28); language selector → "All Apps" → nav list are `related` (12), and the "All Apps" frame has 8 on top (`nav-label-top`). The logo tile is 36 x 34.
5. Placeholder color is `#757575` (passes contrast) instead of the lighter gray in Figma.
6. Option boxes and inputs share one border color (Figma had a darker border on option boxes).
7. Added what Figma lacks: focus rings, hover and pressed states, drag-over and error states for upload, readonly and disabled fields.
8. Email input is a `TextField` with `status`. Banners and toasts share an internal `BaseNotification`, exposed as `ErrorBanner`, `SuccessBanner`, `ErrorToast`, `SuccessToast`.
9. The edit pencil follows the screens (Module header) and is a per-column `headerEdit`, not part of the table design.
10. The table scrolls inside the card instead of overflowing it; long text truncates with a tooltip; `dir="auto"` handles right-to-left text.
11. `PublishButton`: both halves open the environment menu (assumption).
12. Modal: Escape closes, focus is trapped and restored, clicking outside does NOT close it (avoids losing typed input).

## Not built yet
- Real logo asset (placeholder mark), Google Sans web delivery (falls back to system fonts).
- Link icon in table rows (purpose unknown), delete confirmation dialog, `navigate-back` page patterns.
- Visual regression against Figma exports.

## Matched to Figma (TMS Design System, read directly from the file)
Colors, type sizes, radii, shadows, icons and component sizes now come from the Figma component specs
(Left Nav bar, App Selector, Top Bar, Text Input, Select Field, Textarea, Image Upload, Checkbox Option,
Modal / Add Translation, Tabs, Data Table, Table Cell, Table Header Cell, Cancel Button) and the TMS page
header. Icons are exported from the Foundations page (Icon/Home, Apps, Translate, Chevrons, Upload, Edit,
Language, Error, Success, Checkbox On/Off).

## Where Figma and the spacing tokens disagree (spacing tokens kept)
| Space | Figma | Spacing token used |
|---|---|---|
| Field label to input | 10 | `related` 12 |
| Select Page to Select Module, filter to filter, tabs to table | 24 | `group` 28 |
| Tab to tab | 30 | `group` 28 |
| Option box side padding | 12 (component) / 6 (screen) | `option-card-x` 6 |
| Modal footer top/bottom | 10 | `modal-footer-y` 8 |
| Text Input / Select border | #E0E0E0 (component), #BDBDBD (screens) | #E0E0E0 |

One spacing change follows Figma: "All Apps" to the nav list is now `group` (Figma 30), not `related`.

## Side nav type
Nav item labels are 14px Medium (`text-nav-item`); the "All Apps" heading is 20px (`title` text role). The language
selector is 20px.

## Top bar type
The breadcrumb page name ("Translation Management System") is 16px Regular, using the `breadcrumb` text role.
It is set inside the Breadcrumb component, so every screen that uses TopBar picks it up.

## Page title
PageTitle is 16px Medium (`pageTitle` text role, 29 Nov). The old 24px `nav` size is no longer used and was removed.
PageHeading lays out the back arrow and the title: the arrow sits in a box one title line tall, so it is
centered on the title line. The version line sits 12px (`related`) under the title and lines up with the title text.

## Subtext spacing
`subtext` (a line of text and the smaller line under it) is 6px, up from 4. It covers an input → its helper or error line, User Name → Admin, the upload box → its message, and banner title → message.

## Pulled from Figma (24 Nov)
| What | Before | Now |
|---|---|---|
| Table row height (`row-h`) | 80 | 60, then 70 (29 Nov), content centered, no vertical padding |
| Table thumbnail (`screenshot`) | 31 x 62 | 31 x 48, then 28 x 48 empty grey placeholder (29 Nov) |
| Table header (`header-row-h`, `text-table-header`) | 67, 16 Medium | 50, 14 Medium, always one line; Sr. No. centered (29 Nov) |
| Active Translations env columns | `sm` 126 | `env` 182, so "Apply on Pre-Prod Env" fits on one line (29 Nov) |
| Pending Dev Keys columns | UI Mockup 138, Page 214 | `mockup` 191, `page` 172 (29 Nov) |
| Left nav width (`nav-w`) | 379 | 330, then 232 (29 Nov) |
| Title style (`text-title`) | 20 Medium | 18 Medium: brand name, modal title |
| Page title (`text-page-title`) | 18 Medium | 16 Medium (29 Nov) |
| Nav tab text (`text-nav-item`) | 18 Regular | 14 Medium (29 Nov) |
| Table dropdown (`DropdownCell`) | 16 Regular | 14 Regular (`text-body`), menu options too |
| Input text (`text-input`) | 16 Regular | 14 Regular (29 Nov): inputs, selects, text areas. Table header keeps 16 Medium as `text-table-header` |
| CTA text (`text-button`) | 16 Medium | 14 Medium (29 Nov): every button |
| Left-nav item icons | 24 | 20 x 20 (29 Nov) |
| Left-nav item side padding | 22 | 16 (29 Nov), so labels fit the 232 nav |
| Top bar (`topbar-h`) | 72 | 56 (29 Nov) |
| Avatar (`avatar`) | 44 | 30 x 30, letter 14 Medium (29 Nov) |
| Breadcrumb page name (`text-breadcrumb`) | 20 Regular | 16 Regular (29 Nov) |
| Tabs | 28 apart, 4px selected underline, 2px grey under the rest | 12 apart (`related`), 40 tall with 8 bottom padding, 2px blue underline when selected and 2px #D9D9D9 under the rest (29 Nov) |
| Modal | 40 all round, region 44 | 32 above the title, 20 between header/form/footer, 20 below the buttons; buttons centered (20 above and below) in a full-width bar with a soft top shadow (29 Nov) |
| Language selector (FR) | 20 Medium, Selector shadow | Same border, shadow and 14 Regular text as every dropdown; keeps its 46 tall pill shape (29 Nov) |
| Table dropdown (`DropdownCell`) border/shadow | #BDBDBD, Dropdown shadow | Identical to every other dropdown: #E0E0E0, Input shadow (29 Nov) |
| Dev key markers | — | Updated: 10px green dot centered on the chip's top-right corner. New: 38 x 21 #FFCC00 pill, white 12 Bold, 12 above the chip and 5 past its right edge. Both float; nothing moves (29 Nov) |
| Chevron, lock and globe icons | 24 (20 in selects) | 20 x 20 everywhere (29 Nov) |
| Dev key input in a table | its own 42 tall input | the shared TextField: 40 tall, same border, padding and text as every input (29 Nov) |
| Tab label (`text-tab`) | 18 Medium | 16, then 14 Medium (29 Nov): Pending Dev Keys, Active Translations, Archived |
| "All Apps" heading | 20 | Label 14 Medium, muted (as in Figma) |
| Upload box (`upload-h`) | 100 | 140 |
| Dashed stroke (`--dash-border-dashed`) | CSS dashed | 1px, dash 4, gap 2, drawn by the internal DashedOutline so it matches Figma |

The 20px size the app selector uses is its own token, `text-large` (the breadcrumb and avatar letter moved off it on 29 Nov),
so changing the Title style doesn't move them. The old 28px `display` size is gone.
