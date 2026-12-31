import { jsPDF } from 'jspdf';
import { PortfolioData } from '../types/portfolio';

const PAGE_W = 210; // A4 width in mm
const PAGE_H = 297; // A4 height in mm
const SIDEBAR_W = 69; // ~33%
const MAIN_X = SIDEBAR_W + 8;
const MAIN_W = PAGE_W - MAIN_X - 8;
const RIGHT_EDGE = PAGE_W - 8;
const BOTTOM_MARGIN = 12;

const NAVY: [number, number, number] = [35, 56, 77]; // #23384d
const INK: [number, number, number] = [30, 41, 59]; // #1e293b
const BODY: [number, number, number] = [51, 65, 85]; // #334155
const MUTED: [number, number, number] = [71, 85, 105]; // #475569
const RULE_LIGHT: [number, number, number] = [203, 213, 225]; // #cbd5e1
const RULE_SECTION: [number, number, number] = [143, 160, 178]; // #8fa0b2
const WHITE: [number, number, number] = [255, 255, 255];
const SLATE_TEXT: [number, number, number] = [241, 245, 249]; // #f1f5f9
const SLATE_DIM: [number, number, number] = [203, 213, 225];

function loadCircularAvatarDataUrl(
  src: string,
  initials: string
): Promise<string | null> {
  return new Promise((resolve) => {
    const size = 400;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    const drawFallback = () => {
      ctx.clearRect(0, 0, size, size);
      // Outer white ring
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Inner slate circle
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 14, 0, Math.PI * 2);
      ctx.fillStyle = '#334e68';
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 120px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((initials || 'CV').slice(0, 2).toUpperCase(), size / 2, size / 2 + 6);
      resolve(canvas.toDataURL('image/png'));
    };

    if (!src) {
      drawFallback();
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        ctx.clearRect(0, 0, size, size);
        // Outer white ring
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Clip inner circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 14, 0, Math.PI * 2);
        ctx.clip();

        // Object-cover crop biased toward top (for portraits)
        const scale = Math.max((size - 28) / img.naturalWidth, (size - 28) / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (size - dw) / 2;
        const dy = 14 + Math.max(-dh * 0.08, (size - 28 - dh) * 0.18);
        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        resolve(canvas.toDataURL('image/png'));
      } catch {
        drawFallback();
      }
    };
    img.onerror = drawFallback;
    img.src = src;
  });
}

function drawSidebarBg(doc: jsPDF) {
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, SIDEBAR_W, PAGE_H, 'F');
}

function drawSidebarHeading(doc: jsPDF, text: string, y: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...WHITE);
  doc.text(text.toUpperCase(), 7, y, { charSpace: 0.7 });
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.35);
  doc.line(7, y + 1.8, SIDEBAR_W - 7, y + 1.8);
  return y + 7;
}

function drawContactBadge(
  doc: jsPDF,
  cx: number,
  cy: number,
  kind: 'phone' | 'mail' | 'pin' | 'in' | 'link'
) {
  doc.setFillColor(...WHITE);
  doc.circle(cx, cy, 2.7, 'F');
  doc.setDrawColor(...NAVY);
  doc.setFillColor(...NAVY);
  doc.setTextColor(...NAVY);

  if (kind === 'phone') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text('T', cx, cy + 0.9, { align: 'center' });
  } else if (kind === 'mail') {
    doc.setLineWidth(0.3);
    doc.rect(cx - 1.5, cy - 1.0, 3.0, 2.0, 'S');
    doc.line(cx - 1.5, cy - 1.0, cx, cy + 0.2);
    doc.line(cx + 1.5, cy - 1.0, cx, cy + 0.2);
  } else if (kind === 'pin') {
    doc.circle(cx, cy - 0.55, 0.85, 'F');
    doc.triangle(cx - 0.8, cy - 0.2, cx + 0.8, cy - 0.2, cx, cy + 1.45, 'F');
    doc.setFillColor(...WHITE);
    doc.circle(cx, cy - 0.55, 0.35, 'F');
  } else if (kind === 'in') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.4);
    doc.text('in', cx, cy + 0.9, { align: 'center' });
  } else {
    doc.setLineWidth(0.28);
    doc.circle(cx, cy, 1.35, 'S');
    doc.line(cx - 1.35, cy, cx + 1.35, cy);
    doc.ellipse(cx, cy, 0.65, 1.35, 'S');
  }
}

