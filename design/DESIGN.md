# Design reference: green claymorphism
`reference.png` (Farmer Dashboard) is the visual truth. Every screen of every role follows it.

## Look
Soft, puffy clay cards on warm cream. Each raised surface has one soft olive drop shadow, a white inner highlight (top-left) and a faint inner shade (bottom-right). No hard borders, no glass, no gradients except chart bars and progress.

## Tokens (defined in app/globals.css)
| Token | Value | Use |
|---|---|---|
| forest | #2f5d2b | sidebar, primary button, headings accent |
| deep | #23461f | text on lime |
| leaf | #4e8f3a | icons, chart bars |
| lime | #cde77f | active nav, main page action |
| mint | #ddebb5 | highlighted stat cards |
| cream | #efebd8 | page background, inputs |
| card | #f8f5e9 | cards |
| ink / muted | #1c2b1a / #5f6b57 | text / secondary text |

Font: Inter. Page title 30px bold; card title 17px bold; body 14px. Radius: cards 24px, buttons and nav pills fully round, inputs 16px. Spacing: 18px between cards, 24px page padding.

## Layout
- Desktop: forest sidebar 260px with rounded right side; logo, role menu, Log out at bottom.
- Top right: round bell and avatar. Under them: title + subtitle left, lime action button right.
- Dashboard order: stat cards (mint and card alternating), bar chart (2/3) + donut (1/3), recent activity + featured project card with photo, progress bar, button.
- List page: one card holding search, filter and table. On mobile each row becomes a card.
- Form page: one card, two columns (one on mobile), primary button then Cancel.
- Mobile: forest top bar with menu button opening the sidebar.
