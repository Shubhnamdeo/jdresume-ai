import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  RotateCcw,
  Sparkles,
  Trash2,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { ResultsDashboard } from './components/ResultsDashboard';
import { SAMPLE_PAIRS } from './data/samples';
import { analyzeAtsMatch, type AtsAnalysisResult } from './utils/atsAnalyzer';
import { parseResumeFile, type ParsedResume } from './utils/resumeParser';

const STORAGE_RESUME_TEXT_KEY = 'jdmatcher_resume_text';
const STORAGE_RESUME_META_KEY = 'jdmatcher_resume_meta';

function loadSavedResumeText(): string {
  try {
    return localStorage.getItem(STORAGE_RESUME_TEXT_KEY) ?? '';
  } catch {
    return '';
  }
}

function loadSavedResumeMeta(): ParsedResume | null {
  try {
    const raw = localStorage.getItem(STORAGE_RESUME_META_KEY);
    return raw ? (JSON.parse(raw) as ParsedResume) : null;
  } catch {
    return null;
  }
}

export function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState<string>(loadSavedResumeText);
  const [uploadedFile, setUploadedFile] = useState<ParsedResume | null>(loadSavedResumeMeta);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<AtsAnalysisResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      if (resumeText) {
        localStorage.setItem(STORAGE_RESUME_TEXT_KEY, resumeText);
      } else {
        localStorage.removeItem(STORAGE_RESUME_TEXT_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [resumeText]);

  useEffect(() => {
    try {
      if (uploadedFile) {
        localStorage.setItem(STORAGE_RESUME_META_KEY, JSON.stringify(uploadedFile));
      } else {
        localStorage.removeItem(STORAGE_RESUME_META_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [uploadedFile]);

  const handleFile = async (file: File) => {
    setParseError(null);
    setIsParsing(true);
    try {
      const parsed = await parseResumeFile(file);
      setUploadedFile(parsed);
      setResumeText(parsed.text);
      if (jobDescription.trim()) {
        setResult(analyzeAtsMatch(jobDescription, parsed.text));
      }
    } catch (err) {
      setParseError(
        err instanceof Error ? err.message : 'Unable to parse the uploaded file.',
      );
    } finally {
      setIsParsing(false);
    }
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  const handleLoadSample = (sampleId: string) => {
    const sample = SAMPLE_PAIRS.find((s) => s.id === sampleId);
    if (!sample) return;
    setParseError(null);
    setUploadedFile(null);
    setJobDescription(sample.jobDescription);
    setResumeText(sample.resumeText);
    const analysis = analyzeAtsMatch(sample.jobDescription, sample.resumeText);
    setResult(analysis);
    requestAnimationFrame(() => {
      document.getElementById('ats-results')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleAnalyze = () => {
    if (!jobDescription.trim() || !resumeText.trim()) return;
    const analysis = analyzeAtsMatch(jobDescription, resumeText);
    setResult(analysis);
    requestAnimationFrame(() => {
      document.getElementById('ats-results')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleNewJob = () => {
    setJobDescription('');
    setResult(null);
  };

  const canAnalyze = jobDescription.trim().length >= 30 && resumeText.trim().length >= 30;
  const jdWords = jobDescription.trim() ? jobDescription.trim().split(/\s+/).length : 0;
  const resumeWords = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                JD<span className="text-indigo-600">Matcher</span>
              </span>
              <span className="hidden rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline-block">
                Free ATS Resume Checker
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 md:inline-flex">
              <Lock className="h-3 w-3" />
              100% Private — Runs in Browser
            </span>
            <a
              href="https://shubhnamdeo.github.io/sr-builder/"
              target="_blank"
              rel="noopener noreferrer"
              title="Build or tailor your LaTeX resume & cover letter in SR Builder"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
            >
              SR Builder
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {(jobDescription || result) && (
              <button
                type="button"
                onClick={handleNewJob}
                title="Clear the current Job Description while keeping your saved resume"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New JD
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Focused Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Zap className="h-3.5 w-3.5" />
            Instant ATS Score • Missing Keywords • Exact Rewrites
          </div>
          <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Free ATS Resume Checker
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Paste a job description, upload your resume, and instantly see how well you match.{' '}
            <span className="font-semibold text-slate-800">JDMatcher</span> shows your ATS
            match score, the keywords you are missing, and exactly what to rewrite — so you
            can tailor your resume to any job in minutes.
          </p>

          {/* 1-Click Sample Loaders */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-medium text-slate-400">Try an example:</span>
            {SAMPLE_PAIRS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleLoadSample(sample.id)}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-2xs transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </section>

        {/* Two-Column Input Workspace */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: Job Description */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  1
                </span>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Paste Job Description
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400">{jdWords} words</span>
                {jobDescription && (
                  <button
                    type="button"
                    onClick={() => setJobDescription('')}
                    aria-label="Clear job description"
                    className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here (responsibilities, requirements, preferred skills)..."
              className="mt-3.5 min-h-[340px] w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          {/* Right: Resume Upload + Text */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  2
                </span>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Upload Your Resume
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {resumeText && (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                    Saved
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{resumeWords} words</span>
                {resumeText && (
                  <button
                    type="button"
                    onClick={() => {
                      setResumeText('');
                      setUploadedFile(null);
                      setParseError(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                    aria-label="Clear saved resume"
                    title="Clear saved resume"
                    className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-3.5 flex cursor-pointer items-center justify-between gap-4 rounded-xl border-2 border-dashed p-4 transition ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-50/70'
                  : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleFile(file);
                }}
              />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-2xs ring-1 ring-slate-200/80">
                  {isParsing ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <UploadCloud className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {isParsing
                      ? 'Extracting text from resume...'
                      : 'Drop your resume here, or click to browse'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Supports PDF, DOCX, and TXT (parsed locally in your browser)
                  </p>
                </div>
              </div>
              <span className="hidden rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 sm:inline-block">
                Choose File
              </span>
            </div>

            {uploadedFile && (
              <div className="mt-2.5 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-800">
                <span className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <FileText className="h-3.5 w-3.5 text-emerald-700" />
                  {uploadedFile.fileName}
                </span>
                <span className="font-mono text-[11px] text-emerald-700">
                  {uploadedFile.pageCount ? `${uploadedFile.pageCount}p • ` : ''}
                  {uploadedFile.wordCount} words
                </span>
              </div>
            )}

            {parseError && (
              <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-700">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{parseError}</span>
              </div>
            )}

            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Or paste your resume text here directly (you can also edit extracted text)..."
              className="mt-3 min-h-[224px] w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>
        </section>

        {/* Primary Analyze CTA */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2">
          <button
            type="button"
            disabled={!canAnalyze || isParsing}
            onClick={handleAnalyze}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/25 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            {result ? 'Re-Check ATS Match Score' : 'Check ATS Match Score'}
          </button>
          {!canAnalyze && (
            <p className="text-xs text-slate-400">
              Add both a job description and your resume above (or pick a sample) to run the check.
            </p>
          )}
        </div>

        {/* Results Dashboard */}
        {result && (
          <div className="mt-8">
            <ResultsDashboard result={result} />
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-semibold text-slate-700">JDMatcher</span> — Free ATS Resume
          Checker. All file parsing and keyword matching happens locally in your browser; your
          resume is never uploaded to a server.{' '}
          <a
            href="https://shubhnamdeo.github.io/sr-builder/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline-offset-2 hover:underline"
          >
            Build or tailor in SR Builder ↗
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
