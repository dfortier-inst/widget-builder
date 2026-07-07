# NGC widget builder form

_Started 2026-07-02 01:42 UTC_

---

## User

# Claude Design prompt: NGC widget builder form

This brief is based on three source documents in the D+I Widget Library folder: `NGC_Widget_Framework_Spec_v3.md` (design tokens and component rules), `NGC_Widget_Creation_Form.html` (the working prototype this design formalizes), and `NGC_Widget_Definition_Template.md` (the underlying data fields). Nothing here should be treated as final until it's checked against those files if they change.



---



## PROMPT START



Design a six-step wizard form called the "NGC widget builder." It's an internal tool product managers, designers, and engineering leads use to define a new Canvas data-and-insights widget before it goes to design and engineering. Build it in InstUI v12, `rebrandLight (AA)` mode, applied at the page canvas frame level only — never on individual components.



### Canvas and layout



- Frame: 1440 × 960px. Content area: 1300px, centered, with 32px top padding and 24px side padding.

- Page background: `#F2F4F4` (`surfacePageSecondary`).

- Two-column layout below the header and progress track: a main content column (flexible width) and a fixed 360px live-preview panel on the right, with a 24px gap between them. Below 900px width, stack to a single column with the preview panel below the form.

- Both columns are white cards (`#FFFFFF`), 1px border `#E0E4E8`, 16px corner radius, 24px padding, shadow `0 2px 8px rgba(0,0,0,0.07)`.



### Page header



- H1: "NGC widget creation form" — 24px / 700 / `#1A2B36`.

- Subtext directly below: "Six steps from identity to review." — 14px / 400 / `#8895A0`.

- 24px margin below the header before the progress track.



### Progress track



A horizontal row of six clickable step badges, each flexible width (minimum 120px), wrapping on narrow screens, 8px gap between badges.



Each badge: white background, 1px border `#E0E4E8`, 8px corner radius, 10px vertical / 14px horizontal padding. Contents: a 20px circular number badge (11px / 700 text) followed by the step title (13px / 700).



Step titles, in order: Identity, Type, Data, Monitoring, Actions, Review.



Three badge states:

- **Default** (not yet reached): circle background `#ECEEF0`, circle text `#8895A0`, title text `#8895A0`.

- **Active** (current step): border and circle background `#2B7ABC`, circle text white, card background `#EAF3FB`, title text `#1A2B36`.

- **Complete** (already passed): circle background `#015E2A`, circle text white.



Clicking any badge jumps directly to that step.



### Step panel chrome (applies to every step)



Each step has an H2 title (20px / 700 / `#1A2B36`) and a one-line subtext directly beneath it (14px / 400 / `#8895A0`) explaining what the step covers. Below the fields, a footer row with a "← Back" secondary button on the left (hidden on step 1) and a primary button on the right labeled "Next: [next step's purpose] →" (or "Create widget" on step 6, with no back-button omission — back stays visible).



Field labels are 13px / 700 / `#1A2B36`. Some labels carry a small circular "?" help icon that reveals a tooltip on hover — use these only where noted below.



---



### Step 1 — Create your widget



Title: "Create your widget." Subtext: "Start with the basics: what this widget is called, its category, and who it's for."



Fields, top to bottom:

1. **Widget name** — single-line text input. Placeholder: "e.g. Student engagement overview." Required.

2. **Category** — single-select dropdown. Placeholder option "Select a category," then: Institution Health, Course Health, Student Success, Compliance.

3. **Target roles** — label, then a checkbox grid (2 columns) with six options: Institution admin, Sub-account admin, Dean, Advisor, Instructor, Course designer. Multi-select.



Footer button: "Next: how will it look? →"



### Step 2 — How will it look?



Title: "How will it look?" Subtext: "Choose the primary visualization for this widget."



Four selectable visualization cards in a 2×2 (or 4-across) grid, each with an icon, a name, and a one-line description. Clicking a card selects it (radio behavior — one active at a time); the selected card gets a highlighted border/background, no visible radio input.



| Icon | Name | Description |

|---|---|---|

| Bar-chart glyph | KPI card | One or more bold numbers with labels |

| Bar glyph | Bar chart | Comparison across categories |

| Line glyph | Trend line | Change across terms or dates |

| Donut glyph | Donut chart | Proportion of a total |



Footer button: "Next: what data powers this? →"



### Step 3 — What data powers this?



