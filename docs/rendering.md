# Prepare a floor image

Start with a synthetic floor or a file you have permission to use. A fixed overhead view, no perspective tilt, an uncluttered background and visible room edges make it easier to align markers and polygons. Export one PNG, JPEG or WebP for each floor. Remove text, addresses, reflections, camera views and identifying objects. Use the visual editor to place room and lighting masks; no external AI is needed.

## Optional image-generation prompts

Use fictional inputs first. Do not upload real floor plans, photos or entity exports to ChatGPT, Gemini or any other service unless you independently choose to share them and understand that service's handling and retention. You can crop or replace private material locally, or use a local renderer instead. An image model can propose a drawing; it cannot reliably reconstruct dimensions or prove that a map is correct.

**English:** "Create one top-down cutaway illustration of this fictional floor. Match the reference outline, wall openings, room boundaries and stairs. Keep the floors and corners flat to the image plane. Use neutral lighting and a plain dark background. Do not add text, addresses, people or controls. Keep every room visible. Return one 3:2 image."

**עברית:** "צור תמונת חתך אחת במבט ישר מלמעלה לקומה הדמיונית הזאת. שמור על היקף הקומה, הפתחים, גבולות החדרים והמדרגות. השתמש בתאורה ניטרלית וברקע כהה פשוט. אל תוסיף טקסט, כתובות, אנשים או סמנים. השאר את כל החדרים גלויים. החזר תמונה אחת ביחס של שלוש לרוחב מול שתיים לגובה."

Compare the result to the fictional plan before drawing masks. The longer-term goal is to suggest rooms, positions and lighting from a plan and an entity list. They would be editable proposals, not automatic changes to HA.
