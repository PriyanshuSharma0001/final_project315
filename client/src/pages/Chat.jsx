import { useState } from "react";
import axios from "axios";

const questions = [
  "Do you feel sad?",
  "Sleep issues?",
  "Low energy?",
  "Loss of interest?"
];

export default function Chat() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const [risk, setRisk] = useState("");

  const handleAnswer = (ans) => {
    const newAns = [...answers, ans];
    setAnswers(newAns);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      calculate(newAns);
    }
  };

  const calculate = (ans) => {
    let score = ans.filter(a => a).length * 2;

    let level = "Low";
    if (score >= 7) level = "High";
    else if (score >= 4) level = "Moderate";

    setRisk(level);
    setDone(true);
  };

  const submitCase = async () => {
    const name = prompt("Enter name");
    const email = prompt("Enter email");
    const phone = prompt("Enter phone");

    try {
      await axios.post("http://localhost:5000/api/cases", {
        name, email, phone,
        score: answers.length * 2,
        riskLevel: risk
      });
      alert("Case submitted!");
    } catch (error) {
      alert("Error submitting case. Is the backend running?");
      console.error(error);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {!done ? (
        <>
          <h3>{questions[index]}</h3>
          <div style={{ marginTop: '20px' }}>
            <button onClick={() => handleAnswer(true)} style={{ marginRight: '10px', padding: '10px 20px', cursor: 'pointer' }}>Yes</button>
            <button onClick={() => handleAnswer(false)} style={{ padding: '10px 20px', cursor: 'pointer' }}>No</button>
          </div>
        </>
      ) : (
        <>
          <h2>Risk: {risk}</h2>
          {risk === "High" && (
            <button onClick={submitCase} style={{ padding: '10px 20px', marginTop: '20px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}>
              Contact Psychologist
            </button>
          )}
        </>
      )}
    </div>
  );
}
