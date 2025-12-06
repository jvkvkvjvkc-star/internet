const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.raw({ type: "*/*", limit: "200mb" }));

app.get("/ping", (req, res) => {
  res.json({ serverTime: Date.now() });
});

app.get("/download", (req, res) => {
  const mb = parseInt(req.query.size || "10");
  const total = mb * 1024 * 1024;

  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Length", total);

  let sent = 0;
  const chunk = Buffer.alloc(1024 * 64);

  function send() {
    while (sent < total) {
      res.write(chunk);
      sent += chunk.length;
      if (sent >= total) break;
    }
    res.end();
  }

  send();
});

app.post("/upload", (req, res) => {
  const bytes = req.body.length || 0;
  res.json({ receivedBytes: bytes });
});

const PORT = process.env.PORT || 7777;
app.listen(PORT, () => console.log("Server running on port", PORT));
