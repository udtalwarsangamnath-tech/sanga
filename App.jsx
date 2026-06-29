import { useMemo, useState } from 'react';

const initialStudents = [
  {
    rollNumber: '101',
    name: 'Aarav Sharma',
    marks: '86',
    phone: '9876543210',
    email: 'aarav@student.edu',
    course: 'BCA',
    attendance: '94',
    feedback: 'Strong in React basics and very regular in lab work.',
  },
  {
    rollNumber: '102',
    name: 'Meera Nair',
    marks: '73',
    phone: '9123456780',
    email: 'meera@student.edu',
    course: 'BSc IT',
    attendance: '88',
    feedback: 'Good problem solver, should practice form validation more.',
  },
];

const emptyForm = {
  rollNumber: '',
  name: '',
  marks: '',
  phone: '',
  email: '',
  course: '',
  attendance: '',
  feedback: '',
};

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brand-mark">SM</span>
        <div>
          <h1>Student Management System</h1>
          <p>React Assignment - 15 Marks</p>
        </div>
      </div>
      <div className="nav-links" aria-label="Page sections">
        <a href="#dashboard">Dashboard</a>
        <a href="#add-student">Add Student</a>
        <a href="#records">Records</a>
        <a href="#theory">Theory</a>
      </div>
    </nav>
  );
}

