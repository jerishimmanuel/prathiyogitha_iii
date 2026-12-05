import { useEffect, useRef } from "react";

const BACKGROUND_VIDEO_ID = "6QzRB7g1JNU";

function disableBackgroundCaptions(player) {
  try {
    player.unloadModule("captions");
    player.unloadModule("cc");
  } catch {
    // Ignore if module not loaded yet
  }
}

export default function BackgroundVideo({
  homepageEntered,
  aboutSectionActive,
  videoMuted,
  onSyncMuted,
}) {
  const playerRef = useRef(null);
  const playerReadyRef = useRef(false);
  const propsRef = useRef({
    homepageEntered,
    aboutSectionActive,
    videoMuted,
    onSyncMuted,
  });

  propsRef.current = {
    homepageEntered,
    aboutSectionActive,
    videoMuted,
    onSyncMuted,
  };

  function applyMuteState(player, muted) {
    if (muted) {
      player.mute();
      player.setVolume(0);
    } else {
      player.unMute();
      player.setVolume(100);
    }
  }

  function startHomepageVideo(restart) {
    const player = playerRef.current;
    if (!playerReadyRef.current || !player) return;

    applyMuteState(player, propsRef.current.videoMuted);
    if (restart) {
      player.seekTo(0, true);
    }
    player.playVideo();
  }

  useEffect(() => {
    function initPlayer() {
      if (playerRef.current || !window.YT || !window.YT.Player) return;

      playerRef.current = new window.YT.Player("background-video-player", {
        videoId: BACKGROUND_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          cc_load_policy: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: BACKGROUND_VIDEO_ID,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            playerReadyRef.current = true;
            disableBackgroundCaptions(event.target);

            if (
              propsRef.current.homepageEntered &&
              !propsRef.current.aboutSectionActive
            ) {
              startHomepageVideo(true);
            }
          },
          onStateChange: (event) => {
            if (window.YT && event.data === window.YT.PlayerState.PLAYING) {
              disableBackgroundCaptions(event.target);
            }
          },
          onAutoplayBlocked: () => {
            const player = playerRef.current;
            if (!player) return;
            propsRef.current.onSyncMuted(true);
            player.mute();
            player.setVolume(0);
            player.playVideo();
          },
          onError: (event) => {
            console.error("YouTube background video error:", event.data);
          },
        },
      });
    }

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === "function") prevCallback();
        initPlayer();
      };

      if (
        !document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]'
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }
  }, []);

  // Handle homepage entry & About Us pause/resume
  useEffect(() => {
    const player = playerRef.current;
    if (!homepageEntered || !playerReadyRef.current || !player) return;

    if (aboutSectionActive) {
      player.pauseVideo();
    } else {
      applyMuteState(player, videoMuted);
      player.playVideo();
    }
  }, [homepageEntered, aboutSectionActive]);

  // Handle mute/unmute toggle
  useEffect(() => {
    const player = playerRef.current;
    if (!homepageEntered || aboutSectionActive || !playerReadyRef.current || !player) {
      return;
    }
    applyMuteState(player, videoMuted);
    player.playVideo();
  }, [videoMuted]);

  return (
    <div id="background-video" aria-hidden="true">
      <div id="background-video-player" />
    </div>
  );
}
