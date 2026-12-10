# 09_Techniques — scripts used to build the NJO visuals

| Script | What it does | Manual equivalent |
|---|---|---|
| cutout.py | Removes background (AI: rembg isnet + u2net_human_seg; `--white` for engravings on paper) | Photoshop: Select Subject / Remove Background |
| sticker_diecut.py | White die-cut border 1.2% + soft Ink shadow 45% | Select ▸ Modify ▸ Expand + Smooth, fill #FAF7F5, blurred shadow |
| gradient_map.py | Recolours into brand pink (njo / plum / mauve maps) | Gradient Map adjustment layer |
| vectorize_logo.py | Traces logo PNG to SVG in 4 colours | Illustrator: Image Trace ▸ Black and White, then expand |
| render_slide.js | HTML slide/card ▸ PNG + PDF via headless Chromium | Export from Figma / PowerPoint |
| make_palette_files.py | Generates CSS, JSON, .ase, TXT and swatch PNG | — |
| build_brand_book.py | Builds the brand book (paths point to the kit folder) | — |

Requirements: Python 3.10+, `pip install pillow numpy opencv-python rembg`, Node 18+ with `playwright`.
Typical chain: `cutout.py` ▸ (optional) `gradient_map.py` ▸ `sticker_diecut.py` ▸ place in a template from 08_Templates ▸ `render_slide.js`.
