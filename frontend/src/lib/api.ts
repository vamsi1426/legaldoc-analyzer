const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

export async function analyzeDocument(file: File, docType: string, analysisMode: string) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("docType", docType);
  formData.append("analysisMode", analysisMode);

  const res = await fetch(`${BACKEND_URL}/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to analyze document");
  }

  return res.json();
}

export async function compareDocuments(fileA: File, fileB: File) {
  const formData = new FormData();
  formData.append("fileA", fileA);
  formData.append("fileB", fileB);

  const res = await fetch(`${BACKEND_URL}/compare`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to compare documents");
  }

  return res.json();
}
