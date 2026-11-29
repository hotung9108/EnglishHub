export const MIN_WRITING_WORDS = 20;

export const countWritingWords = (text: string): number => {
  if (!text || !text.trim()) return 0;
  const stripped = text
    .replace(/<[^>]*>/g, ' ')
    .replace(/[*_#~`]/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .trim();
  if (!stripped) return 0;
  return stripped.split(/\s+/).filter(Boolean).length;
};

/**
 * Extracts raw readable text content from plain text (.txt), Word (.docx), or PDF (.pdf) files.
 * Supports standard browser runtime with native DecompressionStream fallback.
 */
export async function extractBinaryDocumentText(file: File): Promise<string> {
  if (!file || file.size === 0) return '';

  const fileName = file.name.toLowerCase();

  // 1. Plain text files (.txt / markdown)
  if (fileName.endsWith('.txt') || fileName.endsWith('.md') || file.type === 'text/plain') {
    if (typeof file.text === 'function') {
      return await file.text();
    }
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve((e.target?.result as string) || '');
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  }

  // 2. Read ArrayBuffer for binary inspection
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  // Fallback: If test environment or mock file contains plain UTF-8 text without zip/pdf signatures
  const isZip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  const isPdf = bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46; // %PDF

  if (!isZip && !isPdf) {
    const rawText = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    // If it contains legible text
    if (/^[a-zA-Z0-9\s.,!?'"()-]+$/.test(rawText.slice(0, 200))) {
      return rawText;
    }
  }

  // 3. Word (.docx) - Search for word/document.xml in ZIP
  if (fileName.endsWith('.docx') && isZip) {
    try {
      const xmlContent = await extractDocxDocumentXml(bytes);
      if (xmlContent) {
        const textRuns = [...xmlContent.matchAll(/<w:t[^>]*>(.*?)<\/w:t>/g)].map((m) => m[1]);
        return textRuns.join(' ');
      }
    } catch (err) {
      console.warn('Could not extract XML from DOCX:', err);
    }
  }

  // 4. PDF (.pdf) - Search for text streams and BT/ET operators
  if (fileName.endsWith('.pdf') && isPdf) {
    try {
      const pdfText = extractPdfText(bytes);
      if (pdfText) {
        return pdfText;
      }
    } catch (err) {
      console.warn('Could not extract text from PDF:', err);
    }
  }

  // Fallback to text decoding
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

/**
 * Parses zip structure to find and decompress word/document.xml
 */
async function extractDocxDocumentXml(bytes: Uint8Array): Promise<string | null> {
  const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 0;

  while (offset + 30 < bytes.length) {
    // Check local file header signature 0x04034b50 (PK\x03\x04)
    if (dataView.getUint32(offset, true) !== 0x04034b50) {
      break;
    }

    const compressionMethod = dataView.getUint16(offset + 8, true);
    const compressedSize = dataView.getUint32(offset + 18, true);
    const fileNameLength = dataView.getUint16(offset + 26, true);
    const extraFieldLength = dataView.getUint16(offset + 28, true);

    const nameBytes = bytes.subarray(offset + 30, offset + 30 + fileNameLength);
    const entryName = new TextDecoder().decode(nameBytes);

    const dataStart = offset + 30 + fileNameLength + extraFieldLength;
    if (entryName === 'word/document.xml') {
      const compressedData = bytes.subarray(dataStart, dataStart + compressedSize);
      if (compressionMethod === 0) {
        return new TextDecoder('utf-8').decode(compressedData);
      }
      if (compressionMethod === 8) {
        if (typeof DecompressionStream !== 'undefined') {
          const ds = new DecompressionStream('deflate-raw');
          const decompressedStream = new Response(new Blob([compressedData as unknown as BlobPart]).stream().pipeThrough(ds));
          return await decompressedStream.text();
        }
      }
    }

    offset = dataStart + compressedSize;
  }

  return null;
}

/**
 * Extracts visible text operators from PDF byte buffer
 */
function extractPdfText(bytes: Uint8Array): string {
  const raw = new TextDecoder('latin1').decode(bytes);
  const words: string[] = [];

  // Match text within BT ... ET blocks: (text) Tj or [(t) 10 (ext)] TJ
  const btEtBlocks = raw.match(/BT[\s\S]*?ET/g) || [];
  for (const block of btEtBlocks) {
    const stringMatches = block.match(/\((.*?)\)\s*(?:Tj|'|")/g) || [];
    for (const sm of stringMatches) {
      const inner = sm.replace(/^\(/, '').replace(/\)\s*(?:Tj|'|")$/, '');
      words.push(inner.replace(/\\([()\\])/g, '$1'));
    }

    const arrayMatches = block.match(/\[(.*?)\]\s*TJ/g) || [];
    for (const am of arrayMatches) {
      const parts = am.match(/\((.*?)\)/g) || [];
      for (const p of parts) {
        const inner = p.slice(1, -1);
        words.push(inner.replace(/\\([()\\])/g, '$1'));
      }
    }
  }

  if (words.length > 0) {
    return words.join(' ');
  }

  // Fallback: look for literal strings / words
  const literalStrings = raw.match(/\(([^)]{2,})\)/g) || [];
  return literalStrings.map((s) => s.slice(1, -1)).join(' ');
}
