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

## 📦 Installation & Setup

### 1. Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- Firebase Account

### 2. Firebase Setup (Required)
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Email/Password).
4. Create a **Firestore Database** (Start in Test Mode).
5. Register a Web App in Project Settings and copy the configuration keys.
6. Create `.env.local` inside the `frontend` folder and paste your keys:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
   ```

### 3. Backend Setup
1. Open terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
   *(Note: This downloads PyTorch and Transformers models, which may take time)*
4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   Backend will start at `http://localhost:8000`.

### 4. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Frontend will start at `http://localhost:3000`.

---

## 📄 License

This project is intended for Private / Proprietary Use. 

*(If you plan to open-source this on GitHub, you can change this to an MIT License or Apache 2.0. Ensure no API keys or `.env` files are pushed to version control.)*
