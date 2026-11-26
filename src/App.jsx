import "./App.css";

function StudentCard(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>{props.department}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Student Profile App</h1>

      <StudentCard
        name="Sandhanakumar"
        department="CSE"
      />

      <StudentCard
        name="Ravi"
        department="IT"
      />

      <StudentCard
        name="Kumar"
        department="ECE"
      />
    </div>
  );
}

export default App;