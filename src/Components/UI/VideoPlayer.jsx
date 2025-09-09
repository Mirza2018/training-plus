import React, { useRef, useEffect } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";

const VideoPlayer = ({ src, poster }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    // Player initialize
    playerRef.current = videojs(videoRef.current, {
      controls: true, // show controls
      autoplay: false, // don't play automatically
      fluid: true, // responsive player
      poster: poster, // thumbnail
      sources: [{ src }], // your video URL
    });

    // Clean up on component unmount
    return () => {
      if (playerRef.current) {
        playerRef.current.dispose(); // safely remove player
      }
    };
  }, [src, poster]);

  return (
    <div>
      <div data-vjs-player>
        <video ref={videoRef} className="video-js vjs-big-play-centered" />
      </div>
    </div>
  );
};

export default VideoPlayer;
