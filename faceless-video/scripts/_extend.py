# one-off: insert extra scenes before the scene with a given title
import sys, yaml
from pathlib import Path
slug, blocks = sys.argv[1], yaml.safe_load(sys.stdin.read())
path = Path(f"content/books/{slug}.yaml")
text = path.read_text()
for block in blocks:
    title, new = block["before"], block["add"].rstrip() + "\n"
    marks = [i for i in range(len(text)) if text.startswith("\n- type:", i)]
    for i in marks:
        j = text.find("\n- type:", i + 1)
        chunk = text[i:j if j > 0 else len(text)]
        if f'title: "{title}"' in chunk:
            text = text[: i + 1] + new + text[i + 1 :]
            break
    else:
        sys.exit(f"no scene titled {title}")
yaml.safe_load(text)
path.write_text(text)
