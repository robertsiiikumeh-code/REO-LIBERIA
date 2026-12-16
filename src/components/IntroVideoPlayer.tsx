import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Captions,
  Facebook,
  Maximize2,
  Minimize2,
  Pause,
  Phone,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

interface VideoScene {
  id: string;
  chapter: string;
  durationSec: number;
  image: string;
  imageAlt: string;
  eyebrow: string;
  headline: string;
  narration: string;
}

const VIDEO_SCENES: VideoScene[] = [
  {
    id: 'who-we-are',
    chapter: '01 • Who We Are',
    durationSec: 17,
    image: `${BASE}images/video/scene-1-intro.jpg`,
    imageAlt: 'REO-LIBERIA speaker at a modern conference podium wearing the Legacy on the Count shirt',
    eyebrow: 'Founded January 5, 2024 • Nonprofit Education Organization',
    headline: 'The Revealers Educating Organization (REO-LIBERIA)',
    narration:
      'Welcome to The Revealers Educating Organization, REO-LIBERIA. Founded on January 5, 2024, by few young educators and researchers, REO-LIBERIA is a nonprofit, education-focused organization committed to transforming lives through education, mentorship, career guidance, critical thinking, educational support, and professional branding. Through innovative physical and virtual programs, we have reached over 700 students, teachers, and professionals.',
  },
  {
    id: 'vision-mission',
    chapter: '02 • Vision & Mission',
    durationSec: 16,
    image: `${BASE}images/video/scene-2-vision.jpg`,
    imageAlt: 'REO-LIBERIA instructors guiding young learners in a bright community learning classroom',
    eyebrow: 'Our Guiding Purpose',
    headline: 'Making Quality Education Accessible to All',
    narration:
      'We believe every individual has untapped potential worth discovering, nurturing, and developing through services shaping, impacts connecting, and legacies defining. Our vision is to become a household name and a leading force in making quality education accessible to all. Our mission is to unlock human potential by providing transformative educational opportunities, impactful programs, mentorship, and support that empower every learner to excel.',
  },
  {
    id: 'objectives',
    chapter: '03 • Identity & Objectives',
    durationSec: 16,
    image: `${BASE}images/video/scene-3-objectives.jpg`,
    imageAlt: 'REO-LIBERIA facilitator leading a sunlit classroom session with attentive Liberian students',
    eyebrow: 'About REO-LIBERIA • Five Core Objectives',
    headline: 'From the Space of Abstract to the Space of Concrete',
    narration:
      'At REO-LIBERIA, we take you from the space of abstract to the space of concrete, help ice your prove then, excel potential to improve, and create the corridor for refinery legacy. Guided by five core objectives, we promote accessible education, empower learners through career mentorship and guidance, develop critical thinking skills, provide educational support to underprivileged learners, and promote professional image and branding.',
  },
  {
    id: 'programs',
    chapter: '04 • Five Core Programs',
    durationSec: 17,
    image: `${BASE}images/video/scene-4-programs.jpg`,
    imageAlt: 'REO-LIBERIA graduate in academic regalia on a sunlit university campus',
    eyebrow: 'Core Initiatives',
    headline: 'Five Programs Transforming Lives',
    narration:
      'Our mission comes to life through five impactful programs: the WASSCE and WAEC Tutorial Program for national examination preparation; the Critical Thinking Students Advancement Program, CRITISAP; the Career Expertise Motivation Program, CEMP; our Giveaway Charity Program providing essential educational materials; and Mitigating Professional Pandemics through Professional Image and Branding, our online professional development platform.',
  },
  {
    id: 'connect',
    chapter: '05 • Connect With Us',
    durationSec: 12,
    image: `${BASE}images/video/scene-5-connect.jpg`,
    imageAlt: 'REO-LIBERIA representative seated in a modern office space ready to connect',
    eyebrow: 'Services Shaping • Impacts Connecting • Legacies Defining',
    headline: 'Connect With REO-LIBERIA',
    narration:
      'Join us in making quality education accessible to all. Connect with Revealers Educating Organization on Facebook, or reach our team directly by phone. Together, let us unlock human potential and define lasting legacies.',
  },
];

const OBJECTIVES_SHORT = [
  'Promote accessible education',
  'Empower learners through career mentorship & guidance',
  'Develop critical thinking skills',
  'Provide educational support to underprivileged learners',
  'Promote professional image and branding',
];

