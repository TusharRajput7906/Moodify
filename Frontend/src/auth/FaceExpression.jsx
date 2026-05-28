import React, { useEffect, useRef, useState } from "react";
import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision";

import { useSong } from "./Hooks/useSong";
import "./style/face.scss";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const rafIdRef = useRef(null);
  const streamRef = useRef(null);
  const cameraStartPromiseRef = useRef(null);
  const isDetectingRef = useRef(false);

  const [expression, setExpression] = useState(
    "Click Detect Expression to start"
  );
  const [isModelReady, setIsModelReady] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);

  const { handleGetSong } = useSong();
  const lastMoodRef = useRef(null);

  function expressionToMood(text) {
    const normalized = String(text || "").trim().toLowerCase();
    if (!normalized) return "sad";

    // Supported backend enums: happy | surprised | sad
    if (normalized.includes("happy") || normalized.includes("smil")) return "happy";
    if (normalized.includes("surpris")) return "surprised";

    // angry / neutral / winking -> choose one supported backend enum
    return "sad";
  }

  useEffect(() => {
    if (!isDetecting) return;

    const mood = expressionToMood(expression);
    if (lastMoodRef.current === mood) return;
    lastMoodRef.current = mood;

    // This will console.log inside useSong.js
    void handleGetSong({ mood, expression });
  }, [expression, isDetecting, handleGetSong]);

  useEffect(() => {
    isDetectingRef.current = isDetecting;
  }, [isDetecting]);

  useEffect(() => {
    async function setup() {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
      );

      const faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
        },
        outputFaceBlendshapes: true,
        runningMode: "VIDEO",
        numFaces: 1
      });

      faceLandmarkerRef.current = faceLandmarker;
      setIsModelReady(true);
    }

    setup();

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isDetecting) return;

    const faceLandmarker = faceLandmarkerRef.current;
    const video = videoRef.current;

    if (!faceLandmarker || !video) return;

    const detectFace = () => {
      if (!isDetectingRef.current) return;

      const results = faceLandmarker.detectForVideo(video, performance.now());
      const faceBlendshapes = results?.faceBlendshapes;

      if (faceBlendshapes && faceBlendshapes.length > 0) {
        const blendshapes = faceBlendshapes[0].categories;

        const getScore = (name) =>
          blendshapes.find((b) => b.categoryName === name)?.score || 0;

        const smile =
          getScore("mouthSmileLeft") + getScore("mouthSmileRight");

        const jawOpen = getScore("jawOpen");

        const eyeBlinkLeft = getScore("eyeBlinkLeft");
        const eyeBlinkRight = getScore("eyeBlinkRight");

        const browDown =
          getScore("browDownLeft") + getScore("browDownRight");

        // Expression Logic
        if (smile > 1.0) {
          setExpression("happy");
        } else if (jawOpen > 0.4) {
          setExpression("surprised");
        } else if (browDown > 0.8) {
          setExpression("angry");
        } else if (eyeBlinkLeft > 0.6 && eyeBlinkRight < 0.3) {
          setExpression("winking");
        } else {
          setExpression("neutral");
        }
      }

      if (!isDetectingRef.current) return;
      rafIdRef.current = requestAnimationFrame(detectFace);
    };

    rafIdRef.current = requestAnimationFrame(detectFace);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [isDetecting]);

  function stopDetection() {
    isDetectingRef.current = false;
    setIsDetecting(false);

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    const video = videoRef.current;
    if (video) {
      video.srcObject = null;
    }

    setIsCameraReady(false);
    setExpression("Stopped. Click Detect Expression to start");
  }

  function startCameraIfNeeded() {
    if (isCameraReady) return Promise.resolve();
    if (cameraStartPromiseRef.current) return cameraStartPromiseRef.current;

    cameraStartPromiseRef.current = (async () => {
      const video = videoRef.current;
      if (!video) return;

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      video.srcObject = stream;

      await new Promise((resolve) => {
        const maybeResolve = async () => {
          try {
            await video.play();
          } finally {
            resolve();
          }
        };

        if (video.readyState >= 2) {
          void maybeResolve();
          return;
        }

        video.onloadedmetadata = () => {
          void maybeResolve();
        };
      });

      setIsCameraReady(true);
    })().finally(() => {
      cameraStartPromiseRef.current = null;
    });

    return cameraStartPromiseRef.current;
  }

  async function handleDetectClick() {
    
    if (!isModelReady) return;
    if (isDetecting) {
      stopDetection();
      return;
    }

    try {
      setExpression("Detecting...");
      await startCameraIfNeeded();
      setIsDetecting(true);
    } catch (e) {
      setExpression("Camera permission denied or unavailable");
    }
  }

  return (
    <div className="face">
      <div className="face__header">
        <h2 className="face__title">Face Detection</h2>
        <span className={`face__badge ${isModelReady ? "face__badge--ready" : "face__badge--loading"}`}>
          <span className={`face__dot${!isModelReady ? " face__dot--pulse" : ""}`} />
          {isModelReady ? "Model ready" : "Loading model…"}
        </span>
      </div>

      <div className="face__video-wrap">
        <video
          ref={videoRef}
          className={`face__video${!isCameraReady ? " face__video--hidden" : ""}`}
        />
        <canvas ref={canvasRef} className="face__canvas" />
        {!isCameraReady && (
          <div className="face__placeholder">
            <span className="face__placeholder-emoji">📷</span>
            <span>Camera preview will appear here</span>
          </div>
        )}
      </div>

      <div className="face__expression">
        <span className="face__expression-label">Mood</span>
        <span className="face__expression-value">{expression}</span>
      </div>

      <button
        className={`face__btn ${isDetecting ? "face__btn--stop" : "face__btn--detect"}`}
        onClick={handleDetectClick}
        disabled={!isModelReady}
      >
        {isDetecting ? "■  Stop Detection" : "▶  Detect Expression"}
      </button>
    </div>
  );
}