'use client';

import { useState, useEffect } from 'react';
import styles from './CallInterface.module.css';

export default function CallInterface({ isOpen, onClose, contactName, callDuration, record, stop }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showTranscription, setShowTranscription] = useState(false);
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [transcriptionMessages, setTranscriptionMessages] = useState([
    {
      speaker: "Sarah Chen",
      text: "Hey! Thanks for calling back so quickly.",
      timestamp: "02:01"
    },
    {
      speaker: "You",
      text: "Of course! I saw your message about the project deadline.",
      timestamp: "02:05"
    },
    {
      speaker: "Sarah Chen",
      text: "Yes, we might need to push it back by a few days. The client wants some additional features.",
      timestamp: "02:08"
    },
    {
      speaker: "You", 
      text: "That should be fine. What kind of features are they looking for?",
      timestamp: "02:14"
    }
  ]);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setInterval(() => {
        // Timer logic here if needed
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  const handleTranscriptionToggle = () => {
    setShowTranscription(!showTranscription);
  };

  const handleMicToggle = () => {
    setIsMicEnabled(prev => {
      const newState = !prev;
      if (newState) {
        // unmuted → start recording
        record();
      } else {
        // muted → stop recording
        stop();
      }
      return newState;
    });
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`}
        onClick={onClose}
      />

      {/* Call Interface */}
      <div className={`${styles.modal} ${isOpen ? styles.modalOpen : ''}`}>
        <div className={styles.container}>
          <div className={styles.callCard}>
            {/* Background Gradient */}
            <div className={styles.backgroundGradient} />
            
            {/* Content */}
            <div className={styles.content}>
              {/* Header */}
              <div className={styles.header}>
                {/* End-to-End Encrypted */}
                <div className={styles.encryptedBadge}>
                  <div className={styles.encryptedDot} />
                  <span className={styles.encryptedText}>End-to-End Encrypted</span>
                  <div className={styles.encryptedDot} />
                </div>

                {/* Contact Name */}
                <h2 className={styles.contactName}>{contactName}</h2>
                <br/>
                {/* Call Duration */}
                <p className={styles.duration}>{callDuration}</p>
              </div>

              {/* Profile Picture */}
              <div className={styles.profileContainer}>
                <div className={`${styles.profilePicture} ${isOpen ? styles.pulsing : ''}`}>
                  <svg className={styles.userIcon} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Call Controls */}
              <div className={styles.controls}>
                {/* Chat/Transcription Button */}
                <button 
                  className={`${styles.controlButton} ${showTranscription ? styles.controlButtonActive : ''}`}
                  onClick={handleTranscriptionToggle}
                >
                  <svg className={styles.controlIcon} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </button>

                {/* Mic Button */}
                <button 
                  className={`${styles.controlButton} ${!isMicEnabled ? styles.controlButtonMuted : ''}`}
                  onClick={handleMicToggle}
                >
                  {isMicEnabled ? (
                    <svg className={styles.controlIcon} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className={styles.controlIcon} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.22 2.22a.75.75 0 011.06 0L6.56 5.5A2.5 2.5 0 0110 3.25v3.69L16.28 13.22a.75.75 0 11-1.06 1.06L2.22 3.28a.75.75 0 010-1.06zM10 8.94V11.5a2.5 2.5 0 01-1.43 2.26L10 12.32V8.94zM7.5 11.5v-1.69L5.06 7.37A2.5 2.5 0 005 8.5v3a2.5 2.5 0 002.5 0zM15 8.5a.75.75 0 00-1.5 0v3a2.48 2.48 0 01-.35 1.28l1.085 1.085c.441-.6.715-1.33.715-2.115V8.5z" clipRule="evenodd" />
                      <path d="M12.5 15.5a.75.75 0 00-1.5 0v1.25H9.75a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5H11.5v-1.25z" />
                    </svg>
                  )}
                </button>

                {/* End Call Button */}
                <button 
                  onClick={onClose}
                  className={styles.endCallButton}
                >
                  <svg className={styles.endCallIcon} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Transcription Overlay */}
            <div className={`${styles.transcriptionOverlay} ${showTranscription ? styles.transcriptionOpen : ''}`}>
              <div className={styles.transcriptionHeader}>
                <h3 className={styles.transcriptionTitle}>Live Transcription</h3>
                <button 
                  className={styles.transcriptionClose}
                  onClick={handleTranscriptionToggle}
                >
                  ×
                </button>
              </div>
              <div className={styles.transcriptionContent}>
                {transcriptionMessages.map((message, index) => (
                  <div key={index} className={styles.transcriptionMessage}>
                    <div className={styles.transcriptionSpeaker}>{message.speaker}</div>
                    <div className={styles.transcriptionText}>{message.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Background Elements */}
            <div className={styles.bgElement1} />
            <div className={styles.bgElement2} />
          </div>
        </div>
      </div>
    </>
  );
}