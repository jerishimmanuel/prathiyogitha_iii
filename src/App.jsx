import { useCallback, useState } from "react";
import EntryScreen from "./components/EntryScreen";
import BrochureModal from "./components/BrochureModal";
import BackgroundVideo from "./components/BackgroundVideo";
import SidebarNav from "./components/SidebarNav";
import HomePage from "./components/HomePage";
import EventPage from "./components/EventPage";
import AboutUsPage from "./components/AboutUsPage";
import SocietyMembersPage from "./components/SocietyMembersPage";

const WEBSITE_PAGES = ["home", "event", "about-us", "society-members"];

export default function App() {
  const [homepageEntered, setHomepageEntered] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [announcementOpen, setAnnouncementOpen] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);

  const aboutSectionActive = activePage === "about-us";

  const handleEnterHomepage = useCallback(() => {
    setHomepageEntered(true);
    setBrochureOpen(true);
    setVideoMuted(false);
  }, []);

  const openPage = useCallback((pageId) => {
    const selectedPage = WEBSITE_PAGES.includes(pageId) ? pageId : "home";
    setActivePage(selectedPage);
    setMenuOpen(false);
    if (selectedPage === "event") {
      setAnnouncementOpen(true);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    if (aboutSectionActive) return;
    setVideoMuted((prev) => !prev);
  }, [aboutSectionActive]);

  return (
    <>
      {/* STAGE 1: ENTRY VIDEO */}
      <EntryScreen hidden={homepageEntered} onEnter={handleEnterHomepage} />

      {/* STAGE 2: BROCHURE */}
      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      />

      {/* STAGE 3: MAIN WEBSITE */}
      <main id="main-site" className={homepageEntered ? undefined : "hidden"}>
        <BackgroundVideo
          homepageEntered={homepageEntered}
          aboutSectionActive={aboutSectionActive}
          videoMuted={videoMuted}
          onSyncMuted={setVideoMuted}
        />

        <div className="homepage-overlay" />

        <SidebarNav
          menuOpen={menuOpen}
          activePage={activePage}
          onOpenMenu={() => setMenuOpen(true)}
          onCloseMenu={() => setMenuOpen(false)}
          onSelectPage={openPage}
        />

        {/* TOP RIGHT LOGOS */}
        <div className="top-right-logo">
          <img
            src="assets/events_logos.png"
            id="events-logos"
            alt="Event Logos"
            onError={(e) =>
              console.error("Event logos not found", e.currentTarget.src)
            }
          />
        </div>

        <HomePage
          active={activePage === "home"}
          onRegister={() => openPage("event")}
          onOpenBrochure={() => setBrochureOpen(true)}
        />

        <EventPage
          active={activePage === "event"}
          announcementOpen={announcementOpen}
          onCloseAnnouncement={() => setAnnouncementOpen(false)}
        />

        <AboutUsPage
          active={activePage === "about-us"}
          onNavigateToEvent={() => openPage("event")}
        />

        <SocietyMembersPage active={activePage === "society-members"} />

        {/* BOTTOM LEFT MUTE BUTTON */}
        <button
          id="mute-btn"
          type="button"
          aria-label={
            videoMuted ? "Unmute background video" : "Mute background video"
          }
          title={
            videoMuted ? "Unmute background video" : "Mute background video"
          }
          aria-pressed={videoMuted ? "true" : "false"}
          onClick={handleToggleMute}
        >
          <span id="mute-icon" aria-hidden="true">
            {videoMuted ? "🔇" : "🔊"}
          </span>
        </button>

        {/* BOTTOM RIGHT INSTAGRAM */}
        <a
          id="instagram-link"
          href="https://www.instagram.com/ieee_comsockec?utm_source=qr&igsi=ZDQxczc4cTRrNWUz"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit IEEE COMSOC KEC Instagram"
          title="Instagram"
        >
          <svg
            viewBox="0 0 24 24"
            width="30"
            height="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>
        </a>
      </main>
    </>
  );
}
