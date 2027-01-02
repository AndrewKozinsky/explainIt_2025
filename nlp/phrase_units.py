"""Find grammatical units before a reader selects one of their words."""

from functools import lru_cache

from pipelines import TRAINED_MODELS, get_pipeline

# spaCy English uses Stanford dependencies, German uses TIGER, the others use UD.
GREETINGS = {"luck", "morning", "afternoon", "evening", "night"}


def _verb_parts(head, language):
    for child in head.children:
        if language == "de":
            if child.dep_ == "svp" or (child.dep_ == "pm" and child.lower_ == "zu"):
                yield child
            # A separate zu-infinitive begins its own unit, even after an auxiliary.
            elif (child.dep_ == "oc" and head.pos_ == "AUX" and child.pos_ in {"VERB", "AUX"}
                  and child.tag_ != "VVIZU"
                  and not any(part.dep_ == "pm" for part in child.children)):
                yield child
        elif language == "fr" and child.dep_ == "expl:comp" and child.lower_ in {
            "me", "m'", "m’", "te", "t'", "t’", "se", "s'", "s’", "nous", "vous"
        }:
            yield child
        elif language == "it" and child.dep_ == "expl" and child.lower_ in {"mi", "ti", "si", "ci", "vi"}:
            yield child
        elif child.dep_.split(":")[0] in {"aux", "auxpass", "prt"} or child.dep_ == "expl:pv":
            # Infinitival "to" is an auxiliary; "to" in "go to London" isn't.
            yield child


def _groups(doc, language):
    # Connect chains (e.g. modal + auxiliary + participle) into one group.
    links = {}
    for head in doc:
        if language == "en" and head.lower_ in GREETINGS and head.i and doc[head.i - 1].lower_ == "good":
            yield [doc[head.i - 1], head]
            # In a wish the following preposition introduces an optional complement.
            for child in head.children:
                if child.dep_ == "prep":
                    yield [child]
            continue
        if head.pos_ not in {"VERB", "AUX"}:
            continue
        parts = list(_verb_parts(head, language))
        if parts:
            parts.extend(child for child in head.children if child.dep_ == "neg" and child.lower_ in {"not", "n't"})
            for part in parts:
                links[part.i] = head.i

    groups = {}
    for child, parent in links.items():
        while parent in links:
            parent = links[parent]
        groups.setdefault(parent, {parent}).add(child)
    for indices in groups.values():
        yield [doc[i] for i in sorted(indices)]


@lru_cache(maxsize=256)
def phrase_units(text: str, language: str):
    if language not in TRAINED_MODELS:
        return []
    doc = get_pipeline(language)(text)

    def utf16(index):
        return len(text[:index].encode("utf-16-le")) // 2

    result = []
    for tokens in _groups(doc, language):
        spans = []
        for token in tokens:
            left, right = token.idx, token.idx + len(token)
            if spans and not text[spans[-1][1]:left].strip():
                spans[-1][1] = right
            else:
                spans.append([left, right])
        # Do not split apostrophe contractions into pieces of a clickable word.
        if any((left and text[left - 1].isalnum()) or
               (right < len(text) and text[right].isalnum()) for left, right in spans):
            continue
        result.append([{"start": utf16(left), "end": utf16(right)} for left, right in spans])
    return result
