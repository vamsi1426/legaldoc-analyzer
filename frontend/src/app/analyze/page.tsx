"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { doc, setDoc, serverTimestamp, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { analyzeDocument } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const STEPS = ["Uploading Document", "Extracting Text", "Running NLP Models", "Analyzing Risk", "Finalizing Report"];

export default function AnalyzePage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState("Contract");
  const [analysisMode, setAnalysisMode] = useState("Full");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !user) return;
    
    setIsAnalyzing(true);
    setCurrentStep(0);
    
    // Simulate progress steps visually
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 2000); // 2 seconds per step simulation

    try {
      // 1. Send to Backend
      console.log("Sending to backend...");
      const result = await analyzeDocument(file, docType, analysisMode);
      console.log("Backend response received:", result);
      
      // 2. Save to Firestore
      console.log("Saving to Firestore...");
      const docId = doc(collection(db, "users", user.uid, "documents")).id;
      
      // Sanitize result to remove undefined values which break Firestore
      const sanitizedResult = JSON.parse(JSON.stringify(result));

      await setDoc(doc(db, "users", user.uid, "documents", docId), {
        ...sanitizedResult,
        fileName: file.name,
        docType,
        analysisMode,
        createdAt: serverTimestamp()
      });
      console.log("Saved to Firestore successfully");

      clearInterval(stepInterval);
      setCurrentStep(STEPS.length); // Done
      toast.success("Analysis complete!");
      
      // 3. Redirect
      console.log("Redirecting...");
      router.push(`/insights/${docId}`);
      
    } catch (error: unknown) {
      clearInterval(stepInterval);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      toast.error("Analysis Failed: " + errorMessage);
      setIsAnalyzing(false);
      setCurrentStep(0);
    }
  };

  return (
    <div className="container max-w-4xl px-4 py-12 mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900">Upload & Analyze</h1>
        <p className="text-slate-500 mt-2">Get AI-powered insights in seconds.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
             <CardHeader>
               <CardTitle>1. Select Document</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 md:p-10 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition cursor-pointer relative bg-slate-50/50">
                  <Input 
                    type="file" 
                    accept=".pdf,.docx,.txt" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                  />
                  <div className="bg-indigo-100 p-4 rounded-full mb-4">
                     <Upload className="h-8 w-8 text-indigo-600" />
                  </div>
                  {file ? (
                    <div>
                      <div className="font-semibold text-indigo-600">{file.name}</div>
                      <div className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                      <Button variant="link" className="text-red-500 h-auto p-0 text-xs mt-2" onClick={(e) => { e.stopPropagation(); setFile(null); }}>Remove</Button>
                    </div>
                  ) : (
                    <>
                      <div className="font-medium text-slate-900">Click or drag file to upload</div>
                      <div className="text-xs text-slate-500 mt-2">Support: PDF, DOCX, TXT</div>
                    </>
                  )}
                </div>
             </CardContent>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle>2. Analysis Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-2">
                 <Label>Document Type</Label>
                 <select 
                   className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                   value={docType}
                   onChange={(e) => setDocType(e.target.value)}
                 >
                   <option value="Contract">Contract</option>
                   <option value="Agreement">Agreement</option>
                   <option value="NDA">NDA</option>
                   <option value="Case File">Case File</option>
                   <option value="Legal Notice">Legal Notice</option>
                 </select>
               </div>
               
               <div className="space-y-2">
                 <Label>Analysis Mode</Label>
                 <div className="grid grid-cols-3 gap-4">
                    {["Basic", "Standard", "Full"].map(mode => (
                      <div 
                        key={mode} 
                        onClick={() => setAnalysisMode(mode)}
                        className={cn(
                          "cursor-pointer rounded-lg border p-4 text-center transition",
                          analysisMode === mode ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600" : "hover:border-slate-300"
                        )}
                      >
                         <div className="font-semibold text-sm">{mode}</div>
                      </div>
                    ))}
                 </div>
               </div>
            </CardContent>
          </Card>
          
          <Button 
            size="lg" 
            className="w-full text-lg h-12" 
            disabled={!file || isAnalyzing}
            onClick={handleAnalyze}
          >
            {isAnalyzing ? "Processing..." : "Analyze Now"}
          </Button>
        </div>

        <div className="md:col-span-1">
           <Card className="h-full border-slate-200 shadow-md">
             <CardHeader>
               <CardTitle>Status</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="space-y-6 relative">
                   {/* Vertical Line */}
                   <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-slate-200 -z-10"></div>
                   
                   {STEPS.map((step, index) => (
                      <div key={index} className="flex items-start gap-4">
                         <div className={cn(
                           "h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors bg-white",
                           index < currentStep ? "border-indigo-600 bg-indigo-600 text-white" :
                           index === currentStep && isAnalyzing ? "border-indigo-600 text-indigo-600" :
                           "border-slate-300 text-slate-400"
                         )}>
                            {index < currentStep ? <CheckCircle2 className="h-5 w-5" /> : 
                             index === currentStep && isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : 
                             index + 1}
                         </div>
                         <div className={cn(
                           "text-sm font-medium pt-1.5 transition-colors",
                           index <= currentStep ? "text-slate-900" : "text-slate-400"
                         )}>
                           {step}
                         </div>
                      </div>
                   ))}
                </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
