import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");
const PORT = process.env.PORT || 3001;
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || "";
const SAVE_LOCAL_JSON = (process.env.SAVE_LOCAL_JSON || "false").toLowerCase() === "true";

const requiredFields = [
  "fullName",
  "position",
  "manager",
  "startDate",
  "q5_learnings",
  "q6_goodTasks",
  "q7_hardTasks",
  "q8_confidence",
  "q9_bestThing",
  "q18_nextSkill",
  "q20_next60Days"
];

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

function isEmpty(value) {
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  return !String(value ?? "").trim();
}

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ submissions: [] }, null, 2));
  }
}

async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.submissions)) {
    return { submissions: [] };
  }
  return parsed;
}

async function writeStore(store) {
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2));
}

async function saveToGoogleSheet(submission) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error("GOOGLE_SCRIPT_URL is not configured");
  }

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission)
  });

  const text = await response.text();
  let payload = {};
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text };
  }

  if (!response.ok || payload.ok === false) {
    throw new Error(payload.error || `Google Apps Script HTTP ${response.status}`);
  }

  return payload;
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "eventus-30day-server",
    googleConfigured: Boolean(GOOGLE_SCRIPT_URL),
    saveLocalJson: SAVE_LOCAL_JSON
  });
});

app.get("/api/submissions", async (_req, res) => {
  if (!SAVE_LOCAL_JSON) {
    return res.json({ submissions: [] });
  }

  try {
    const store = await readStore();
    return res.json(store);
  } catch (error) {
    return res.status(500).json({ error: "Cannot read submissions", detail: error.message });
  }
});

app.post("/api/submissions", async (req, res) => {
  const payload = req.body ?? {};
  const missing = requiredFields.filter((field) => isEmpty(payload[field]));

  if (missing.length > 0) {
    return res.status(400).json({ error: "Missing required fields", missing });
  }

  const submission = {
    id: `EVT-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    responses: payload
  };

  try {
    const googleResult = await saveToGoogleSheet(submission);

    let localSaved = false;
    let localError = null;

    if (SAVE_LOCAL_JSON) {
      try {
        const store = await readStore();
        store.submissions.push(submission);
        await writeStore(store);
        localSaved = true;
      } catch (error) {
        localError = error.message;
      }
    }

    return res.status(201).json({
      ok: true,
      submission,
      google: googleResult,
      localSaved,
      localError
    });
  } catch (error) {
    return res.status(502).json({
      error: "Cannot save to Google Sheet",
      detail: error.message
    });
  }
});

app.listen(PORT, async () => {
  if (SAVE_LOCAL_JSON) {
    await ensureStore();
  }
  console.log(`Eventus 30-day server running at http://localhost:${PORT}`);
  console.log(`Google Script configured: ${Boolean(GOOGLE_SCRIPT_URL)}`);
});
