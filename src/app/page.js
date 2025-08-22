'use client';

import { useRef, useState } from 'react';
import CallButton from '@/components/CallButton';
import CallInterface from '@/components/CallInterface';
import styles from './page.module.css';

export default function Home() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isActiveVoice, setIsActiveVoice] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const isRecordingRef = useRef(false);

  const callTimerRef = useRef(null);   // timer for call duration
  const recordTimerRef = useRef(null); // timer for 5s recording loop
  const audioRef = useRef(null);       // for playing server response

  // ---- Call Start ----
  const handleCallStart = () => {
    setIsCallActive(true);
    setSeconds(0);
    startRecording();

    // call duration counter
    callTimerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  // ---- Call End ----
  const handleCallEnd = () => {
    setIsCallActive(false);
    stopRecording();

    // clear call timer
    if (callTimerRef.current) {
      clearInterval(callTimerRef.current);
      callTimerRef.current = null;
    }
  };

  // ---- Recording ----
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      isRecordingRef.current = true;

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
          setIsActiveVoice(true);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        const form = new FormData();
        form.append("file", blob, "recording.wav");
        console.log("Sending to server...", form, blob);

        try {
          const resp = await fetch("http://localhost:8000/process-audio", {
            method: "POST",
            body: form,
          });

          if (!resp.ok) {
            const err = await resp.json();
            console.log("Server error: " + (err.error || resp.statusText));
            return;
          }

          // Response is a wav file
          const audioBlob = await resp.blob();
          const audioUrl = URL.createObjectURL(audioBlob);

          if (audioRef.current) {
            audioRef.current.src = audioUrl;
             // wait for playback to finish
            audioRef.current.onended = () => {
              if (isRecordingRef.current) {
                startRecording(); // restart only after playback ends
              }
            };
            await audioRef.current.play().catch(() => {
              console.log("Autoplay blocked, user interaction required.");
            });
          }
          setIsActiveVoice(false);
        } catch (err) {
          console.log("Network error: " + err);
        }
      };

      mediaRecorderRef.current.start();
      if (recordTimerRef.current) {
        clearTimeout(recordTimerRef.current);
      }

      // stop automatically after 5s
      recordTimerRef.current = setTimeout(() => {
        if (
          mediaRecorderRef.current &&
          mediaRecorderRef.current.state !== "inactive"
        ) {
          mediaRecorderRef.current.stop();
        }
      }, 5000);
    } catch (err) {
      console.log("Microphone access denied or not available: " + err);
    }
  };

  const stopRecording = () => {
    isRecordingRef.current = false; // prevents restart
    clearTimeout(recordTimerRef.current);
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.onended = null; // remove listener
    }
    
  };

  // ---- Format Call Timer ----
  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {!isCallActive && <CallButton onCallStart={handleCallStart} />}
      </div>

      <CallInterface
        isOpen={isCallActive}
        onClose={handleCallEnd}
        contactName="Customer Service"
        callDuration={formatTime(seconds)}
        record={startRecording}
        stop={stopRecording}
      />

      {/* Hidden audio element for playback */}
      <audio ref={audioRef} hidden />
    </div>
  );
}
