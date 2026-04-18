import React from "react";
import { useState } from "react";
import "./index.css";

function Calculate_age() {
  const [dob, setdob] = useState("");
  const [age, setage] = useState("");

  const fillvalue = (event) => {
    setdob(event.target.value);
  };

  function getage() {
    if (!dob) return;

    const birth = new Date(dob);
    const today = new Date();

    let days = today.getDate() - birth.getDate();
    let months = today.getMonth() - birth.getMonth();
    let years = today.getFullYear() - birth.getFullYear();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setage(`${years} Years ${months} Months ${days} Days`);
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Age Calculator 🎂</h2>

        <input type="date" onChange={fillvalue} />

        <button onClick={getage}>Calculate Age</button>

        {age && <p className="result">Age: {age}</p>}
      </div>
    </div>
  );
}

export default Calculate_age;
