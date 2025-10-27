import express from "express";
const router = express.Router();

// simple employees + payroll
let employees = [
  { id: 'e1', name: 'Ravi', salary: 30000 }
];

router.get('/employees', (req, res) => res.json(employees));
router.post('/employees', (req, res) => {
  const { name, salary } = req.body;
  const emp = { id: 'e' + Date.now(), name, salary: Number(salary) };
  employees.push(emp);
  res.json(emp);
});

router.post('/payroll/run', (req, res) => {
  // pretend to generate payroll; return employees with paid = true
  const paid = employees.map(e => ({ ...e, paidAt: new Date() }));
  res.json(paid);
});

export default router;
