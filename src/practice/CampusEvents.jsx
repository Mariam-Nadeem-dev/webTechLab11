
import { useState, useEffect } from "react";
import "./CampusEvents.css";

function CampusEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("https://api.gutech.example/events")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Server error: " + res.status);
        }
        return res.json();
      })
      .then((data) => {
        setEvents(data.results);
        setSecondsAgo(0);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [refreshCount]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsAgo((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalEvents = events.length;

  function refreshEvents() {
    setRefreshCount((current) => current + 1);
  }

  return (
    <div className="events-page">
      <div className="events-container">

        <header className="events-header">
          <div>
            <span className="events-tag">CAMPUS LIFE</span>
            <h1>Campus Events</h1>
            <p>
              Discover upcoming events, workshops and activities
              happening around your campus.
            </p>
          </div>

          <div className="events-header-icon">✦</div>
        </header>

        <section className="events-toolbar">
          <div>
            <h2>Upcoming Events</h2>
            <p>Stay updated with what's happening.</p>
          </div>

          <button
            className="events-refresh-btn"
            onClick={refreshEvents}
            disabled={loading}
          >
            ↻ Refresh Events
          </button>
        </section>

        <div className="events-stats">
          <div className="events-stat-card">
            <span className="stat-icon">▣</span>
            <div>
              <h3>{totalEvents}</h3>
              <p>Total Events</p>
            </div>
          </div>

          <div className="events-stat-card">
            <span className="stat-icon">◷</span>
            <div>
              <h3>{secondsAgo}s</h3>
              <p>Since Last Update</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="events-message">
            <div className="events-spinner"></div>
            <h3>Loading Events...</h3>
            <p>Please wait while we get the latest events.</p>
          </div>
        ) : error !== "" ? (
          <div className="events-message error-message">
            <h3>Unable to Load Events</h3>
            <p>{error}</p>
            <button onClick={refreshEvents}>
              Try Again
            </button>
          </div>
        ) : totalEvents === 0 ? (
          <div className="events-message">
            <h3>No Events Available</h3>
            <p>There are currently no campus events to display.</p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <article className="event-card" key={event.id}>
                <div className="event-card-top">
                  <span className="event-category">
                    CAMPUS EVENT
                  </span>
                  <span className="event-symbol">✦</span>
                </div>

                <h3>{event.title}</h3>

                <p className="event-description">
                  {event.description}
                </p>

                <div className="event-details">
                  <div>
                    <span>▣</span>
                    {event.date}
                  </div>

                  <div>
                    <span>⌖</span>
                    {event.location}
                  </div>
                </div>

                <div className="event-card-footer">
                  <span>Campus Activities</span>
                  <span className="event-arrow">→</span>
                </div>
              </article>
            ))}
          </div>
        )}

        <footer className="events-footer">
          Campus Events Board · Stay Connected, Stay Involved
        </footer>

      </div>
    </div>
  );
}

export default CampusEvents;
