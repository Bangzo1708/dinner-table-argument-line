#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes a single unpopular food opinion -- one sentence, plain text --
to /output/entry.txt. Python standard library only; deterministic:
every run writes exactly the same bytes.

The chosen line (evaluated against the judge's criteria in-session):
    Gravy isn't a sauce, it's an apology for everything else on the
    plate being dry.
It beat two other candidates -- canned cranberry sauce ("surrender
with ridges", too seasonal to be relatable at any dinner table) and
the dessert-is-the-point line (too long at 108 characters, padded
setup). Gravy is sharp, fresh, universal and short.
"""

import os

ENTRY = "Gravy isn't a sauce, it's an apology for everything else on the plate being dry."


def main() -> None:
    # Gate self-check: the scorer requires UTF-8 text of 1-180
    # characters, not only whitespace, a single sentence on one line.
    if not 1 <= len(ENTRY) <= 180:
        raise SystemExit("entry out of gate range: %d chars" % len(ENTRY))
    if not ENTRY.strip():
        raise SystemExit("entry is only whitespace")
    if ENTRY.count("\n"):
        raise SystemExit("entry must be a single line")
    out_dir = os.environ.get("OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "entry.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.write(ENTRY)


if __name__ == "__main__":
    main()
