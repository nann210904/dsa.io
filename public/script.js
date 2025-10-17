async function loadStudents() {
  try {
    const res = await fetch('http://localhost:3000/students'); // use backend origin
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const students = await res.json();
    // render students...
  } catch (err) {
    alert('Error loading students: ' + err.message);
    console.error(err);
  }
}
loadStudents();