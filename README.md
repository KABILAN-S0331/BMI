# Ex06 BMI Calculator
## Date: 8-12-26

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
### APP.CSS
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #ffffff;
  min-height: 100vh;
  color: #243b55;
}

#root {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #ffffff;
}

.card {
  background: #ffffff;
  color: #243b55;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.12);
  border: 1px solid #eeeeee;
}

h1 {
  margin-bottom: 20px;
  color: #1e3a5f;
  font-size: 30px;
}

h2 {
  margin: 15px 0;
}

p {
  margin: 15px 0;
  color: #555555;
}

form {
  text-align: left;
}

label {
  display: block;
  margin: 15px 0 7px;
  font-weight: bold;
  color: #333333;
}

input {
  width: 100%;
  padding: 13px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  background: #ffffff;
  color: #222222;
}

input:focus {
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.2);
}

.btn {
  display: inline-block;
  background: #007bff;
  color: #ffffff;
  border: none;
  padding: 13px 22px;
  border-radius: 8px;
  margin: 20px 0;
  text-decoration: none;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;
}

.btn:hover {
  background: #0056b3;
}

a {
  color: #007bff;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.bmi-value {
  font-size: 48px;
  color: #007bff;
  margin: 20px;
}

.error {
  color: red;
  font-size: 14px;
}

@media (max-width: 480px) {
  .card {
    padding: 25px;
  }

  h1 {
    font-size: 25px;
  }

  .bmi-value {
    font-size: 40px;
  }
}
```
### APP.JSX
```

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

```
### INDEX.CSS
```
html,
body {
  margin: 0;
  min-width: 320px;
  min-height: 100%;
}
```


## OUTPUT
<img width="1917" height="967" alt="image" src="https://github.com/user-attachments/assets/c2a36ef5-7dbc-4a41-94ff-d310d684a0e5" />




## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
