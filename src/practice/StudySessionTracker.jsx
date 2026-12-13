
import { useEffect, useState } from "react";
import "./StudySessionTracker.css";

const defaultGoal = 4;

function StudySessionTracker() {
  const [goal, setGoal] = useState(() =>
    Number(localStorage.getItem("studyGoal")) || defaultGoal
  );

  const [sessions, setSessions] = useState(() =>
    Number(localStorage.getItem("dailySessions")) || 0
  );

  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("studyHistory") || "[]")
  );

  const [subject, setSubject] = useState("Web Technology");
  const [duration, setDuration] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [notes, setNotes] = useState(() =>
    localStorage.getItem("studyNotes") || ""
  );

  const progress = Math.min(100, (sessions / goal) * 100);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running || secondsLeft !== 0) return;

    setRunning(false);

    const completed = {
      subject,
      duration,
      date: new Date().toLocaleString()
    };

    setHistory((previous) => {
      const updated = [completed, ...previous];
      localStorage.setItem("studyHistory", JSON.stringify(updated));
      return updated;
    });

    setSessions((previous) => {
      const updated = previous + 1;
      localStorage.setItem("dailySessions", updated);
      return updated;
    });
  }, [running, secondsLeft]);

  useEffect(() => {
    localStorage.setItem("studyGoal", goal);
  }, [goal]);

  useEffect(() => {
    localStorage.setItem("studyNotes", notes);
  }, [notes]);

  function changeDuration(value) {
    setRunning(false);
    setDuration(Number(value));
    setSecondsLeft(Number(value) * 60);
  }

  function resetTimer() {
    setRunning(false);
    setSecondsLeft(duration * 60);
  }

  function addSession() {
    setSessions((previous) => {
      const updated = previous + 1;
      localStorage.setItem("dailySessions", updated);
      return updated;
    });
  }

  function removeSession() {
    setSessions((previous) => {
      const updated = Math.max(0, previous - 1);
      localStorage.setItem("dailySessions", updated);
      return updated;
    });
  }

  function resetGoal() {
    setSessions(0);
    localStorage.setItem("dailySessions", "0");
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem("studyHistory");
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const totalMinutes = history.reduce(
    (total, item) => total + item.duration,
    0
  );

  return (
    <div className="study-page">

      <header className="study-hero">
        <span>YOUR PERSONAL LEARNING SPACE</span>
        <h1>Study & Goal Tracker</h1>
        <p>Plan your study, stay focused and celebrate your progress.</p>
      </header>

      <div className="study-stats">
        <div className="study-stat">
          <span>📚</span>
          <h2>{sessions}</h2>
          <p>Completed Sessions</p>
        </div>

        <div className="study-stat">
          <span>⏱️</span>
          <h2>{totalMinutes}</h2>
          <p>Total Study Minutes</p>
        </div>

        <div className="study-stat">
          <span>🎯</span>
          <h2>{goal}</h2>
          <p>Daily Target</p>
        </div>
      </div>

      <section className="study-content">

        <div className="study-card goal-card">
          <span className="study-label">DAILY TARGET</span>
          <h2>My Study Goals</h2>
          <p>Set your daily study session target.</p>

          <div className="goal-options">
            {[2, 4, 6, 8].map((number) => (
              <button
                key={number}
                className={goal === number ? "selected-goal" : ""}
                onClick={() => setGoal(number)}
              >
                {number} Sessions
              </button>
            ))}
          </div>

          <div className="goal-progress">
            <div className="progress-heading">
              <strong>Today's Progress</strong>
              <strong>{progress.toFixed(0)}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <h3>{sessions} / {goal} Sessions Completed</h3>

          <div className="goal-actions">
            <button onClick={addSession}>+ Add Session</button>
            <button onClick={removeSession}>− Remove</button>
            <button onClick={resetGoal}>Reset</button>
          </div>

          {sessions >= goal ? (
            <p className="goal-success">
              🎉 Congratulations! Daily Goal Completed!
            </p>
          ) : (
            <p className="goal-message">
              Keep going! You're making great progress.
            </p>
          )}
        </div>

        <div className="study-card timer-card">
          <span className="study-label">FOCUS MODE</span>
          <h2>Study Session Timer</h2>
          <p>Choose a subject and start your focused session.</p>

          <label>Choose Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={running}
          >
            <option>Web Technology</option>
            <option>Mathematics</option>
            <option>English</option>
            <option>Programming</option>
            <option>Science</option>
            <option>Other</option>
          </select>

          <label>Session Duration</label>
          <select
            value={duration}
            onChange={(e) => changeDuration(e.target.value)}
            disabled={running}
          >
            <option value={25}>25 Minutes</option>
            <option value={45}>45 Minutes</option>
            <option value={60}>60 Minutes</option>
          </select>

          <div className="timer-display">
            {String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
          </div>

          {secondsLeft === 0 && (
            <p className="goal-success">
              🎉 Session completed! Great work!
            </p>
          )}

          <div className="timer-actions">
            <button onClick={() => setRunning(!running)}>
              {running ? "Pause Session" : "Start Studying"}
            </button>

            <button className="timer-reset" onClick={resetTimer}>
              Reset Timer
            </button>
          </div>
        </div>

      </section>

      <section className="study-card notes-card">
        <span className="study-label">QUICK NOTES</span>
        <h2>My Study Notes</h2>
        <p>Write important points while studying. Notes are saved automatically.</p>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write your study notes here..."
          rows={5}
        />

        <small>✓ Auto-saved on this device</small>
      </section>

      <section className="study-card history-card">
        <div className="history-heading">
          <div>
            <span className="study-label">YOUR ACTIVITY</span>
            <h2>Study History</h2>
          </div>

          <button onClick={clearHistory}>Clear History</button>
        </div>

        {history.length === 0 ? (
          <div className="empty-history">
            <span>📖</span>
            <h3>No sessions yet</h3>
            <p>Complete your first timer session to see your history here.</p>
          </div>
        ) : (
          history.map((item, index) => (
            <div className="study-session" key={index}>
              <div>
                <strong>{item.subject}</strong>
                <small>{item.date}</small>
              </div>
              <span>{item.duration} minutes</span>
            </div>
          ))
        )}
      </section>

    </div>
  );
}

export default StudySessionTracker;
