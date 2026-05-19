# Import `transformers` only when loading the model so `python main.py` can start if
# torch DLLs fail on import (Windows WinError 1114).

_FAILED = object()
summarizer = None


def get_summarizer():
    global summarizer
    if summarizer is _FAILED:
        return None
    if summarizer is not None:
        return summarizer
    try:
        from transformers import pipeline

        summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
    except Exception as e:
        print(f"Error loading summarization model: {e}")
        summarizer = _FAILED
        return None
    return summarizer


def generate_summary(text: str) -> str:
    pipe = get_summarizer()
    if not pipe:
        return "Summary unavailable (Model failed to load)."

    input_text = text[:3000]

    try:
        summary_result = pipe(input_text, max_length=150, min_length=40, do_sample=False)
        return summary_result[0]["summary_text"]
    except Exception as e:
        return f"Error gathering summary: {str(e)}"


def extract_key_sentences(text: str, top_n=5) -> list:
    sentences = text.split(".")
    sorted_sentences = sorted(sentences, key=len, reverse=True)
    return [s.strip() for s in sorted_sentences[:top_n] if len(s.strip()) > 20]
