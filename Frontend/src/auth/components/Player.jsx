import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import "../style/player.scss";
import { useSong } from "../Hooks/useSong";

import { SongContext } from "../../home/song.context";

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

const Player = ({ src, title, posterUrl }) => {
  const songContext =useSong();

  const resolvedSrc = src ?? songContext?.song?.url ?? "";
  const resolvedTitle = title ?? songContext?.song?.title ?? "";
  const resolvedPoster = posterUrl ?? songContext?.song?.posterUrl ?? "";

  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  const speedOptions = useMemo(() => [0.5, 0.75, 1, 1.25, 1.5, 2], []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    // When source changes, reset state.
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [resolvedSrc]);

  const canPlay = Boolean(resolvedSrc);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !canPlay) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch {
      // Keep UI stable if autoplay/play fails.
      setIsPlaying(false);
    }
  }

  function seekBy(seconds) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration)) return;
    const next = Math.min(Math.max(audio.currentTime + seconds, 0), duration || audio.duration || 0);
    audio.currentTime = next;
    setCurrentTime(next);
  }

  function handleLoadedMetadata() {
    const audio = audioRef.current;
    if (!audio) return;
    setDuration(audio.duration || 0);
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime || 0);
  }

  function handleEnded() {
    setIsPlaying(false);
  }

  function handleSeekBarChange(e) {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Number(e.target.value);
    audio.currentTime = next;
    setCurrentTime(next);
  }

  function handleSpeedChange(e) {
    setPlaybackRate(Number(e.target.value));
  }

  return (
    <section className="player" aria-label="Audio player">
      <div className="player__card">
        <div className="player__top">
          {resolvedPoster ? (
            <img className="player__poster" src={resolvedPoster} alt={resolvedTitle || "Song poster"} />
          ) : (
            <div className="player__poster player__poster--placeholder" aria-hidden="true" />
          )}

          <div className="player__meta">
            <h2 className="player__title">{resolvedTitle || "Player"}</h2>
            <p className="player__time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </p>
          </div>
        </div>

        <input
          className="player__seek"
          type="range"
          min={0}
          max={duration || 0}
          step={0.25}
          value={Math.min(currentTime, duration || currentTime)}
          onChange={handleSeekBarChange}
          disabled={!canPlay || !duration}
          aria-label="Seek"
        />

        <div className="player__controls">
          <button className="player__btn" type="button" onClick={() => seekBy(-5)} disabled={!canPlay}>
            -5s
          </button>

          <button className="player__btn player__btn--primary" type="button" onClick={togglePlay} disabled={!canPlay}>
            {isPlaying ? "Pause" : "Play"}
          </button>

          <button className="player__btn" type="button" onClick={() => seekBy(5)} disabled={!canPlay}>
            +5s
          </button>

          <label className="player__speed">
            <span className="player__speedLabel">Speed</span>
            <select className="player__select" value={playbackRate} onChange={handleSpeedChange} disabled={!canPlay}>
              {speedOptions.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}x
                </option>
              ))}
            </select>
          </label>
        </div>

        <audio
          ref={audioRef}
          src={resolvedSrc}
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      </div>
    </section>
  );
}

export default Player
