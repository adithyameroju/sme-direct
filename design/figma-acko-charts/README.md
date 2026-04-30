# ACKO Enterprise Design System — Area chart cards (Figma MCP exports)

These files are **reference exports** from the Figma MCP tool `get_design_context` (React + Tailwind). They mirror the **light** theme `_Chart / Card` frames in the **Area Charts** section of the ACKO Enterprise Design System file.

## Source

- **Figma file:** [ACKO Enterprise Design System v1.0.0](https://www.figma.com/design/zgzPlhKxDXc3E9OmfxmF9y/ACKO-Enterprise-Design-System-v1.0.0?node-id=17085-178736)
- **File key:** `zgzPlhKxDXc3E9OmfxmF9y`
- **Parent frame (playground):** `17085:178736` (URL `node-id=17085-178736`)

## Light theme — `_Chart / Card` node map


| Variant                       | Figma node id  | Export file                          |
| ----------------------------- | -------------- | ------------------------------------ |
| Area Chart (basic)            | `17085:178971` | `AreaChartBasic.figma.tsx`           |
| Area Chart — Linear           | `17085:178988` | `AreaChartLinear.figma.tsx`          |
| Area Chart — Step             | `17085:179005` | `AreaChartStep.figma.tsx`            |
| Area Chart — Stacked          | `17085:179022` | `AreaChartStacked.figma.tsx`         |
| Area Chart — Stacked Expanded | `17085:179039` | `AreaChartStackedExpanded.figma.tsx` |
| Area Chart — Legend           | `17085:179056` | `AreaChartLegend.figma.tsx`          |
| Area Chart — Icons            | `17085:179073` | `AreaChartIcons.figma.tsx`           |
| Area Chart — Gradient         | `17085:179090` | `AreaChartGradient.figma.tsx`        |
| Area Chart — Axes             | `17085:179107` | `AreaChartAxes.figma.tsx`            |


Dark-theme duplicates live under the dark **Area Charts** grid in the same file (see sparse tree in `section-sparse-metadata-from-mcp.txt`). Re-run MCP with the corresponding dark card node ids when you need them.

## Regenerating

In Cursor, with the **user-figma** MCP connected:

```text
get_design_context
fileKey: zgzPlhKxDXc3E9OmfxmF9y
nodeId: 17085:178971
clientLanguages: typescript
clientFrameworks: react
excludeScreenshot: true
```

Pipe the result through `strip-figma-mcp-footer.mjs` if you want to drop the trailing conversion instructions:

```bash
node design/figma-acko-charts/strip-figma-mcp-footer.mjs < raw-response.txt > AreaChartBasic.figma.tsx
```

## Assets

Raster and vector slices use `https://www.figma.com/api/mcp/asset/...` URLs. Figma documents that these URLs typically work for **about seven days**; for production, download assets or replace chart slices with **Recharts** (or similar) in app code.

## Notes

- Each file’s default export is named `ChartCard` in the MCP output; keep one variant per module or rename when composing a gallery.
- Charts are largely **image-based** in the export, not live data charts.
- Match tokens, fonts, and layout to this repo (`tailwind`, shadcn `chart`, Geist, etc.) when porting into the SME dashboard.

