# LegalDoc AI - Intelligent Legal Document Analysis & Risk Assessment System

A professional, AI-powered LegalTech SaaS platform for analyzing, summarizing, and risk-checking legal documents using Natural Language Processing (NLP). 

Built with Next.js, Tailwind CSS, Firebase, and a Python FastAPI backend, LegalDoc AI automates the initial layer of legal review, reducing contract review time from hours to seconds while providing a quantifiable risk assessment.

---

## 🚀 Features

- **AI Document Analysis**: Automatically extracts text from PDFs and DOCX files.
- **Intelligent Summarization**: Uses NLP (BART/BERT) to generate abstractive summaries of complex legal text.
- **Key Clause Extraction**: Identifies and extracts critical clauses (e.g., Indemnity, Termination, Liability).
- **Risk Scoring Engine**: Generates a concrete Risk Score (0-100) and flags "Critical" and "High" risk terms based on predefined legal logic.
- **Named Entity Recognition (NER)**: Detects entities like dates, parties, and financial amounts.
- **Document Comparison (Diff-Check)**: Compare two document versions side-by-side to detect unauthorized changes.
- **Secure Dashboard**: Manage past analyses, track compliance status, and securely store reports using Firebase Auth and Firestore.

---

## 💡 Use Cases

1. **Law Firms & Legal Teams**: Automate the routine first-pass review of standard agreements (NDAs, Service Agreements).
2. **Freelancers & Small Businesses**: Quickly understand complex contracts before signing without paying exorbitant legal fees.
3. **Corporate Compliance**: Track contract risk levels over time through the dashboard.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Shadcn UI, Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide Icons
- **Backend as a Service**: Firebase (Authentication & Firestore)

### Backend
- **Framework**: Python FastAPI
- **AI/NLP Models**: PyTorch, Transformers (HuggingFace BART/BERT), Spacy, Scikit-learn
- **Data Processing**: PDFPlumber, Python-Docx

---

## 🏗️ Architecture & Workflow

### High-Level Workflow
1. **User Upload**: User uploads a PDF or DOCX file via the Next.js frontend.
2. **Transmission**: File is sent securely to the Python FastAPI backend.
3. **Extraction**: Text is extracted using `pdfplumber` or `python-docx`.
4. **NLP Processing**:
   - Transformers summarize the text.
   - Spacy performs Named Entity Recognition.
   - Risk Engine applies logic to determine compliance and risk scores.
5. **Response**: The structured data (Summary, Clauses, Risk Score, Entities) is returned to the frontend.
6. **Storage**: The result is securely stored in Firebase Firestore, associated with the user's account.

```mermaid
graph TD
    A[User / Client browser] -->|Uploads Document| B(Next.js Frontend)
    B -->|API Request| C(Python FastAPI Backend)
    C -->|Extract Text| D[PDFPlumber / python-docx]
    D --> E[NLP Processing: BERT/BART, Spacy]
    E --> F[Risk Scoring Logic]
    F -->|Returns JSON Data| B
    B -->|Saves Analysis| G[(Firebase Firestore)]
```

---

## 📸 Screenshots & Capabilities

### 1. Home / Landing Page
![Home](assets/home.jpeg)

### 2. Document Analysis
![Analyze](assets/analyze.jpeg)

### 3. Risk Assessment & Results
![Result](assets/result.jpeg)

### Platform Capabilities
- **Abstractive Summarization**: Condenses a 50-page contract into a 1-page executive summary.
- **Risk Dashboard**: Visual gauges (e.g., a "Risk Score" out of 100) indicating the overall safety of the document.
- **Clause Highlighting**: Automatically extracts and highlights critical clauses like *Indemnification*, *Force Majeure*, and *Termination*.
- **Entity Tables**: Clean, tabular extraction of all Parties involved, Important Dates, and Monetary Values for quick reference.

---

## 📄 License

This project is intended for Private / Proprietary Use. 

*(If you plan to open-source this on GitHub, you can change this to an MIT License or Apache 2.0. Ensure no API keys or `.env` files are pushed to version control.)*
