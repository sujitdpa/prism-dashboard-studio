import { Router } from 'express';
import multer from 'multer';
import { DatasetQueryRequestSchema } from '../../../shared/src/index.js';
import { config } from '../config.js';
import { parseAndProfileDataset, queryDatasetRows } from '../services/datasetEngine.js';
import { datasetStore } from '../services/datasetStore.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: config.maxUploadBytes,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ok = /\.(csv|tsv|json|jsonl|ndjson|xls|xlsx|xlsm|xlsb|ods|xml)$/i.test(file.originalname);
    if (!ok) {
      cb(
        new Error(
          'Supported formats: .json, .xls, .xlsx, .xlsm, .xlsb, .ods, .csv, .tsv, .jsonl, .ndjson, or .xml.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

export const datasetsRouter = Router();

datasetsRouter.post('/upload', upload.single('file'), (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Please attach a supported data or dashboard JSON file under field name "file".' });
      return;
    }
    const parsed = parseAndProfileDataset(req.file.buffer, req.file.originalname);
    datasetStore.save(parsed);
    res.status(201).json({ profile: parsed.profile });
  } catch (err) {
    next(err);
  }
});

datasetsRouter.get('/:id', (req, res) => {
  const entry = datasetStore.get(req.params.id);
  if (!entry) {
    res.status(404).json({ error: 'Dataset not found or expired.' });
    return;
  }
  res.json({ profile: entry.profile });
});

datasetsRouter.post('/:id/query', (req, res) => {
  const entry = datasetStore.get(req.params.id);
  if (!entry) {
    res.status(404).json({ error: 'Dataset not found or expired.' });
    return;
  }
  const parsedBody = DatasetQueryRequestSchema.safeParse(req.body ?? {});
  if (!parsedBody.success) {
    res.status(400).json({ error: 'Invalid query request', details: parsedBody.error.flatten() });
    return;
  }
  const result = queryDatasetRows(entry.rows, parsedBody.data);
  res.json(result);
});

datasetsRouter.delete('/:id', (req, res) => {
  const deleted = datasetStore.delete(req.params.id);
  res.json({ deleted });
});
