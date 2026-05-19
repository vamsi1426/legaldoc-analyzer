import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideUp } from "@/components/animations";
import { ShieldCheck, FileText, Search, Scale, ArrowRight, Upload, Zap, Lock } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-slate-50">
        <div className="container px-4 mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-indigo-100 text-indigo-700 mb-4">
                  <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2"></span>
                  New: Enhanced Risk Scoring
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                  Analyze Legal Documents in <span className="text-indigo-600">Seconds</span>
                </h1>
                <p className="text-lg text-slate-600 max-w-xl">
                  AI-powered summaries, clause extraction, entity mapping, risk alerts, and compliance checks.
                  Simplify your legal review process today.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link href="/signup">
                    <Button size="lg" className="h-12 px-8 text-lg rounded-full shadow-indigo-200 shadow-lg">
                      Get Started Free
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" size="lg" className="h-12 px-8 text-lg rounded-full">
                      Login
                    </Button>
                  </Link>
                </div>
                <div className="pt-8 flex items-center gap-4 text-xs font-medium text-slate-500 uppercase tracking-wide">
                  <span>Contracts</span> • <span>Agreements</span> • <span>Case Files</span> • <span>NDAs</span>
                </div>
              </FadeIn>
            </div>
            
            <div className="lg:w-1/2 relative">
               <FadeIn delay={0.2}>
                  <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 pointer-events-none"></div>
                    <div className="bg-slate-50 rounded-lg p-6 space-y-4">
                        {/* Mock UI */}
                        <div className="flex justify-between items-center border-b pb-4">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <div className="font-semibold text-slate-900">NDA_Agreement_Final.pdf</div>
                                    <div className="text-xs text-slate-500">Analyzed just now</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-red-600">High Risk</div>
                                <div className="text-xs text-slate-500">Score: 78/100</div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                                <div className="text-xs font-semibold text-indigo-600 mb-1">KEY CLAUSE: INDEMNITY</div>
                                <div className="text-sm text-slate-600">...Provider agrees to indemnify Client against all losses...</div>
                            </div>
                            <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                                <div className="text-xs font-semibold text-indigo-600 mb-1">COMPLIANCE ALERT</div>
                                <div className="text-sm text-slate-600 flex items-center">
                                   <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                   Missing Termination Rights
                                </div>
                            </div>
                        </div>
                    </div>
                  </div>
               </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Powerful Legal Insights</h2>
            <p className="text-slate-600">Everything you need to review contracts faster and safer.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<FileText className="h-6 w-6 text-indigo-600" />}
              title="Smart Summaries"
              desc="Get abstractive and extractive summaries instantly."
            />
            <FeatureCard 
              icon={<Search className="h-6 w-6 text-indigo-600" />}
              title="Clause Extraction"
              desc="Automatically identify and classify key clauses."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6 text-indigo-600" />}
              title="Risk & Compliance"
              desc="Detect high-risk terms and missing compliance items."
            />
            <FeatureCard 
              icon={<Scale className="h-6 w-6 text-indigo-600" />}
              title="Doc Comparison"
              desc="Compare two versions and highlight risky changes."
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="container px-4 mx-auto">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8">
             <StepCard number="1" title="Upload Document" desc="Drag & drop your PDF, DOCX, or TXT file." icon={<Upload />} />
             <StepCard number="2" title="AI Analysis" desc="Our NLP engine processes text, extracting entities and risk." icon={<Zap />} />
             <StepCard number="3" title="View Insights" desc="Get a detailed report with risk scores and action items." icon={<FileText />} />
           </div>
           
           <div className="text-center mt-12">
             <Link href="/signup">
               <Button size="lg" className="rounded-full px-8">Start Analyzing Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
             </Link>
           </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-indigo-900 text-white text-center">
        <div className="container px-4 mx-auto">
           <h2 className="text-3xl font-bold mb-6">Ready to simplify legal review?</h2>
           <Link href="/signup">
             <Button size="lg" variant="secondary" className="rounded-full px-10 h-12 text-indigo-900 font-bold">
               Create Free Account
             </Button>
           </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <SlideUp className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition">
      <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-slate-900">{title}</h3>
      <p className="text-slate-600 text-sm mb-4">{desc}</p>
      <Link href="#how-it-works" className="text-indigo-600 font-medium text-sm hover:underline">Learn more &rarr;</Link>
    </SlideUp>
  )
}

function StepCard({ number, title, desc, icon }: any) {
  return (
    <SlideUp className="text-center p-6 relative">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-white shadow-lg text-indigo-600 mb-6 text-2xl font-bold border border-slate-100">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-600">{desc}</p>
    </SlideUp>
  )
}
