import pdfplumber
import docx
import io

def extract_text_from_file(file_content: bytes, filename: str) -> str:
    ext = filename.split('.')[-1].lower()
    text = ""
    
    if not file_content:
        return ""

    if ext == 'pdf':
        try:
            with pdfplumber.open(io.BytesIO(file_content)) as pdf:
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
        except Exception as e:
            print(f"Error reading PDF: {e}")
            return ""
                    
    elif ext == 'docx':
        doc = docx.Document(io.BytesIO(file_content))
        for para in doc.paragraphs:
            text += para.text + "\n"
            
    elif ext == 'txt':
        text = file_content.decode('utf-8', errors='ignore')
        
    return text.strip()
