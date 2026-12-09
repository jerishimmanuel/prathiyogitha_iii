import { useEffect, useRef, useState } from "react";
import { flagshipEvents } from "../data/eventsData";

const CAMPUS_PHOTOS = Array.from(
  { length: 12 },
  (_, index) => `assets/CMP_${index + 1}.jpg`
);

const NEWSLETTER_PAGES = Array.from(
  { length: 20 },
  (_, index) => `assets/NP_${index + 1}.jpg`
);

export default function AboutUsPage({ active, onNavigateToEvent }) {
  const sectionRef = useRef(null);

  const [activeTab, setActiveTab] = useState("upcoming-panel");
  const [flagshipIndex, setFlagshipIndex] = useState(0);
  const [campusIndex, setCampusIndex] = useState(0);
  const [newsletterIndex, setNewsletterIndex] = useState(0);

  const [flagshipResetTick, setFlagshipResetTick] = useState(0);
  const [campusResetTick, setCampusResetTick] = useState(0);
  const [newsletterResetTick, setNewsletterResetTick] = useState(0);

  useEffect(() => {
    if (active && sectionRef.current) {
      sectionRef.current.scrollTop = 0;
    }
  }, [active]);

  // Flagship auto-slider (3 seconds, only when flagship-panel is active)
  useEffect(() => {
    if (activeTab !== "flagship-panel") return;
    const timer = setInterval(() => {
      setFlagshipIndex((prev) => (prev + 1) % flagshipEvents.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeTab, flagshipResetTick]);

  // Campus gallery auto-slider (3 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setCampusIndex((prev) => (prev + 1) % CAMPUS_PHOTOS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [campusResetTick]);

  // Newsletter auto-slider (5 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setNewsletterIndex((prev) => (prev + 1) % NEWSLETTER_PAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [newsletterResetTick]);

  const currentFlagship = flagshipEvents[flagshipIndex];

  function handleFlagshipSelect(index) {
    setFlagshipIndex(
      (index + flagshipEvents.length) % flagshipEvents.length
    );
    setFlagshipResetTick((t) => t + 1);
  }

  function handleCampusSelect(index) {
    setCampusIndex((index + CAMPUS_PHOTOS.length) % CAMPUS_PHOTOS.length);
    setCampusResetTick((t) => t + 1);
  }

  function handleNewsletterSelect(index) {
    setNewsletterIndex(
      (index + NEWSLETTER_PAGES.length) % NEWSLETTER_PAGES.length
    );
    setNewsletterResetTick((t) => t + 1);
  }

  return (
    <section
      ref={sectionRef}
      id="about-us"
      className={`about-page app-page${active ? " active" : ""}`}
    >
      {/* INSTITUTION */}
      <div className="institution-section">
        <div className="institution-logo">
          <img
            src="assets/kongu_logo.png"
            alt="Kongu Engineering College Logo"
          />
        </div>

        <div className="institution-details">
          <h2>ABOUT INSTITUTION</h2>

          <p>
            Kongu Engineering College, one of the foremost multi-professional
            research-led institutions, is an internationally recognized leader
            in professional and career-oriented education. It provides an
            integral, interdisciplinary education — a unique intersection between
            theory and practice, passion and reason.
          </p>

          <p>
            The College offers courses of study that are on the frontiers of
            knowledge, and it connects the spiritual and practical dimensions of
            intellectual life in a stimulating environment that fosters rigorous
            scholarship and a supportive community.
          </p>

          <p>
            This institute is a great possession of the committed trust called
            The Kongu Vellalar Institute of Technology Trust in Erode District,
            Tamil Nadu. The noble Trust has taken the institute to greater
            heights since its inception in 1983 and has established the college
            as a forum for imparting value-based education.
          </p>
        </div>
      </div>

      {/* IEEE COMMUNICATION SOCIETY */}
      <div className="society-section">
        <div className="society-details">
          <h2>ABOUT KEC IEEE COMMUNICATION SOCIETY</h2>

          <p>
            The IEEE Communications Society (ComSoc) at Kongu Engineering
            College operates under the KEC IEEE Student Branch, committed to
            promoting innovation and excellence in communication and networking
            technologies.
          </p>

          <p>
            As part of the globally recognized IEEE ComSoc, we offer a platform
            for students to explore and engage in emerging areas such as 5G,
            IoT, AI-driven communication systems, wireless networks, and network
            security.
          </p>

          <p>
            Our society encourages hands-on learning, research, and
            collaboration through national hackathons, technical workshops,
            symposiums, student-led projects, and participation in premier IEEE
            conferences worldwide.
          </p>
        </div>

        {/* NEWSLETTER CAROUSEL */}
        <div className="newsletter-book-section">
          <h2>OUR NEWSLETTER</h2>

          <div className="newsletter-carousel">
            <img
              id="newsletter-image"
              src={NEWSLETTER_PAGES[newsletterIndex]}
              alt={`Newsletter page ${newsletterIndex + 1}`}
              onError={(e) =>
                console.error("Newsletter image not found", e.currentTarget.src)
              }
            />

            <button
              className="carousel-arrow prev"
              id="newsletter-prev"
              type="button"
              aria-label="Previous newsletter page"
              onClick={() => handleNewsletterSelect(newsletterIndex - 1)}
            >
              &#10094;
            </button>

            <button
              className="carousel-arrow next"
              id="newsletter-next"
              type="button"
              aria-label="Next newsletter page"
              onClick={() => handleNewsletterSelect(newsletterIndex + 1)}
            >
              &#10095;
            </button>
          </div>

          <p className="newsletter-caption">
            THE KONGU SPECTRUM – IEEE COMMUNICATION SOCIETY
          </p>
        </div>
      </div>

      {/* EVENTS SHOWCASE AND CAMPUS GALLERY */}
      <section className="event-showcase">
        <div className="event-layout">
          {/* LEFT COLUMN: EVENTS */}
          <div className="events-column">
            <h2 className="gold-heading">
              <span className="heading-icon">▣</span>
              EVENTS SHOWCASE
            </h2>

            <div className="event-tabs">
              <button
                className={`event-tab${
                  activeTab === "upcoming-panel" ? " active" : ""
                }`}
                type="button"
                data-tab="upcoming-panel"
                onClick={() => setActiveTab("upcoming-panel")}
              >
                UPCOMING
              </button>

              <button
                className={`event-tab${
                  activeTab === "flagship-panel" ? " active" : ""
                }`}
                type="button"
                data-tab="flagship-panel"
                onClick={() => setActiveTab("flagship-panel")}
              >
                COMPLETED FLAGSHIP
              </button>
            </div>

            {/* UPCOMING EVENTS */}
            <div
              id="upcoming-panel"
              className={`event-tab-panel${
                activeTab === "upcoming-panel" ? " active" : ""
              }`}
            >
              <article className="upcoming-card">
                <div className="upcoming-image">
                  <img
                    src="assets/brochure_new.jpeg"
                    alt="PRATHIYOGITHA Volume 3 poster"
                  />
                </div>

                <div className="upcoming-details">
                  <h3>PRATHIYOGITHA VOLUME 3</h3>

                  <p>
                    <strong>Dates:</strong> 29th &amp; 30th January 2027
                  </p>

                  <p>
                    <strong>Format:</strong> National-Level Tech Fest &amp;
                    24-Hour Hackathon
                  </p>

                  <p>
                    <strong>Venue:</strong> Kongu Engineering College,
                    Perundurai
                  </p>

                  <a
                    href="#event"
                    className="register-button"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigateToEvent();
                    }}
                  >
                    ⚡ VIEW EVENTS &amp; REGISTER
                  </a>
                </div>
              </article>
            </div>

            {/* FLAGSHIP EVENTS */}
            <div
              id="flagship-panel"
              className={`event-tab-panel${
                activeTab === "flagship-panel" ? " active" : ""
              }`}
            >
              <article className="flagship-card">
                <div className="carousel-image">
                  {flagshipEvents.map((ev, index) => (
                    <img
                      key={ev.title}
                      src={ev.image}
                      className={`flagship-slide${
                        index === flagshipIndex ? " active" : ""
                      }`}
                      alt={ev.alt}
                      onError={(e) =>
                        console.error(
                          `Flagship poster FE_${index + 1} not found`,
                          e.currentTarget.src
                        )
                      }
                    />
                  ))}

                  <button
                    className="carousel-arrow prev"
                    id="flagship-prev"
                    type="button"
                    aria-label="Previous event"
                    onClick={() => handleFlagshipSelect(flagshipIndex - 1)}
                  >
                    &#10094;
                  </button>

                  <button
                    className="carousel-arrow next"
                    id="flagship-next"
                    type="button"
                    aria-label="Next event"
                    onClick={() => handleFlagshipSelect(flagshipIndex + 1)}
                  >
                    &#10095;
                  </button>
                </div>

                <div className="flagship-details">
                  <h3 id="flagship-title">{currentFlagship.title}</h3>

                  <p>
                    <strong>Date:</strong>{" "}
                    <span id="flagship-date">{currentFlagship.date}</span>
                  </p>

                  <span
                    id="flagship-status"
                    className={`event-status${
                      currentFlagship.completed ? "" : " hidden"
                    }`}
                  >
                    Successfully Completed
                  </span>

                  <a
                    id="flagship-register"
                    className={`flagship-register${
                      currentFlagship.completed ? " hidden" : ""
                    }`}
                    href="#event"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigateToEvent();
                    }}
                  >
                    REGISTER NOW
                  </a>
                </div>

                <div className="carousel-indicators" id="flagship-dots">
                  {flagshipEvents.map((ev, index) => (
                    <button
                      key={ev.title}
                      type="button"
                      className={`carousel-dot${
                        index === flagshipIndex ? " active" : ""
                      }`}
                      aria-label={`Show ${ev.title}`}
                      onClick={() => handleFlagshipSelect(index)}
                    />
                  ))}
                </div>
              </article>
            </div>
          </div>

          {/* RIGHT COLUMN: CAMPUS GALLERY */}
          <div className="gallery-column">
            <h2 className="gold-heading">
              <span className="gallery-heading-icon">▣</span>
              CAMPUS GALLERY POINT
            </h2>

            <div className="photo-carousel">
              <img
                id="campus-image"
                src={CAMPUS_PHOTOS[campusIndex]}
                alt={`Campus gallery photograph ${campusIndex + 1}`}
                onError={(e) =>
                  console.error(
                    "Campus gallery image not found",
                    e.currentTarget.src
                  )
                }
              />

              <button
                className="carousel-arrow prev"
                id="campus-prev"
                type="button"
                aria-label="Previous campus photo"
                onClick={() => handleCampusSelect(campusIndex - 1)}
              >
                &#10094;
              </button>

              <button
                className="carousel-arrow next"
                id="campus-next"
                type="button"
                aria-label="Next campus photo"
                onClick={() => handleCampusSelect(campusIndex + 1)}
              >
                &#10095;
              </button>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
