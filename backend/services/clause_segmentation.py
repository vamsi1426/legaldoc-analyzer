import re

def segment_clauses(text: str):
    # Basic heuristic to split by common legal headers or numbered lists
    # This is a simplified version. Real legal segmentation is complex.
    
    # Check for patterns like "1. ", "Article 1", "Section 2", "TERM"
    # We will use a regex to identify start of clauses
    
    lines = text.split('\n')
    clauses = []
    current_clause_title = "General"
    current_clause_text = []
    
    # Regex for potential headers: "1. Title", "Article I.", "SECTION 3"
    header_pattern = re.compile(r'^(ARTICLE|SECTION|CLAUSE|\d+\.)\s+([A-Z0-9\s]+)', re.IGNORECASE)
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        match = header_pattern.match(line)
        if match:
            # Save previous clause
            if current_clause_text:
                clauses.append({
                    "type": current_clause_title,
                    "text": " ".join(current_clause_text),
                    "risk": "Low" # Default, will be updated by risk engine
                })
            
            # Start new clause
            current_clause_title = match.group(2).strip() or "Clause"
            current_clause_text = [line]
        else:
            current_clause_text.append(line)
            
    # Append last clause
    if current_clause_text:
        clauses.append({
            "type": current_clause_title,
            "text": " ".join(current_clause_text),
            "risk": "Low"
        })
        
    # If no segmentation happened (plain text), return whole text as one
    if not clauses:
        clauses.append({
            "type": "General Content",
            "text": text,
            "risk": "Low"
        })
        
    return clauses
