import PDFDocument from 'pdfkit';
import type PDFKit from 'pdfkit';

import { ResumePayload } from '../interfaces/resume.interface';

export class PdfService {
  async generateResume(payload: ResumePayload): Promise<Buffer> {
    return new Promise<Buffer>((resolve, reject) => {
      const doc = new PDFDocument({ margin: 50 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (error) => reject(error));

      doc.fontSize(22).text('Resume', { align: 'center' });
      doc.moveDown();

      this.drawSectionHeader(doc, 'Personal Information');
      doc
        .fontSize(12)
        .text(`Name: ${payload.name}`)
        .text(`Email: ${payload.email}`)
        .text(`Phone: ${payload.phone}`)
        .text(`Address: ${payload.address}`);

      doc.moveDown();
      this.drawSectionHeader(doc, 'Education');
      payload.education.forEach((entry) => {
        doc
          .fontSize(12)
          .text(`Degree: ${entry.degree}`)
          .text(`Institution: ${entry.institution}`)
          .text(`Year: ${entry.year}`)
          .moveDown(0.5);
      });

      doc.moveDown();
      this.drawSectionHeader(doc, 'Work Experience');
      payload.workExperience.forEach((entry) => {
        doc
          .fontSize(12)
          .text(`Job Title: ${entry.jobTitle}`)
          .text(`Company: ${entry.company}`)
          .text(`Years: ${entry.years}`)
          .moveDown(0.5);
      });

      doc.end();
    });
  }

  private drawSectionHeader(doc: PDFKit.PDFDocument, title: string): void {
    doc
      .fontSize(14)
      .fillColor('#0f172a')
      .text(title, { underline: true })
      .fillColor('#000000')
      .moveDown(0.5);
  }
}
