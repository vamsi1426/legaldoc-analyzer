"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations";
import { ArrowLeft, Copy, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { DocumentData } from "@/types";

import * as React from "react";

export default function InsightsPage({ params }: { params: Promise<{ docId: string }> }) {
  // Unwrap params using React.use()
  const { docId } = React.use(params);
  
  const { user } = useAuth();
  const [documentData, setDocumentData] = useState<DocumentData | null>(null);
  const [activeTab, setActiveTab] = useState("summary");
  
  useEffect(() => {
    const fetchDoc = async () => {
      if (user && docId) {
        const docRef = doc(db, "users", user.uid, "documents", docId);
        const sn = await getDoc(docRef);
        if (sn.exists()) {
          setDocumentData(sn.data() as DocumentData);
        }
      }
    };
    fetchDoc();
  }, [user, docId]);

  if (!documentData) return <div className="p-12 text-center">Loading Document...</div>;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <Link href="/dashboard" className="text-sm text-slate-500 hover:text-indigo-600 mb-2 flex items-center">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">{documentData.fileName}</h1>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="outline">{documentData.docType}</Badge>
            <span className="text-sm text-slate-500">
              Analyzed on {documentData.createdAt ? new Date(documentData.createdAt.seconds * 1000).toLocaleDateString() : 'Unknown Date'}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
           <Link href={`/risk/${docId}`}>
             <Button className="bg-red-600 hover:bg-red-700 text-white shadow-md">
               <AlertTriangle className="mr-2 h-4 w-4" /> View Risk Report
             </Button>
           </Link>
        </div>
      </div>

      {/* Tabs Header */}
      <div className="border-b mb-6 flex space-x-8 overflow-x-auto scrollbar-hide">
         {["summary", "clauses", "entities"].map((tab) => (
           <button
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={cn(
               "pb-4 text-sm font-medium border-b-2 transition-colors capitalize",
               activeTab === tab 
                 ? "border-indigo-600 text-indigo-600" 
                 : "border-transparent text-slate-500 hover:text-slate-700"
             )}
           >
             {tab}
           </button>
         ))}
      </div>

      {/* Content */}
      <div className="min-h-[500px]">
         {activeTab === "summary" && (
           <FadeIn>
             <div className="grid md:grid-cols-2 gap-8">
               <Card>
                 <CardHeader><CardTitle>Abstractive Summary</CardTitle></CardHeader>
                 <CardContent>
                   <p className="leading-relaxed text-slate-700">
                     {documentData.abstractiveSummary || "No summary available."}
                   </p>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader><CardTitle>Key Takeaways</CardTitle></CardHeader>
                 <CardContent>
                   <ul className="space-y-3">
                     {documentData.extractiveSummary && documentData.extractiveSummary.map((point: string, i: number) => (
                       <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                         <div className="h-5 w-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">{i+1}</div>
                         {point}
                       </li>
                     ))}
                   </ul>
                 </CardContent>
               </Card>
             </div>
           </FadeIn>
         )}

         {activeTab === "clauses" && (
           <FadeIn>
             <div className="space-y-4">
               {documentData.keyClauses && documentData.keyClauses.map((clause: any, i: number) => (
                 <Card key={i} className="hover:shadow-md transition border-l-4" style={{ borderLeftColor: clause.risk === 'High' ? 'red' : clause.risk === 'Medium' ? 'orange' : 'green' }}>
                   <CardContent className="p-6">
                     <div className="flex justify-between items-start mb-3">
                        <div className="flex gap-3 items-center">
                           <h3 className="font-bold text-lg text-slate-800">{clause.type}</h3>
                           <Badge variant={clause.risk === 'High' ? 'destructive' : clause.risk === 'Medium' ? 'warning' : 'success'}>
                             {clause.risk} Risk
                           </Badge>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(clause.text)}>
                          <Copy className="h-4 w-4 text-slate-400" />
                        </Button>
                     </div>
                     <p className="text-slate-600 text-sm bg-slate-50 p-4 rounded-md font-mono">
                       {clause.text}
                     </p>
                   </CardContent>
                 </Card>
               ))}
               {!documentData.keyClauses?.length && <p>No clauses extracted.</p>}
             </div>
           </FadeIn>
         )}

         {activeTab === "entities" && (
            <FadeIn>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {Object.entries(documentData.entities || {}).map(([key, values]: [string, any]) => (
                    <Card key={key}>
                       <CardHeader><CardTitle className="capitalize">{key}</CardTitle></CardHeader>
                       <CardContent>
                          <div className="flex flex-wrap gap-2">
                             {Array.isArray(values) && values.length > 0 ? values.map((val: string, k: number) => (
                               <Badge key={k} variant="secondary" className="px-3 py-1 font-normal text-sm">
                                 {val}
                               </Badge>
                             )) : <span className="text-slate-400 text-sm">None found</span>}
                          </div>
                       </CardContent>
                    </Card>
                 ))}
              </div>
            </FadeIn>
         )}
      </div>
    </div>
  );
}
