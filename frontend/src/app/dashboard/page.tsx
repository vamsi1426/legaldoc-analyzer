"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, GitCompare, FileText, AlertTriangle, Clock } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animations";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [docs, setDocs] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, highRisk: 0, lastDate: "-" });
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      fetchDocs();
    }
  }, [user, loading, router]);

  const fetchDocs = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, "users", user.uid, "documents"),
        orderBy("createdAt", "desc")
      );
      const querySnapshot = await getDocs(q);
      const documents = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      setDocs(documents);
      
      // Compute stats
      const total = documents.length;
      const highRisk = documents.filter((d: any) => d.riskLevel === "High").length;
      const last = documents.length > 0 ? new Date(documents[0].createdAt?.seconds * 1000).toLocaleDateString() : "-";
      
      setStats({ total, highRisk, lastDate: last });
    } catch (error) {
      console.error("Error fetching docs:", error);
    } finally {
      setDataLoading(false);
    }
  };

  if (loading || (user && dataLoading)) {
    return <div className="min-h-screen flex items-center justify-center">Loading Dashboard...</div>;
  }

  if (!user) return null;

  return (
    <div className="container px-4 py-8 mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
           <p className="text-slate-500">Welcome back, {user.displayName || "User"}</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
           <Link href="/analyze" className="flex-1 md:flex-none">
             <Button className="shadow-lg shadow-indigo-100 w-full md:w-auto">
               <Plus className="mr-2 h-4 w-4" /> Upload & Analyze
             </Button>
           </Link>
           <Link href="/compare" className="flex-1 md:flex-none">
             <Button variant="outline" className="w-full md:w-auto">
               <GitCompare className="mr-2 h-4 w-4" /> Compare Docs
             </Button>
           </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
              <FileText className="h-4 w-4 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Risk Docs</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.highRisk}</div>
              <p className="text-xs text-slate-500">Requires attention</p>
            </CardContent>
          </Card>
        </FadeIn>
         <FadeIn delay={0.3}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Analysis</CardTitle>
              <Clock className="h-4 w-4 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.lastDate}</div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Recent Docs */}
      <SlideUp>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {docs.length === 0 ? (
               <div className="text-center py-12 text-slate-500">
                 No documents analyzed yet. Click "Upload & Analyze" to start.
               </div>
            ) : (
                <div className="rounded-md border overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[800px]">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                      <tr>
                        <th className="p-4">File Name</th>
                        <th className="p-4">Type</th>
                        <th className="p-4">Risk Level</th>
                        <th className="p-4">Date</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {docs.map((doc) => (
                        <tr key={doc.id} className="border-t hover:bg-slate-50 transition">
                          <td className="p-4 font-medium text-slate-900">{doc.fileName}</td>
                          <td className="p-4 text-slate-500">{doc.docType}</td>
                          <td className="p-4">
                            <Badge variant={doc.riskLevel === 'High' ? 'destructive' : doc.riskLevel === 'Medium' ? 'warning' : 'success'}>
                              {doc.riskLevel || 'Unknown'}
                            </Badge>
                          </td>
                          <td className="p-4 text-slate-500">
                             {doc.createdAt?.seconds ? new Date(doc.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <Link href={`/insights/${doc.id}`}>
                              <Button variant="ghost" size="sm">Insights</Button>
                            </Link>
                             <Link href={`/risk/${doc.id}`}>
                              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50">Risk</Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
            )}
          </CardContent>
        </Card>
      </SlideUp>
    </div>
  );
}
