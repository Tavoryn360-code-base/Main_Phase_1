# Handoff notes for Tavoryn (not for publication)

## Received from client (14 Dec)
About page copy, contact emails (info360@ general, support@, billings@, career@ at culinex360.com), legal pages "Pending legal approval". All applied. Billing and careers addresses are not displayed.

## Scope confirmation required (do not publish as included until approved)
- Shift scheduling: About copy lists "shifts" as a planned capability; the brief lists only attendance and leave for Phase 1
- Emergency notifications and onboarding; onboarding, training and support appear on the About page as planned
- Customer Experience (digital menus, QR browsing and ordering): on the About page as a planned capability only, not on Features or in Phase 1
- Finance, billing and payroll, and AI and automation: Features page says "Planned for a future release"; confirm status and that no integrations or statutory compliance are claimed
- Multi-location management (Professional) and 20+ site control (Enterprise): chain management was deferred from Phase 1; Pricing presents these as longer-term tiers only

## To confirm before publishing
- The six Phase 1 areas on the Features page match the approved Phase 1 requirements register (labels are in lib/content.js)
- Pricing approved for public display, in USD; Pricing note wording approved
- Pilot duration, fees, support and participation terms (none are published)
- Should info360@ receive form enquiries? Lead storage and access, acknowledgement email, failure handling; sending domain verified in Resend
- Logo, colours, fonts
- Final Privacy Policy and Terms of Service text (pages currently say "Pending legal approval.")
- Hosting, analytics and cookie approach

## Brand assets received (15 Dec)
- Logo (hexagon mark and wordmark) used in the header and as the favicon; banner image shown under the hero text.
- The banner image is low resolution (about 600px wide) and was cropped from a screenshot; ask for a high-resolution or SVG/PNG original.
- The banner lists Finance & Billing, Payroll & Staff Management and 24/7 Support. The brief says not to present unconfirmed capabilities as included, so confirm the client is happy with that claim on the homepage.
- Hero follows the client's Nexora AI reference. Not copied because the brief rules them out: "Free Trial", "Sign In/Sign Up" and "No credit card required". CTAs are "Discuss a Pilot" and "Book a Demo".

