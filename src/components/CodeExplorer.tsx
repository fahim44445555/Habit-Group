/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Folder, FolderOpen, FileCode, Copy, Search, Check, Download } from "lucide-react";
import { androidFilesList } from "../data/androidFiles";
import { AndroidFile } from "../types";

interface CodeExplorerProps {
  onSelectFile?: (file: AndroidFile) => void;
}

export default function CodeExplorer({ onSelectFile }: CodeExplorerProps) {
  const [activeFile, setActiveFile] = useState<AndroidFile>(androidFilesList[2]); // Default Models.kt
  const [searchTerm, setSearchTerm] = useState("");
  const [copied, setCopied] = useState(false);
  const [foldersOpen, setFoldersOpen] = useState({
    root: true,
    app: true,
    src: true,
    main: true,
    java: true,
    appPackage: true,
    model: true,
    repository: true,
    viewmodel: true,
    service: true,
    ui: true,
    screens: true,
  });

  const filteredFiles = androidFilesList.filter(
    (file) =>
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const downloadFile = (file: AndroidFile) => {
    const element = document.createElement("a");
    const blob = new Blob([file.content], { type: "text/plain" });
    element.href = URL.createObjectURL(blob);
    element.download = file.name.includes("build.gradle") ? "build.gradle.kts" : file.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const toggleFolder = (key: keyof typeof foldersOpen) => {
    setFoldersOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col h-full bg-[#2D3436] border-2 border-indigo-100 rounded-[2rem] overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-[#242b2c] flex items-center justify-between">
        <div>
          <h2 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-wide">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#6366F1]"></span>
            Android Source Directory
          </h2>
          <p className="text-xs text-slate-300 mt-1 font-semibold">Kotlin &amp; Jetpack Compose structure (10-user limited)</p>
        </div>
      </div>

      {/* Sub-Header / Search */}
      <div className="p-3 border-b border-white/10 bg-black/20">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search android sources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-black/30 border border-white/10 text-xs text-white placeholder-slate-400 rounded-xl focus:outline-none focus:border-[#6366F1] transition-colors font-semibold"
          />
        </div>
      </div>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden min-h-0">
        {/* Navigation Tree */}
        <div className="w-full lg:w-64 border-r border-white/10 p-3 overflow-y-auto bg-black/10 font-mono text-xs text-slate-200 select-none min-h-[160px] lg:min-h-0">
          <div className="mb-2 text-[10px] uppercase tracking-widest text-[#6366F1] font-black px-2 mb-3">Project Files</div>
          
          {/* Virtual File Tree */}
          <div className="space-y-1.5">
            {filteredFiles.map((file) => {
              const isActive = activeFile.path === file.path;
              return (
                <div
                  key={file.path}
                  id={`android-file-${file.name.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => {
                    setActiveFile(file);
                    if (onSelectFile) onSelectFile(file);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-all ${
                    isActive
                      ? "bg-[#6366F1] text-white font-bold"
                      : "hover:bg-white/15 text-slate-300 hover:text-white"
                  }`}
                >
                  <FileCode className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span className="truncate">{file.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Code Previewer */}
        <div className="flex-1 flex flex-col overflow-hidden bg-black/25 min-h-0">
          <div className="flex items-center justify-between p-3 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-[#6366F1] text-white font-black uppercase px-2 py-0.5 rounded-full tracking-wide">
                {activeFile.language.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-slate-300 truncate max-w-xs md:max-w-none">
                {activeFile.path}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                id="btn-copy-android-code"
                onClick={() => handleCopy(activeFile.content)}
                className="p-1.5 px-3 bg-white/10 hover:bg-white/20 border border-white/15 text-[10px] rounded-xl text-white font-bold flex items-center gap-1 transition-all"
                title="Copy selection"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                id="btn-download-android-code"
                onClick={() => downloadFile(activeFile)}
                className="p-1.5 px-3 bg-[#6366F1] hover:bg-[#4F46E5] text-[10px] rounded-xl text-white font-bold flex items-center gap-1 transition-all"
                title="Download this file"
              >
                <Download className="h-3 w-3" />
                Download
              </button>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-auto font-mono text-xs leading-relaxed text-slate-100 selection:bg-indigo-500/40 scrollbar-thin">
            <pre className="text-[11px] font-mono whitespace-pre select-text h-full block">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
