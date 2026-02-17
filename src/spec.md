# Specification

## Summary
**Goal:** Move the lower-right footer overlay upward so it remains fully visible on phone-sized devices despite mobile browser UI reducing usable vertical space.

**Planned changes:**
- Increase the footer overlay’s bottom offset on phone-sized viewports (<= 768px) so both footer lines stay visible.
- Account for safe-area insets (e.g., notch/home indicator) when computing the bottom offset to avoid overlap/clipping.
- Keep footer text, links (www.coolweird.com and www.dayspiral.com), and overall styling/behavior unchanged; preserve current positioning behavior on non-phone viewports.

**User-visible outcome:** On phones, the two-line lower-right footer is fully visible without zooming/scrolling, while on larger screens it remains anchored to the lower-right as before.
