# Poshmaster: Go-Live Plan

Prepared 14 Dec 2026 for Om Jha. Folder: `Final Build`.

## 1. Why "Enroll now" did nothing (fixed)

The Enroll buttons pointed to empty placeholders such as `#payment-link-combo-ai`. A placeholder only changes the address bar, so the page did not react. The Pricing and Novera pages made it worse by sending people to a second page that had the same dead button.

What changed:
- Every Enroll button now reads one setting, `pay`, in `site-menu.js`.
- **Payment link filled in:** the button opens the payment page.
- **Payment link empty:** the button opens the enquiry form for that exact plan, with the plan name, message and course already filled in. No click is dead.
- Pricing and Novera Enroll buttons go straight to the plan; the "With / Without AI coaching" switch is respected.
- The Quick menu was not the problem. It has no Enroll button. It links pages and the two buttons "Book a 20-minute call" and "Enquire".

Tested: 26 checks pass (all Enroll buttons, payment-link path, form posting, menus, no page errors).

## 2. One settings file: `site-menu.js`

Open it in Notepad. The block `window.PM_SITE` holds everything you must fill in. Leave `""` for anything you do not have yet.

| Setting | What to paste | Example |
|---|---|---|
| `pay` (8 lines) | Payment-page link for each plan | Razorpay Payment Page link |
| `formEndpoint` | Address that receives every enquiry form | Google Apps Script web app link |
| `bookingUrl` | Calendar link for "Book a call" | Calendly or Zoho Bookings link |
| `whatsapp` | Number with country code, no plus or spaces | `919876543210` |
| `email`, `phone` | Contact details shown in the strip above the menu and in the footer | info@poshmaster.ai, +91-93448-20226 |
| `ga4` or `gtm` | Google Analytics ID or Tag Manager ID | `G-XXXXXXXXXX` |

The 8 plan names: `ic_basic`, `ic_ai`, `em_basic`, `em_ai`, `combo_basic`, `combo_ai`, `combopro_basic`, `combopro_ai`.

## 3. What is still missing before real customers use it

| # | Item | Why it matters | Who |
|---|---|---|---|
| 1 | **Form endpoint** | Today the form shows "Thank you" but the details go nowhere. Every lead is lost until this is set. | Om (I can write the Google Sheet script) |
| 2 | **Payment links** (8) | Customers cannot pay online | Boss / finance gives gateway; Om creates links |
| 3 | **Privacy Policy and Terms pages** | Footer links are placeholders. Payment gateways and the DPDP Act expect them. Add a Refund / Cancellation policy too. | Boss / legal |
| 4 | **Booking link and WhatsApp number** | "Book a call" and WhatsApp buttons | Om |
| 5 | **Google Analytics / Tag Manager** | The live site shows no tracking in the page text; you cannot measure ads without it | Om |
| 6 | **Real images in DUMMY slots** | IC page: 5 slots (facilitator, enrolment screen, course player, Novera chat, certificate). EM page: 1 slot (certificate). Novera page: coaching video slot. | Om / content team |
| 7 | **Pages the new build does not have** | Live site also has About Us, EM Directory, Join Us, Corporate, Blogs, Contact Us. Decide: keep them in WordPress and link them from the footer. | Boss decision |
| 8 | **Content conflicts with the live site** | Live pricing says "Full year access" on cards but "lifetime" in the FAQ. Live uses names "EM Guardian", "Compliance Pro", "Awareness Bundle", and shows no rupee prices. The new pages show prices and "one year access". Confirm which is correct. | Boss |
| 9 | **Real payment amount check** | New pages show IC and EM at Rs 6,999 / Rs 8,999, Combo Rs 11,999 / Rs 13,999, Combo Pro Rs 19,999 / Rs 24,999 plus GST. Confirm with boss. | Boss |

## 4. Approach to go live (recommended: staging first, then switch)

The live site is WordPress. Our pages are plain files, so they can sit beside WordPress without replacing it. Blogs, About Us and the rest keep working.

