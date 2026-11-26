import jsPDF from "jspdf";

export function generateOptimizedPDF({ optimizedCode, language }) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const maxWidth = pageWidth - margin * 2;
  const lineHeight = 5;
  let y = margin;

  const addPageIfNeeded = (h = lineHeight) => {
    if (y + h > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("CodeSense AI - Optimized Code", margin, y);
  y += 9;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Language: ${language || "N/A"}`, margin, y);
  y += 5;
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y);
  y += 10;
  doc.setTextColor(0);

  doc.setFont("courier", "normal");
  doc.setFontSize(9);

  optimizedCode
    .replace(/\t/g, "  ")
    .split("\n")
    .forEach((rawLine) => {
      const wrapped = rawLine === "" ? [""] : doc.splitTextToSize(rawLine, maxWidth);
      wrapped.forEach((line) => {
        addPageIfNeeded();
        doc.text(line, margin, y);
        y += lineHeight;
      });
    });

  doc.save(`codesense-optimized-${Date.now()}.pdf`);
}