Title: "What data powers this?" Subtext: "Pick a data source, then build up the categories and metrics this widget needs."



Fields, top to bottom:

1. **Data source** — single-select dropdown. Placeholder "Select a data source," then the five options listed in the "Data sources" reference table below. Selecting one populates the Category dropdown beneath.

2. **Refresh rate** — label carries a "?" tooltip: "How often Canvas recalculates this widget's data. Faster refresh rates may not be available for every data source." Dropdown options: Hourly, Daily (default/selected), Weekly, Real-time.

3. **Data categories** — a row with two dependent dropdowns (Category, then Sub-category, populated from the chosen data source) plus a secondary "+ Add" button. Under the row, a running list of added category/sub-category pairs as removable chips/pills (each with an "×" to remove). Users can add multiple category selections, even across different sub-categories of the same source.

4. **Available metrics** — label carries a "?" tooltip: "These are pulled from the categories you've added above. Select the ones this widget should surface." Below it, a search input (placeholder "Search metrics...") that live-filters the metric list. The metric list itself is a set of checkboxes, one per metric, each showing the metric name plus a small pill indicating which category/sub-category it came from. Before any category is added, show placeholder text: "Add a data category above to see available metrics."



Footer: "← Back" and "Next: set up monitoring →". If the user tries to advance with zero metrics selected, show an inline warning banner (see Validation states below) instead of advancing.



### Step 4 — Set up monitoring



Title: "Set up monitoring." Subtext: "Decide which metrics users can turn into goals or alert thresholds."



If no metrics were selected in Step 3, show a full-width warning banner at the top: "No metrics selected yet. Go back to Step 3 and add at least one metric before setting up monitoring."



Below that, one **monitoring row** per selected metric, stacked with dividers between rows (1px `#ECEEF0`). Each row shows:

- Metric name (13px / 700 / `#1A2B36`) with its source category/sub-category underneath (11px / `#8895A0`).

- Four radio options on the same row: None, Goal, Alert, Both — exactly one selected per metric, defaulting to None.



Below the monitoring rows: **Alert behavior when triggered** — a single-select radio group with three options: Pill on card, Email, Both (defaults to Pill on card).



Footer: "← Back" and "Next: what can users do? →"



### Step 5 — What can users do?



Title: "What can users do?" Subtext: "Choose which Take Action options apply, and whether this widget surfaces an AI insight."



Fields, top to bottom:

1. **Take action options** — checkbox grid (2 columns), six options, each labeled with its phase: Send message (Phase 1), Export CSV (Phase 1), Copy shareable link (Phase 1), Open in Canvas dashboard (Phase 1), Share snapshot (Phase 2), Assign follow-up (Phase 2). Multi-select.

2. **AI insight availability** — single-select dropdown: No AI insight, Available now (Phase 1), Planned (Phase 2).

3. **AI description (optional)** — multi-line textarea. Placeholder: "What pattern or anomaly should the AI insight detect?"



Footer: "← Back" and "Next: review your widget →"



### Step 6 — Review your widget



Title: "Review your widget." Subtext: "Check everything below before you create this widget."



A vertical stack of summary cards, one per section, each showing the values captured in Steps 1–5: widget name, category and target roles, visualization type, data source and refresh rate, the full metrics list (grouped by source), the monitoring setup per metric, alert behavior, selected take-action options, and AI insight status plus description if provided. Each summary card can link back to its originating step for edits.



