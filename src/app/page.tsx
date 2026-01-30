"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Skull, MapPin, Wifi, Shield, Terminal } from "lucide-react";
import confetti from "canvas-confetti";

// Messages de plus en plus insistants
const noMessages = [
  "Veux-tu être ma Valentine ? 💕",
  "Tu es sûre ? 🥺",
  "Réfléchis bien... 💭",
  "S'il te plaît ? 🙏",
  "Je vais pleurer... 😢",
  "Mon cœur se brise... 💔",
  "Tu me fais du mal... 😭",
  "Dernière chance... ⚠️",
  "Tu vas le regretter... 👀",
  "Ok, tu l'auras voulu... 😈",
];

// Adresse modifiable pour la "géolocalisation"
const FAKE_ADDRESS = "1 impasse du fero d'en haut, 42520 Lupé";
const FAKE_IP = "192.168.1.42";
const FAKE_COORDS = "45.7129° N, 4.6949° E";

type Phase = "question" | "hacking" | "yesEnding" | "noEnding" | "finalBlack";

export default function ValentinePage() {
  const [phase, setPhase] = useState<Phase>("question");
  const [noCount, setNoCount] = useState(0);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [showMap, setShowMap] = useState(false);
  const [showFinalQuestion, setShowFinalQuestion] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [showStatic, setShowStatic] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Taille du bouton Oui qui grandit
  const yesButtonScale = 1 + noCount * 0.15;
  // Taille du bouton Non qui rétrécit
  const noButtonScale = Math.max(0.5, 1 - noCount * 0.08);

  // Explosion de confettis
  const fireConfetti = useCallback(() => {
    const duration = 5000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b", "#ee82ee", "#ffffff"],
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ff6b6b", "#ee82ee", "#ffffff"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  // Simulation du terminal hacker
  useEffect(() => {
    if (phase === "hacking") {
      const lines = [
        "> Initialisation du protocole LOVE-HACK v6.9...",
        "> Connexion au serveur central... OK",
        "> Bypass du firewall émotionnel... OK",
        "> Analyse des données sentimentales...",
        `> IP détectée: ${FAKE_IP}`,
        "> Triangulation GPS en cours...",
        "> LOCALISATION DE LA CIBLE EN COURS...",
        `> Coordonnées: ${FAKE_COORDS}`,
        "> Accès aux systèmes... GRANTED",
        "> Chargement de la carte satellite...",
      ];

      let i = 0;
      setTerminalLines([]); // Reset lignes

      const interval = setInterval(() => {
        if (i < lines.length) {
          const line = lines[i];
          if (line) {
            setTerminalLines((prev) => [...prev, line]);
          }
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowMap(true), 500);
          setTimeout(() => setShowFinalQuestion(true), 2000);
        }
      }, 400);

      return () => clearInterval(interval);
    }
  }, [phase]);

  // Countdown pour le mode "No après hack"
  useEffect(() => {
    if (phase === "noEnding" && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (phase === "noEnding" && countdown === 0) {
      setShowStatic(true);
      setTimeout(() => setPhase("finalBlack"), 3000);
    }
  }, [phase, countdown]);

  // Gestion du clic sur Non
  const handleNo = () => {
    if (noCount < 9) {
      setNoCount(noCount + 1);
    } else {
      // 10ème clic = mode hacker
      setPhase("hacking");
    }
  };

  // Gestion du clic sur Oui
  const handleYes = () => {
    setPhase("yesEnding");
    fireConfetti();
  };

  // Non après le hack
  const handleNoAfterHack = () => {
    setPhase("noEnding");
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Phase Question initiale - Style Cute & Pink */}
      <AnimatePresence mode="wait">
        {phase === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="cute-phase min-h-screen flex flex-col items-center justify-center p-4"
          >
            {/* Cœurs flottants en arrière-plan */}
            <div className="floating-hearts">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="floating-heart"
                  initial={{
                    x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
                    y: (typeof window !== "undefined" ? window.innerHeight : 1000) + 50,
                  }}
                  animate={{
                    y: -100,
                    x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
                  }}
                  transition={{
                    duration: 8 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                    ease: "linear",
                  }}
                >
                  <Heart
                    size={20 + Math.random() * 30}
                    fill="#ff69b4"
                    color="#ff69b4"
                    opacity={0.6}
                  />
                </motion.div>
              ))}
            </div>

            {/* Contenu principal */}
            <motion.div
              className="glass-card text-center z-10"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart
                  size={80}
                  fill="#ff1493"
                  color="#ff1493"
                  className="mx-auto mb-6"
                />
              </motion.div>

              <motion.h1
                key={noCount}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="cute-title"
              >
                {noMessages[noCount]}
              </motion.h1>

              <div className="flex gap-4 justify-center mt-8 flex-wrap">
                <motion.button
                  onClick={handleYes}
                  className="yes-button"
                  style={{ transform: `scale(${yesButtonScale})` }}
                  whileHover={{ scale: yesButtonScale * 1.1 }}
                  whileTap={{ scale: yesButtonScale * 0.95 }}
                >
                  Oui 💖
                </motion.button>

                <motion.button
                  onClick={handleNo}
                  className="no-button"
                  style={{ transform: `scale(${noButtonScale})` }}
                  whileHover={{ scale: noButtonScale * 1.05 }}
                  whileTap={{ scale: noButtonScale * 0.95 }}
                >
                  Non 😢
                </motion.button>
              </div>

              {noCount > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-pink-300 text-sm"
                >
                  Tu as dit non {noCount} fois... 💔
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* Phase Hacking - Style Glitch Rouge/Noir */}
        {phase === "hacking" && (
          <motion.div
            key="hacking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hacker-phase min-h-screen flex flex-col items-center justify-center p-4"
          >
            {/* Scanlines */}
            <div className="scanlines" />

            {/* Effet glitch sur les bords */}
            <div className="glitch-overlay" />

            <motion.div
              className="terminal-container w-full max-w-2xl"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              {/* Header du terminal */}
              <div className="terminal-header">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-gray-400 text-sm flex items-center gap-2">
                  <Terminal size={14} /> LOVE-HACK Terminal
                </span>
              </div>

              {/* Corps du terminal */}
              <div className="terminal-body">
                {terminalLines.map((line, i) => (
                  line ? (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`terminal-line ${line.includes("LOCALISATION") ? "text-red-500 font-bold" : ""}`}
                  >
                    {line}
                  </motion.div>
                  ) : null
                ))}
                <motion.span
                  className="terminal-cursor"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  █
                </motion.span>
              </div>
            </motion.div>

            {/* Fausse carte satellite */}
            <AnimatePresence>
              {showMap && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="map-container mt-6"
                >
                  <div className="fake-map">
                    <div className="map-grid" />
                    <motion.div
                      className="map-marker"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <MapPin size={40} color="#ff0000" fill="#ff0000" />
                    </motion.div>
                    <div className="map-info">
                      <div className="flex items-center gap-2 text-red-500">
                        <Wifi size={16} /> Signal: LOCKED
                      </div>
                      <div className="flex items-center gap-2 text-green-500">
                        <Shield size={16} /> Système infiltré
                      </div>
                      <div className="text-yellow-500 mt-2">
                        📍 {FAKE_ADDRESS}
                      </div>
                      <div className="text-gray-400 text-sm">IP: {FAKE_IP}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Question finale après hack */}
            <AnimatePresence>
              {showFinalQuestion && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-center"
                >
                  <motion.h2
                    className="final-question"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    ALORS, OUI OU NON ?
                  </motion.h2>

                  <div className="flex gap-4 justify-center mt-6">
                    <motion.button
                      onClick={handleYes}
                      className="hacker-yes-button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Skull className="inline mr-2" size={20} />
                      OUI
                    </motion.button>

                    <motion.button
                      onClick={handleNoAfterHack}
                      className="hacker-no-button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      NON (Danger)
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Ending OUI - Confettis et message mignon */}
        {phase === "yesEnding" && (
          <motion.div
            key="yesEnding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="yes-ending min-h-screen flex flex-col items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <Heart
                  size={120}
                  fill="#ff1493"
                  color="#ff1493"
                  className="mx-auto mb-8"
                />
              </motion.div>

              <h1 className="yes-title">Je savais que tu dirais oui ! ❤️</h1>

              <p className="yes-subtitle">
                Tu me rends tellement heureux 🥰
              </p>

              {/* GIF de chat mignon */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-8"
              >
                <img
                  src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
                  alt="Cute cat"
                  className="rounded-2xl shadow-2xl mx-auto max-w-xs"
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-6 text-2xl"
              >
                💕 Joyeuse Saint-Valentin ! 💕
              </motion.p>
            </motion.div>
          </motion.div>
        )}

        {/* Ending NON après hack - Compte à rebours */}
        {phase === "noEnding" && (
          <motion.div
            key="noEnding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="no-ending min-h-screen flex flex-col items-center justify-center p-4"
          >
            {!showStatic ? (
              <motion.div className="text-center">
                <motion.h1
                  className="countdown-title"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  ☢️ AUTO-DESTRUCTION DU TÉLÉPHONE ☢️
                </motion.h1>

                <motion.div
                  key={countdown}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="countdown-number"
                >
                  {countdown}
                </motion.div>

                <p className="text-red-500 text-xl mt-4">
                  Préparation de la destruction...
                </p>
              </motion.div>
            ) : (
              <div className="static-screen" />
            )}
          </motion.div>
        )}

        {/* Écran final noir */}
        {phase === "finalBlack" && (
          <motion.div
            key="finalBlack"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="final-black min-h-screen flex flex-col items-center justify-center p-4"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="final-message"
            >
              Je rigole, je t&apos;aime. Bisous. 💋
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <Heart
                size={60}
                fill="#ff1493"
                color="#ff1493"
                className="mt-8"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
