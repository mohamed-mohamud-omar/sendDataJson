// File: api/upload.js

export default function handler(req, res) {
  if (req.method === 'POST') {
    console.log("📦 Received JSON from local server:", req.body);
    res.status(200).json({
      status: "success",
      message: "Data received by Vercel successfully!",
      receivedData: req.body
    });
  } else {
    res.status(405).json({ error: "Only POST requests allowed" });
  }
}
