const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors'); // add this

const app = express();
app.use(bodyParser.json());
app.use(cors()); // add this line
app.use((req, res, next) => {            // added: request logger
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();
});
app.use(express.static('public'));
app.use(express.static('.'));

mongoose.connect('mongodb://localhost:27017/school-management',)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect', err));

// Schemas
const studentSchema = new mongoose.Schema({
  studentId: { type: String, unique: true },
  firstName: String,
  lastName: String,
  gender: String,
  dob: Date,
  classId: String,
  phone: String,
  email: String,
  address: String,
  guardianName: String,
  guardianPhone: String
});
const Student = mongoose.model('Student', studentSchema);

const teacherSchema = new mongoose.Schema({
  teacherId: { type: String, unique: true },
  firstName: String,
  lastName: String,
  gender: String,
  dateOfBirth: Date,
  phone: String,
  email: String,
  address: String,
  subjectIds: [String],
  hireDate: Date,
  qualification: String
});
const Teacher = mongoose.model('Teacher', teacherSchema);

const classSchema = new mongoose.Schema({
  classId: { type: String, unique: true },
  className: String,
  gradeLevel: Number,
  homeroomTeacherId: String,
  studentCount: Number,
  subjects: [String],
  schedule: [{ day: String, time: String }]
});
const Class = mongoose.model('Class', classSchema);

const subjectSchema = new mongoose.Schema({
  subjectId: { type: String, unique: true },
  subjectName: String,
  gradeLevel: Number,
  teacherId: String,
  description: String
});
const Subject = mongoose.model('Subject', subjectSchema);

const paymentSchema = new mongoose.Schema({
  paymentId: { type: String, unique: true },
  studentId: String,
  amount: Number,
  paymentDate: Date,
  paymentMethod: String,
  status: String,
  paymentType: String,
  note: String,
  receiverName: String
});
const Payment = mongoose.model('Payment', paymentSchema);

// Insert default data if empty
async function initData() {
  if (await Teacher.countDocuments() === 0) {
    await Teacher.create({
      teacherId: "T001",
      firstName: "Sophanna",
      lastName: "Chen",
      gender: "Male",
      dateOfBirth: new Date("1985-04-15"),
      phone: "+85512345601",
      email: "sophanna.chen@school.edu",
      address: "12 Street 200, Phnom Penh",
      subjectIds: ["SUB001"],
      hireDate: new Date("2015-08-20"),
      qualification: "Master's in Education"
    });
  }
  if (await Class.countDocuments() === 0) {
    await Class.create({
      classId: "C101",
      className: "Grade 6 - A",
      gradeLevel: 6,
      homeroomTeacherId: "T001",
      studentCount: 25,
      subjects: ["Mathematics", "English", "Science", "History", "Khmer Literature"],
      schedule: [
        { day: "Monday", time: "08:00-11:30" },
        { day: "Wednesday", time: "08:00-11:30" },
        { day: "Friday", time: "08:00-11:30" }
      ]
    });
  }
  if (await Subject.countDocuments() === 0) {
    await Subject.create({
      subjectId: "SUB001",
      subjectName: "Mathematics",
      gradeLevel: 6,
      teacherId: "T001",
      description: "Covers arithmetic, algebra, and geometry fundamentals."
    });
  }
  if (await Payment.countDocuments() === 0) {
    await Payment.create({
      paymentId: "P101",
      studentId: "S001",
      amount: 25,
      paymentDate: new Date("2025-10-17T15:32:00+07:00"), // Updated to 03:32 PM +07 today
      paymentMethod: "Bank Transfer",
      status: "Paid",
      paymentType: "Re-Exam",
      note: "Re-exam fee for Mathematics",
      receiverName: "Sokly"
    });
  }
}
initData();

// Routes
app.get('/api/students', async (req, res) => res.json(await Student.find()));
app.post('/api/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put('/api/students/:id', async (req, res) => res.json(await Student.findOneAndUpdate({ studentId: req.params.id }, req.body, { new: true })));
app.delete('/api/students/:id', async (req, res) => {
  await Student.deleteOne({ studentId: req.params.id });
  res.json({ message: 'Deleted' });
});

app.get('/api/teachers', async (req, res) => res.json(await Teacher.find()));
app.post('/api/teachers', async (req, res) => {
  try {
    const teacher = new Teacher(req.body);
    await teacher.save();
    res.json(teacher);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put('/api/teachers/:id', async (req, res) => res.json(await Teacher.findOneAndUpdate({ teacherId: req.params.id }, req.body, { new: true })));
app.delete('/api/teachers/:id', async (req, res) => {
  await Teacher.deleteOne({ teacherId: req.params.id });
  res.json({ message: 'Deleted' });
});

app.get('/api/classes', async (req, res) => res.json(await Class.find()));
app.post('/api/classes', async (req, res) => {
  try {
    const cls = new Class(req.body);
    await cls.save();
    res.json(cls);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put('/api/classes/:id', async (req, res) => res.json(await Class.findOneAndUpdate({ classId: req.params.id }, req.body, { new: true })));
app.delete('/api/classes/:id', async (req, res) => {
  await Class.deleteOne({ classId: req.params.id });
  res.json({ message: 'Deleted' });
});

app.get('/api/subjects', async (req, res) => res.json(await Subject.find()));
app.post('/api/subjects', async (req, res) => {
  try {
    const sub = new Subject(req.body);
    await sub.save();
    res.json(sub);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put('/api/subjects/:id', async (req, res) => res.json(await Subject.findOneAndUpdate({ subjectId: req.params.id }, req.body, { new: true })));
app.delete('/api/subjects/:id', async (req, res) => {
  await Subject.deleteOne({ subjectId: req.params.id });
  res.json({ message: 'Deleted' });
});

app.get('/api/payments', async (req, res) => res.json(await Payment.find()));
app.post('/api/payments', async (req, res) => {
  try {
    const pay = new Payment(req.body);
    await pay.save();
    res.json(pay);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put('/api/payments/:id', async (req, res) => res.json(await Payment.findOneAndUpdate({ paymentId: req.params.id }, req.body, { new: true })));
app.delete('/api/payments/:id', async (req, res) => {
  await Payment.deleteOne({ paymentId: req.params.id });
  res.json({ message: 'Deleted' });
});

app.get('/api/summary', async (req, res) => {
  const students = await Student.countDocuments();
  const teachers = await Teacher.countDocuments();
  const classes = await Class.countDocuments();
  const recentPayments = await Payment.find().sort({ paymentDate: -1 }).limit(3).lean();
  for (let p of recentPayments) {
    const student = await Student.findOne({ studentId: p.studentId }).select('firstName lastName');
    p.studentName = student ? `${student.firstName} ${student.lastName}` : 'Unknown';
    p.amount = `$${p.amount}`;
    p.date = new Date(p.paymentDate).toLocaleDateString();
  }
  res.json({ students, teachers, classes, recentPayments });
});

app.listen(5000, () => console.log('Server running on port 5000')); // Set to port 5000