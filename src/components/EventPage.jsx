import { useEffect, useRef } from "react";
import {
  TECHNICAL_REGISTER_URL,
  eventData,
  hackathonPhases,
  technicalEventsList,
} from "../data/eventsData";

export default function EventPage({
  active,
  screen = "home",
  selectedEventKey = null,
  onNavigateScreen,
  announcementOpen,
  onCloseAnnouncement,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (active && sectionRef.current) {
      sectionRef.current.scrollTop = 0;
    }
  }, [active]);

  useEffect(() => {
    if (!announcementOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onCloseAnnouncement();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [announcementOpen, onCloseAnnouncement]);

  function openEventDetails(eventKey) {
    if (!eventData[eventKey]) return;
    onNavigateScreen("details", eventKey);
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const detailEvent = selectedEventKey ? eventData[selectedEventKey] : null;

  return (
    <section
      ref={sectionRef}
      id="event"
      className={`event-showcase app-page${active ? " active" : ""}${
        announcementOpen ? " announcement-open" : ""
      }`}
    >
      {/* ANNOUNCEMENT POPUP */}
      <div
        id="eventAnnouncement"
        className="event-announcement"
        style={{ display: announcementOpen ? "flex" : "none" }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onCloseAnnouncement();
          }
        }}
      >
        <button
          id="closeAnnouncement"
          className="announcement-close"
          type="button"
          aria-label="Close announcement"
          onClick={onCloseAnnouncement}
        >
          &times;
        </button>

        <div className="announcement-box">
          <h1>◇ ANNOUNCEMENT</h1>
          <div className="announcement-line" />

          <h2>⚡ TECHNICAL EVENTS</h2>
          <p>
            <strong>MAXIMUM TEAM SIZE:</strong> 3 MEMBERS
          </p>
          <p>
            <strong>PARTICIPATION:</strong> EACH TEAM CAN PARTICIPATE IN A
            MAXIMUM OF 4 EVENTS
          </p>

          <div className="announcement-line" />

          <h2>🚀 24-HOUR HACKATHON</h2>
          <p>
            <strong>TEAM SIZE:</strong> EXACTLY 3 MEMBERS
          </p>
          <p>
            <strong>TIMELINE:</strong> ALL PARTICIPANTS MUST STRICTLY FOLLOW THE
            GIVEN TIMELINE
          </p>

          <h3>PREPARE YOURSELF. THE DOOMSDAY BEGINS.</h3>
        </div>
      </div>

      {/* MAIN EVENT CATEGORY PAGE */}
      <div
        id="eventHome"
        className="event-screen"
        style={{ display: screen === "home" ? "block" : "none" }}
      >
        <div className="event-heading">
          <p>WELCOME TO THE BATTLEFIELD</p>
          <h1>CHOOSE YOUR BATTLE</h1>
          <h3>INNOVATE. COMPETE. CONQUER.</h3>
        </div>

        <div className="event-category-grid">
          <div className="event-category-card">
            <img src="assets/tech.jpg" alt="Technical Events" />

            <div className="event-category-content">
              <h2>TECHNICAL EVENTS</h2>
              <button
                className="event-action-btn"
                type="button"
                onClick={() => onNavigateScreen("technical")}
              >
                TO KNOW
              </button>
            </div>
          </div>

          <div className="event-category-card">
            <img src="assets/hack.jpg" alt="24-Hour Hackathon" />

            <div className="event-category-content">
              <h2>24-HOUR NATIONAL HACKATHON</h2>
              <button
                className="event-action-btn"
                type="button"
                onClick={() => onNavigateScreen("hackathon")}
              >
                TO KNOW
              </button>
            </div>
          </div>
        </div>

        <div className="event-schedule-notice">
          <h3>IMPORTANT SCHEDULE NOTICE</h3>
          <p>
            Each team will be provided with a schedule for the technical events.
            Please report to your respective venues at the assigned times. If
            you have any queries regarding the venue, kindly contact the
            respective Event Coordinator.
          </p>
        </div>
      </div>

      {/* SEVEN TECHNICAL EVENTS */}
      <div
        id="technicalEventsPage"
        className="event-screen"
        style={{ display: screen === "technical" ? "block" : "none" }}
      >
        <button
          className="event-back-btn"
          type="button"
          onClick={() => onNavigateScreen("home")}
        >
          ← BACK TO EVENTS
        </button>

        <div className="event-heading">
          <p>SHOW YOUR SKILLS</p>
          <h1>TECHNICAL EVENTS</h1>
          <h3>INNOVATE. COMPETE. CONQUER.</h3>

          <p className="event-team-rule">
            MAXIMUM 3 MEMBERS PER TEAM | A TEAM CAN PARTICIPATE IN A MAXIMUM OF
            4 TECHNICAL EVENTS
          </p>
        </div>

        <div className="tech-register-wrap tech-register-top">
          <a
            id="technical-register-top-btn"
            className="doom-green-btn"
            href={TECHNICAL_REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            REGISTER
          </a>
        </div>

        <div className="technical-event-grid">
          {technicalEventsList.map((ev) => (
            <div
              key={ev.key}
              className="technical-event-card"
              onClick={() => openEventDetails(ev.key)}
            >
              <img
                src={ev.image}
                alt={ev.alt}
                className={ev.imageClassName}
              />
              <h2>{ev.name}</h2>
              <span>CLICK TO KNOW MORE →</span>
            </div>
          ))}
        </div>

        <div className="tech-register-wrap">
          <a
            id="technical-register-btn"
            className="doom-green-btn"
            href={TECHNICAL_REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            REGISTER
          </a>
        </div>
      </div>

      {/* INDIVIDUAL EVENT DETAILS */}
      <div
        id="eventDetailsPage"
        className="event-screen"
        style={{ display: screen === "details" ? "block" : "none" }}
      >
        <button
          className="event-back-btn"
          type="button"
          onClick={() => onNavigateScreen("technical")}
        >
          ← BACK TO TECHNICAL EVENTS
        </button>

        <div className="event-detail-card">
          <h1 id="detailEventTitle">{detailEvent ? detailEvent.title : ""}</h1>

          <div id="detailEventContent" className="event-detail-content">
            {detailEvent &&
              detailEvent.sections.map(([heading, points]) => (
                <div key={heading}>
                  <h3>{heading}</h3>
                  <ul>
                    {points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>

          <div className="event-coordinator">
            <h3>EVENT COORDINATOR</h3>
            <p id="detailCoordinator">
              {detailEvent ? detailEvent.coordinator : ""}
            </p>
            <a
              id="detailPhone"
              href={
                detailEvent
                  ? `tel:${detailEvent.phone.replace(/\s/g, "")}`
                  : "#"
              }
            >
              {detailEvent ? detailEvent.phone : ""}
            </a>
          </div>
        </div>
      </div>

      {/* HACKATHON DETAILS */}
      <div
        id="hackathonPage"
        className="event-screen"
        style={{ display: screen === "hackathon" ? "block" : "none" }}
      >
        <button
          className="event-back-btn"
          type="button"
          onClick={() => onNavigateScreen("home")}
        >
          ← BACK TO EVENTS
        </button>

        <div className="event-heading">
          <p>THE ROAD TO PRATHIYOGITHA&apos;S</p>
          <h1>24-HOUR NATIONAL HACKATHON</h1>
        </div>

        <div className="hack-timeline">
          {hackathonPhases.map((item) => (
            <div key={item.step} className={`hack-step ${item.side}`}>
              <span className="hack-node">{item.step}</span>
              <div className="hack-branch">
                <div className="hack-card">
                  <div className="hack-doom">
                    <img src={item.image} alt={item.imageAlt} />
                  </div>
                  <div className="hack-body">
                    <span className="hack-phase">{item.phase}</span>
                    <h3>{item.title}</h3>
                    <span className="hack-date">{item.date}</span>
                    {item.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                    {item.registerUrl && (
                      <a
                        className="hack-btn"
                        href={item.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        REGISTER NOW <span className="hack-btn-arrow">→</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EVENT FOOTER */}
      <footer className="doom-event-footer">
        <p>PRATHIYOGITHA VOL III 💚</p>
        <span>29TH &amp; 30TH JANUARY 2027</span>
      </footer>
    </section>
  );
}
