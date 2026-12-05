import { jsPDF } from 'jspdf';
import {
  ABOUT_CONTENT,
  ACADEMIC_JOURNEY,
  ACHIEVEMENTS,
  CV_SKILLS,
  ENGINEERING_PROJECTS,
  EXPERIENCE_ROLES,
  PROFILE,
  RESEARCH_AREAS,
  RESEARCH_PAPERS,
} from '../data/profileData';

export function downloadOfficialCvPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 18;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(14);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(23, 70, 162); // Royal Blue #1746A2
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(203, 213, 225); // Soft Silver
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  const addWrappedText = (
    text: string,
    fontSize: number,
    color: [number, number, number],
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    lineHeight = 4.6,
    indent = 0
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight + 1);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    });
  };

  // Top Header Band
  doc.setFillColor(16, 42, 86); // Deep Blue #102A56
  doc.rect(0, 0, pageWidth, 38, 'F');
  doc.setFillColor(85, 168, 245); // Sky Blue accent stripe
  doc.rect(0, 38, pageWidth, 1.4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(PROFILE.name, marginX, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(226, 232, 240);
  doc.text(`${PROFILE.designation} · ${PROFILE.institution}`, marginX, 21.5);

  doc.setFontSize(8.8);
  doc.setTextColor(203, 213, 225);
  const metaParts = [
    `Location: ${PROFILE.location}`,
    `Experience: ${PROFILE.experienceYears}`,
  ];
  if (PROFILE.email) {
    metaParts.unshift(`Email: ${PROFILE.email}`);
  }
  doc.text(metaParts.join('   |   '), marginX, 28.5);
  doc.text(
    PROFILE.linkedin
      ? `LinkedIn: ${PROFILE.linkedin}`
      : 'Portfolio Mode: Illustrative Academic Demonstration Profile',
    marginX,
    33.5
  );

  y = 46;

  // Illustrative Notice
  addWrappedText(
    PROFILE.demoNotice,
    8,
    [113, 128, 150],
    'italic',
    3.8
  );
  y += 1.5;

  // 1. Professional Summary
  addSectionTitle('Professional Summary');
  ABOUT_CONTENT.introduction.forEach((para) => {
    addWrappedText(para, 9.5, [32, 43, 60], 'normal', 4.5);
    y += 1.5;
  });

  // 2. Educational Qualifications
  addSectionTitle('Educational Qualifications');
  ACADEMIC_JOURNEY.forEach((edu) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(16, 42, 86);
    doc.text(`${edu.degree} (${edu.year})`, marginX, y);
    y += 4.4;

    addWrappedText(
      `${edu.university}, ${edu.location} · Specialization: ${edu.specialization}`,
      9,
      [74, 85, 104],
      'normal',
      4.2
    );
    addWrappedText(
      `Dissertation: ${edu.dissertationTitle}`,
      8.8,
      [113, 128, 150],
      'italic',
      4.1
    );
    y += 2;
  });

  // 3. Professional Experience
  addSectionTitle('Professional & Academic Leadership Experience');
  EXPERIENCE_ROLES.forEach((exp) => {
    ensureSpace(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(23, 70, 162);
    doc.text(exp.period, pageWidth - marginX, y, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(16, 42, 86);
    const roleLines = doc.splitTextToSize(exp.role, contentWidth - 38) as string[];
    roleLines.forEach((line) => {
      doc.text(line, marginX, y);
      y += 4.3;
    });

    addWrappedText(
      `${exp.organization} · ${exp.location}`,
      9,
      [74, 85, 104],
      'normal',
      4.2
    );
    addWrappedText(exp.summary, 9, [32, 43, 60], 'normal', 4.2);
    exp.keyInitiatives.slice(0, 2).forEach((item) => {
      addWrappedText(`• ${item}`, 8.6, [74, 85, 104], 'normal', 4.0, 3);
    });
    y += 2;
  });

  // 4. Research Interests
  addSectionTitle('Research Interests & Focus Domains');
  addWrappedText(
    RESEARCH_AREAS.join('  ·  '),
    9.5,
    [32, 43, 60],
    'normal',
    4.6
  );

  // 5. Selected Publications
  addSectionTitle('Selected Publications (Illustrative Samples)');
  RESEARCH_PAPERS.slice(0, 6).forEach((pub, idx) => {
    ensureSpace(14);
    addWrappedText(
      `${idx + 1}. ${pub.title} (${pub.year})`,
      9.2,
      [16, 42, 86],
      'bold',
      4.2
    );
    addWrappedText(
      `${pub.authors} · ${pub.journal} · DOI: ${pub.doi}`,
      8.5,
      [113, 128, 150],
      'normal',
      4.0,
      3
    );
    y += 1.5;
  });

  // 6. Key Projects & Innovation
  addSectionTitle('Key Engineering Projects & Innovation Initiatives');
  ENGINEERING_PROJECTS.forEach((proj) => {
    ensureSpace(14);
    addWrappedText(
      `${proj.title} (${proj.year})`,
      9.3,
      [16, 42, 86],
      'bold',
      4.2
    );
    addWrappedText(
      `${proj.category} · ${proj.partner}`,
      8.5,
      [23, 70, 162],
      'normal',
      4.0
    );
    addWrappedText(proj.shortDescription, 8.8, [32, 43, 60], 'normal', 4.1);
    y += 1.5;
  });

  // 7. Awards & Memberships
  addSectionTitle('Awards, Honors & Professional Memberships');
  ACHIEVEMENTS.slice(0, 6).forEach((ach) => {
    ensureSpace(12);
    addWrappedText(
      `${ach.title} (${ach.year}) — ${ach.conferringBody}`,
      9,
      [32, 43, 60],
      'normal',
      4.2
    );
  });

  // 8. Core Leadership & Technical Skills
  addSectionTitle('Core Leadership & Technical Competencies');
  addWrappedText(
    `Academic & Institutional Leadership: ${CV_SKILLS.leadership.join(', ')}`,
    9,
    [32, 43, 60],
    'normal',
    4.4
  );
  y += 1;
  addWrappedText(
    `Engineering & Research Domains: ${CV_SKILLS.technical.join(', ')}`,
    9,
    [32, 43, 60],
    'normal',
    4.4
  );

  // Page Footers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 13, pageWidth - marginX, pageHeight - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(113, 128, 150);
    doc.text(
      `${PROFILE.name} · Official Curriculum Vitae (Demonstration Profile)`,
      marginX,
      pageHeight - 8.5
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 8.5, {
      align: 'right',
    });
  }

  doc.save('Prof_Rohan_Kulkarni_Official_CV.pdf');
}
