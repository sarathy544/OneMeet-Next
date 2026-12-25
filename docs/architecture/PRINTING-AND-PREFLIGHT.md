# OneMeet Next — Printing and Preflight Architecture

## 1. Core rule

The output checked by the application must be the same output sent to the printer or saved as PDF. Any setting that changes the rendered output requires regeneration and preflight again, with a clear message to the user.

## 2. Output pipeline

1. Resolve current table, label designs and selected rows.
2. Generate a deterministic run snapshot.
3. Resolve target printer and effective DPI where applicable.
4. Lay out codes and labels against the target dot grid.
5. Run the shared preflight engine against the exact output.
6. Present findings and remediation in plain language.
7. Freeze the output payload and its fingerprint.
8. Submit the frozen payload through a printing port.
9. Record submission result and any later printer status.
10. Preserve the frozen payload for history/reprint.

The pipeline should not read mutable editor state after the output is frozen.

## 3. Print does not use a quality lock

Per the latest owner decision:
- validation checks and reports; it does not lock Print, Save PDF or Reprint;
- no Approve or Ignore workflow;
- every problem is explained in plain words;
- if output-affecting settings changed since Generate, make the output again, recheck it and tell the user;
- a genuine inability to render or submit is an operational failure and is reported as such.

This separates a quality finding from a system failure. The product must not silently discard a code or claim scan reliability when it has not been proven.

## 4. DPI and physical dimensions

- Canonical design dimensions and positions are millimetres.
- Convert to printer dots only at the print-layout boundary.
- Use actual printer resolution where available; never infer it from a browser print dialog.
- Preserve 100% physical size; do not silently use Fit to Page.
- Barcode modules align to whole printer dots and respect symbology quiet zones.
- QR/Data Matrix modules remain square.
- If a code cannot fit at the selected geometry, report the real constraint and remediation; do not silently distort it.
- PDF output must state its assumed DPI and print-size instruction.

## 5. Preflight rule families

Initial candidate families:
- empty or missing field values;
- text cut/overflow and text too small for target output;
- items outside label bounds;
- unintended overlaps;
- code payload invalid for symbology;
- code quiet-zone collision;
- code module width / height below chosen profile;
- code too close to edge/cut line;
- low-resolution image;
- line thinner than printer-dot constraints;
- thermal-printer colour/contrast limitations;
- unavailable fonts or substituted fonts.

Every rule must be independently testable. Severity can vary by profile, but a warning/error never silently prevents the user from choosing Print.

## 6. Scan reliability evidence

Software decoding is useful but not a physical print certification. Maintain a synthetic corpus across supported code kinds and payload types. Decode rendered outputs with an independent decoder and compare decoded payloads exactly.

Physical acceptance must record:
- printer make/model and driver;
- DPI and print settings;
- media and label dimensions;
- darkness/speed and any thermal adjustments;
- barcode/QR kind and payload category;
- scanner make/model;
- scan result and repeatability.

Never claim a code is scan-certified for a printer/scanner combination without physical evidence.

## 7. Print job states

Use explicit states such as:
- queued;
- submitted;
- completed (only when reliable completion evidence exists);
- failed;
- unknown.

A successful OS submission means submitted, not physically completed. When outcome is unknown, show that uncertainty and avoid automatic duplicate reprints.