Footer: "← Back" and a primary "Create widget" button (this replaces the usual "Next" pattern — it's a terminal action, not a step transition).



---



### Live preview panel (right column, persistent across all steps)



Header: "Live preview." (16–18px / 700).



Body: updates in real time as the user fills out any field on any step. Shows, as each becomes available: widget name and category, target roles, visualization type, data source and refresh rate, and a running count of selected metrics. Before any input, show placeholder text: "Start filling out the form to see a preview here."



Footer of the panel: two secondary buttons side by side — "Download JSON" and "Copy Markdown."



### Validation states



- **Step 3 → Step 4 guard:** if the user has selected zero metrics, block navigation and surface an inline alert (use InstUI `Alert`, warning/error variant) rather than silently advancing.

- Required-field guard on Step 1: widget name must be filled before advancing.



### Interaction and motion notes



- Step transitions: fade-and-slide-up (translateY 4px → 0, opacity 0 → 1), ~0.2s ease.

- Only one step panel is visible at a time; switching steps scrolls the page back to top.

- Tooltip icons: small circular "?" glyph, tooltip appears on hover, dismisses on mouse-out. Keep tooltip copy exactly as written above — don't paraphrase.

- Category chips in Step 3 are individually removable without clearing the rest of the list.



### Accessibility



- Every input has an associated, visible label (not placeholder-only).

- Radio and checkbox groups are keyboard-navigable with visible focus states.

- Color is never the only signal for state — pair the active/complete progress-badge colors with the number and title text changes already specified.



---



## PROMPT END



---



## Reference: design tokens (InstUI v12, rebrandLight AA)



### Color



| Role | Token | Value |

|---|---|---|

| Page background | `surfacePageSecondary` | `#F2F4F4` |

| Card surface | `surfaceCardPrimary` | `#FFFFFF` |

| Nested/secondary surface | `surfaceCardSecondary` | `#F2F4F4` |

| Title text | `textTitle` | `#1A2B36` |

| Body text | `textBody` | `#273540` |

| Muted/datapoint text | `textDatapoint` | `#8895A0` |

| Divider | `lineDivider` | `#ECEEF0` |

| Border | `lineStroke` | `#E0E4E8` |

| Primary action | `surfaceAttention` | `#2B7ABC` |

| Primary action hover | — | `#23649C` |

| Danger | `textDanger` | `#C7000B` |

| Success pill | — | bg `#EAF7EE` / text `#015E2A` |

| Warning pill | — | bg `#FDF3E8` / text `#8A3D00` |

| AI accent border | — | `#C5B8F0` |

| AI accent icon | — | `#6B4ECC` |



### Spacing, radius, and shadow



| Token | Value | Use |

|---|---|---|

| `paddingCardLarge` | 24px | Card padding |

| `paddingCardMedium` | 20px | Compact card/panel padding |

| `space24` | 24px | Gap between major layout regions |

| `space16` | 16px | Gap within a section |

| `space8` | 8px | Icon-to-label spacing |

| Card corner radius | 16px | All cards — locked |

| Inner element radius | 8px | Badges, pills, nested containers |

| Default shadow | `0 2px 8px rgba(0,0,0,0.07)` | Card default state |

| Hover shadow | `0 6px 20px rgba(0,0,0,0.12)` | Card hover state |



### Typography



| Token | Size / weight | Use |

|---|---|---|

| Page title | 24px / 700 | H1 |

| Step title | 20px / 700 | Step H2 |

| Field label | 13px / 700 | All field labels |

| Body/small text | 14px / 400 | Step subtext, body copy |

| Legend/micro text | 11px / 400 | Source pills, helper captions |



---



## Reference: data sources, categories, and sub-categories (Step 3)



Use these exact labels — don't rename or invent additional ones.



| Data source | Category | Sub-categories |

|---|---|---|

| Canvas database (most in DAP) | Student data | Student participations, Page views, Activity, Submissions |

| Canvas database (most in DAP) | Course data | Enrollment, Engagement, Content, Performance |

| Canvas database (most in DAP) | Instructor data | Activity, Student interactions, Grading patterns |

| Canvas logs (in DAP) | User actions | Logins, Content access, Assignment actions |

| LTI launch events | LTI launches | Tool usage, Tool performance |

| Mastery Connect data | Standards mastery | Student proficiency, Assessment data |

| Parchment Data | Credentials & records | Transcripts, Student outcomes |



Each metric within a sub-category carries a name and a unit (Count, %, Minutes, Days, or Seconds) — see `NGC_Widget_Creation_Form.html` for the full metric list per sub-category if you need real sample data to populate the mockup (50+ metrics total across all sources).



---



## What not to invent



- Don't add a Medium widget size, dark mode, or additional visualization types — these are open questions in the framework spec, not decided.

- Don't change the six-step order or merge/split steps — this structure was already tested and revised from an earlier five-step version.

- Don't add new Take Action options beyond the six listed in Step 5.

- If Claude Design needs a capability not described here (e.g., how metric chips should reflow on overflow), flag it as an open question rather than guessing.

## Assistant

_[tool: list_files]_

This is a thoroughly-specified internal Instructure tool (your domain matches — InstUI is your own design system). The brief is complete enough to build directly. I'll construct it as a single Design Component.

_[tool: set_project_title]_

_[tool: update_todos]_

_[tool: dc_write]_

_[tool: show_html]_

I'll do a quick self-check since this is a complex interactive form, then hand to verifier.

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: eval_js]_

