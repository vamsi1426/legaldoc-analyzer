"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, SlideUp } from "@/components/animations";

import { ArrowLeft, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { DocumentData } from "@/types";

import * as React from "react";

export default function RiskPage({ params }: { params: Promise<{ docId: string }> }) {
  const { docId } = React.use(params);
  
  const { user } = useAuth();
  const [data, setData] = useState<DocumentData | null>(null);
  
  useEffect(() => {
    const fetchDoc = async () => {
      if (user && docId) {
        const docRef = doc(db, "users", user.uid, "documents", docId);
        const sn = await getDoc(docRef);
        if (sn.exists()) {
          setData(sn.data() as DocumentData);
        }
      }
    };
    fetchDoc();
  }, [user, docId]);

  if (!data) return <div className="p-12 text-center">Loading Risk Report...</div>;

  // Chart Data for Gauge (Semi-circle)
  const score = data.riskScore || 0;
  const chartData = [
    { name: "Risk", value: score, color: score > 70 ? "#ef4444" : score > 40 ? "#f59e0b" : "#22c55e" },
    { name: "Safe", value: 100 - score, color: "#e2e8f0" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
           <Link href={`/insights/${docId}`} className="text-sm text-slate-500 hover:text-indigo-600 mb-2 flex items-center">
             <ArrowLeft className="h-4 w-4 mr-1" /> Back to Insights
           </Link>
           <h1 className="text-3xl font-bold text-slate-900">Risk & Compliance Report</h1>
           <p className="text-slate-500">Analysis for {data.fileName}</p>
        </div>
        <Link href="/dashboard">
           <Button variant="outline">Dashboard</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         {/* Score Section */}
         <FadeIn>
           <Card className="h-full flex flex-col items-center justify-center p-6 text-center">
             <CardTitle className="mb-4">Overall Risk Score</CardTitle>
             <div className="relative h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="70%"
                      startAngle={180}
                      endAngle={0}
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={0}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 text-center">
                 <div className="text-5xl font-bold text-slate-900">{score}/100</div>
                 <Badge className="mt-2" variant={data.riskLevel === 'High' ? 'destructive' : data.riskLevel === 'Medium' ? 'warning' : 'success'}>
                   {data.riskLevel} Risk
                 </Badge>
               </div>
             </div>
             <p className="text-sm text-slate-500 mt-[-40px]">Higher score indicates higher legal risk.</p>
           </Card>
         </FadeIn>

         {/* Alerts */}
         <div className="lg:col-span-2 space-y-6">
            <SlideUp>
              <Card>
                <CardHeader><CardTitle>Critical Risk Alerts</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {data.riskAlerts && data.riskAlerts.length > 0 ? data.riskAlerts.map((alert: any, i: number) => (
                    <div key={i} className="flex gap-4 p-4 rounded-lg bg-red-50 border border-red-100">
                       <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0" />
                       <div>
                          <h4 className="font-semibold text-red-900">{alert.title}</h4>
                          <p className="text-sm text-red-700">{alert.reason}</p>
                       </div>
                    </div>
                  )) : (
                    <div className="text-green-600 flex items-center gap-2">
                       <CheckCircle className="h-5 w-5" /> No critical alerts found.
                    </div>
                  )}
                </CardContent>
              </Card>
            </SlideUp>

            <SlideUp delay={0.2}>
              <Card>
                <CardHeader><CardTitle>Compliance Checklist</CardTitle></CardHeader>
                <CardContent>
                   <div className="grid md:grid-cols-2 gap-4">
                      {data.complianceChecklist && data.complianceChecklist.map((item: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded border">
                           <span className="text-sm font-medium">{item.item}</span>
                           {item.status === 'Yes' ? (
                             <Badge variant="success" className="gap-1"><CheckCircle className="h-3 w-3"/> Yes</Badge>
                           ) : (
                             <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3"/> No</Badge>
                           )}
                        </div>
                      ))}
                   </div>
                </CardContent>
              </Card>
            </SlideUp>
         </div>
      </div>
    </div>
  );
}
