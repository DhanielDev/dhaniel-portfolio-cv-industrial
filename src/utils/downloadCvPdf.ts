import { jsPDF } from 'jspdf';
import type { PortfolioStore } from '../data/portfolioData';
import { getNextImageFallback } from './imageFallback';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 16;
const MARGIN_TOP = 15;
const MARGIN_BOTTOM = 16;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const MAX_Y = PAGE_H - MARGIN_BOTTOM;

const COLOR_INK: [number, number, number] = [11, 17, 32]; // #0B1120
const COLOR_BODY: [number, number, number] = [51, 65, 85]; // #334155
const COLOR_MUTED: [number, number, number] = [71, 85, 105]; // #475569
const COLOR_ACCENT: [number, number, number] = [29, 78, 216]; // #1D4ED8
const COLOR_DOT: [number, number, number] = [37, 99, 235]; // #2563EB
const COLOR_RULE: [number, number, number] = [203, 213, 225]; // #CBD5E1

function loadImageElement(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
  });
}

async function loadCroppedPortraitDataUrl(
  src: string,
  targetRatio = 4 / 4.8
): Promise<string | null> {
  if (!src) return null;
  try {
    let candidate: string | null = src;
    let img: HTMLImageElement | null = null;
    while (candidate) {
      try {
        img = await loadImageElement(candidate);
        break;
      } catch {
        candidate = getNextImageFallback(candidate, src);
      }
    }
    if (!img) return null;

    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;
    if (!natW || !natH) return null;

    // Crop to object-cover object-top
    let sx = 0;
    let sy = 0;
    let sw = natW;
    let sh = natH;
    const srcRatio = natW / natH;

    if (srcRatio > targetRatio) {
      sw = natH * targetRatio;
      sx = (natW - sw) / 2;
    } else {
      sh = natW / targetRatio;
      sy = 0; // align top like CSS object-top
    }

    const outW = 720;
    const outH = Math.round(outW / targetRatio);
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

    return canvas.toDataURL('image/jpeg', 0.96);
  } catch {
    return null;
  }
}

