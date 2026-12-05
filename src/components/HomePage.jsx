export default function HomePage({ active, onRegister, onOpenBrochure }) {
  return (
    <section id="home" className={`homepage-section app-page${active ? " active" : ""}`}>
      <div className="homepage-content">
        <img
          src="assets/logo.png"
          id="impulzi-logo"
          alt="IMPULZI Logo"
          onError={(e) => console.error("Logo not found", e.currentTarget.src)}
        />

        <h2 className="event-title">
          NATIONAL-LEVEL TECH FEST
          <span>&amp; HACKATHON</span>
        </h2>

        <div className="home-buttons">
          <button
            id="home-register-btn"
            className="doom-green-btn"
            type="button"
            onClick={onRegister}
          >
            REGISTER
          </button>
          <button
            id="home-brochure-btn"
            className="doom-green-btn"
            type="button"
            onClick={onOpenBrochure}
          >
            BROCHURE
          </button>
        </div>
      </div>
    </section>
  );
}
