"""Helpers for the 1 December 2026 Learn expansion (original practice text)."""

LETTERS = "abcdef"


def o(*pairs):
    return [{"id": k, "text": v} for k, v in pairs]


def m(left, right):
    return {"left": o(*left), "right": o(*right)}


def q(**kwargs):
    kwargs.setdefault("technical", False)
    kwargs.setdefault("flavor", "")
    return kwargs


def one(pos, correct, distractors):
    """Single-answer options with the correct text placed at letter `pos`."""
    texts = list(distractors)
    i = LETTERS.index(pos)
    texts.insert(i, correct)
    return {"options": o(*[(LETTERS[k], t) for k, t in enumerate(texts)]), "answer": pos}


def tf(value):
    return {"options": o(("true", "True"), ("false", "False")), "answer": "true" if value else "false"}
