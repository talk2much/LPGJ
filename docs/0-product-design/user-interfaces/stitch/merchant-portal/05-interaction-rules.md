# 05 Interaction Rules: 商家工作台

## Search And Filter

- Search accepts order number, phone suffix and customer name.
- Status tabs should be visible above tables.
- Filters can collapse into a compact toolbar.
- Active filters show removable chips.
- Table sorting must be available for time, amount, conversion rate and ROI.

## Bulk Operations

- Photo grid supports multi-select.
- Batch actions appear only after selection.
- Batch delete, archive or retry actions require confirmation.
- Batch upload progress should not block photo selection.

## Upload And Split

- Drag-and-drop folder upload is the preferred desktop interaction.
- Photo cards appear immediately after local parsing.
- Upload progress is visible per photo.
- Master candidate selection uses a star button on each photo card.
- Sticky quota bar remains visible while scrolling the photo grid.
- Launch production button is disabled until upload and quota rules are satisfied.

## Drawers And Details

- Use right-side drawers for order detail preview, photo comparison, production history and strategy simulation.
- Drawers preserve the parent table or grid scroll position.
- Full-page navigation is reserved for complex editors such as package editor or campaign editor.

## Strategy Editors

- Tiered pricing editor combines table inputs and visual curve.
- Marketing campaign editor shows validity period, discount rule and preview.
- Strategy preview uses a small phone frame to show the user miniapp display.
- Saving strategy uses a sticky bottom save bar.

## Analytics Interaction

- Funnel layers reveal user count, conversion rate and loss reason on hover.
- Photo heat wall supports sort by stay time, favorite count and purchase conversion.
- Clicking a chart segment applies filters to the detail table.
- Insight panel actions deep-link to the relevant strategy editor.

## Financial Interaction

- Withdrawal requires amount input and account confirmation.
- Frozen amount explains why funds are unavailable.
- Ledger rows can open a detail drawer.

## Accessibility And Feedback

- All icon-only buttons need visible tooltips.
- Keyboard `Enter` triggers search or submit in focused forms.
- Keyboard `Esc` closes drawers and dialogs.
- Dangerous actions require explicit confirmation.
- Never hide failure behind generic messages; show what failed and how to retry.
