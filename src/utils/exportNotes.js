import { jsPDF } from 'jspdf';
import { formatDateDDMMYYYY } from '../data/initialNotes';

export function downloadMarkdown(notes) {
  const markdownBody = notes
    .map((note) => {
      const formattedDate = formatDateDDMMYYYY(note.date);
      const tagsLine = note.tags.length > 0 ? note.tags.join(', ') : 'General';
      return `# ${note.title}\n*${formattedDate} · ${tagsLine}*\n\n${note.content}\n`;
    })
    .join('\n---\n\n');

  const content = `# NoteNest Notes\n\n${markdownBody}`;
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'NoteNest-Notes.md';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPdf(notes) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const maxLineWidth = pageWidth - margin * 2;
  let y = 56;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(92, 66, 152);
  doc.text('NoteNest Notes', margin, y);
  y += 28;

  notes.forEach((note, index) => {
    if (y > pageHeight - 90) {
      doc.addPage();
      y = 56;
    }

    const formattedDate = formatDateDDMMYYYY(note.date);
    const tagsLabel = note.tags.length > 0 ? note.tags.join(', ') : 'General';

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(35, 30, 50);
    const titleLines = doc.splitTextToSize(
      `${index + 1}. ${note.title}${note.pinned ? ' [Pinned]' : ''}`,
      maxLineWidth
    );
    doc.text(titleLines, margin, y);
    y += titleLines.length * 16;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(110, 100, 130);
    doc.text(`${formattedDate} · ${tagsLabel}`, margin, y);
    y += 16;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(45, 45, 55);
    const bodyLines = doc.splitTextToSize(note.content || '(Empty note)', maxLineWidth);
    bodyLines.forEach((line) => {
      if (y > pageHeight - 50) {
        doc.addPage();
        y = 56;
      }
      doc.text(line, margin, y);
      y += 15;
    });

    y += 14;
  });

  doc.save('NoteNest-Notes.pdf');
}