## Update (15 Dec, later)
- Currency label changed from AUD to USD at the client's request. Amounts are unchanged ($299, $699, $1,499+). The original brief said AUD; confirm the client intends these as USD amounts and not converted ones.
- Kitchen display figure uses a client-supplied photo. It looks like a stock or third-party image (a screen with another product's interface). Confirm the licence and that it is acceptable as an illustrative image. The brief says stock photos are supporting visuals only, so the caption keeps "Illustrative image, not live software".
- POS and order view concept is rebuilt in HTML/CSS in the style of the client's dashboard reference (navy sidebar, light panels, donut, table layout, kitchen queue). The reference photo carries an "enitsolutionsae.com" watermark and shows AED, hotel and delivery features; none of that was copied. Confirm who owns that design and that its style may be reused.

## Rebrand to Tavoryn (16 Dec)
- Site name, logo, favicon and banner changed from Culinex360 to Tavoryn at the client's request. Plan names now read "Tavoryn Essential", "Tavoryn Professional" and "Tavoryn Enterprise".
- Not changed: the domain culinex360.com, the email addresses (info360@, support@ and so on at culinex360.com), and the repository and project name. Ask the client whether they are moving to a Tavoryn domain and mailboxes; if so, update the footer, Contact page, About page and `.env.example`.
- The Privacy Policy and Terms pages say "Pending legal approval"; the legal text must use the Tavoryn name when supplied.
- The banner still lists Finance & Billing, Payroll & Staff Management and 24/7 Support; same claims check as before.

## Improvement Plan v2 (17 Dec) - items for the client
- Currency: the plan states AUD, so the site is back to AUD (earlier it was changed to USD). Confirm AUD, and whether prices exclude GST; no GST wording is shown.
- Location allowances: the plan proposes 1 / 3 / 8 locations and $1,499 for Enterprise; the original brief says "20+ locations" and "$1,499+". Neither version of the allowances is published. Pricing stays as in the original brief until approved.
- Food safety: the plan says the full list is a recommendation, not a commitment, and to confirm estimates (AUD $15,000 budget, three-month build) before publishing it as Phase 1. The site shows it as "Proposed Phase 1" with a visible "not a commitment" note. The list is in lib/content.js (foodSafety.phase1); trim it to the approved items before launch.
- Package inclusions: the food safety table on the Pricing page and the "(proposed inclusion)" line on Essential are proposals. Remove them if not approved. Advanced AI monitoring shows "Future".
- Trust information is not published because only verified claims may be shown. Needed from the client: operating entity, business location, support arrangements, privacy approach, role-based access, backup and recovery details.
- Food safety wording: all text says "supports food safety processes" and never "ensures compliance". Standards 3.2.2 and 3.2.2A are not mentioned publicly. Have the workflow mapping reviewed by a qualified Australian food safety adviser.
- Not published: onboarding fees, hardware, payment-processing fees, additional-location charges, employee limits, any founding-customer offer.
- The dashboard, charts and POS view are illustrative with example data and labelled as design previews. Replace with real screenshots when approved. No testimonials are shown.
- Trademark and name clearance for "Tavoryn" is the client's responsibility.
- FAQ answers are drafted conservatively; the client should approve them.

## Update (20 Dec)
- Contact emails changed to tavoryn.biz: info@ (general and form enquiries), support@, admin@, career@, billings@. The list is in lib/content.js (`contacts`). Resend needs the tavoryn.biz domain verified before the form can send from info@tavoryn.biz.
- The domain is still culinex360.com in the sitemap and robots files (`SITE_URL` in lib/content.js). Change it when the site moves to a Tavoryn domain, and update the Vercel domain and DNS records too.
- Wireless temperature monitoring and the Payroll management module card were removed from the FAQ, roadmap and Features page at the client's request. "Payroll management" and the banner image's "Payroll & Staff Management" still appear on the Professional plan and the hero banner; confirm whether those should go too.
- FAQ "Can I manage more than one location?" now says it is part of the Phase 1 pilot while details are confirmed in writing (client's wording). The Features page, Pricing note, roadmap and the "What comes after" FAQ still list multi-location as future or not part of Phase 1. Align them once the client confirms what the pilot includes. The original brief says not to present multi-location as Phase 1-ready without explicit confirmation.

## Pricing update (20 Dec) from the client's Subscription Packages and Additional Location PDFs
- Plan cards now follow the Subscription Packages PDF: Essential $299, Professional $699, Enterprise $1,499+ per month, "Unlimited employees" on every plan, and "Food safety management" on every plan. Audience lines were updated ("Designed for small / growing / large...").
- Enterprise includes up to 8 locations; additional locations $149/month each plus a $149 one-time setup fee, with the example table (checked: each monthly total equals $1,499 + $149 per location above 8, annual is 12 times monthly, no annual discount).
- The additional-location PDF is marked "Proposed pricing structure for management review and approval". Confirm it is approved before the site goes public. Its line "All prices are in AUD, excluding GST and one-time fees" is shown under the examples only; confirm whether GST exclusion applies to the three plan prices too.
- Not published: the PDF's internal "Business Objective" section and its author and management-review details.
- The proposed food safety tier table (multi-site monitoring, compliance analytics, custom workflows, advanced AI monitoring) was removed because the new packages say food safety is standard in all plans and do not list those extras. The data is still in lib/content.js (`safetyMatrix`) if the client wants it back.
- Earlier plan v2 proposed 1 / 3 / 8 locations; the client's packages give no location limit for Professional, so none is shown.

## Update (20 Dec, later)
- All "Planned for a future release" labels now read "Planned for the initial Tavoryn release". Finance and accounting, AI and automation, and multi-location management are now shown as initial-release modules, and the FAQ roadmap has only Phase 1 and Phase 2 columns. This is the client's instruction, but the original brief says not to present these as initial-release without explicit confirmation, and earlier planning deferred multi-location for time and budget. Confirm the team can deliver them in Phase 1.
- Enterprise button now reads "Enquire about Enterprise". "cafés" is now "cafes" everywhere.
- Home banner replaced with the new image, background kept (public/brand-banner.jpg). It shows Finance, Payroll, Food Safety and Automation icons; same claims check as before.
