from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services.extract_text import extract_text_from_file
from services.clause_segmentation import segment_clauses
from services.summarize import generate_summary, extract_key_sentences
from services.ner import extract_entities
from services.risk_engine import analyze_risk
from services.compare_engine import compare_documents
import uvicorn

app = FastAPI(title="LegalDoc AI Backend")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In prod, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "LegalDoc AI Backend Running"}

@app.post("/analyze")
async def analyze_document(
    file: UploadFile = File(...),
    docType: str = Form(...),
    analysisMode: str = Form(...) 
):
    try:
        content = await file.read()
        filename = file.filename
        
        # 1. Extraction
        text = extract_text_from_file(content, filename)
        if not text:
            raise HTTPException(status_code=400, detail="Could not extract text from file.")
            
        # 2. Segmentation
        clauses_raw = segment_clauses(text)
        
        # 3. Summarization
        # Only run heavy models if not 'ExtraFast' mode? But prompt implies always doing it.
        # We'll just run them.
        abstractive = generate_summary(text)
        extractive = extract_key_sentences(text)
        
        # 4. Entities
        entities = extract_entities(text)
        
        # 5. Risk
        risk_data = analyze_risk(text, clauses_raw)
        
        # Construct Response
        return {
            "fileName": filename,
            "docType": docType,
            "abstractiveSummary": abstractive,
            "extractiveSummary": extractive, # These are 'keyTakeaways' effectively
            "keyClauses": risk_data['enhanced_clauses'],
            "entities": entities,
            "riskScore": risk_data['score'],
            "riskLevel": risk_data['level'],
            "riskAlerts": risk_data['alerts'],
            "complianceChecklist": risk_data['checklist'],
            "fullText": text[:1000] + "..." # Optional preview
        }
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compare")
async def compare_docs(
    fileA: UploadFile = File(...),
    fileB: UploadFile = File(...)
):
    try:
        contentA = await fileA.read()
        contentB = await fileB.read()
        
        textA = extract_text_from_file(contentA, fileA.filename)
        textB = extract_text_from_file(contentB, fileB.filename)
        
        result = compare_documents(textA, textB)
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
