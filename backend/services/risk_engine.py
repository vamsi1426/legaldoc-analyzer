def analyze_risk(text: str, clauses: list):
    text_lower = text.lower()

    risk_score = 0
    alerts = []
    checklist = []

    # 🔴 STRONG RISK KEYWORDS
    HIGH_RISK_KEYWORDS = [
        "bond",
        "penalty",
        "indemnify",
        "unlimited liability",
        "liable for any loss",
        "without notice",
        "terminate at any time",
        "sole discretion",
        "non-refundable",
        "no compensation",
        "not specified",
        "without consent",
        "immediate termination"
    ]

    # 🔴 KEYWORD DETECTION
    for word in HIGH_RISK_KEYWORDS:
        if word in text_lower:
            risk_score += 12
            alerts.append({
                "title": f"High Risk Term: {word}",
                "reason": f"Detected risky clause: '{word}'",
                "severity": "High"
            })

    # 🔴 SPECIAL CONDITIONS
    if "notice" in text_lower and ("90" in text_lower or "120" in text_lower):
        risk_score += 15
        alerts.append({
            "title": "Excessive Notice Period",
            "reason": "Notice period is unusually long",
            "severity": "High"
        })

    if "bond" in text_lower:
        risk_score += 20
        alerts.append({
            "title": "Employment Bond",
            "reason": "Long-term employment bond detected",
            "severity": "High"
        })

    if "penalty" in text_lower:
        risk_score += 15
        alerts.append({
            "title": "Financial Penalty",
            "reason": "Penalty clause detected",
            "severity": "High"
        })

    if "terminate" in text_lower and "without notice" in text_lower:
        risk_score += 20
        alerts.append({
            "title": "One-sided Termination",
            "reason": "Company can terminate without notice",
            "severity": "High"
        })

    # 🔴 MISSING CLAUSES (VERY IMPORTANT)
    if "governing law" not in text_lower:
        risk_score += 20
        alerts.append({
            "title": "Missing Governing Law",
            "reason": "No legal jurisdiction defined",
            "severity": "High"
        })

    if "dispute" not in text_lower and "arbitration" not in text_lower:
        risk_score += 20
        alerts.append({
            "title": "Missing Dispute Resolution",
            "reason": "No dispute handling clause",
            "severity": "High"
        })

    # 🔴 CLAUSE LEVEL ANALYSIS
    for clause in clauses:
        c_text = clause['text'].lower()

        if "bond" in c_text or "penalty" in c_text:
            clause['risk'] = "High"
        elif "terminate" in c_text:
            clause['risk'] = "Medium"
        elif "liability" in c_text:
            clause['risk'] = "Medium"
        else:
            clause['risk'] = "Low"

    # 🔴 COMPLIANCE CHECK (FIXED)
    checklist.append({
        "item": "Termination Clause Present",
        "status": "Yes" if "terminate" in text_lower else "No"
    })

    checklist.append({
        "item": "Confidentiality Clause Present",
        "status": "Yes" if "confidential" in text_lower else "No"
    })

    checklist.append({
        "item": "Liability Limitation Present",
        "status": "Yes" if "limited liability" in text_lower else "No"
    })

    checklist.append({
        "item": "Governing Law Defined",
        "status": "Yes" if "governing law" in text_lower else "No"
    })

    # 🔴 FINAL SCORE NORMALIZATION
    risk_score = min(risk_score, 100)

    if risk_score >= 60:
        risk_level = "High"
    elif risk_score >= 30:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    return {
        "score": risk_score,
        "level": risk_level,
        "alerts": alerts,
        "checklist": checklist,
        "enhanced_clauses": clauses
    }