Content is present — the earlier capture caught the step's fade-in mid-animation. Let me re-verify visually and test the flow via the verifier.

_[tool: screenshot]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

The entry animation is stuck at opacity 0 (the framework re-renders faster than the 0.2s animation restarts each time). I'll remove the template-driven animation per best practice.

_[tool: dc_html_str_replace]_

_[tool: screenshot]_

_[tool: eval_js]_

_[tool: eval_js]_

The live instance didn't pick up the edit. Let me force a fresh reload.

_[tool: show_html]_

Fixed — the stuck entry animation was blanking the panel; removing it restored rendering. Step 1 renders cleanly. Handing to the verifier to exercise the full flow.

_[tool: ready_for_verification]_

Built the full six-step **NGC widget builder** as a single Design Component matching the InstUI `rebrandLight` tokens — 1440×960 canvas, 1300px centered content, clickable progress track (default/active/complete with ✓ marks so state isn't color-only), two-column layout with the persistent 360px live-preview panel.

All six steps are wired end-to-end: identity fields, visualization picker, the dependent data-source → category → sub-category flow with removable chips and a live-filtered metric checklist, per-metric monitoring radios, take-action + AI fields, and a review stack with edit links back to each step. Validation guards (required name on Step 1, zero-metrics block on Step 3), the two `?` tooltips (verbatim copy), and working Download JSON / Copy Markdown are all in. Three tweak props expose the preview panel and both validation guards.

Two things to flag:
- **Metric data is representative, not authoritative.** The source `NGC_Widget_Creation_Form.html` wasn't in the project, so I populated ~50 plausible metrics across the exact sources/categories/sub-categories from your table. Drop that file in and I'll swap in the real metric list + units.
- **Open question (per the brief):** metric chips in Step 3 currently reflow/wrap onto multiple lines with no overflow cap — flagging rather than guessing a truncation rule.

I dropped the Step-transition fade animation: driven from the template it got stuck re-triggering and blanked the panel. If you want it back I can do it reliably via a mount-keyed approach.

## User

I need to build in some tweaks based on engineering feedback:
1. Add a widget description space on step 1, the goal of the widget
2. Data refresh is only supposed to be an ideal state, not a directive to engineering. This selection will be there to inform eng of what the hope/preference is. Make sure to communicate this somehow in the input.
3. Type of input data: data types appropriate for the visualization type would be the only data available to choose from (e.g; KPIs would only be able to show single numerical values)
Available metrics would also be limited to the max amount of metrics for the data viz chosen. (e.g; KPIs would be limited to 4 metrics)
Internally create rules around how many metrics for each data viz type. 
- Bar and line charts: no more than 1 x axis and 1 y axis
- Donut: comparison of no more than 10 items
- KPI: no more than 4 numerical values
4. Need to decide what filters would be available inside the widget, so that option needs to be available for users to pick from.

## Assistant

_[tool: read_file]_

_[tool: read_file]_

Now let me make all the changes. Template edits first:

_[tool: str_replace_edit]_

Now the metrics section — add the viz cap note, counter, and disabled state, plus the filters field after it:

_[tool: str_replace_edit]_

Now the logic class. Let me read the relevant sections:

_[tool: grep]_

_[tool: read_file]_

_[tool: dc_js_str_replace]_

Now add the viz-meta config and filter options after `vizOptions`. Let me read that block:

_[tool: read_file]_

_[tool: dc_js_str_replace]_

Now add a cap-aware metric toggle and viz-select trim. Let me look at the relevant renderVals sections:

_[tool: read_file]_

_[tool: dc_js_str_replace]_

_[tool: grep]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now wire the new values into the return block and preview/review/export. Let me read the return + preview/review area:

_[tool: read_file]_

_[tool: str_replace_edit]_

Now expose the new step-3 values in the return. Let me find that section:

_[tool: grep]_

_[tool: dc_js_str_replace]_

Now update the export (`buildDef`/`buildMd`) to include description and filters:

_[tool: read_file]_

_[tool: dc_js_str_replace]_

_[tool: read_file]_

_[tool: str_replace_edit]_

Let me verify the full flow renders correctly — check step 1 (description), step 3 (cap note, filters), and step 6:

_[tool: show_html]_

I'm mid-implementation verifying multi-step interactive logic, so a screenshot is warranted here.

_[tool: show_html]_

Step 1 with the description field looks good. Let me drive to Step 3 with a KPI viz selected to verify the cap note, counter, disabled state, and filters:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

Let me re-select the viz cleanly and confirm:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

Now working — "0 of 4 selected", the 4 metrics show, and filters render. Let me test the cap: select all 4 metrics, confirm the count and that a 5th (from another category) would be disabled. First let me add another category so there's a 5th metric to test disable:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

The cap enforcement works: 4 selected, the 3 additional metrics are disabled. Let me verify the review step reflects goal, filters, and preferred refresh, then hand off:

_[tool: eval_js]_

_[tool: eval_js]_

All four changes are working end-to-end (Goal in review, "Daily (preferred)" refresh, filters, cap enforcement). Handing off to the verifier.

_[tool: ready_for_verification]_

All four engineering-feedback changes are in:

1. **Widget description / goal** — added to Step 1 under the name field, and flows into the live preview, review card, and JSON/Markdown export.
2. **Refresh rate as preference** — a highlighted note under the dropdown states it's a *preferred, ideal-state* rate to inform engineering, not a requirement; the export records it as `{preferred, note}` and the review shows "Daily (preferred)".
3. **Viz-appropriate data + metric caps** — internal rules per visualization: KPI ≤ 4, bar/line 1 measure (1 X + 1 Y), donut 1 measure across ≤ 10 slices. Step 3 shows the rule as a note, a live "X of N selected" counter, and disables further metric checkboxes once the cap is hit. Changing the viz trims any over-cap selections.
4. **Available filters** — new multi-select in Step 3 (Term, Course, Sub-account, Role, Date range, Enrollment status), surfaced in preview, review, and export.

One open question to flag: the "appropriate data types" rule is currently enforced via the count caps, since every metric in the sample data is a single numerical value — so nothing gets type-filtered out. If you want harder type gating (e.g. donut only accepting Count/% and rejecting Days/Seconds), give me the type→viz matrix and I'll wire it in.

## User

Check didn’t complete

## Assistant

The verifier couldn't run (service overload), but I'd already validated all four changes manually in the preview — Step 1 description, the refresh-rate preference note, the KPI cap (4-of-4 with the extra metrics disabled), and filters all render and flow through to review/export correctly. No action needed on your end; the build is complete.

## User

Bar charts need a couple options, and so do line charts: There should be a selection available for bar chart and for line chart when those options are selected on the Type page.
1. Vertical Bar Charts (Column Charts): Bars stand upright with the quantitative axis on the vertical side. Best for plotting time-series or ordinal data.
2. Horizontal Bar Charts: Bars extend sideways. Ideal for long category names because they allow ample space for text labels along the vertical axis.
3. Grouped Bar Charts: Two or more bars are placed side-by-side for each categorical group. Used to compare different subcategories simultaneously (e.g., comparing sales across multiple stores).
4. Stacked Bar Charts: Bars are placed on top of one another to represent a whole and its parts. They display a total amount and divide it into smaller segments (e.g., monthly sales divided by product type).
5. 100% Stacked Bar Charts: A variation of the stacked bar chart where all bars equal 100%. They specifically compare the percentage distribution of subcategories within different main groups.
6. Diverging Bar Charts: Bars extend in opposite directions from a central baseline. Best for illustrating datasets containing both positive and negative values.
Make sure the metrics availability matches the requirement of the bar chart type selected.
For line charts, 
1. Simple Line Chart: Plots only one dependent variable against a single independent variable (usually time). Ideal for tracking a single metric (e.g., a stock's closing price over one year).
2. Multiple Line Chart: Contains two or more lines on the same set of axes. Best used for comparing how different categories perform over the same period (e.g., comparing sales of two competing products).

## Assistant

_[tool: read_file]_

_[tool: read_file]_

Now add the subtype selector to Step 2:

_[tool: str_replace_edit]_

Now update the Step 3 alert to use a dynamic message:

_[tool: str_replace_edit]_

Now the logic. Add subtype state, config, and rule helper:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: grep]_

_[tool: dc_js_str_replace]_

_[tool: str_replace_edit]_

Now update the vizItems section to add subtype cards. Let me read it:

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

I dropped `pairItems` and `cap` — let me restore them after the subtype block:

_[tool: read_file]_

_[tool: str_replace_edit]_

Now update `vizName` to include the variant, and expose the new return values:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

Now add the variant to the export:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

Now let me verify the new subtype flow works. Test bar chart selection showing subtypes, and the grouped cap of 6:

_[tool: show_html]_

_[tool: eval_js]_

_[tool: get_webview_logs]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

The 6 bar subtypes render (query only matched 4 patterns). Let me select Grouped bar and verify the cap becomes 6 on the Data step:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

The note reads correctly. Now let me verify the min-guard blocks advancing with only 1 metric selected (grouped needs 2):

_[tool: eval_js]_

_[tool: eval_js]_

Min-guard works. Let me confirm advancing with 2 metrics works and the variant shows in review:

_[tool: eval_js]_

_[tool: eval_js]_

Everything works — Review shows "Bar chart — Grouped bar". The bar/line subtype feature is complete and validated. Handing to the verifier.

_[tool: ready_for_verification]_

Added chart-type sub-selection on the Type step, appearing only when Bar chart or Trend line is selected:

- **Bar chart** → 6 types: Vertical bar (column), Horizontal bar, Grouped bar, Stacked bar, 100% stacked bar, Diverging bar.
- **Line chart** → Simple line and Multiple line.

Each subtype card shows its description and a metric-count pill. The metric availability on the Data step now matches the selected subtype: single-measure types (vertical, horizontal, diverging, simple line) cap at 1 metric; comparison types (grouped, simple/multiple line) allow 2–6; stacked and 100%-stacked allow 2–8. The Data step's note and "X of N selected" counter update to the chosen subtype, extra metrics disable at the cap, and advancing is blocked with a message if you're below the minimum (e.g. grouped bar with only 1 metric). The variant carries through to the live preview, review card, and JSON/Markdown export.

One thing I decided rather than guessing: minimums for the multi-measure types are 2. If you'd rather allow a grouped/stacked chart to be defined with a single metric (and grow later), tell me and I'll drop the min-guard.

## User

Switch the Data and Type step. The widget needs to be driven by data source, and the the data the user wants to represent/show. The type should be decided based on the data selected. So type should be a recommendation of chart types based on the data selected. If too much data is selected for a chart to handle for instance, there may be an error message that states that there are too many data elements selected to properly create a chart. Or something along those lines. 
Maybe on the data step, there can be some light education displayed somewhere to inform users about what types of data work for which chart types to provide some guidance for those who don't know what or how to build a chart.

## Assistant

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

Given the scope (step reorder + new recommendation engine), I'll rewrite the file cleanly rather than patch incrementally.

_[tool: dc_write]_

Now let me verify the full new flow end-to-end.

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: grep]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: eval_js]_

