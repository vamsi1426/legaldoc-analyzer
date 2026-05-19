from sentence_transformers import SentenceTransformer, util
import difflib

model = None

def get_similarity_model():
    global model
    if model is None:
        try:
             model = SentenceTransformer('all-MiniLM-L6-v2')
        except:
            return None
    return model

def compare_documents(text_a: str, text_b: str):
    # 1. Similarity Score
    sim_model = get_similarity_model()
    score = 0
    if sim_model:
        # Embeddings
        emb1 = sim_model.encode(text_a, convert_to_tensor=True)
        emb2 = sim_model.encode(text_b, convert_to_tensor=True)
        score = util.pytorch_cos_sim(emb1, emb2).item() * 100
    
    # 2. Diffing
    # Split into lines or sentences for cleaner diff
    a_lines = text_a.splitlines()
    b_lines = text_b.splitlines()
    
    differ = difflib.Differ()
    diff = list(differ.compare(a_lines, b_lines))
    
    added = []
    removed = []
    modified = [] # Treating raw diffs
    
    for line in diff:
        if line.startswith('+ '):
            added.append(line[2:])
        elif line.startswith('- '):
            removed.append(line[2:])
            
    conflicts = []
    if score < 90:
        conflicts.append("Significant content divergence detected.")
        
    return {
        "similarityScore": round(score, 2),
        "changedClauses": {
            "added": added[:10], # Truncate for UI
            "removed": removed[:10],
            "modified": [] 
        },
        "conflicts": conflicts,
        "comparisonSummary": f"Documents are {round(score)}% similar with {len(added)} additions and {len(removed)} deletions."
    }
