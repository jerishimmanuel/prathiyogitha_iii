import { useCallback, useEffect, useState } from "react";
import EntryScreen from "./components/EntryScreen";
import BrochureModal from "./components/BrochureModal";
import BackgroundVideo from "./components/BackgroundVideo";
import SidebarNav from "./components/SidebarNav";
import HomePage from "./components/HomePage";
import EventPage from "./components/EventPage";
import AboutUsPage from "./components/AboutUsPage";
import SocietyMembersPage from "./components/SocietyMembersPage";
import { eventData } from "./data/eventsData";

const WEBSITE_PAGES = ["home", "event", "about-us", "society-members"];

function parseLocationHash(hash) {
  const cleaned = (hash || "").replace(/^#\/?/, "").trim();
  if (!cleaned || cleaned === "home") {
    return { page: "home", eventScreen: "home", eventKey: null };
  }

  if (cleaned === "about-us" || cleaned === "society-members") {
    return { page: cleaned, eventScreen: "home", eventKey: null };
  }

  if (cleaned === "event") {
    return { page: "event", eventScreen: "home", eventKey: null };
  }

  if (cleaned === "event/technical") {
    return { page: "event", eventScreen: "technical", eventKey: null };
  }

  if (cleaned === "event/hackathon") {
    return { page: "event", eventScreen: "hackathon", eventKey: null };
  }

  if (cleaned.startsWith("event/details/")) {
    const key = decodeURIComponent(cleaned.slice("event/details/".length));
    if (eventData[key]) {
      return { page: "event", eventScreen: "details", eventKey: key };
    }
    return { page: "event", eventScreen: "technical", eventKey: null };
  }

  return { page: "home", eventScreen: "home", eventKey: null };
}

function buildHash(page, eventScreen = "home", eventKey = null) {
  if (page === "event") {
    if (eventScreen === "technical") return "#event/technical";
    if (eventScreen === "hackathon") return "#event/hackathon";
    if (eventScreen === "details" && eventKey) {
      return `#event/details/${encodeURIComponent(eventKey)}`;
    }
    return "#event";
  }
  if (page === "about-us" || page === "society-members") {
    return `#${page}`;
  }
  return "#home";
}

export default function App() {
  const [initialRoute] = useState(() =>
    parseLocationHash(window.location.hash)
  );
  const [homepageEntered, setHomepageEntered] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [eventScreen, setEventScreen] = useState(initialRoute.eventScreen);
  const [selectedEventKey, setSelectedEventKey] = useState(
    initialRoute.eventKey
  );
  const [announcementOpen, setAnnouncementOpen] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);

  const aboutSectionActive = activePage === "about-us";

  useEffect(() => {
    function handlePopState(event) {
      const state = event.state;
      const route =
        state && WEBSITE_PAGES.includes(state.page)
          ? {
              page: state.page,
              eventScreen: state.eventScreen || "home",
              eventKey: state.eventKey || null,
            }
          : parseLocationHash(window.location.hash);

      setActivePage(route.page);
      setEventScreen(route.eventScreen);
      setSelectedEventKey(route.eventKey);
      setMenuOpen(false);
      if (route.page !== "event") {
        setAnnouncementOpen(false);
      }
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleEnterHomepage = useCallback(() => {
    setHomepageEntered(true);
    setBrochureOpen(true);
    setVideoMuted(false);
    const currentHash = window.location.hash || "#home";
    window.history.replaceState(
      { page: activePage, eventScreen, eventKey: selectedEventKey },
      "",
      currentHash
    );
  }, [activePage, eventScreen, selectedEventKey]);

  const openPage = useCallback((pageId) => {
    const selectedPage = WEBSITE_PAGES.includes(pageId) ? pageId : "home";
    const nextHash = buildHash(selectedPage, "home", null);

    setActivePage(selectedPage);
    setEventScreen("home");
    setSelectedEventKey(null);
    setMenuOpen(false);

    if (selectedPage === "event") {
      setAnnouncementOpen(true);
    } else {
      setAnnouncementOpen(false);
    }

    if (window.location.hash !== nextHash) {
      window.history.pushState(
        { page: selectedPage, eventScreen: "home", eventKey: null },
        "",
        nextHash
      );
    }
  }, []);

  const handleEventScreenChange = useCallback(
    (nextScreen, nextEventKey = null) => {
      const nextHash = buildHash("event", nextScreen, nextEventKey);
      setEventScreen(nextScreen);
      setSelectedEventKey(nextEventKey);

      if (window.location.hash !== nextHash) {
        window.history.pushState(
          { page: "event", eventScreen: nextScreen, eventKey: nextEventKey },
          "",
          nextHash
        );
      }
    },
    []
  );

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
          screen={eventScreen}
          selectedEventKey={selectedEventKey}
          onNavigateScreen={handleEventScreenChange}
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
