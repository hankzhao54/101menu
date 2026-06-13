# QR Menu Ordering Site

Static QR table-ordering demo inspired by the BarSoft BrandApp flow.

## Files

- `index.html` - page structure and app mount points
- `styles.css` - mobile-first visual design
- `app.js` - menu data, English/Hungarian translations, cart logic, language switch
- `admin.html` - local menu admin for adding custom dishes
- `admin.css` - local admin styling
- `admin.js` - local admin form and storage logic
- `print.html` - printable QR sheet for table links
- `print.css` - QR print layout
- `print.js` - QR print link generation

## How to Open

Open this file directly in a browser:

```text
D:\menu\index.html
```

To simulate another QR table, add a `table` query parameter:

```text
D:\menu\index.html?table=7
```

To add dishes in the local admin, open:

```text
D:\menu\admin.html
```

No build step or dependency install is required.

## Continue In Codex CLI

In PowerShell:

```powershell
cd 'D:\menu'
codex
```

Useful check:

```powershell
node --check app.js
```

## Current Features

- English/Hungarian language switch
- Flag-based language switch
- QR table-ordering layout
- Dynamic table number from `?table=`
- Local admin page for adding custom dishes
- Edit, export, and import custom dishes in the local admin
- Hide or show custom dishes without deleting them
- Generate and copy per-table menu links in the local admin
- Manage multiple restaurant profiles in the local admin
- Built-in restaurant profiles for 101 Neo, 101 Tigris, 101 Bao, 101 Bistro, 101 Timeout Market, and 101 Czako
- Menu-only mode for 101 Timeout Market
- Generate printable QR sheets for table ranges
- Menu categories
- Search
- Add/remove cart items
- Inline quantity controls on menu items
- Per-table cart, language, and note persistence in local storage
- Bottom cart bar
- Cart drawer
- Order note
- Simulated order submit

## Common Next Edits

- Change menu items in `app.js` inside the `dishes` array.
- Change translations in `app.js` inside the `translations` object.
- Change colors and spacing in `styles.css`, starting with the `:root` variables.
- Change the restaurant name in `index.html` inside the `h1`.

## Current Location

This project is now located at:

```text
D:\menu
```
