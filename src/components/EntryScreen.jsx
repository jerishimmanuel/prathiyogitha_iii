import { useEffect, useRef, useState } from "react";

const EVENT_DATE = new Date("2027-01-29T00:00:00+05:30").getTime();

function getCountdownValues() {
  const difference = EVENT_DATE - Date.now();
  if (difference <= 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00" };
  }
  return {
    days: String(Math.floor(difference / 86400000)).padStart(2, "0"),
    hours: String(Math.floor((difference / 3600000) % 24)).padStart(2, "0"),
    minutes: String(Math.floor((difference / 60000) % 60)).padStart(2, "0"),
    seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
  };
}

export default function EntryScreen({ hidden, onEnter }) {
  const videoRef = useRef(null);
  const skippedRef = useRef(false);

  const [showSoundBtn, setShowSoundBtn] = useState(false);
  const [showSkipBtn, setShowSkipBtn] = useState(true);
  const [showFinal, setShowFinal] = useState(false);
  const [videoError, setVideoError] = useState("");
  const [entered, setEntered] = useState(false);
  const [countdown, setCountdown] = useState(getCountdownValues);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownValues());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const videoPath = mobile
      ? "https://res.cloudinary.com/dj3jtqee/video/upload/v1795628094/entry_video_portrait_4k.mp4"
      : "https://res.cloudinary.com/dj3jtqee/video/upload/v1795627916/entry_video_landscape_4k.mp4";

    if (!video.src.endsWith(videoPath)) {
      video.src = videoPath;
      video.load();
    }

    async function startVideo() {
      video.muted = false;
      video.volume = 1;
      try {
        await video.play();
      } catch {
        if (skippedRef.current) return;
        video.muted = true;
        try {
          await video.play();
          setShowSoundBtn(true);
        } catch (playError) {
          if (skippedRef.current) return;
          setVideoError("Unable to play entry_video.mp4. Check the video path.");
          console.error("Entry video error:", playError);
        }
      }
    }

    startVideo();
  }, []);

  function revealFinalEntrance() {
    setShowSoundBtn(false);
    setShowSkipBtn(false);
    setShowFinal(true);
  }

  async function handleEnableSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    try {
      await video.play();
      setShowSoundBtn(false);
    } catch (error) {
      console.error("Entry audio error:", error);
    }
  }

  function handleSkip() {
    skippedRef.current = true;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    revealFinalEntrance();
  }

  function handleEnter() {
    if (entered) return;
    setEntered(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onEnter();
  }

  return (
    <section id="entry-screen" className={hidden ? "hidden" : undefined}>
      <video
        ref={videoRef}
        id="entry-video"
        autoPlay
        playsInline
        preload="auto"
        onEnded={revealFinalEntrance}
        onError={() => {
          console.error("Entry video not found: assets/entry_video.mp4");
          setVideoError("Entry video not found. Check assets/entry_video.mp4.");
        }}
      />

      <div className="video-overlay" />

      <button
        id="sound-btn"
        className={showSoundBtn ? undefined : "hidden"}
        type="button"
        onClick={handleEnableSound}
      >
        🔊 ENABLE SOUND
      </button>

      <button
        id="skip-entry-btn"
        className={showSkipBtn ? undefined : "hidden"}
        type="button"
        onClick={handleSkip}
      >
        SKIP INTRO
      </button>

      <p id="video-error">{videoError}</p>

      <div id="final-entrance" className={showFinal ? "show" : undefined}>
        <img
          src="assets/doom_character.png"
          id="doom-character"
          alt="Doomsday Character"
        />

        <button
          id="enter-btn"
          type="button"
          disabled={entered}
          onClick={handleEnter}
        >
          LET&apos;S GO <span>➜</span>
        </button>

        <div className="countdown-section">
          <div className="countdown-box">
            <span id="days">{countdown.days}</span>
            <small>DAYS</small>
          </div>

          <div className="countdown-box">
            <span id="hours">{countdown.hours}</span>
            <small>HOURS</small>
          </div>

          <div className="countdown-box">
            <span id="minutes">{countdown.minutes}</span>
            <small>MINS</small>
          </div>

          <div className="countdown-box">
            <span id="seconds">{countdown.seconds}</span>
            <small>SECS</small>
          </div>
        </div>

        <p className="countdown-caption">
          COUNTDOWN TO THE ULTIMATE EXPERIENCE
        </p>
      </div>
    </section>
  );
}
