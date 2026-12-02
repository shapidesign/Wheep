# WHEEP · print colours (CMYK, vibrant)

The brand colours stay bright and saturated on paper. They are **not** the closest match to the screen (a straight ICC conversion goes dull). For each feeling I searched every clean two-ink CMYK mix through the ISO Coated v2 / FOGRA39 profile and took the most saturated one that keeps the feeling's hue (within 7°) and about its brightness (within 10 L).

**Build rules:** bright colours use no K and at most two inks. Lights are tints of the same inks. Darks add the minimum K. Total ink ≤ 300%.

## Feelings (coated, FOGRA39)

| Feeling | Base | Light | Dark | Ghost |
|---|---|---|---|---|
| שמחה joy | **C0 M30 Y100 K0** · `#FFC02E` | C0 M10 Y45 K0 · `#FFE3A1` | C30 M45 Y100 K35 · `#8B6A1F` | C0 M30 Y100 K5 · `#ECB22C` |
| עצב sadness | **C80 M35 Y0 K0** · `#4F9BFF` | C35 M10 Y0 K0 · `#B0D2FF` | C95 M65 Y10 K5 · `#335787` | C80 M35 Y0 K5 · `#4A90EC` |
| בושה shame | **C65 M0 Y90 K0** · `#5CC95A` | C30 M0 Y45 K0 · `#B6E7B5` | C85 M25 Y100 K15 · `#396E35` | C65 M0 Y90 K5 · `#56BA54` |
| כעס anger | **C0 M85 Y100 K0** · `#FF5A36` | C0 M40 Y35 K0 · `#FFB5A5` | C15 M90 Y100 K25 · `#8B3723` | C0 M85 Y100 K5 · `#EC5433` |
| חרדה anxiety | **C0 M65 Y0 K0** · `#FF8AC2` | C0 M30 Y0 K0 · `#FFCAE4` | C30 M85 Y30 K15 · `#8B4F69` | C0 M65 Y0 K5 · `#EC80B4` |

How close each base gets to the screen's saturation (Lab chroma, print/screen, measured through the FOGRA39 profile):
- **Joy 84/76 and anger 82/83:** as vivid as the screen. Joy is the yellow-orange `#FFC02E`: its build is the two-ink mix nearest its hue (80° against the screen's 79°), so it stays orange-yellow on paper and does not drift back to lemon.
- **Shame 60/67 and anxiety 48/51:** very close.
- **Sadness 44/58:** the one hue where CMYK is weakest. Its base trades a little brightness for saturation, so it reads as a clear azure rather than a greyed version of the screen blue. It is the most saturated clean value I found by comparing builds side by side.

## Neutrals

| | Hex (screen) | CMYK (coated, FOGRA39) | Use |
|---|---|---|---|
| ink, large areas | `#16130F` | C50 M50 Y60 K100 (warm rich black) | dark grounds and big shapes: makes the feeling colours look brighter next to it |
| ink, text | `#16130F` | K100 | all type, rules, thin lines (rich black misregisters in small type) |
| panel / ghost on ink | `#24211C` / `#26221C` | C45 M45 Y55 K85 | cards and ghost shapes on the dark ground. One value on paper: the screen difference is too small to print |
| white | `#FFFFFF` | paper | white type is knocked out of the ground |

## Keeping them vibrant at the printer

1. **Coated paper with a high-white (blue-white) base.** On uncoated paper the same values print about 15–25% duller, and nothing in the file can fix that. If you must print uncoated, keep these builds and accept that they'll be calmer.
2. **Send a CMYK PDF/X-4 with these values as named swatches**, and ask the printer *not* to re-convert or apply GCR. A re-conversion adds K and greys the brights.
3. **Put feelings next to ink.** On the rich black ground the same colour reads much brighter than on white. The posters already do this.
4. **Ask for a printed proof** of sadness before the full run. It's the one at the edge of CMYK.
5. **Optional, beyond CMYK:** a fluorescent spot pink for anxiety or orange for anger is the only way to match the screen's glow. Use it only if a piece calls for it and the printer offers it.
