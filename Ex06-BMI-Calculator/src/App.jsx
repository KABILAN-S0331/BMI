
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="card">
      <h1>BMI Calculator</h1>
      <p>Calculate your Body Mass Index easily.</p>
      <Link to="/bmi" className="btn">Get Started</Link>
    </div>
  );
}

function BMIForm() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const calculate = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!Number.isFinite(h) || !Number.isFinite(w) ||
      h <= 0 || w <= 0 || h > 300 || w > 500) {
      setError("Please enter valid height and weight.");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  };

  return (
    <div className="card">
      <h1>BMI Calculator</h1>
      <form onSubmit={calculate}>
        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit">
          Calculate BMI
        </button>
      </form>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function Result() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height")) / 100;
  const weight = Number(params.get("weight"));

  if (!Number.isFinite(height) || !Number.isFinite(weight) ||
    height <= 0 || weight <= 0) {
    return (
      <div className="card">
        <h2>Invalid Details</h2>
        <Link to="/bmi" className="btn">Try Again</Link>
      </div>
    );
  }

  const bmi = weight / (height * height);

  let category = "Obese";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";

  return (
    <div className="card">
      <h1>Your BMI Result</h1>
      <h2 className="bmi-value">{bmi.toFixed(2)}</h2>
      <h2>{category}</h2>
      <p>Height: {(height * 100).toFixed(1)} cm</p>
      <p>Weight: {weight} kg</p>
      <Link to="/bmi" className="btn">Calculate Again</Link>
      <br />
      <Link to="/">Home</Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMIForm />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
