import re

_FAILED = object()
ner_pipeline = None


def _normalize_ner_label(label: str) -> str:
    if not label:
        return ""
    s = str(label).strip()
    if "-" in s:
        return s.split("-")[-1]
    return s


def get_ner_pipeline():
    global ner_pipeline
    if ner_pipeline is _FAILED:
        return None
    if ner_pipeline is not None:
        return ner_pipeline
    try:
        from transformers import pipeline

        ner_pipeline = pipeline(
            "ner", model="dslim/bert-base-NER", aggregation_strategy="simple"
        )
    except Exception:
        ner_pipeline = _FAILED
        return None
    return ner_pipeline


def extract_entities(text: str):
    pipe = get_ner_pipeline()

    entities = {
        "Parties": [],
        "Dates": [],
        "Money": [],
        "Locations": [],
        "LegalReferences": [],
    }

    money_pattern = r'[\$\€\£]\s?\d+(?:,\d{3})*(?:\.\d+)?|\d+\s?(?:USD|EUR|GBP|Rupees|dollars)'
    entities["Money"] = list(set(re.findall(money_pattern, text)))

    date_pattern = r'\b(?:\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4})\b'
    entities["Dates"] = list(set(re.findall(date_pattern, text)))

    if not pipe:
        return entities

    try:
        input_text = text[:4000]
        ner_results = pipe(input_text)
        if not isinstance(ner_results, list):
            return entities

        for entity in ner_results:
            if not isinstance(entity, dict):
                continue
            word = (entity.get("word") or "").strip()
            if not word:
                continue
            raw_group = entity.get("entity_group")
            if raw_group is None:
                raw_group = entity.get("entity")
            group = _normalize_ner_label(raw_group or "")

            if group == "PER":
                if word not in entities["Parties"]:
                    entities["Parties"].append(word)
            elif group == "ORG":
                if word not in entities["Parties"]:
                    entities["Parties"].append(word)
            elif group == "LOC":
                if word not in entities["Locations"]:
                    entities["Locations"].append(word)
    except Exception:
        pass

    return entities