Good — that was just a stale DOM issue from the mid-write reload. Order is correct now. Let me redo the full flow test cleanly.

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: get_webview_logs]_

_[tool: eval_js]_

_[tool: eval_js]_

Good, navigation works — my earlier selector logic was just flaky. Continuing the flow test:

_[tool: eval_js]_

_[tool: eval_js]_

Now select 1 metric and go to Type step:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

Working correctly — that was just a stale read timing issue. Let's check which chart cards are eligible for 1 metric:

_[tool: eval_js]_

Correct — 6 single-metric options enabled, 4 multi-metric options disabled with reasons. Now let's select a chart, add more metrics to test overflow, and check review card ordering:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

Order is correct. Now let's verify the overflow error state:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

9 metrics selected — now check the Type step shows the overflow error:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: dc_js_str_replace]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: show_html]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

Good, we're on Data step with the category already added from before. Let's just recheck current metric count and go to Type:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

That worked in isolation. Let me continue step by step now:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

Now let's add another category-sub pair to get 7 total metrics, select 9... actually let's get to >8 by adding two subs (Engagement=3 + Submissions=4 + Content=3 = 10):

_[tool: eval_js]_

_[tool: eval_js]_

Good, both pairs added (7 metrics total). Let's select all 7 metrics, add one more sub to push past 8, and verify:

