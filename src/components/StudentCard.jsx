function StudentCard({ name, rollNo, course, semester, email }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p><b>Roll No:</b> {rollNo}</p>
      <p><b>Course:</b> {course} | <b>Sem:</b> {semester}</p>
      <p><b>Email:</b> {email}</p>
      {semester >= 4 && <span className="badge">Final Year</span>}
    </div>
  );
}

export default StudentCard;