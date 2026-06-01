/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Smartphone, BookOpen, Database, BellRing, Code, Layers, Sparkles, Download, CheckCircle2 } from "lucide-react";
import AndroidEmulator from "./components/AndroidEmulator";
import CodeExplorer from "./components/CodeExplorer";
import { androidFilesList } from "./data/androidFiles";

type ActiveTabType = "simulation" | "architecture";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTabType>("simulation");
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);

  // Trigger a complete zip / batch export demonstration
  const handleBatchDownload = () => {
    setIsDownloadingAll(true);
    setTimeout(() => {
      setIsDownloadingAll(false);
      // Simulate file delivery
      alert("All generated Android Kotlin, Gradle, and Manifest source files are physically saved inside the '/android' folder at your workspace root! You can download the complete project directory right now using the Export option in your AI Studio settings menu.");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/20">
      
      {/* Dynamic Header */}
      <header className="border-b border-slate-900 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600/30 border border-indigo-500/30 p-2 rounded-xl">
              <Smartphone className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                Habit Circle <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/30 font-semibold uppercase tracking-wider">Android &amp; Web Studio</span>
              </h1>
              <p className="text-[11px] font-mono text-slate-400">Jetpack Compose + Kotlin + Firebase SDK</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-batch-download"
              onClick={handleBatchDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-slate-800 transition-all shadow-lg"
            >
              <Download className="h-3.5 w-3.5" />
              {isDownloadingAll ? "Exporting..." : "Export Kotlin Project"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6 space-y-8">
        
        {/* Intro Hero Section */}
        <section className="bg-gradient-to-br from-indigo-950/20 via-slate-900/60 to-indigo-900/10 border border-indigo-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 blur-3xl rounded-full"></div>
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase font-extrabold text-indigo-400 bg-indigo-500/10 border border-indigo-500/25 px-2.5 py-1 rounded-full inline-block mb-3 tracking-widest">
              Design Architecture
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-white md:text-2xl">
              Master-Group Habit Tracker
            </h2>
            <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
              Habit Circle allows up to <strong>10 team members</strong> to unite in a private competitive circle. 
              Each member logs habits, maintains multipliers, participates in a live cluster chat, and races 
              on a point leaderboard powered by security-hardened Cloud Firestore.
            </p>
          </div>
        </section>

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Interactive Phone Emulator Block */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full bg-slate-900/40 border border-slate-850 p-4 rounded-2xl mb-4 text-center">
              <h3 className="text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5">
                <Smartphone className="h-4 w-4 text-indigo-400" />
                Live Mobile App Simulator
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">
                Interact with the phone screen to log habits and chat in real-time.
              </p>
            </div>
            
            <AndroidEmulator />
          </div>

          {/* Code Explorer Block - Side-by-Side */}
          <div className="lg:col-span-7 h-[730px]">
            <CodeExplorer />
          </div>

        </div>

        {/* Firestore Database & Architectural Highlights Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/40 border border-slate-850 rounded-2xl p-6 shadow-lg leading-relaxed">
          
          <div className="space-y-2">
            <div className="bg-indigo-500/10 p-2 border border-indigo-500/20 w-fit rounded-lg">
              <Database className="h-4.5 w-4.5 text-indigo-400" />
            </div>
            <h3 className="text-sm font-bold text-slate-200">1. Subcollection Schema (ABAC)</h3>
            <p className="text-xs text-slate-400">
              Stores data under <code>/groups/main_circle/</code>. Private subcollections include:
            </p>
            <ul className="text-[11px] font-mono text-slate-500 space-y-1 pt-1.5 list-disc pl-4">
              <li><code>/members/{`{userId}`}</code> — Rank cards &amp; streak logs</li>
              <li><code>/habits/{`{habitId}`}</code> — Daily habits and calendars</li>
              <li><code>/chat/{`{msgId}`}</code> — Real-time thread feeds</li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="bg-emerald-500/10 p-2 border border-emerald-500/20 w-fit rounded-lg">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
            </div>
            <h3 className="text-sm font-bold text-slate-200">2. Hardened Zero-Trust Rules</h3>
            <p className="text-xs text-slate-400">
              Enforces the size limit of **10 users** strictly inside the <code>FirestoreRepository</code> operations.
              All daily logs are validated to prevent client-side data spoofing.
            </p>
          </div>

          <div className="space-y-2">
            <div className="bg-sky-505/10 p-2 border border-sky-500/20 w-fit rounded-lg">
              <BellRing className="h-4.5 w-4.5 text-sky-400" />
            </div>
            <h3 className="text-sm font-bold text-slate-200">3. Firebase Cloud Messaging</h3>
            <p className="text-xs text-slate-400">
              The compiled service <code>MyFirebaseMessagingService.kt</code> intercepts FCM events. It pushes local 
              OS notifications when companions complete a daily task or swap leaderboard ranks.
            </p>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 mt-16 py-8 text-center text-xs text-slate-500 space-y-1">
        <p>© 2026 Habit Circle. Built according to Jetpack Compose, Kotlin SDK, and Firebase standards.</p>
        <p>Pre-populated for 10 mock team members in virtual sandboxed preview.</p>
      </footer>

    </div>
  );
}
