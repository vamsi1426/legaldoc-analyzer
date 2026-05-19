import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-white">
            <ShieldAlert className="h-6 w-6" />
            <span className="text-xl font-bold">LegalDoc AI</span>
          </div>
          <p className="text-sm text-slate-400">
            Advanced AI-powered legal document analysis and risk assessment platform.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/dashboard" className="hover:text-white transition">Dashboard</Link></li>
            <li><Link href="/analyze" className="hover:text-white transition">Analyze Document</Link></li>
            <li><Link href="/compare" className="hover:text-white transition">Compare Documents</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition">Disclaimer</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">Contact</h3>
          <p className="text-sm">support@legaldocai.com</p>
          <p className="text-xs text-slate-500 mt-4">
            Disclaimer: This tool provides AI-based insights and does not replace professional legal advice.
          </p>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LegalDoc AI. All rights reserved.
      </div>
    </footer>
  );
}
