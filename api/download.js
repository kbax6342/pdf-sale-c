import fs from 'fs';
import path from 'path';

// For demo only: in-memory Set; must be replaced with persistent DB for production
let fulfilledOrders = new Set();

export default function handler(req, res) {
  const { sessionId } = req.query;

  if (!sessionId || !fulfilledOrders.has(sessionId)) {
    res.status(403).send('Access denied. Invalid or expired link.');
    return;
  }

  const filePath = path.join(process.cwd(), 'the_secret_pdf.pdf');

  try {
    const fileBuffer = fs.readFileSync(filePath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="YourAwesomeBook.pdf"');
    res.status(200).send(fileBuffer);
  } catch (err) {
    console.error('Download error:', err);
    res.status(500).send('Could not download file.');
  }
}
