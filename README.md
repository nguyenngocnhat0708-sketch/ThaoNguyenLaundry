# ThaoNguyenLaundry

## HTML/CSS conventions

- Keep all screens in `pages/` with their `Sxx` identifier and the `.html` extension.
- Load stylesheets in this order: `design-system.css`, the screen stylesheet, then `components.css`.
- Keep shared visual tokens in `css/design-system.css`; screen styles should reference `--ds-*` tokens instead of repeating shared color, font, radius, or spacing values.
- Put shared component presentation in `css/components.css` and screen-specific layout in the screen stylesheet. Use BEM-style kebab-case for new component classes; preserve existing DOM hooks until their JavaScript contracts are agreed.
- Screens S11 and S12 use the same stylesheet, `css/S11_S12_DonHang.css`.

## Local frontend demo

- The existing screens use `js/app.js` and browser `localStorage` for mock accounts, session state, and demo records. No backend or API is used.
- Demo accounts: `staff.demo` / `Demo1234` and `owner.demo` / `Demo1234`.
- Demo data is initialized from the screen examples the first time the app opens in a browser origin. Clearing that origin's site data resets the demo.
- Tra cứu tình trạng ban đầu is available to both demo roles. It lists recorded item conditions from localStorage, searches by order or item code, and opens a read-only detail view.
- Evidence images are kept in `localStorage`, limited to 3 images per record, 300 KB per image, and 2 MB total. Storage failures are reported in the UI.
- Role-restricted complaint verification and processing are owner-only. Customer management, staff management, reports, complaint creation, the customer-facing confirmation page, and UC21 approve/cancel actions are deferred because their screens or behavior are outside the agreed phase. The S07 “Cần xử lý” tab is a read-only list of “Không xác nhận” orders.