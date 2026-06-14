
"use client";

import { useState } from "react";

export default function DepressionQuiz() {
  const questions = [
    "Sadness",
    "Pessimism",
    "Past Failure",
    "Loss of Pleasure",
    "Guilty Feelings",
    "Punishment Feelings",
    "Self-Dislike",
    "Self-Criticalness",
    "Suicidal Thoughts or Wishes",
    "Crying",
    "Agitation",
    "Loss of Interest",
    "Indecisiveness",
    "Worthlessness",
    "Loss of Energy",
    "Changes in Sleeping Pattern",
    "Irritability",
    "Changes in Appetite",
    "Concentration Difficulty",
    "Tiredness or Fatigue",
    "Loss of Interest in Sex",
  ];

  const labels = [
    "Not at all",
    "Sometimes",
    "Often",
    "Always",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const [answers, setAnswers] = useState(
    new Array(questions.length).fill(null)
  );

  const [error, setError] = useState("");

  const [showResult, setShowResult] = useState(false);

  const selectOption = (value) => {
    const updatedAnswers = [...answers];

    updatedAnswers[currentIndex] = value;

    setAnswers(updatedAnswers);

    setError("");
  };

  const nextQuestion = () => {
    if (answers[currentIndex] === null) {
      setError("Please select an option!");
      return;
    }

    setError("");

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const previousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);

      setError("");
    }
  };

  const score = answers.reduce(
    (total, answer) => total + (answer ?? 0),
    0
  );

  const level =
    score < 10
      ? "Minimal"
      : score < 20
      ? "Mild"
      : score < 30
      ? "Moderate"
      : "Severe";

  const progress =
    (currentIndex / questions.length) * 100;

  const printAnswers = () => {
    const printWindow = window.open(
      "",
      "",
      "width=900,height=700"
    );

    if (!printWindow) return;

    const answerRows = questions
      .map((question, index) => {
        const answer =
          answers[index] !== null
            ? labels[answers[index]]
            : "Not Answered";

        return `
          <tr>
            <td>${index + 1}</td>
            <td>${question}</td>
            <td>${answer}</td>
          </tr>
        `;
      })
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Depression Test Report</title>

          <style>
            body{
              font-family: Arial, sans-serif;
              padding:40px;
            }

            h1,h2{
              text-align:center;
            }

            table{
              width:100%;
              border-collapse:collapse;
              margin-top:20px;
            }

            th,td{
              border:1px solid #000;
              padding:10px;
              text-align:left;
            }

            th{
              background:#f2f2f2;
            }
          </style>
        </head>

        <body>

          <h1>Depression Self Assessment Report</h1>

          <h2>Score: ${score}</h2>

          <h2>Level: ${level}</h2>

          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>

            <tbody>
              ${answerRows}
            </tbody>
          </table>

        </body>
      </html>
    `);

    printWindow.document.close();

    printWindow.focus();

    printWindow.print();
  };

  return (
    <div id="test" className="section">
      <div className="card">
        <h2>Self Assessment Test</h2>

        <div className="progress">
          <div
            className="progress-bar"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        {!showResult ? (
          <>
            <h3>
              {currentIndex + 1}.{" "}
              {questions[currentIndex]}
            </h3>

            <div>
              {labels.map((label, index) => (
                <div
                  key={index}
                  className={`option ${
                    answers[currentIndex] === index
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    selectOption(index)
                  }
                >
                  {label}
                </div>
              ))}
            </div>

            {error && (
              <p className="error">
                {error}
              </p>
            )}

            <div>
              <button
                onClick={previousQuestion}
                disabled={currentIndex === 0}
              >
                Previous
              </button>

              <button
                onClick={nextQuestion}
              >
                {currentIndex ===
                questions.length - 1
                  ? "Finish"
                  : "Next"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="result-score">
              Score: {score}
            </div>

            <div className="result-level">
              Level: {level}
            </div>

            <p>Thank You!</p>

            <button
              onClick={printAnswers}
            >
              Print Answers
            </button>
          </>
        )}
      </div>
    </div>
  );
}
