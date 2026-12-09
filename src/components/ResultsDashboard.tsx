import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type { AtsAnalysisResult, KeywordCategory } from '../utils/atsAnalyzer';
import { ScoreGauge } from './ScoreGauge';

interface ResultsDashboardProps {
  result: AtsAnalysisResult;
}

const CATEGORY_LABEL: Record<KeywordCategory, string> = {
  hard_skill: 'Technical Skill',
  domain: 'Domain / Role',
  soft_skill: 'Leadership & Soft',
};

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [keywordFilter, setKeywordFilter] = useState<'all' | 'required'>('all');

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const filteredMissing =
    keywordFilter === 'required'
      ? result.missingKeywords.filter((k) => k.importance === 'required')
      : result.missingKeywords;

  const subScoreRows = [
    { label: 'Keyword Match', weight: '55%', value: result.subScores.keywordMatch },
    { label: 'Impact & Metrics', weight: '15%', value: result.subScores.impactMetrics },
    { label: 'ATS Formatting', weight: '15%', value: result.subScores.atsFormatting },
    { label: 'Role Alignment', weight: '15%', value: result.subScores.roleAlignment },
  ];

  return (
    <section id="ats-results" className="space-y-6 pt-2">
      {/* 1. Score Overview Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-center border-b border-slate-100 pb-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              ATS Match Score
            </p>
            <ScoreGauge score={result.overallScore} grade={result.grade} />
          </div>

          <div className="space-y-5 lg:col-span-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Match Summary &amp; Breakdown
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{result.summary}</p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {subScoreRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-700">
                      {row.label}{' '}
                      <span className="text-slate-400">({row.weight})</span>
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {row.value}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        row.value >= 75
                          ? 'bg-emerald-500'
                          : row.value >= 55
                            ? 'bg-indigo-500'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium">
                <Target className="h-3.5 w-3.5 text-indigo-600" />
                Required keywords: {result.stats.requiredMatchRate}% matched
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                Quantified bullets: {result.stats.quantifiedBullets}/{result.stats.totalBullets}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium">
                <FileCheck2 className="h-3.5 w-3.5 text-slate-500" />
                Resume length: {result.stats.resumeWordCount} words
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Years of Experience Comparison */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Years of Experience
              </h2>
              <p className="text-xs text-slate-500">
                Required by the job description vs. detected on your resume.
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              result.experienceMatch.status === 'meets'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : result.experienceMatch.status === 'close'
                  ? 'border-amber-200 bg-amber-50 text-amber-700'
                  : result.experienceMatch.status === 'below'
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {result.experienceMatch.status === 'meets' && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> Meets Requirement
              </>
            )}
            {result.experienceMatch.status === 'close' && (
              <>
                <AlertCircle className="h-3.5 w-3.5" /> Close Match (Within 1 yr)
              </>
            )}
            {result.experienceMatch.status === 'below' && (
              <>
                <XCircle className="h-3.5 w-3.5" /> Below JD Requirement
              </>
            )}
            {result.experienceMatch.status === 'unspecified' && 'Check Manually'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Required in JD
            </span>
            <p className="font-display mt-1 text-2xl font-extrabold text-slate-900">
              {result.experienceMatch.jdLabel}
            </p>
            {result.experienceMatch.jdSnippet ? (
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">
                “{result.experienceMatch.jdSnippet}”
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-400">
                No explicit years requirement found in JD.
              </p>
            )}
          </div>

          <div
            className={`rounded-xl border p-4 ${
              result.experienceMatch.status === 'meets'
                ? 'border-emerald-200 bg-emerald-50/40'
                : result.experienceMatch.status === 'below'
                  ? 'border-rose-200 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Your Resume Has
            </span>
            <p className="font-display mt-1 text-2xl font-extrabold text-slate-900">
              {result.experienceMatch.resumeLabel}
            </p>
            <p className="mt-1.5 text-xs text-slate-600">
              {result.experienceMatch.resumeSource}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Skills & Keyword Diff (Green vs Red) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Skills &amp; Keyword Diff
            </h2>
            <p className="text-sm text-slate-500">
              Green = skills you already have • Red = missing from your resume. Click any skill or copy a full list.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setKeywordFilter('all')}
                className={`rounded-md px-3 py-1.5 transition ${
                  keywordFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                All ({result.missingKeywords.length + result.matchedKeywords.length})
              </button>
              <button
                type="button"
                onClick={() => setKeywordFilter('required')}
                className={`rounded-md px-3 py-1.5 transition ${
                  keywordFilter === 'required'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Required Only
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Skills You Have (Green — All Skills Detected on Your Resume) */}
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Skills You Have ({result.resumeSkills.length})
                </h3>
              </div>
              {result.resumeSkills.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'matched-all',
                      result.resumeSkills.map((k) => k.term).join(', '),
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-xs font-medium text-emerald-700 transition hover:bg-emerald-50"
                >
                  {copiedId === 'matched-all' ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy Your Skills
                    </>
                  )}
                </button>
              )}
            </div>

            {result.resumeSkills.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                No skills detected yet. Add a Skills section or paste plain text.
              </p>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {result.resumeSkills.map((sk) => {
                  const chipId = `matched-${sk.term}`;
                  return (
                    <button
                      type="button"
                      key={sk.term}
                      onClick={() => handleCopy(chipId, sk.term)}
                      title={
                        sk.matchesJd
                          ? `Matches JD • Found ${sk.count}x on resume | Click to copy`
                          : `On your resume (${sk.count}x) | Click to copy`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium shadow-2xs transition ${
                        sk.matchesJd
                          ? 'border-emerald-300 bg-emerald-100/70 text-emerald-950 hover:border-emerald-500'
                          : 'border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400 hover:bg-emerald-50'
                      }`}
                    >
                      <Check className="h-3 w-3 text-emerald-600" />
                      {copiedId === chipId ? 'Copied!' : sk.term}
                      {sk.matchesJd && (
                        <span className="rounded bg-emerald-600 px-1 py-0.5 text-[9px] font-bold uppercase text-white">
                          JD
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Missing Skills (Red — Need to Add) */}
          <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Missing Skills ({filteredMissing.length})
                </h3>
              </div>
              {filteredMissing.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'missing-all',
                      filteredMissing.map((k) => k.term).join(', '),
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-700 transition hover:bg-rose-50"
                >
                  {copiedId === 'missing-all' ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy Missing
                    </>
                  )}
                </button>
              )}
            </div>

            {filteredMissing.length === 0 ? (
              <p className="mt-4 text-sm text-emerald-700">
                No missing skills in this view — great job!
              </p>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {filteredMissing.map((kw) => {
                  const chipId = `missing-${kw.term}`;
                  return (
                    <button
                      type="button"
                      key={kw.term}
                      onClick={() => handleCopy(chipId, kw.term)}
                      title={`${CATEGORY_LABEL[kw.category]} • Mentioned ${kw.jdCount}x in JD | Click to copy`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-medium text-rose-900 shadow-2xs transition hover:border-rose-400 hover:bg-rose-50"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          kw.importance === 'required' ? 'bg-rose-500' : 'bg-amber-400'
                        }`}
                      />
                      {copiedId === chipId ? 'Copied!' : kw.term}
                      <span className="font-mono text-[10px] text-rose-500">
                        {kw.jdCount}x
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <p className="mt-4 text-[11px] text-slate-500">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-rose-500 align-middle" />{' '}
              Required &nbsp;•&nbsp;{' '}
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 align-middle" />{' '}
              Preferred / Bonus
            </p>
          </div>
        </div>

        {/* Ready-to-Paste Combined Skills Diff */}
        {(result.resumeSkills.length > 0 || filteredMissing.length > 0) && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Side-by-Side Skills Diff (Green = Your Skills, Red = Missing from Resume)
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'combined-skills',
                    [
                      ...result.resumeSkills.map((k) => k.term),
                      ...filteredMissing.map((k) => k.term),
                    ].join(' • '),
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                {copiedId === 'combined-skills' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied Combined Skills
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Combined Skills
                  </>
                )}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
              {result.resumeSkills.map((k) => (
                <span
                  key={`diff-m-${k.term}`}
                  className="rounded-md border border-emerald-300 bg-emerald-100/80 px-2 py-0.5 font-medium text-emerald-900"
                >
                  ✓ {k.term}
                </span>
              ))}
              {filteredMissing.map((k) => (
                <span
                  key={`diff-x-${k.term}`}
                  className="rounded-md border border-rose-300 bg-rose-100/80 px-2 py-0.5 font-medium text-rose-900"
                >
                  + {k.term}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. Exactly What to Rewrite */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Exactly What to Rewrite
            </h2>
            <p className="text-sm text-slate-500">
              Targeted edits anchored to your actual resume lines to boost ATS &amp; recruiter impact.
            </p>
          </div>
        </div>

        {result.rewrites.length === 0 ? (
          <p className="mt-5 text-sm text-slate-600">
            Your bullets already include strong action verbs and measurable metrics!
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            {result.rewrites.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 transition hover:border-indigo-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                        item.priority === 'high'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.priority} priority
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {item.section}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.after)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied Rewrite
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Rewrite
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
                  <div className="rounded-lg border border-rose-200/70 bg-rose-50/60 p-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                      Current Resume Line
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {item.before}
                    </p>
                  </div>

                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5">
                    <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Suggested Rewrite <ArrowRight className="h-3 w-3" />
                    </span>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
                      {item.after}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{item.reason}</span>
                  {item.keywordsAdded.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-medium text-slate-400">
                        Keywords added:
                      </span>
                      {item.keywordsAdded.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700"
                        >
                          +{kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. ATS Structure & Section Checklist */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-lg font-bold text-slate-900">
          ATS Parseability &amp; Section Checklist
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Ensures automated Applicant Tracking Systems can read your resume without dropping fields.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {result.sectionChecks.map((check) => (
            <div
              key={check.name}
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                check.passed
                  ? 'border-emerald-200/70 bg-emerald-50/30'
                  : 'border-amber-200 bg-amber-50/40'
              }`}
            >
              {check.passed ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900">{check.name}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {check.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