function drawMainSectionHeading(
  doc: jsPDF,
  title: string,
  y: number,
  glyph: string
): number {
  doc.setFillColor(...NAVY);
  doc.circle(MAIN_X + 2.8, y - 1.1, 2.8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(...WHITE);
  doc.text(glyph, MAIN_X + 2.8, y - 0.15, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.2);
  doc.setTextColor(...NAVY);
  doc.text(title.toUpperCase(), MAIN_X + 7.5, y, { charSpace: 0.45 });

  doc.setDrawColor(...RULE_SECTION);
  doc.setLineWidth(0.32);
  doc.line(MAIN_X, y + 1.9, RIGHT_EDGE, y + 1.9);
  return y + 6.5;
}

function sanitizePdfText(value: string): string {
  return value
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\u2022/g, '-')
    .replace(/\u00b7/g, '|');
}

export async function downloadResumePdf(data: PortfolioData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Paint sidebar on page 1
  drawSidebarBg(doc);

  const displayName = sanitizePdfText((data.fullName || data.displayName || '').trim());
  const avatarDataUrl = await loadCircularAvatarDataUrl(data.portraitUrl, data.initials);

  // ---------------- LEFT SIDEBAR CONTENT ----------------
  if (avatarDataUrl) {
    doc.addImage(avatarDataUrl, 'PNG', (SIDEBAR_W - 36) / 2, 12, 36, 36);
  }

  let sy = 58;
  sy = drawSidebarHeading(doc, 'Contact', sy);

  const contactItems: Array<{ kind: 'phone' | 'mail' | 'pin' | 'in' | 'link'; value: string }> = [
    { kind: 'phone', value: data.phone || 'Not added' },
    { kind: 'mail', value: data.email || 'Not added' },
    { kind: 'pin', value: data.location || 'Not added' },
  ];
  if (data.linkedin) contactItems.push({ kind: 'in', value: data.linkedin });
  if (data.github) contactItems.push({ kind: 'link', value: data.github });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...SLATE_TEXT);

  for (const item of contactItems) {
    const clean = sanitizePdfText(item.value);
    const wrapped = doc.splitTextToSize(clean, SIDEBAR_W - 21) as string[];
    drawContactBadge(doc, 9.8, sy - 0.6, item.kind);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...SLATE_TEXT);
    doc.text(wrapped, 14.5, sy);
    sy += Math.max(wrapped.length, 1) * 3.9 + 2.4;
  }

  sy += 4;
  sy = drawSidebarHeading(doc, 'Skills', sy);
  const combinedSkills = Array.from(
    new Set([
      ...data.softSkills,
      ...data.resumeTechSkills,
      ...data.programmingLanguages.map((l) => l.name),
    ])
  )
    .map((s) => sanitizePdfText(s.trim()))
    .filter(Boolean);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  if (combinedSkills.length === 0) {
    doc.setTextColor(...SLATE_DIM);
    doc.setFont('helvetica', 'italic');
    doc.text('Add skills in Build / Edit Resume.', 7, sy);
    sy += 6;
  } else {
    doc.setTextColor(...SLATE_TEXT);
    for (const skill of combinedSkills) {
      if (sy > PAGE_H - 55) break;
      const lines = doc.splitTextToSize(skill, SIDEBAR_W - 18) as string[];
      doc.setFillColor(...WHITE);
      doc.circle(8.4, sy - 0.9, 0.55, 'F');
      doc.text(lines, 11, sy);
      sy += lines.length * 3.8 + 1.4;
    }
  }

  sy += 5;
  sy = drawSidebarHeading(doc, 'Languages', sy);
  const spokenLanguages = data.languagesKnown
    .split(',')
    .map((s) => sanitizePdfText(s.trim()))
    .filter(Boolean);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  if (spokenLanguages.length === 0) {
    doc.setTextColor(...SLATE_DIM);
    doc.setFont('helvetica', 'italic');
    doc.text('Not added yet.', 7, sy);
    sy += 6;
  } else {
    doc.setTextColor(...SLATE_TEXT);
    for (const lang of spokenLanguages) {
      if (sy > PAGE_H - 42) break;
      doc.setFillColor(...WHITE);
      doc.circle(8.4, sy - 0.9, 0.55, 'F');
      doc.text(lang, 11, sy);
      sy += 4.9;
    }
  }

  // Personal Details anchored neatly near bottom without colliding with Languages
  const personalY = Math.max(sy + 8, PAGE_H - 44);
  if (personalY < PAGE_H - 18) {
    let py = drawSidebarHeading(doc, 'Personal Details', personalY);
    const details: Array<[string, string]> = [
      ['Date of Birth', sanitizePdfText(data.dateOfBirth || '-')],
      ['Nationality', sanitizePdfText(data.nationality || '-')],
      ['Address', sanitizePdfText(data.permanentAddress || data.location || '-')],
    ];

    doc.setFontSize(8.0);
    for (const [label, value] of details) {
      const valueLines = doc.splitTextToSize(value, SIDEBAR_W - 33) as string[];
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...WHITE);
      doc.text(label, 7, py);
      doc.setFont('helvetica', 'normal');
      doc.text(':', 26.5, py);
      doc.setTextColor(...SLATE_TEXT);
      doc.text(valueLines, 29, py);
      py += Math.max(valueLines.length, 1) * 3.7 + 2.0;
    }
  }

  // ---------------- RIGHT MAIN COLUMN CONTENT ----------------
  let my = 20;

  const ensureSpace = (neededMm: number) => {
    if (my + neededMm > PAGE_H - BOTTOM_MARGIN) {
      doc.addPage('a4', 'portrait');
      drawSidebarBg(doc);
      my = 18;
    }
  };

  // Name & Headline
  const headerName = (displayName || 'YOUR NAME').toUpperCase();
  const nameFontSize = headerName.length > 22 ? 21 : headerName.length > 16 ? 24 : 27;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(nameFontSize);
  doc.setTextColor(...NAVY);
  const nameLines = doc.splitTextToSize(headerName, MAIN_W) as string[];
  doc.text(nameLines, MAIN_X, my);
  my += nameLines.length * (nameFontSize * 0.41) + 1.5;

  const tagline = sanitizePdfText((data.tagline || 'YOUR ROLE / HEADLINE').toUpperCase());
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(tagline, MAIN_X, my, { charSpace: 1.5 });
  my += 5.5;

  doc.setDrawColor(...RULE_LIGHT);
  doc.setLineWidth(0.35);
  doc.line(MAIN_X, my, RIGHT_EDGE, my);
  my += 7.5;

  // PROFESSIONAL SUMMARY
  my = drawMainSectionHeading(doc, 'Professional Summary', my, 'P');
  const summaryText = sanitizePdfText(
    data.careerObjective ||
      'Add a brief professional summary describing your goals, strengths, and the role you are seeking.'
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.9);
  doc.setTextColor(...BODY);
  const summaryLines = doc.splitTextToSize(summaryText, MAIN_W) as string[];
  ensureSpace(summaryLines.length * 4.2 + 4);
  doc.text(summaryLines, MAIN_X, my);
  my += summaryLines.length * 4.2 + 5.5;

  // EDUCATION
  ensureSpace(22);
  my = drawMainSectionHeading(doc, 'Education', my, 'E');
  if (data.education.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.7);
    doc.setTextColor(...MUTED);
    doc.text('No education entries added yet.', MAIN_X, my);
    my += 7;
  } else {
    for (const edu of data.education) {
      ensureSpace(12);
      const qual = sanitizePdfText(edu.qualification);
      const year = sanitizePdfText(edu.year || '');
      const inst = sanitizePdfText(edu.institution || '');
      const score = sanitizePdfText(edu.score || '');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.0);
      doc.setTextColor(...INK);
      doc.text(qual, MAIN_X, my);
      if (year) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(...BODY);
        doc.text(year, RIGHT_EDGE, my, { align: 'right' });
      }
      my += 4.1;

      if (inst || score) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.4);
        doc.setTextColor(...MUTED);
        const instLines = doc.splitTextToSize(inst, MAIN_W - 28) as string[];
        if (inst) doc.text(instLines, MAIN_X, my);
        if (score) {
          doc.setFont('helvetica', 'normal');
          doc.text(score, RIGHT_EDGE, my, { align: 'right' });
        }
        my += Math.max(instLines.length, 1) * 3.8 + 2.8;
      } else {
        my += 2.2;
      }
    }
    my += 2.5;
  }

  // INTERNSHIPS (optional section)
  const internships = data.internships ?? [];
  if (internships.length > 0) {
    ensureSpace(22);
    my = drawMainSectionHeading(doc, 'Internships', my, 'I');
    for (const item of internships) {
      ensureSpace(14);
      const role = sanitizePdfText(item.role || 'Intern');
      const company = sanitizePdfText(item.company || '');
      const period = sanitizePdfText(item.period || '');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.0);
      doc.setTextColor(...INK);
      doc.text(role, MAIN_X, my);
      if (company) {
        const roleW = doc.getTextWidth(role);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...MUTED);
        doc.text(` | ${company}`, MAIN_X + roleW, my);
      }
      if (period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.4);
        doc.setTextColor(...BODY);
        doc.text(period, RIGHT_EDGE, my, { align: 'right' });
      }
      my += 4.2;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...BODY);
      for (const bullet of item.highlights) {
        const bLines = doc.splitTextToSize(sanitizePdfText(bullet), MAIN_W - 5) as string[];
        ensureSpace(bLines.length * 3.8 + 1);
        doc.setFillColor(...NAVY);
        doc.circle(MAIN_X + 1.2, my - 0.9, 0.55, 'F');
        doc.text(bLines, MAIN_X + 3.8, my);
        my += bLines.length * 3.8 + 1.0;
      }
      my += 2.6;
    }
  }

  // PROJECTS
  ensureSpace(22);
  my = drawMainSectionHeading(doc, 'Projects', my, 'R');
  if (data.projects.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.7);
    doc.setTextColor(...MUTED);
    doc.text('No projects added yet.', MAIN_X, my);
    my += 7;
  } else {
    for (const project of data.projects) {
      ensureSpace(14);
      const title = sanitizePdfText(project.title);
      const year = sanitizePdfText(project.year || '');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.0);
      doc.setTextColor(...INK);
      doc.text(title, MAIN_X, my);
      if (year) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.4);
        doc.setTextColor(...BODY);
        doc.text(year, RIGHT_EDGE, my, { align: 'right' });
      }
      my += 4.2;

      const descLines =
        project.highlights && project.highlights.length > 0
          ? project.highlights
          : project.detailedDescription
            ? project.detailedDescription
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean)
            : [];

      const bullets = [...descLines];
      if (project.stack) bullets.push(`Tools Used: ${project.stack}`);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...BODY);
      for (const line of bullets) {
        const wrapped = doc.splitTextToSize(sanitizePdfText(line), MAIN_W - 5) as string[];
        ensureSpace(wrapped.length * 3.8 + 1);
        doc.setFillColor(...NAVY);
        doc.circle(MAIN_X + 1.2, my - 0.9, 0.55, 'F');
        doc.text(wrapped, MAIN_X + 3.8, my);
        my += wrapped.length * 3.8 + 1.0;
      }
      my += 2.6;
    }
  }

  // CERTIFICATIONS
  ensureSpace(20);
  my = drawMainSectionHeading(doc, 'Certifications', my, 'C');
  if (data.certifications.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.7);
    doc.setTextColor(...MUTED);
    doc.text('No certifications added yet.', MAIN_X, my);
    my += 7;
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...BODY);
    for (const cert of data.certifications) {
      const wrapped = doc.splitTextToSize(sanitizePdfText(cert), MAIN_W - 5) as string[];
      ensureSpace(wrapped.length * 3.9 + 1);
      doc.setFillColor(...NAVY);
      doc.circle(MAIN_X + 1.2, my - 0.9, 0.55, 'F');
      doc.text(wrapped, MAIN_X + 3.8, my);
      my += wrapped.length * 3.9 + 1.2;
    }
    my += 2.5;
  }

  // ACHIEVEMENTS & ACTIVITIES
  ensureSpace(20);
  my = drawMainSectionHeading(doc, 'Achievements & Activities', my, 'A');
  if (data.achievements.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.7);
    doc.setTextColor(...MUTED);
    doc.text('No achievements added yet.', MAIN_X, my);
    my += 7;
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...BODY);
    for (const ach of data.achievements) {
      const wrapped = doc.splitTextToSize(sanitizePdfText(ach), MAIN_W - 5) as string[];
      ensureSpace(wrapped.length * 3.9 + 1);
      doc.setFillColor(...NAVY);
      doc.circle(MAIN_X + 1.2, my - 0.9, 0.55, 'F');
      doc.text(wrapped, MAIN_X + 3.8, my);
      my += wrapped.length * 3.9 + 1.2;
    }
    my += 2.5;
  }

  // DECLARATION (push gently toward bottom when on single page with room)
  const declText = sanitizePdfText(
    data.declarationText ||
      'I hereby declare that the information provided above is true to the best of my knowledge.'
  );
  const declLines = doc.splitTextToSize(declText, MAIN_W) as string[];
  const declBlockH = 8 + declLines.length * 4 + 22;

  if (my + declBlockH > PAGE_H - BOTTOM_MARGIN) {
    doc.addPage('a4', 'portrait');
    drawSidebarBg(doc);
    my = 20;
  } else if (my < PAGE_H - 48) {
    my = Math.max(my + 4, PAGE_H - 48);
  }

  my = drawMainSectionHeading(doc, 'Declaration', my, 'D');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...BODY);
  doc.text(declLines, MAIN_X, my);
  my += declLines.length * 4 + 8;

  const place = sanitizePdfText(data.declarationPlace || data.shortLocation || data.location || '-');
  const date = sanitizePdfText(data.declarationDate || '-');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...INK);
  doc.text('Place:', MAIN_X, my);
  doc.setFont('helvetica', 'normal');
  doc.text(place, MAIN_X + 11.5, my);

  doc.setFont('helvetica', 'bold');
  doc.text('Date:', MAIN_X, my + 5);
  doc.setFont('helvetica', 'normal');
  doc.text(date, MAIN_X + 11.5, my + 5);

  if (displayName) {
    const sigX = RIGHT_EDGE - 22;
    doc.setFont('times', 'italic');
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text(displayName, sigX, my - 1.2, { align: 'center' });

    doc.setDrawColor(...RULE_SECTION);
    doc.setLineWidth(0.3);
    doc.line(RIGHT_EDGE - 44, my + 0.8, RIGHT_EDGE, my + 0.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...BODY);
    doc.text(displayName, sigX, my + 5, { align: 'center' });
  }

  const safeFileBase = (displayName || 'Resume').replace(/[^a-zA-Z0-9_-]+/g, '_');
  doc.save(`${safeFileBase}_Resume.pdf`);
}