export async function downloadWebCvPdf(store: PortfolioStore): Promise<void> {
  const {
    profile,
    experiences,
    organizations,
    publications,
    education,
    languages
  } = store;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  let y = MARGIN_TOP;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > MAX_Y) {
      doc.addPage();
      y = MARGIN_TOP;
    }
  };

  const drawSectionHeading = (title: string) => {
    // Prevent orphan heading at bottom of page
    ensureSpace(16);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_INK);
    doc.text(title.toUpperCase(), MARGIN_X, y);
    y += 1.8;
    doc.setDrawColor(...COLOR_INK);
    doc.setLineWidth(0.35);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 4.5;
  };

  const drawBulletParagraph = (text: string, boldPrefix?: string) => {
    const bulletIndent = 4.2;
    const textW = CONTENT_W - bulletIndent;
    const lineH = 4.15;

    doc.setFontSize(8.8);

    if (boldPrefix) {
      const prefix = `${boldPrefix}: `;
      doc.setFont('helvetica', 'bold');
      const prefixW = doc.getTextWidth(prefix);
      const firstLineAvail = Math.max(20, textW - prefixW);

      doc.setFont('helvetica', 'normal');
      const words = text.split(/\s+/);
      let firstLine = '';
      let idx = 0;

      while (idx < words.length) {
        const candidate = firstLine ? `${firstLine} ${words[idx]}` : words[idx];
        if (doc.getTextWidth(candidate) <= firstLineAvail) {
          firstLine = candidate;
          idx++;
        } else {
          break;
        }
      }

      const restText = words.slice(idx).join(' ');
      const restLines = restText ? (doc.splitTextToSize(restText, textW) as string[]) : [];
      const totalH = (1 + restLines.length) * lineH + 1.1;

      ensureSpace(Math.min(totalH, 28));

      // Blue bullet dot
      doc.setFillColor(...COLOR_DOT);
      doc.circle(MARGIN_X + 1.2, y - 1.1, 0.72, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...COLOR_INK);
      doc.text(prefix, MARGIN_X + bulletIndent, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLOR_BODY);
      if (firstLine) {
        doc.text(firstLine, MARGIN_X + bulletIndent + prefixW, y);
      }
      y += lineH;

      for (const line of restLines) {
        ensureSpace(lineH + 1);
        doc.text(line, MARGIN_X + bulletIndent, y);
        y += lineH;
      }
      y += 0.9;
    } else {
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(text, textW) as string[];
      const totalH = lines.length * lineH + 1.0;
      ensureSpace(Math.min(totalH, 26));

      doc.setFillColor(...COLOR_DOT);
      doc.circle(MARGIN_X + 1.2, y - 1.1, 0.72, 'F');

      doc.setTextColor(...COLOR_BODY);
      for (const line of lines) {
        ensureSpace(lineH + 1);
        doc.text(line, MARGIN_X + bulletIndent, y);
        y += lineH;
      }
      y += 0.8;
    }
  };

  // --- HEADER (centered portrait + name + contacts matching web CV) ---
  const portraitDataUrl = await loadCroppedPortraitDataUrl(profile.formalPhoto, 20 / 24);
  if (portraitDataUrl) {
    const imgW = 20;
    const imgH = 24;
    const imgX = (PAGE_W - imgW) / 2;
    doc.addImage(portraitDataUrl, 'JPEG', imgX, y, imgW, imgH);
    doc.setDrawColor(...COLOR_RULE);
    doc.setLineWidth(0.25);
    doc.rect(imgX, y, imgW, imgH);
    y += imgH + 6.5;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...COLOR_INK);
  doc.text(profile.fullName, PAGE_W / 2, y, { align: 'center' });
  y += 5.2;

  // Line 1: Location | Phone | Email
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...COLOR_MUTED);
  const contactLine1 = `Batam, Riau Islands  |  ${profile.phone}  |  ${profile.email}`;
  doc.text(contactLine1, PAGE_W / 2, y, { align: 'center' });
  y += 4.2;

  // Line 2: Instagram | LinkedIn (with clickable links)
  const igLabel = 'https://www.instagram.com/dhanielbenywardhanaa_';
  const liLabel = 'www.linkedin.com/in/dhanielbenywardhana';
  const sep = '  |  ';
  const igW = doc.getTextWidth(igLabel);
  const sepW = doc.getTextWidth(sep);
  const liW = doc.getTextWidth(liLabel);
  const totalLinksW = igW + sepW + liW;
  const linksStartX = (PAGE_W - totalLinksW) / 2;

  doc.setTextColor(...COLOR_MUTED);
  doc.textWithLink(igLabel, linksStartX, y, { url: profile.instagramUrl });
  doc.text(sep, linksStartX + igW, y);
  doc.textWithLink(liLabel, linksStartX + igW + sepW, y, { url: profile.linkedinUrl });
  y += 4.2;

  doc.setDrawColor(...COLOR_RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 4.2;

  // --- 1. PROFILE ---
  drawSectionHeading('Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLOR_BODY);
  for (const para of profile.cvProfileParagraphs) {
    const lines = doc.splitTextToSize(para, CONTENT_W) as string[];
    ensureSpace(lines.length * 4.2 + 2);
    doc.text(lines, MARGIN_X, y);
    y += lines.length * 4.2 + 1.8;
  }

  // --- 2. SKILLS & CORE COMPETENCIES ---
  drawSectionHeading('Skills & Core Competencies');
  for (const item of profile.cvCompetencies) {
    drawBulletParagraph(item.detail, item.label);
  }

  // --- 3. LANGUAGES ---
  drawSectionHeading('Languages');
  for (const lang of languages) {
    drawBulletParagraph(lang.level, lang.name);
  }

  // --- 4. PROFESSIONAL EXPERIENCE ---
  drawSectionHeading('Professional Experience');
  for (const exp of experiences) {
    const summaryLines = exp.summary
      ? (doc.splitTextToSize(exp.summary, CONTENT_W) as string[])
      : [];
    const estHeaderH = 6 + summaryLines.length * 4.1 + 10;
    ensureSpace(estHeaderH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...COLOR_INK);
    doc.text(exp.role, MARGIN_X, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text(exp.period, PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 4.5;

    if (summaryLines.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(summaryLines, MARGIN_X, y);
      y += summaryLines.length * 4.1 + 1.2;
    }

    for (const h of exp.highlights) {
      drawBulletParagraph(h);
    }
    y += 2.6;
  }

  // --- 5. PUBLICATION ---
  if (publications.length > 0) {
    drawSectionHeading('Publication');
    for (const pub of publications) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.4);
      const titleLines = doc.splitTextToSize(pub.title, CONTENT_W - 22) as string[];
      ensureSpace(titleLines.length * 4.3 + 22);

      doc.setTextColor(...COLOR_INK);
      doc.text(titleLines, MARGIN_X, y);

      doc.setFont('courier', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(pub.year, PAGE_W - MARGIN_X, y, { align: 'right' });
      y += titleLines.length * 4.2 + 0.6;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.6);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(`${pub.journal}, ${pub.year}`, MARGIN_X, y);
      y += 4.4;

      for (const h of pub.highlights) {
        drawBulletParagraph(h);
      }

      doc.setFont('courier', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLOR_MUTED);
      const doiPrefix = 'DOI: ';
      doc.text(doiPrefix, MARGIN_X, y);
      const prefixW = doc.getTextWidth(doiPrefix);
      doc.setTextColor(...COLOR_ACCENT);
      doc.textWithLink(pub.doiLabel, MARGIN_X + prefixW, y, { url: pub.doiUrl });
      y += 5;
    }
  }

  // --- 6. ORGANIZATIONAL EXPERIENCE ---
  if (organizations.length > 0) {
    drawSectionHeading('Organizational Experience');
    for (const org of organizations) {
      ensureSpace(16);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.6);
      doc.setTextColor(...COLOR_INK);
      doc.text(org.name, MARGIN_X, y);

      doc.setFont('courier', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(org.period, PAGE_W - MARGIN_X, y, { align: 'right' });
      y += 4.4;

      if (org.description) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.7);
        doc.setTextColor(...COLOR_MUTED);
        const descLines = doc.splitTextToSize(org.description, CONTENT_W) as string[];
        doc.text(descLines, MARGIN_X, y);
        y += descLines.length * 4.1 + 1.1;
      }

      if (org.highlights && org.highlights.length > 0) {
        for (const h of org.highlights) {
          drawBulletParagraph(h);
        }
      }
      y += 2.2;
    }
  }

  // --- 7. EDUCATION ---
  drawSectionHeading('Education');
  for (const ed of education) {
    ensureSpace(11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_INK);
    doc.text(ed.institution, MARGIN_X, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text(ed.period, PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 4.2;

    const subtitle =
      (ed.field ? `${ed.degree} — ${ed.field}` : ed.degree) +
      (ed.gpa ? ` (${ed.gpa})` : '');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...COLOR_BODY);
    const subLines = doc.splitTextToSize(subtitle, CONTENT_W) as string[];
    doc.text(subLines, MARGIN_X, y);
    y += subLines.length * 4.1 + 2.2;
  }

  // Quiet page footer numbering when multi-page
  const totalPages = doc.getNumberOfPages();
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont('courier', 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(148, 163, 184);
      doc.text(
        `${profile.fullName} — Page ${i} of ${totalPages}`,
        PAGE_W / 2,
        PAGE_H - 7,
        { align: 'center' }
      );
    }
  }

  const safeName = profile.fullName.trim().replace(/\s+/g, '_');
  doc.save(`CV_${safeName}.pdf`);
}
