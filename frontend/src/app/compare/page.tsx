"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { compareDocuments } from "@/lib/api";
import { doc, setDoc, serverTimestamp, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GitCompare, Upload, ArrowRight, Save } from "lucide-react";
import { toast } from "sonner";
import { FadeIn } from "@/components/animations";

export default function ComparePage() {
  const { user } = useAuth();
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCompare = async () => {
    if (!fileA || !fileB) return;
    setLoading(true);
    try {
      const res = await compareDocuments(fileA, fileB);
      setResult(res);
      toast.success("Comparison complete");
    } catch (e: any) {
      toast.error("Comparison failed: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  const saveComparison = async () => {
    if (!user || !result) return;
    try {
       const id = doc(collection(db, "users", user.uid, "comparisons")).id;
       await setDoc(doc(db, "users", user.uid, "comparisons", id), {
         fileAName: fileA?.name,
         fileBName: fileB?.name,
         ...result,
         createdAt: serverTimestamp()
       });
       toast.success("Comparison saved to history");
    } catch (e) {
      toast.error("Failed to save");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Compare Documents</h1>
        <p className="text-slate-500">Find changes, conflicts, and risky deviations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
         <Card className="border-dashed border-2">
            <CardHeader><CardTitle>Original Document (A)</CardTitle></CardHeader>
            <CardContent className="text-center">
               <Input type="file" onChange={(e) => setFileA(e.target.files?.[0] || null)} />
               {fileA && <p className="mt-2 font-medium text-indigo-600">{fileA.name}</p>}
            </CardContent>
         </Card>
         <Card className="border-dashed border-2">
            <CardHeader><CardTitle>Modified Document (B)</CardTitle></CardHeader>
            <CardContent className="text-center">
               <Input type="file" onChange={(e) => setFileB(e.target.files?.[0] || null)} />
               {fileB && <p className="mt-2 font-medium text-indigo-600">{fileB.name}</p>}
            </CardContent>
         </Card>
      </div>

      <div className="text-center mb-12">
        <Button size="lg" onClick={handleCompare} disabled={!fileA || !fileB || loading} className="px-12 rounded-full">
          {loading ? "Comparing..." : <><GitCompare className="mr-2" /> Compare Now</>}
        </Button>
      </div>

      {result && (
        <FadeIn>
          <div className="space-y-8">
             <Card className="bg-slate-50 border-indigo-100">
               <CardContent className="p-6">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Similarity Score</h3>
                    <Button variant="outline" size="sm" onClick={saveComparison}><Save className="mr-2 h-4 w-4"/> Save Report</Button>
                 </div>
                 <div className="relative pt-1">
                   <div className="flex mb-2 items-center justify-between">
                     <div>
                       <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                         Similarity
                       </span>
                     </div>
                     <div className="text-right">
                       <span className="text-xs font-semibold inline-block text-indigo-600">
                         {result.similarityScore}%
                       </span>
                     </div>
                   </div>
                   <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                     <div style={{ width: `${result.similarityScore}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-1000"></div>
                   </div>
                   <p className="text-slate-600 font-medium">{result.comparisonSummary}</p>
                 </div>
               </CardContent>
             </Card>

             <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader><CardTitle className="text-green-600">Added Clauses (+)</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {result.changedClauses.added.length > 0 ? result.changedClauses.added.map((line: string, i: number) => (
                      <div key={i} className="p-2 bg-green-50 text-green-800 text-sm rounded border border-green-100">
                        {line}
                      </div>
                    )) : <p className="text-slate-400">No additions detected.</p>}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle className="text-red-600">Removed Clauses (-)</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {result.changedClauses.removed.length > 0 ? result.changedClauses.removed.map((line: string, i: number) => (
                      <div key={i} className="p-2 bg-red-50 text-red-800 text-sm rounded border border-red-100">
                        {line}
                      </div>
                    )) : <p className="text-slate-400">No removals detected.</p>}
                  </CardContent>
                </Card>
             </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
