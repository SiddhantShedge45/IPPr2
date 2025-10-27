import express from "express";
const router = express.Router();

// AI job queue (dummy)
let jobs = [];

router.get('/jobs', (req, res) => res.json(jobs));
router.post('/jobs', (req, res) => {
  const { name, prompt } = req.body;
  const job = { id: 'j' + Date.now(), name, prompt, status: 'queued' };
  jobs.push(job);
  // pretend process
  setTimeout(() => { job.status = 'done'; job.result = `result for ${job.name}`; }, 1500);
  res.json(job);
});
export default router;