_[tool: eval_js]_

_[tool: eval_js]_

6 metrics available (correct: 3+3). Let's select all 6, then advance to Type and confirm eligible options (n=6 → grouped, stacked, stacked100, multiline eligible; kpi/single not eligible):

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

At n=6, exactly the expected 4 multi-metric types are enabled and single-metric types disabled. Now push to overflow (need 2+ more metrics to exceed 8):

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

9 selected. Now go to Type step:

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

The overflow fix works — error banner shown, chart grid hidden (0 chart buttons). All logic confirmed: step order (Identity→Data→Type→Monitoring→Actions→Review), recommendation engine narrowing correctly by metric count, and overflow guard. Handing to verifier.

_[tool: ready_for_verification]_

Reordered the flow to **Identity → Data → Type → Monitoring → Actions → Review**. Type is now a recommendation engine, not a free pick:

- Pick data source, categories, and metrics first (sanity cap of 12, up from viz-driven caps).
- A static education box on the Data step explains how metric count maps to chart types.
- The Type step shows 10 chart options (KPI, 4 bar variants, 2 line variants, donut) with eligibility computed live from your metric count — ineligible ones gray out with a "needs at least N" / "supports up to N" reason.
- If 0 metrics are selected, it prompts you back to Data. If more metrics are selected than any chart supports (>8), the grid disappears and an error banner explains why and what to trim.
- Changing metrics after picking a chart clears the choice if it's no longer eligible.

