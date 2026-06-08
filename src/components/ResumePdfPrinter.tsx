import { Download, Eye, CheckCircle } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export default function ResumePdfPrinter() {
  const [copied, setCopied] = useState<boolean>(false);

  /**
   * Opens the resume in an isolated popup with EXACTLY the same styles as the
   * on-screen preview, then triggers the native Print / Save-as-PDF dialog.
   *
   * Strategy:
   *  1. Copy every <style> tag that Vite/Tailwind injected into the live page.
   *  2. Copy the #printable-resume-node via outerHTML (classes intact).
   *  3. Override just three things for printing:
   *       • @page margin: 0  (no extra browser margin on top of the card padding)
   *       • Strip the card's visual chrome (shadow, border, rounded corners)
   *       • overflow: hidden + max-height: 297mm → hard single-page clip
   */
  const triggerPrint = () => {
    const element = document.getElementById("printable-resume-node");
    if (!element) return;

    // Grab every <style> tag Vite/Tailwind currently has in the document.
    // This is the key step — it makes ALL Tailwind classes work in the popup.
    const inlineStyles = Array.from(document.querySelectorAll("style"))
      .map((s) => s.outerHTML)
      .join("\n");

    // Also grab any <link rel="stylesheet"> (used in production builds).
    const linkTags = Array.from(
      document.querySelectorAll('link[rel="stylesheet"]')
    )
      .map(
        (l) =>
          `<link rel="stylesheet" href="${(l as HTMLLinkElement).href}">`
      )
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Hariharan Nandagopal – Resume</title>
  ${linkTags}
  ${inlineStyles}
  <style>
    /* ── Print overrides ─────────────────────────────── */
    @page {
      size: A4 portrait;
      margin: 0;           /* The card's own padding acts as the margin */
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: white !important;
      /* Hard-clamp to A4: nothing bleeds past this */
      width: 210mm !important;
      height: 297mm !important;
      overflow: hidden !important;
    }
    /* Strip card chrome — shadow, border, rounding don't belong in a PDF */
    #printable-resume-node {
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      /* Remove the scrollable-container height limit */
      min-height: 0 !important;
      max-height: 297mm !important;
      overflow: hidden !important;
      margin: 0 auto !important;
    }
  </style>
</head>
<body>
  ${element.outerHTML}
</body>
</html>`;

    const popup = window.open(
      "",
      "_blank",
      "width=900,height=750,scrollbars=yes"
    );
    if (!popup) {
      alert(
        "Popup was blocked. Please allow popups for this site and try again."
      );
      return;
    }

    popup.document.open();
    popup.document.write(html);
    popup.document.close();

    // Give styles time to load, then print.
    popup.onload = () => {
      popup.focus();
      popup.print();
      popup.onafterprint = () => popup.close();
    };
  };

  /**
   * Downloads the same HTML as a file so the user can open it in a browser
   * and save as PDF there too.
   */
  const downloadHtmlResume = () => {
    const element = document.getElementById("printable-resume-node");
    if (!element) return;

    const inlineStyles = Array.from(document.querySelectorAll("style"))
      .map((s) => s.outerHTML)
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Hariharan Nandagopal – Resume</title>
  ${inlineStyles}
  <style>
    @page { size: A4 portrait; margin: 0; }
    html, body {
      margin: 0 !important; padding: 0 !important;
      background: white !important;
      width: 210mm !important; height: 297mm !important;
      overflow: hidden !important;
    }
    #printable-resume-node {
      box-shadow: none !important; border: none !important;
      border-radius: 0 !important; min-height: 0 !important;
      max-height: 297mm !important; overflow: hidden !important;
      margin: 0 auto !important;
    }
  </style>
</head>
<body>${element.outerHTML}</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Hariharan_Nandagopal_Resume.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hariharan18074@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl max-w-4xl mx-auto">
      {/* Settings / Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5 mb-6">
        <div className="text-left">
          <h4 className="text-md font-sans font-semibold text-slate-800 dark:text-slate-200">Official Resume Exporter</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Download the official resume as a clean, styled vector PDF document or copy contact emails instantly.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 justify-center sm:justify-end">
          <button
            onClick={triggerPrint}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-sans text-xs font-semibold rounded-xl shadow transition cursor-pointer active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF Resume</span>
          </button>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-sans text-xs font-semibold rounded-xl tracking-tight transition cursor-pointer active:scale-95"
          >
            {copied ? (
              <>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied Email!</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Copy Email Details</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* PDF Guidelines Alert */}
      <div className="bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-150 dark:border-indigo-900/30 rounded-xl px-4 py-3 mb-6 flex gap-3 text-xs leading-relaxed text-slate-600 dark:text-indigo-400">
        <span className="text-sm">💡</span>
        <p>
          <strong>To save as a pristine PDF:</strong> Click <b>Download PDF Resume</b>. In your browser print dialog, set the destination to <b>&quot;Save as PDF&quot;</b> or <b>&quot;Microsoft Print to PDF&quot;</b>, deselect &quot;Headers and footers&quot; in more settings, and click Save.
        </p>
      </div>

      {/* On-screen Visual Page Preview of the Resume */}
      <div className="bg-slate-50 dark:bg-slate-950/40 p-2 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 max-h-[600px] overflow-y-auto shadow-inner">
        
        {/* Printable/Formatted Paper Document (Uses standard fonts for clean vectors) */}
        <div 
          id="printable-resume-node" 
          className="bg-white text-slate-900 font-serif max-w-[210mm] min-h-[297mm] mx-auto p-8 sm:p-12 shadow-md border border-slate-200 text-left print:shadow-none print:border-none print:p-0 print:m-0"
          style={{ letterSpacing: "0.015em" }}
        >
          {/* Resume Header */}
          <div className="text-center border-b-[1.5px] border-slate-900 pb-5 mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold font-sans tracking-wide text-slate-900 uppercase">HARIHARAN NANDAGOPAL</h1>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs font-sans text-slate-600 mt-2">
              <a href="mailto:hariharan18074@gmail.com" className="hover:underline">hariharan18074@gmail.com</a>
              <span className="hidden sm:inline text-slate-400">|</span>
              <a href="https://linkedin.com/in/hariharan-nandagopal" target="_blank" rel="noopener noreferrer" className="hover:underline">linkedin.com/in/hariharan-nandagopal</a>
              <span className="hidden sm:inline text-slate-400">|</span>
              <span>Chennai, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Section: Education */}
            <div>
              <h2 className="text-md font-sans font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2.5">EDUCATION</h2>
              <div className="space-y-3.5">
                <div className="flex justify-between items-start text-sm">
                  <div>
                    <h3 className="font-bold font-sans text-slate-900">Rajalakshmi Engineering College</h3>
                    <p className="text-slate-600 italic">B.Tech in Computer Science and Business Systems</p>
                  </div>
                  <div className="text-right font-sans text-[11px] font-semibold text-slate-700">
                    <p>Expected Mar 2028</p>
                    <p className="font-bold text-slate-900">CGPA: 9.50 / 10</p>
                  </div>
                </div>

                <div className="flex justify-between items-start text-sm">
                  <div>
                    <h3 className="font-bold font-sans text-slate-900">Velammal Vidhyashram</h3>
                    <p className="text-slate-600 italic">Higher Secondary (Class XII)</p>
                  </div>
                  <div className="text-right font-sans text-[11px] font-semibold text-slate-700">
                    <p>Mar 2024</p>
                    <p className="font-bold text-slate-900">94%</p>
                  </div>
                </div>

                <div className="flex justify-between items-start text-sm">
                  <div>
                    <h3 className="font-bold font-sans text-slate-900">Velammal Vidhyashram</h3>
                    <p className="text-slate-600 italic">SSLC (Class X)</p>
                  </div>
                  <div className="text-right font-sans text-[11px] font-semibold text-slate-700">
                    <p>Mar 2022</p>
                    <p className="font-bold text-slate-900">91.8%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Skills */}
            <div>
              <h2 className="text-md font-sans font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2.5">TECHNICAL SKILLS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Languages:</strong>
                  <span className="text-slate-700 font-serif">Python, Java, C</span>
                </div>
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Databases / OS:</strong>
                  <span className="text-slate-700 font-serif">MySQL, Linux, Windows</span>
                </div>
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Machine Learning:</strong>
                  <span className="text-slate-700 font-serif">Supervised Learning, NLP, Computer Vision</span>
                </div>
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Frameworks:</strong>
                  <span className="text-slate-700 font-serif">PyTorch, TensorFlow, Pandas, NumPy, Matplotlib</span>
                </div>
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Concepts:</strong>
                  <span className="text-slate-700 font-serif">Data Structures, OOPs, Cybersecurity Fundamentals</span>
                </div>
                <div className="flex items-start gap-1">
                  <strong className="font-sans text-slate-800 w-24 shrink-0">Soft Skills:</strong>
                  <span className="text-slate-700 font-serif">Critical Thinking, Problem Solving, Communication</span>
                </div>
              </div>
            </div>

            {/* Section: Projects */}
            <div>
              <h2 className="text-md font-sans font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2.5">PROJECTS</h2>
              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold font-sans text-slate-900 text-[13px]">SDLC Risk Intelligence Platform</h3>
                    <span className="font-sans italic text-slate-500 font-semibold text-[10px]">Python • XGBoost • Machine Learning</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-serif text-[11px]">
                    Developed an AI-driven SDLC recommendation system using an XGBoost model that analyzes 28 project parameters to suggest the most suitable development methodology. The system achieves ~85-90% accuracy, provides probability rankings, and generates predictions in under 1 second with a reliability fallback mechanism.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold font-sans text-slate-900 text-[13px]">WorkNest - Team Collaboration Platform</h3>
                    <span className="font-sans italic text-slate-500 font-semibold text-[10px]">Full-Stack • Real-time Communication</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-serif text-[11px]">
                    Built a smart team collaboration platform integrating project management, real-time communication, and file sharing into a unified workspace. Designed for intuitive task organization and seamless team workflows.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold font-sans text-slate-900 text-[13px]">AI Exam Proctor</h3>
                    <span className="font-sans italic text-slate-500 font-semibold text-[10px]">Python • CV • Face Detection • Gaze Tracking</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-serif text-[11px]">
                    Engineered an AI-powered online exam proctoring system with real-time monitoring modules including face detection and gaze tracking to automatically detect suspicious behavior and generate a quantitative suspicion score for secure, scalable examinations.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold font-sans text-slate-900 text-[13px]">Deep Learning Models for Alzheimer&apos;s Prediction</h3>
                    <span className="font-sans italic text-slate-500 font-semibold text-[10px]">Python • TensorFlow • Deep Learning • Medical AI</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-serif text-[11px]">
                    Built deep learning models for early Alzheimer&apos;s detection, applying neural network architectures to medical data for diagnostic support and predictive analysis.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold font-sans text-slate-900 text-[13px]">AI Resume Builder</h3>
                    <span className="font-sans italic text-slate-500 font-semibold text-[10px]">Python • NLP</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-serif text-[11px]">
                    Developed an intelligent resume generation tool leveraging NLP to help users craft optimized, role-specific resumes with automated structuring and tailored content suggestions.
                  </p>
                </div>
              </div>
            </div>

            {/* Section: Certifications */}
            <div>
              <h2 className="text-md font-sans font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2.5">CERTIFICATIONS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-xs text-slate-700 font-serif">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Python (Basic) — HackerRank</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Hands-on Data Science — LinkedIn Learning</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Python Basic — Infosys Springboard</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Career Essentials in Cybersecurity — Microsoft &amp; LinkedIn</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
