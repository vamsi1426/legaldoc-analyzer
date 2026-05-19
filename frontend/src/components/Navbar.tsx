"use client";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { ShieldAlert, LogOut, Menu, X } from "lucide-react";
import * as React from "react";

// Simple dropdown mock if shadcn dropdown is too complex to implement manually
// But I'll try to rely on simple state for dropdown if I can't install full Radix
// actually for "IIT level" I should try to make it nice.
// I'll stick to a simple button for Logout for now to be safe, or just a custom relative div.

export function Navbar() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
           <ShieldAlert className="h-6 w-6 text-indigo-600" />
           <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
             LegalDoc AI
           </span>
        </Link>
        
        {/* Desktop Links (Public) */}
        {!user && (
          <div className="hidden md:flex space-x-6">
            <Link href="/#features" className="text-sm font-medium hover:text-indigo-600 transition">Features</Link>
            <Link href="/#how-it-works" className="text-sm font-medium hover:text-indigo-600 transition">How It Works</Link>
          </div>
        )}

        {/* Right Actions (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          {!user ? (
            <>
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/signup">
                <Button>Sign Up</Button>
              </Link>
            </>
          ) : (
            <>
               <Link href="/dashboard" className="text-sm font-medium hover:text-indigo-600">Dashboard</Link>
               <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{user.email}</span>
                  <Button variant="outline" size="sm" onClick={logout} className="gap-2">
                    <LogOut className="h-4 w-4" /> Logout
                  </Button>
               </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
          <div className="md:hidden border-t bg-white px-4 py-4 space-y-4 shadow-lg animate-accordion-down">
             {!user ? (
                <div className="flex flex-col space-y-3">
                   <Link href="/#features" className="text-sm font-medium p-2 hover:bg-slate-50 rounded" onClick={() => setIsMenuOpen(false)}>Features</Link>
                   <Link href="/#how-it-works" className="text-sm font-medium p-2 hover:bg-slate-50 rounded" onClick={() => setIsMenuOpen(false)}>How It Works</Link>
                   <div className="flex gap-2 pt-2">
                      <Link href="/login" className="flex-1" onClick={() => setIsMenuOpen(false)}><Button variant="outline" className="w-full">Login</Button></Link>
                      <Link href="/signup" className="flex-1" onClick={() => setIsMenuOpen(false)}><Button className="w-full">Sign Up</Button></Link>
                   </div>
                </div>
             ) : (
                <div className="flex flex-col space-y-3">
                    <div className="px-2 text-xs font-semibold text-slate-500">{user.email}</div>
                    <Link href="/dashboard" className="text-sm font-medium p-2 hover:bg-slate-50 rounded" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                    <Button variant="destructive" size="sm" onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full gap-2">
                       <LogOut className="h-4 w-4" /> Logout
                    </Button>
                </div>
             )}
          </div>
      )}
    </nav>
  );
}