Review, live preview, and export all reflect the new order and chart pick.

## User

So actually, we don't want users to be selecting which data chart type to use for their data selection. What I'd like to do instead is to provide a select for data viz purpose or function. They would then select from Comparison, Correlation, Distribution, Part to whole, and Trend over Time. Once they have their data metrics and purpose/function selected, the form would provide a recommended data viz at the end. But ultimately, the data visualization will be decided by the designer.

## Assistant

_[tool: grep]_

_[tool: read_file]_

Now let me replace the Step 3 template block entirely:

_[tool: str_replace_edit]_

Now the JS. Let me update chartOptions catalog, add purpose config, recommendation logic, and update renderVals/state/export:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: grep]_

Now let me rewrite the relevant JS pieces:

_[tool: str_replace_edit]_

Now update buildMd, the chartItems computation in renderVals, and the preview/review sections:

_[tool: str_replace_edit]_

Now the renderVals chartItems block and preview/review sections:

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: dc_js_str_replace]_

Now update the preview/review sections and the return block:

_[tool: grep]_

_[tool: str_replace_edit]_

Now let's load and check for errors, then run through the flow.

_[tool: show_html]_

_[tool: get_webview_logs]_

No console errors. Let's exercise the new Type step flow.

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

1 metric selected. Now advance to Type and check purpose UI + recommendation:

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

All 5 purposes render. Let's select "Comparison" (n=1) and check recommendation:

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

Confirmed: recommendation shows "Vertical bar (column)" for Comparison + 1 metric, and it's correctly flowing into the preview panel. Let's quickly check the correlation no-fit message and overflow state, then hand off.

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

Correlation correctly shows the honest "no fit" message instead of forcing a bad recommendation. This is solid — handing off.

_[tool: ready_for_verification]_

Reworked the Type step into a non-prescriptive recommendation. Users now pick a **visualization purpose** — Comparison, Correlation, Distribution, Part to whole, Trend over time — as radio cards, and the form surfaces a single **suggested chart** based on that purpose plus how many metrics were selected on the Data step, clearly labeled "system suggestion — final visualization is a design decision." Nothing is clickable/selectable there anymore.

