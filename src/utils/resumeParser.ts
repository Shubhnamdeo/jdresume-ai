import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure pdf.js worker via Vite-compatible URL resolution
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export interface ParsedResume {
  text: string;
  fileName: string;
  fileType: 'pdf' | 'docx' | 'txt';
  pageCount?: number;
  wordCount: number;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Extracts plain text from an uploaded resume file (.pdf, .docx, .txt, .md).
 * Runs 100% locally in the browser.
 */
export async function parseResumeFile(file: File): Promise<ParsedResume> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File is larger than 10 MB. Please upload a smaller resume.');
  }

  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';

  if (ext === 'pdf' || file.type === 'application/pdf') {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean);
      pages.push(strings.join(' '));
    }

    const text = normalizeExtractedText(pages.join('\n\n'));
    if (!text) {
      throw new Error(
        'No selectable text found in this PDF. It may be a scanned image — try pasting your resume text or exporting a text-based PDF.',
      );
    }

    return {
      text,
      fileName: file.name,
      fileType: 'pdf',
      pageCount: pdf.numPages,
      wordCount: countWords(text),
    };
  }

  if (
    ext === 'docx' ||
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    const text = normalizeExtractedText(result.value);
    if (!text) {
      throw new Error('Could not extract text from this DOCX file.');
    }

    return {
      text,
      fileName: file.name,
      fileType: 'docx',
      wordCount: countWords(text),
    };
  }

  if (ext === 'txt' || ext === 'md' || file.type.startsWith('text/')) {
    const raw = await file.text();
    const text = normalizeExtractedText(raw);
    if (!text) {
      throw new Error('The uploaded text file appears to be empty.');
    }

    return {
      text,
      fileName: file.name,
      fileType: 'txt',
      wordCount: countWords(text),
    };
  }

  throw new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.');
}

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function countWords(text: string): number {
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}