function StatCard({ label, value, tone }) {
  return (
    <article className={`stat-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function Dashboard({ students }) {
  const total = students.length;
  const averageMarks = total
    ? Math.round(students.reduce((sum, student) => sum + Number(student.marks), 0) / total)
    : 0;
  const averageAttendance = total
    ? Math.round(students.reduce((sum, student) => sum + Number(student.attendance), 0) / total)
    : 0;
  const topStudent = total
    ? students.reduce((best, student) => Number(student.marks) > Number(best.marks) ? student : best)
    : null;

  return (
    <section id="dashboard" className="dashboard">
      <div className="section-heading">
        <p>Live class view</p>
        <h2>Attendance, marks and student feedback in one place</h2>
      </div>

      <div className="stats-grid">
        <StatCard label="Total Students" value={total} tone="aqua" />
        <StatCard label="Class Average" value={`${averageMarks}/100`} tone="coral" />
        <StatCard label="Avg Attendance" value={`${averageAttendance}%`} tone="lime" />
        <StatCard label="Top Student" value={topStudent ? topStudent.name : 'No data'} tone="ink" />
      </div>
    </section>
  );
}

function StudentForm({ onAddStudent, students }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function updateField(event) {
    const { name, value } = event.target;
    const nextValue = name === 'name' ? value.replace(/[^A-Za-z ]/g, '') : value;
    setForm((current) => ({ ...current, [name]: nextValue }));
  }

  function validateForm() {
    const nextErrors = {};
    const rollExists = students.some((student) => student.rollNumber === form.rollNumber.trim());
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.rollNumber.trim()) nextErrors.rollNumber = 'Roll number is required.';
    else if (rollExists) nextErrors.rollNumber = 'This roll number already exists.';

    if (!form.name.trim()) nextErrors.name = 'Student name is required.';
    else if (!/^[A-Za-z ]+$/.test(form.name.trim())) nextErrors.name = 'Name must contain alphabets only.';
    if (!form.marks.trim()) nextErrors.marks = 'Marks are required.';
    else if (Number(form.marks) < 0 || Number(form.marks) > 100) nextErrors.marks = 'Marks must be from 0 to 100.';

    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    else if (!/^\d{10}$/.test(form.phone.trim())) nextErrors.phone = 'Enter a 10 digit phone number.';

    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    else if (!emailPattern.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';

    if (!form.course.trim()) nextErrors.course = 'Course is required.';
    if (!form.attendance.trim()) nextErrors.attendance = 'Attendance is required.';
    else if (Number(form.attendance) < 0 || Number(form.attendance) > 100) nextErrors.attendance = 'Attendance must be from 0 to 100.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    onAddStudent({
      rollNumber: form.rollNumber.trim(),
      name: form.name.trim(),
      marks: form.marks.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      course: form.course.trim(),
      attendance: form.attendance.trim(),
      feedback: form.feedback.trim() || 'No feedback added yet.',
    });
    setForm(emptyForm);
    setErrors({});
  }

  return (
    <section id="add-student" className="panel form-panel">
      <div className="section-heading compact">
        <p>Form handling with validation</p>
        <h2>Add student details</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Input label="Roll Number" name="rollNumber" value={form.rollNumber} error={errors.rollNumber} onChange={updateField} />
          <Input label="Name" name="name" value={form.name} error={errors.name} onChange={updateField} />
          <Input label="Marks" name="marks" type="number" value={form.marks} error={errors.marks} onChange={updateField} />
          <Input label="Attendance %" name="attendance" type="number" value={form.attendance} error={errors.attendance} onChange={updateField} />
          <Input label="Phone" name="phone" value={form.phone} error={errors.phone} onChange={updateField} />
          <Input label="Email" name="email" type="email" value={form.email} error={errors.email} onChange={updateField} />
          <Input label="Course" name="course" value={form.course} error={errors.course} onChange={updateField} />
        </div>

        <label className="field full">
          <span>Feedback</span>
          <textarea
            name="feedback"
            value={form.feedback}
            onChange={updateField}
            placeholder="Write short feedback about the student"
            rows="3"
          />
        </label>

        <button className="primary-button" type="submit">Add Student Record</button>
      </form>
    </section>
  );
}

function Input({ label, name, value, error, onChange, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
      {error && <small>{error}</small>}
    </label>
  );
}

function StudentRecords({ students, onDeleteStudent }) {
  return (
    <section id="records" className="panel">
      <div className="records-header">
        <div className="section-heading compact">
          <p>Dynamic rendering with props</p>
          <h2>Student records</h2>
        </div>
        <span className="record-count">{students.length} saved</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <h3>No student record added</h3>
          <p>Fill the form to display student details here.</p>
        </div>
      ) : (
        <div className="student-card-grid">
          {students.map((student) => (
            <StudentCard key={student.rollNumber} student={student} onDeleteStudent={onDeleteStudent} />
          ))}
        </div>
      )}
    </section>
  );
}

function StudentCard({ student, onDeleteStudent }) {
  const result = Number(student.marks) >= 40 ? 'Pass' : 'Needs Support';

  return (
    <article className="student-card">
      <div className="student-card-top">
        <div className="avatar">{student.name.slice(0, 2).toUpperCase()}</div>
        <div>
          <h3>{student.name}</h3>
          <p>Roll No: {student.rollNumber} | {student.course}</p>
        </div>
      </div>

      <div className="mini-grid">
        <span><b>{student.marks}</b> Marks</span>
        <span><b>{student.attendance}%</b> Attendance</span>
        <span><b>{result}</b> Result</span>
      </div>

      <div className="contact-box">
        <p>{student.phone}</p>
        <p>{student.email}</p>
      </div>

      <div className="feedback">
        <strong>Feedback</strong>
        <p>{student.feedback}</p>
      </div>

      <button className="delete-button" type="button" onClick={() => onDeleteStudent(student.rollNumber)}>
        Delete Record
      </button>
    </article>
  );
}

function StudentTable({ students, onDeleteStudent }) {
  return (
    <section className="panel table-panel">
      <div className="section-heading compact">
        <p>Table format</p>
        <h2>Quick attendance register</h2>
      </div>

      {students.length === 0 ? (
        <p className="muted">No rows available.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll</th>
                <th>Name</th>
                <th>Marks</th>
                <th>Attendance</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.rollNumber}>
                  <td>{student.rollNumber}</td>
                  <td>{student.name}</td>
                  <td>{student.marks}</td>
                  <td>{student.attendance}%</td>
                  <td>{student.phone}</td>
                  <td>
                    <button className="table-delete" type="button" onClick={() => onDeleteStudent(student.rollNumber)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function TheorySection() {
  const questions = [
    {
      question: 'What difficulty did I face while handling multiple input fields?',
      answer: 'The main difficulty was keeping every field controlled and updated correctly. I solved it by storing all field values inside one form object in useState and using a common updateField function based on the input name.',
    },
    {
      question: 'What difficulty did I face while validating data before adding a student?',
      answer: 'The form needed to stop empty fields, duplicate roll numbers, invalid marks, attendance, phone and email values. I countered this by creating a validateForm function that builds an errors object and shows messages beside the related input.',
    },
    {
      question: 'What difficulty did I face while deleting records dynamically?',
      answer: 'The challenge was removing only the selected student without changing other records. I solved it by passing the roll number to the delete function and using filter to create a new students array without that record.',
    },
  ];

  return (
    <section id="theory" className="panel theory-panel">
      <div className="section-heading compact">
        <p>Theory questions</p>
        <h2>Difficulties faced and solutions</h2>
      </div>

      <div className="theory-list">
        {questions.map((item) => (
          <article key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [students, setStudents] = useState(initialStudents);

  const sortedStudents = useMemo(
    () => [...students].sort((a, b) => Number(a.rollNumber) - Number(b.rollNumber)),
    [students],
  );

  function addStudent(student) {
    setStudents((current) => [...current, student]);
  }

  function deleteStudent(rollNumber) {
    setStudents((current) => current.filter((student) => student.rollNumber !== rollNumber));
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Dashboard students={sortedStudents} />
        <div className="workspace-grid">
          <StudentForm onAddStudent={addStudent} students={sortedStudents} />
          <StudentRecords students={sortedStudents} onDeleteStudent={deleteStudent} />
        </div>
        <StudentTable students={sortedStudents} onDeleteStudent={deleteStudent} />
        <TheorySection />
      </main>
    </div>
  );
}

export default App;
