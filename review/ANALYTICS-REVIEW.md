# Analytics review sheet

Prepared 7 December 2026. Use it two weeks after the site goes live.

Tool: self-hosted Umami. Open the Fleet OPS website, then the **Events** tab. Set the date range to the last 14 days.

## 1. Main numbers

Fill these in first.

| Number | Where in Umami | Value |
|---|---|---|
| Visitors | Overview | |
| WhatsApp clicks (`demo_whatsapp`) | Events | |
| Demo opens (`demo_open`) | Events | |
| Email + phone clicks (`contact_email` + `contact_phone`) | Events | |
| Contact rate = (WhatsApp + email + phone) ÷ visitors | Work it out | |

## 2. All events

"Source" tells you which button or link was clicked.

### Contact (most important)

| Event | Fires when | Data | Question it answers |
|---|---|---|---|
| `demo_whatsapp` | Any "Book a demo on WhatsApp" click | source: hero, navbar, navbar_mobile, mobile_bar, pricing, final_cta, footer | Which button brings the most leads? |
| `contact_email` | Email link click | source: final_cta, footer, privacy, terms | Do people prefer email? |
| `contact_phone` | Phone link click | source: footer, privacy, terms | Do people call? |
| `question_whatsapp` | "Ask a question" link in the FAQ | source: faq | Do FAQ readers still have questions? |
| `open_app` | App link in the footer | source: footer | Do visitors look for the app login? |

### Home page

| Event | Fires when | Data | Question it answers |
|---|---|---|---|
| `section_view` | A section reaches the middle of the screen, once per visit | section: matrix, trip_sheet, money, roles, features, why, owners, pricing, faq, final_cta | How far down do people read? |
| `nav_click` | Menu or footer link to a section | target, source: navbar, navbar_mobile, footer | What do people jump to? |
| `faq_open` | A FAQ question is opened | question | Which doubts come up most? |
| `trip_sheet_view` | The 3D trip sheet comes into view | none | Do people reach it? |
| `trip_sheet_interact` | Someone drags or clicks the 3D trip sheet | none | Do people play with it? |
| `demo_open` | A link to the demo page | source: hero, money, trip_sheet_fallback | Which part sends people to the demo? |

### Demo page

| Event | Fires when | Data | Question it answers |
|---|---|---|---|
| `section_view` | A demo comes into view | section: demo_matrix, demo_dispatch, demo_save, demo_profit | How many demos do people reach? |
| `demo_paper_open` | A paper is opened in Demo 1 | doc | Which papers interest owners? |
| `demo_dispatch_save` | A trip is dispatched in Demo 2 | guarded, role | Do people try the paper hold? |
| `demo_hold_release` | Owner approves a held trip in Demo 2 | days | Do people find the approval step? |
| `demo_trip_saved` | A trip is saved in Demo 3 | kind | Do people finish the one-save demo? |
| `demo_profit_change` | Diesel slider moved in Demo 4 (first time only) | none | Do people try the diesel check? |
| `demo_profit_role` | Owner or in-charge view picked in Demo 4 | role | Do people check what staff can see? |
| `demo_back` | Link back to the home page | source: header, footer | Do people go back to the home page after the demo? |

## 3. Questions to answer

- [ ] **Best button.** Which `demo_whatsapp` source has the most clicks? Which has almost none?
- [ ] **Phone vs desktop.** Compare `navbar_mobile` + `mobile_bar` with `navbar` + `hero`.
- [ ] **Drop-off.** Rank the `section_view` sections by count. Where does the count fall the most?
- [ ] **Pricing.** How many visitors see `pricing`? How many click `pricing` WhatsApp?
- [ ] **Demo.** Of the people who open the demo, how many reach `demo_profit`?
- [ ] **Demo leads.** Does `demo_back` happen before `demo_whatsapp` in the same visit? Use the Sessions view if your Umami version has it.
- [ ] **FAQ.** Which 3 FAQ questions open most? Move their answers higher on the page.
- [ ] **3D trip sheet.** If `trip_sheet_interact` is under 5% of `trip_sheet_view`, the 3D sheet is not pulling its weight. Think about a lighter picture.

## 4. Keep or drop

Rules of thumb. Check them against real numbers.

- **Keep** every contact event. They measure leads.
- **Drop** an event if it fired fewer than 5 times in 14 days and no decision depends on it.
- **Drop** `nav_click` if a few targets get almost all clicks. `section_view` already shows what people reach.
- **Drop** `trip_sheet_view` if it is almost the same as `section_view` for `trip_sheet`.
- **Add** an event only when a decision depends on it.

To drop an event, remove its `data-umami-event` attribute or `track(...)` call. Search the `src/` folder for the event name.

## 5. Things that skew the numbers

- **Ad blockers.** On 7 December 2026, none of the main block lists blocked our Umami. Some privacy browsers or strict settings may still stop it, so real numbers can be a little higher. To recheck, run `npm install --no-save @ghostery/adblocker && npm run check:adblock`.
- **Your own visits.** On each of your browsers, open fleetops.in, open the browser console and run `localStorage.setItem('umami.disabled', 1)`. Umami then skips that browser.
- **Bots.** Look for strange spikes from one country or one page.
- **Local testing.** The script only counts visits on fleetops.in and www.fleetops.in. Preview and local test visits are not counted.

## 6. Results (fill in)

Date checked:

Top 3 findings:

1.
2.
3.

Changes to make:

-