const PROGRAMS_SUMMARY = [
  {
    num: '01',
    name: 'WASSCE/WAEC Tutorial Program',
    desc: 'Academic review & subject mastery for national examination candidates.',
  },
  {
    num: '02',
    name: 'CRITISAP',
    desc: 'Critical thinking, problem-solving, decision-making & creative reasoning.',
  },
  {
    num: '03',
    name: 'CEMP',
    desc: 'Career expertise mentorship & guidance for learners and individuals.',
  },
  {
    num: '04',
    name: 'Giveaway Charity Program',
    desc: 'Essential educational materials for underprivileged students.',
  },
  {
    num: '05',
    name: 'MPP through PIB',
    desc: 'Online platform for positive professional image, identity & branding.',
  },
];

const TOTAL_DURATION = VIDEO_SCENES.reduce((acc, s) => acc + s.durationSec, 0);

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function IntroVideoPlayer() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playerRef = useRef<HTMLDivElement | null>(null);
  const speechActiveRef = useRef(false);

  const currentScene = VIDEO_SCENES[sceneIndex];

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    speechActiveRef.current = false;
  }, []);

  const speakScene = useCallback(
    (index: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMuted) {
        speechActiveRef.current = false;
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(VIDEO_SCENES[index].narration);
      utterance.lang = 'en-US';
      utterance.rate = 0.96;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Natural') || v.name.includes('Google US English') || v.name.includes('Aria'))
        ) ?? voices.find((v) => v.lang.startsWith('en'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      speechActiveRef.current = true;
      utterance.onend = () => {
        speechActiveRef.current = false;
      };
      utterance.onerror = () => {
        speechActiveRef.current = false;
      };

      window.speechSynthesis.speak(utterance);
    },
    [isMuted]
  );

  // Preload voices in browsers (e.g. Chrome) that populate voices asynchronously
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const warmVoices = () => {
      window.speechSynthesis.getVoices();
    };
    warmVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', warmVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', warmVoices);
    };
  }, []);

  // Trigger narration when scene changes while playing
  useEffect(() => {
    if (isPlaying && hasStarted) {
      speakScene(sceneIndex);
    } else {
      stopSpeech();
    }
  }, [sceneIndex, isPlaying, hasStarted, speakScene, stopSpeech]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  // Listen for fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Playback progress timer
  useEffect(() => {
    if (!isPlaying) return;

    const tickMs = 100;
    const interval = window.setInterval(() => {
      setSceneElapsed((prev) => {
        const next = prev + tickMs / 1000;
        const target = VIDEO_SCENES[sceneIndex].durationSec;

        if (next >= target) {
          // Wait briefly if narration is still finishing its final words (max +6s buffer)
          if (speechActiveRef.current && next < target + 6) {
            return next;
          }
          if (sceneIndex < VIDEO_SCENES.length - 1) {
            setSceneIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            setIsFinished(true);
            return target;
          }
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [isPlaying, sceneIndex]);

  const handlePlayPause = () => {
    if (isFinished) {
      setSceneIndex(0);
      setSceneElapsed(0);
      setIsFinished(false);
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }

    if (!hasStarted) {
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  const handleSelectScene = (index: number) => {
    stopSpeech();
    setSceneIndex(index);
    setSceneElapsed(0);
    setIsFinished(false);
    setHasStarted(true);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, sceneIndex - 1);
    handleSelectScene(prevIdx);
  };

  const handleNext = () => {
    if (sceneIndex < VIDEO_SCENES.length - 1) {
      handleSelectScene(sceneIndex + 1);
    } else {
      handleSelectScene(0);
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        stopSpeech();
      }
      return nextMuted;
    });
  };

  const handleToggleFullscreen = () => {
    if (!playerRef.current) return;
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const elapsedBeforeCurrent = VIDEO_SCENES.slice(0, sceneIndex).reduce(
    (sum, s) => sum + s.durationSec,
    0
  );
  const totalElapsed = Math.min(
    TOTAL_DURATION,
    elapsedBeforeCurrent + Math.min(sceneElapsed, currentScene.durationSec)
  );

  return (
    <div className="space-y-4">
      {/* Main Widescreen Cinema Player */}
      <div
        ref={playerRef}
        className="group relative overflow-hidden rounded-3xl border border-[#E5DDD0] bg-[#081C17] shadow-2xl"
      >
        {/* 16:9 Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
          {/* Animated Scene Backdrop */}
          <img
            key={currentScene.id}
            src={currentScene.image}
            alt={currentScene.imageAlt}
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
            className="animate-ken-burns absolute inset-0 h-full w-full object-cover"
          />

          {/* Cinematic Editorial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081C17]/95 via-[#0D2B24]/70 to-[#081C17]/45" />
          <div className="bg-dark-grid absolute inset-0 opacity-35" />

          {/* Top Bar Branding + Scene Indicator */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D2B24]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E09F3E]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                REO-LIBERIA • Official Introduction
              </span>
            </div>
            <span className="hidden rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[11px] text-emerald-100/90 backdrop-blur-md sm:inline-block">
              {currentScene.chapter}
            </span>
          </div>

          {/* Scene Content Layer */}
          <div
            key={`content-${currentScene.id}`}
            className="animate-scene-enter absolute inset-0 z-10 flex flex-col justify-center px-6 pb-20 pt-14 sm:px-10 md:px-14"
          >
            <div className="max-w-4xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E09F3E] sm:text-xs">
                {currentScene.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                {currentScene.headline}
              </h3>

              {/* Scene 1: Overview & Stats */}
              {currentScene.id === 'who-we-are' && (
                <div className="mt-4 space-y-4">
                  <p className="max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                    Committed to transforming lives through education, mentorship, career guidance,
                    critical thinking, educational support, and professional branding.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <span className="rounded-xl border border-[#E09F3E]/40 bg-[#E09F3E]/15 px-3.5 py-1.5 text-xs font-semibold text-[#FBF0DA]">
                      Founded Jan 5, 2024
                    </span>
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                      700+ Individuals Reached
                    </span>
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                      Physical &amp; Virtual Programs
                    </span>
                  </div>
                </div>
              )}

              {/* Scene 2: Vision & Mission */}
              {currentScene.id === 'vision-mission' && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E09F3E]/35 bg-[#0D2B24]/80 p-4 backdrop-blur-md">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E09F3E]">
                      Vision
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white sm:text-sm">
                      To become a household name and a leading force in making quality education
                      accessible to all.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3F1EC]">
                      Mission
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white sm:text-sm">
                      To unlock human potential by providing transformative educational
                      opportunities, impactful programs, mentorship, and support that empower every
                      learner to excel.
                    </p>
                  </div>
                </div>
              )}

              {/* Scene 3: Identity Statement & 5 Objectives */}
              {currentScene.id === 'objectives' && (
                <div className="mt-3 space-y-3">
                  <p className="max-w-3xl border-l-2 border-[#E09F3E] pl-3.5 font-serif text-sm italic leading-relaxed text-[#FBF0DA] sm:text-base">
                    &ldquo;We take you from the space of abstract to the space of concrete, help ice
                    your prove then, excel potential to improve, and create the corridor for
                    refinery legacy.&rdquo;
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {OBJECTIVES_SHORT.map((obj, i) => (
                      <div
                        key={obj}
                        className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-xs"
                      >
                        <span className="font-mono font-bold text-[#E09F3E]">0{i + 1}</span>
                        <span className="leading-snug">{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Scene 4: 5 Core Programs */}
              {currentScene.id === 'programs' && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {PROGRAMS_SUMMARY.map((prog) => (
                    <div
                      key={prog.num}
                      className="rounded-xl border border-white/15 bg-[#0D2B24]/80 p-3 backdrop-blur-md"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#E09F3E]">
                          {prog.num}
                        </span>
                        <p className="font-serif text-xs font-bold text-white sm:text-sm">
                          {prog.name}
                        </p>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-emerald-100/85">
                        {prog.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Scene 5: Connect */}
              {currentScene.id === 'connect' && (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-col gap-2.5 text-xs text-white sm:text-sm">
                    <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                      <Phone className="h-4 w-4 shrink-0 text-[#E09F3E]" />
                      <span className="font-medium">
                        0880347240 / 0778665382 / 0776171272 / 0888620934 / 0881075249
                      </span>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                      <Facebook className="h-4 w-4 shrink-0 text-[#E09F3E]" />
                      <span className="font-medium">
                        Facebook: Revealers Educating Organization
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#E09F3E] px-4 py-2 text-xs font-bold text-[#0D2B24] transition hover:bg-[#f0b354] sm:text-sm"
                    >
                      Read Full About Us
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-sm"
                    >
                      Contact Our Team
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Initial Play Poster Overlay (Before First Play) */}
          {!hasStarted && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#081C17]/55 backdrop-blur-[2px]">
              <button
                type="button"
                onClick={handlePlayPause}
                className="group/btn flex flex-col items-center gap-3 text-center focus:outline-none"
                aria-label="Play REO-LIBERIA introduction video"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E09F3E] bg-[#0D2B24]/90 text-white shadow-2xl transition duration-300 group-hover/btn:scale-110 group-hover/btn:bg-[#C86D2D] sm:h-24 sm:w-24">
                  <Play className="ml-1 h-9 w-9 fill-current sm:h-10 sm:w-10" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0D2B24]/90 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md sm:text-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#E09F3E]" />
                  Watch REO-LIBERIA Introduction ({formatTime(TOTAL_DURATION)})
                </span>
              </button>
            </div>
          )}

          {/* Closed Captions Subtitle Bar */}
          {hasStarted && showCaptions && (
            <div className="pointer-events-none absolute inset-x-4 bottom-16 z-20 flex justify-center sm:inset-x-10">
              <p className="max-w-3xl rounded-xl bg-black/70 px-4 py-2 text-center text-xs leading-relaxed text-white/95 backdrop-blur-md sm:text-sm">
                {currentScene.narration}
              </p>
            </div>
          )}

          {/* Bottom Video Controls Bar */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/65 to-transparent px-4 pb-3.5 pt-6 sm:px-6">
            {/* Segmented Chapter Scrubber */}
            <div className="mb-2.5 grid grid-cols-5 gap-1.5">
              {VIDEO_SCENES.map((scene, idx) => {
                let pct = 0;
                if (idx < sceneIndex) pct = 100;
                else if (idx === sceneIndex) {
                  pct = Math.min(100, (sceneElapsed / scene.durationSec) * 100);
                }

                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelectScene(idx)}
                    title={`Jump to ${scene.chapter}`}
                    className="group/bar h-1.5 w-full overflow-hidden rounded-full bg-white/25 transition hover:h-2"
                  >
                    <div
                      className="h-full rounded-full bg-[#E09F3E] transition-all duration-100"
                      style={{ width: `${pct}%` }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 transition hover:bg-[#E09F3E] hover:text-[#0D2B24]"
                  aria-label={isPlaying ? 'Pause presentation' : 'Play presentation'}
                >
                  {isFinished ? (
                    <RotateCcw className="h-4 w-4" />
                  ) : isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
                  aria-label="Previous scene"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
                  aria-label="Next scene"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <span className="ml-1 font-mono text-xs text-white/80">
                  {formatTime(totalElapsed)} / {formatTime(TOTAL_DURATION)}
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-xs font-medium transition hover:bg-white/20"
                  aria-label={isMuted ? 'Unmute narration' : 'Mute narration'}
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-[#E09F3E]" /> : <Volume2 className="h-4 w-4" />}
                  <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Narration On'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCaptions((prev) => !prev)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                    showCaptions
                      ? 'bg-[#E09F3E] text-[#0D2B24]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  aria-label="Toggle captions"
                  title="Toggle Captions"
                >
                  <Captions className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
                  aria-label="Toggle fullscreen"
                  title="Fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Quick-Jump Strip */}
      <div className="grid gap-2 sm:grid-cols-5">
        {VIDEO_SCENES.map((scene, idx) => {
          const active = idx === sceneIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => handleSelectScene(idx)}
              className={`rounded-2xl border px-3.5 py-2.5 text-left transition ${
                active
                  ? 'border-[#155E4B] bg-[#0D2B24] text-white shadow-xs'
                  : 'border-[#E5DDD0] bg-white text-[#0D2B24]/80 hover:border-[#155E4B]/40 hover:bg-[#FBF9F5]'
              }`}
            >
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  active ? 'text-[#E09F3E]' : 'text-[#C86D2D]'
                }`}
              >
                {scene.chapter}
              </p>
              <p className="mt-0.5 line-clamp-1 font-serif text-xs font-bold">{scene.headline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
