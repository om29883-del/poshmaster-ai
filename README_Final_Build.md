# Poshmaster site: Final Build

Open **index.html** to start. All six pages are linked to each other through the same top menu and footer. Each file works on its own (images, sound and fonts are built in).

| Menu item | File | Built from |
|---|---|---|
| Home | index.html | Home v6 |
| Employees | employees.html | Employee page v2 |
| IC Members | ic-members.html | IC page v2 |
| External Members | external-members.html | External Member Certification page v9 |
| Novera® | novera.html | New page |
| Pricing | pricing.html | New page |
| (menu settings) | site-menu.js | Change the menu order here |

## Change the menu order: site-menu.js
Open **site-menu.js** in Notepad. It lists the top menu and the Quick menu, one item per line, for example:

```
{"label": "Pricing", "link": "pricing.html"},
```

- **To change the order:** move a whole line up or down. Every line ends with a comma, so moving a line never breaks anything.
- **To rename an item:** change the text inside the quotes after "label".
- Save the file and refresh the browser.
- Keep site-menu.js in the same folder as the pages (and upload it with them to WordPress).
- If the file is ever missing, the pages still show the default menu.

*Why a .js file and not .json:* browsers block a page from reading a separate .json file when it is opened from your computer. site-menu.js holds the same JSON lines and works both offline and online.

## What is shared on every page
- **Top menu:** Home · Employees · IC Members · External Members · Novera® · Pricing. A gold underline marks the current page. Each page keeps its own two action buttons (Home: Enquire / Book a call; Employees: Get a quote / Book a call; IC and External Members: Enquire / Enroll now; Novera®: Enquire / See plans; Pricing: Enquire / Book a call).
- **One header size** (68 px, same logo size) on every page.
- **Shared footer:** Courses, Explore and Legal columns, the company address and the GST line.
- The logo always returns to Home.
- **One Quick menu ("Click me" tab) on every page,** with the same look and the same items: I train employees · I am on the Internal Committee · I am, or want to be, an External Member · Meet Novera® · See all prices, then the buttons **Book a 20-minute call** and **Enquire**.
  - The current page is marked "You are here".
  - **Enquire** opens the page's own enquiry form where there is one (Home, IC, External Members); otherwise it goes to Home's form.
  - **Book a 20-minute call** opens the call form on Home and Employees; elsewhere it goes to the Employees call form.
  - The IC page had no Quick menu before; it now has one.

## New pages
**Pricing:** every price in one place.
- Certifications with a Without / With AI coaching toggle: IC Guardian, External Member Certification, External Member + IC Combo, Combo Pro.
- Employee training bands (quoted).
- A Novera® band and an FAQ.
- "Enroll now" opens the course page's own pricing section, so payment links stay in one place (PM_CONFIG on each course page).

**Novera®:** the AI POSH Coach.
- What it does: doubt support, case guidance, a practice case after every portion.
- A live practice case taken from the External Member Certification, where Novera® replies to your choice.
- With versus without AI coaching.
- Where you get Novera®, plus an FAQ.
- **DUMMY:** the 45 to 60 second video of Novera® coaching a real practice case.

All text comes from Palani's package and the existing pages. Nothing new is claimed.

## Fixes made while combining
- IC page: Novera now carries ® everywhere (14 places). "Certificate valid 3 years" is removed from three places, as per the rules.
- IC and External Members: small grey and old-gold text darkened for readability (found by the Impeccable check).
- employees.html#book-call opens the call form directly (used by the Pricing and Novera® pages).

## Intros
Each course page still plays its intro once per visit. Links from the Pricing and Novera® pages that go straight to a course's pricing or enquiry form skip the intro (`?intro=0`).

## Before going live on WordPress
- Payment links, form endpoint, booking URL and WhatsApp number: fill PM_CONFIG on each course page.
- Privacy Policy and Terms links are placeholders (#privacy-policy, #terms).