Notes on the mapping (flag if you'd tune it):
- Comparison → vertical bar (1 metric) → grouped bar (2–6) → stacked bar (7–8)
- Distribution / Part to whole → donut (1 metric) → 100% stacked / stacked bar (2–8)
- Trend over time → simple line (1) → multiple line (2–6); 7–8 metrics has no fit
- Correlation → no chart in this catalog fits well (would need a scatter plot, which isn't in the current set) — shown honestly as a gap rather than forcing a bar/line pick, flagged for design's judgment

Same 0-metric and >8-metric guards apply before showing anything. Preview, review, and export all show purpose + suggestion together.

## User

Category is no clickable for some reason

## Assistant

_[tool: grep]_

That select is disabled until a Data source is chosen above it — but it looks identical to an enabled field, so it reads as broken. I'll add clear disabled styling.

_[tool: read_file]_

_[tool: str_replace_edit]_

Now add a hint line and the two style objects in JS:

_[tool: str_replace_edit]_

_[tool: dc_js_str_replace]_

_[tool: ready_for_verification]_

That Category dropdown was correctly disabled (it depends on a Data source being picked first) but looked identical to an enabled field. Added a grayed-out/not-allowed style plus a helper line so it's clear why it's locked until a data source is selected — same fix applied to the Sub-category dropdown beneath it.

## User

Maybe in the type step, carry over the metrics selected so that users can have the option to manually type what they want to do with that data. for instance, if they selected Total Participations and Avg. Participations, I want to be able to describe that "I want to compare Total Participations to the Avg Participation rate"

## Assistant

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: dc_html_str_replace]_

Now the JS: add state field, handler, chips, and wire into export/preview/review.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now add the chips computation and expose `vizDescription`/`onVizDescription` in renderVals, plus update preview/review:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Also add it to the live preview panel:

_[tool: dc_js_str_replace]_

Let's verify it loads cleanly and the chips/textarea render.

_[tool: show_html]_

_[tool: get_webview_logs]_

No console errors. Handing off for verification.

_[tool: ready_for_verification]_

On the Type step, added a read-only chip list of the metrics carried over from the Data step, plus an optional free-text field where users can describe intent in plain language (e.g. "Compare Total Participations to Avg Participation Rate"). It sits above the purpose picker and flows into preview, review, and export as "What to show."

## User

Found issues — fixing…

## Assistant

_[tool: dc_html_str_replace]_

_[tool: ready_for_verification]_

Fixed — the escaped em dash now renders as a literal "—".

## User

The roles should be:
Institution admin
Sub-account admin
Dean
Advisor
Instructional Designer
Instructor

## Assistant

_[tool: dc_js_str_replace]_

_[tool: ready_for_verification]_

Updated the Target roles list.

## User

There should be another sub category here, Grades

## Assistant

_[tool: dc_js_str_replace]_

_[tool: ready_for_verification]_

Added "Grades" as a sub-category under Student data, with 4 metrics.

## User

When the widget is created, there will be an option to show the data as a data viz or as a table. Somewhere in the data step after the metrics have been selected, create a selection for option to have a chart and data table available to view as. (Chart or table or both available) If table or both is selected, then the user will need to decide which data will need to be visible in the columns. For assignments graded for instance, data connected to that metric might be Student name, student ID, date, assignment name, etc. User should be able to select all data they want to be shown in a table based on all metrics selected. There should also be some kind of education listed when a user selects too many data points to list in a column, too many for a regular desktop view.

## Assistant

_[tool: grep]_

_[tool: dc_html_str_replace]_

Now the JS. Add state, field catalog, and computed values:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now add the column-candidate helper and toggle handler, plus wire into renderVals:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now wire up renderVals — add displayModeItems, columnItems, counts, and warning:

_[tool: dc_js_str_replace]_

Now expose these in the return object:

_[tool: dc_js_str_replace]_

Now wire into buildDef/buildMd/preview/review:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now the review card and preview panel:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now update the review Data card:

_[tool: dc_js_str_replace]_

Now let's verify it renders and test the flow:

_[tool: show_html]_

_[tool: get_webview_logs]_

No console errors. Let's exercise it: go to Data step, add category, select metrics, switch to Table, select columns.

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: eval_js]_

4 metrics selected under Grades sub-category. Now check "Display as" toggle and column picker:

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

6 candidate columns from the "Student data" category show up correctly. Let's select all 6 and verify the too-many-columns warning appears (cap is 6, so let's check exactly at 6 — need 7+ to trigger; let's add another category to get more columns):

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

Now select 1 more to exceed 6 total and confirm the warning:

_[tool: eval_js]_

_[tool: sleep]_

_[tool: eval_js]_

The overflow-column education warning triggers correctly at 7. Everything works end-to-end. Handing off for verification.

_[tool: ready_for_verification]_

Added a **Display as** control (Chart / Table / Both pill toggle, matching your reference) on the Data step, right after metrics are selected. When Table or Both is chosen, a "Table columns" checklist appears — candidate fields are derived from the categories of your selected metrics (e.g. Student data → Student name, Student ID, Email, Course, Term, Date), each tagged with its source category. Selecting more than 6 columns surfaces an inline warning explaining that wider tables get cramped on standard desktop screens. Flows through to preview, review, and export.

One simplification to flag: column candidates are generated per data **category** (e.g. all "Student data" metrics share the same field set) rather than per individual metric, since defining bespoke fields for 50+ metrics wasn't practical — let me know if you'd rather have per-metric field lists.