**Step 0. Ask yourself what the boss gave you.** Do not paste passwords in chat. Tell me only the type.
- *Hosting panel (cPanel, Plesk, GoDaddy)*: upload files, create subdomain. This is the route below.
- *WordPress admin login*: use it only for backups, Search Console verification and footer links.
- *Domain registrar login (GoDaddy, BigRock, etc.)*: needed only to create the subdomain's DNS record if the panel does not do it.

**Step 1. Back up everything (30 minutes).** In cPanel: Backup > Download a Full Backup, or use UpdraftPlus in WordPress. Keep the file safe. Never delete WordPress.

**Step 2. Create a staging site.** In cPanel > Domains (or Subdomains): create `new.poshmaster.ai` with its own folder. In File Manager, upload the Final Build as a ZIP into that folder and Extract. Open `https://new.poshmaster.ai`. On staging only, replace `robots.txt` with two lines (`User-agent: *` and `Disallow: /`) so Google does not list the test site. Do not copy that file to the live site.

**Step 3. Fill `site-menu.js` and test on staging.** Add the form endpoint, booking link, WhatsApp number, Analytics ID and payment links. Then test:
1. Submit each enquiry form; check the lead arrives.
2. Click all 8 Enroll buttons; a test payment goes through; check the thank-you page and the receipt email.
3. Open every page on a phone and a laptop.
4. Run the Quick menu and top menu on all six pages.

**Step 4. Go live (do it at a quiet hour, e.g. early morning).**
1. Upload the same files into the live site's `public_html` folder (not into `wp-content`).
2. Open the live `.htaccess` (cPanel File Manager > show hidden files). Paste the lines from `htaccess_SNIPPET.txt` at the very top. Save.
3. Open `https://www.poshmaster.ai` in a private window. Check the new Home, the menu, one Enroll button and one form.
4. If anything looks wrong, delete the new `.htaccess` lines and the six HTML files; WordPress comes back at once.

**Step 5. Tell Google (day 1).**
1. In Google Search Console add `https://www.poshmaster.ai` (Domain property) and verify.
2. Submit `https://www.poshmaster.ai/sitemap.xml`. The old WordPress sitemap (`sitemap_index.xml`) will keep listing blogs; both can stay.
3. Request indexing for the six pages.
4. Test sharing a page link in WhatsApp to see the preview image.

**Step 6. Watch for two weeks.** Check Search Console (errors, pages indexed), Analytics (visits, form and Enroll events), and the lead sheet every morning. Fix 404s from old URLs by adding lines to `.htaccess`.

## 5. Redirects (protect Google ranking)

We verified only `/pricing/` exists on the live site. The other old addresses below come from the original brief; check each in WordPress > Pages before using them. Anything that does not match gets a 404, so the list in `htaccess_SNIPPET.txt` must match the real old URLs.

| Old address (verify) | New page |
|---|---|
| /employee-posh-training/ | employees.html |
| /ic-member-certification/ | ic-members.html |
| /external-member-certification/ | external-members.html |
| /pricing/ | pricing.html |
| /novera/ | novera.html |

## 6. What the pages already carry for search

- Unique title and description on each page (lengths checked: titles 49 to 64 characters, descriptions 149 to 154).
- Canonical address, social preview (Open Graph and Twitter) with a 1200 x 630 image, favicon and phone icon.
- Structured data: Organization (Home), Course with prices (IC and EM pages).
- `robots.txt` and `sitemap.xml` (the six pages).
- One main heading (H1) per page (checked).

Note: the meta keywords tag is ignored by Google, so we did not add one. Ranking comes from the title, headings, page text, speed, and links from other sites. No tool can promise a first-page position.

See `SEO_Keywords.md` for the search phrases to use and the negative keyword list.

## 7. Files in this folder

index.html, employees.html, ic-members.html, external-members.html, novera.html, pricing.html, site-menu.js (all settings), robots.txt, sitemap.xml, favicon.png, favicon.ico, apple-touch-icon.png, og-image.png, logo.png, htaccess_SNIPPET.txt.
Upload all of them (except the .md and the .txt snippet) to the website folder.
