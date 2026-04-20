/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import RangeSlider from "react-range-slider-input";
import {
  Trophy,
  Dumbbell,
  Video,
  MessageSquare,
  Play,
  ChevronRight,
  Star,
  Zap,
  Target,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Send,
  Loader2,
  Scissors,
  Sliders,
  Type,
  Maximize2,
  CheckCircle2,
  Undo2,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import { cn } from "./lib/utils";

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

// // Initialize Gemini
// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Types ---
interface TrainingModule {
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface UserProfile {
  name: string;
  rank: string;
  gymName: string;
  savedScripts: { id: string; topic: string; content: string; date: string }[];
}

// --- Components ---

const Nav = ({
  onOpenProfile,
  profileName,
}: {
  onOpenProfile: () => void;
  profileName?: string;
}) => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-brand-black/80 backdrop-blur-md border-b border-white/10">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-red flex items-center justify-center rounded-sm rotate-45">
        <span className="text-white font-display text-xl -rotate-45">F</span>
      </div>
      <span className="font-display text-xl tracking-tight hidden sm:block">
        CAPTAIN FATMA
      </span>
    </div>
    <div className="flex items-center gap-4 md:gap-8">
      <div className="hidden md:flex gap-8 text-xs md:text-sm font-medium uppercase tracking-widest text-white/60">
        {/* <a href="#about" className="hover:text-brand-red transition-colors">About</a> */}
        <a href="#training" className="hover:text-brand-red transition-colors">
          Training
        </a>
        <a
          href="#marketing-ai"
          className="hover:text-brand-red transition-colors"
        >
          AI Studio
        </a>
        <a href="#sensei" className="hover:text-brand-red transition-colors">
          Sensei
        </a>
      </div>
      <button
        onClick={onOpenProfile}
        className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 transition-colors"
      >
        <Users className="w-4 h-4 text-brand-red" />
        <span className="text-[10px] uppercase font-bold tracking-widest truncate max-w-[100px]">
          {profileName || "Dojo Profile"}
        </span>
      </button>
    </div>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden flex flex-col justify-center">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-red/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-white/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-brand-red text-xs font-bold tracking-[0.2em] mb-4 uppercase">
            Professional Karate & Fitness Trainer
          </span>
          <h1 className="font-display text-[15vw] md:text-[12vw] leading-[0.8] mb-6 tracking-tighter uppercase">
            FATMA
            <br />
            <span className="text-brand-red italic">ELSAYED</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-white/60 font-light mb-10 leading-relaxed">
            Mastering the art of Karate and the science of Fitness. Join me on a
            journey of discipline, strength, and ultimate transformation.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-brand-red text-white font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform flex items-center gap-2">
              Start Training <ChevronRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-4 border border-white/20 hover:bg-white/5 transition-colors font-bold uppercase tracking-widest text-sm">
              View Skills
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto w-full border-t border-white/10 pt-10">
        {[
          { label: "Black Belts", value: "3RD DAN" },
          { label: "Athletes Trained", value: "500+" },
          { label: "Years Experience", value: "12+" },
          { label: "Fitness Certs", value: "ACE/NASM" },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col">
            <span className="font-display text-4xl md:text-5xl text-white mb-1">
              {stat.value}
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/40">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

const TrainingSection = () => {
  const modules: TrainingModule[] = [
    {
      title: "Traditional Shotokan",
      description: "Focus on kata, kihon, and kumite with precision and power.",
      icon: <Target className="w-6 h-6" />,
      tag: "KARATE",
    },
    {
      title: "High-Performance Cardio",
      description: "Dynamic routines designed to boost endurance and agility.",
      icon: <Zap className="w-6 h-6" />,
      tag: "FITNESS",
    },
    {
      title: "Strength & Conditioning",
      description: "Building the fundamental power required for combat sports.",
      icon: <Dumbbell className="w-6 h-6" />,
      tag: "STRENGTH",
    },
  ];

  return (
    <section id="training" className="py-32 px-6 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-display text-5xl md:text-7xl uppercase mb-4">
              TRAINING
              <br />
              <span className="text-brand-red">REGIMEN</span>
            </h2>
            <p className="text-white/40 max-w-md">
              Scientifically backed programs tailored for all levels, from
              beginners to elite competitors.
            </p>
          </div>
          <ArrowRight className="w-12 h-12 text-white/10 hidden md:block" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {modules.map((m, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 bg-brand-black border border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                {m.icon}
              </div>
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-red uppercase mb-6 block">
                {m.tag}
              </span>
              <h3 className="font-display text-2xl uppercase mb-4">
                {m.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {m.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AIStudio = ({
  onSaveScript,
}: {
  onSaveScript: (topic: string, content: string) => void;
}) => {
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  // Video Generation States
  const [videoPrompt, setVideoPrompt] = useState("");
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [pollingStatus, setPollingStatus] = useState<string | null>(null);

  // Video Editor States
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const [trimRange, setTrimRange] = useState<[number, number]>([0, 100]); // Percentages
  const [activeFilter, setActiveFilter] = useState("none");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [overlayText, setOverlayText] = useState("");

  const filters = [
    { name: "Original", value: "none" },
    { name: "Cinematic", value: "contrast(1.2) saturate(0.8) brightness(0.9)" },
    { name: "B&W", value: "grayscale(1) contrast(1.1)" },
    {
      name: "Golden Hour",
      value: "sepia(0.3) saturate(1.4) hue-rotate(-20deg)",
    },
    { name: "Shadows", value: "brightness(0.7) contrast(1.5)" },
  ];

  // const generateMarketingPlan = async () => {
  //   if (!topic) return;
  //   setIsGenerating(true);
  //   try {
  //     const response = await ai.models.generateContent({
  //       model: "gemini-3-flash-preview",
  //       contents: `I am Captain Fatma ElSayed, a Karate & Fitness coach. Create a 30-second viral marketing video script and a training plan for the topic: "${topic}". Include a hook, 3 key training steps, and a call to action. Format as markdown.`,
  //     });
  //     const content = response.text || 'Failed to generate content.';
  //     setResult(content);
  //     onSaveScript(topic, content);

  //     // Auto-suggest a video prompt based on the result
  //     const promptSuggestion = await ai.models.generateContent({
  //       model: "gemini-3-flash-preview",
  //       contents: `Based on this marketing script: "${content}", write a highly descriptive 50-word prompt for an AI video generation model (like Veo) that showcases the action. Focus on lighting, environment, and precise Karate movements. Output ONLY the prompt.`,
  //     });
  //     setVideoPrompt(promptSuggestion.text?.trim() || '');

  //   } catch (err) {
  //     console.error(err);
  //     setResult('Error connecting to AI. Please check your config.');
  //   } finally {
  //     setIsGenerating(false);
  //   }
  // };

  const handleGenerateVideo = async () => {
    if (!videoPrompt) return;
    setVideoError(null);
    setVideoUrl(null);
    setIsGeneratingVideo(true);
    setPollingStatus("Initializing video generation...");

    try {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
      }

      const videoAi = new GoogleGenAI({
        apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY,
      });

      let operation = await videoAi.models.generateVideos({
        model: "veo-3.1-lite-generate-preview",
        prompt: videoPrompt,
        config: {
          numberOfVideos: 1,
          resolution: "1080p",
          aspectRatio: "16:9",
        },
      });

      setPollingStatus(
        "Sensei is crafting your video... this may take 1-3 minutes.",
      );

      while (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 8000));
        operation = await videoAi.operations.getVideosOperation({ operation });
        setPollingStatus("Rendering motion frames...");
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
        const response = await fetch(downloadLink, {
          method: "GET",
          headers: {
            "x-goog-api-key": apiKey!,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch video data");

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      } else {
        throw new Error("Video generation failed to return a result.");
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setVideoError(
          "API Key synchronization error. Please try selecting your key again.",
        );
        await window.aistudio.openSelectKey();
      } else {
        setVideoError(err.message || "Video generation failed.");
      }
    } finally {
      setIsGeneratingVideo(false);
      setPollingStatus(null);
    }
  };

  useEffect(() => {
    if (videoRef.current && videoUrl) {
      const video = videoRef.current;
      const handleTimeUpdate = () => {
        const start = (trimRange[0] / 100) * videoDuration;
        const end = (trimRange[1] / 100) * videoDuration;
        if (video.currentTime < start) video.currentTime = start;
        if (video.currentTime > end) video.currentTime = start;
      };

      video.addEventListener("timeupdate", handleTimeUpdate);
      return () => video.removeEventListener("timeupdate", handleTimeUpdate);
    }
  }, [trimRange, videoDuration, videoUrl]);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  return (
    <section id="marketing-ai" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="p-1 w-fit bg-brand-red text-white text-[10px] font-bold tracking-[0.2em] mb-4 uppercase px-2">
          AI POWERED STUDIO
        </div>
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-8">
          AI PRODUCTION
          <br />
          HOUSE
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start mt-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="font-display text-2xl uppercase text-brand-red">
                Step 1: The Script
              </h3>
              <p className="text-white/60 text-sm">
                Enter your training focus to generate a high-conversion viral
                script.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ex: Kumite Speed Drill..."
                  className="flex-1 bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-brand-red transition-colors font-mono text-sm"
                />
                <button>Hello</button>
                {/* <button 
                  onClick={generateMarketingPlan}
                  disabled={isGenerating || !topic}
                  className="px-6 bg-white text-brand-black font-bold flex items-center justify-center disabled:opacity-50 hover:bg-brand-red hover:text-white transition-all"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                </button> */}
              </div>
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="font-display text-2xl uppercase text-brand-red">
                  Step 2: AI Video
                </h3>
                <p className="text-white/60 text-sm">
                  Refine the visual prompt and generate a cinematic 1080p
                  marketing video.
                </p>
                <div className="space-y-4 p-6 bg-white/5 border border-white/10 rounded-sm">
                  <textarea
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    rows={3}
                    className="w-full bg-brand-black border border-white/10 p-4 font-mono text-xs focus:outline-none focus:border-brand-red"
                  />
                  {!videoUrl && (
                    <button
                      onClick={handleGenerateVideo}
                      disabled={isGeneratingVideo || !videoPrompt}
                      className="w-full py-4 bg-brand-red text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50"
                    >
                      {isGeneratingVideo ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Video className="w-4 h-4" />
                      )}
                      {isGeneratingVideo
                        ? "Rendering..."
                        : "Generate Marketing Video"}
                    </button>
                  )}
                  {videoUrl && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsEditorOpen(!isEditorOpen)}
                        className={cn(
                          "flex-1 py-4 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all",
                          isEditorOpen
                            ? "bg-white text-brand-black"
                            : "bg-white/10 text-white hover:bg-white/20",
                        )}
                      >
                        <Sliders className="w-4 h-4" />
                        {isEditorOpen ? "Close Editor" : "Edit & Trim Video"}
                      </button>
                      <button
                        onClick={() => {
                          setVideoUrl(null);
                          setTrimRange([0, 100]);
                          setActiveFilter("none");
                          setOverlayText("");
                        }}
                        className="px-6 bg-white/5 text-white/40 hover:text-brand-red transition-colors"
                      >
                        <Undo2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {videoError && (
                    <p className="text-brand-red text-[10px] uppercase font-bold text-center">
                      {videoError}
                    </p>
                  )}
                </div>
              </motion.div>
            )}

            {isEditorOpen && videoUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-brand-red/5 border border-brand-red/20 rounded-sm space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                      <Scissors className="w-3 h-3 text-brand-red" />
                      Trim Segment
                    </h4>
                    <span className="font-mono text-[10px] text-white/40">
                      {((trimRange[0] / 100) * videoDuration).toFixed(1)}s —{" "}
                      {((trimRange[1] / 100) * videoDuration).toFixed(1)}s
                    </span>
                  </div>
                  <div className="px-2">
                    <RangeSlider
                      value={trimRange}
                      onInput={(value: [number, number]) => setTrimRange(value)}
                      className="h-1 bg-white/10 rounded-full"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/60">
                    <Sliders className="w-3 h-3" />
                    Color Grade
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {filters.map((f) => (
                      <button
                        key={f.name}
                        onClick={() => setActiveFilter(f.value)}
                        className={cn(
                          "px-3 py-1.5 text-[10px] uppercase tracking-tighter border transition-all",
                          activeFilter === f.value
                            ? "bg-brand-red border-brand-red text-white"
                            : "border-white/10 text-white/40 hover:border-white/30",
                        )}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/60">
                    <Type className="w-3 h-3" />
                    Overlay Text
                  </h4>
                  <input
                    type="text"
                    value={overlayText}
                    onChange={(e) => setOverlayText(e.target.value)}
                    placeholder="Enter subtitle or highlight..."
                    className="w-full bg-brand-black border border-white/10 p-3 text-xs focus:outline-none focus:border-brand-red font-mono"
                  />
                </div>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            <div className="aspect-video bg-white/5 border border-white/10 rounded-sm overflow-hidden flex items-center justify-center relative shadow-2xl group">
              {videoUrl ? (
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    onLoadedMetadata={handleLoadedMetadata}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-cover transition-all duration-300"
                    style={{ filter: activeFilter }}
                  />
                  {overlayText && (
                    <div className="absolute bottom-10 left-0 w-full flex justify-center pointer-events-none px-12">
                      <div className="bg-brand-black/80 backdrop-blur-sm border-l-2 border-brand-red px-6 py-2 text-white">
                        <span className="font-display text-lg md:text-2xl uppercase tracking-tighter italic whitespace-pre-wrap">
                          {overlayText}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-500">
                    <div className="bg-brand-red text-white px-2 py-1 text-[8px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-lg">
                      <CheckCircle2 className="w-2 h-2" /> HQ Production
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center px-8">
                  {isGeneratingVideo ? (
                    <div className="space-y-6 flex flex-col items-center">
                      <div className="w-16 h-16 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
                      <div className="space-y-2">
                        <p className="font-display text-xl uppercase tracking-widest animate-pulse">
                          Processing
                        </p>
                        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
                          {pollingStatus}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Video className="w-12 h-12 text-white/20 mb-4" />
                      <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                        Visual Preview
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="min-h-[200px] border border-white/10 bg-white/5 p-8 relative overflow-y-auto max-h-[280px]">
              <div className="flex items-center gap-2 mb-4">
                <Play
                  className={cn(
                    "w-3 h-3",
                    result ? "text-brand-red" : "text-white/20",
                  )}
                  fill="currentColor"
                />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                  Generated Script
                </span>
              </div>
              {!result && !isGenerating && (
                <div className="py-10 flex flex-col items-center justify-center opacity-20">
                  <span className="text-[10px] uppercase tracking-widest">
                    Awaiting Selection
                  </span>
                </div>
              )}
              {isGenerating && (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-white/20 w-3/4 rounded" />
                  <div className="h-32 bg-white/10 w-full rounded" />
                </div>
              )}
              {result && (
                <div className="markdown-body">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SenseiChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // const handleSend = async () => {
  //   if (!input.trim()) return;

  //   const userMsg: ChatMessage = { role: 'user', content: input };
  //   setMessages(prev => [...prev, userMsg]);
  //   setInput('');
  //   setIsTyping(true);

  //   try {
  //     const response = await ai.models.generateContent({
  //       model: "gemini-3-flash-preview",
  //       contents: [
  //         { role: 'user', parts: [{ text: "You are an AI Sensei for Captain Fatma ElSayed's karate and fitness app. Answer training questions with authority, discipline, and motivational energy. Keep responses concise and focused on technique or mindset." }] },
  //         ...messages.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
  //         { role: 'user', parts: [{ text: input }] }
  //       ],
  //     });

  //     setMessages(prev => [...prev, { role: 'assistant', content: response.text || "OSH! I am ready to assist." }]);
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setIsTyping(false);
  //   }
  // };

  return (
    <section id="sensei" className="py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-4">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-red">
            Sensei Online
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-6xl uppercase">
          TRAINING
          <br />
          <span className="text-white/40">SENSEI</span>
        </h2>
      </div>

      <div className="border border-white/10 bg-brand-black rounded-lg overflow-hidden flex flex-col h-[500px]">
        <div
          ref={scrollRef}
          className="flex-1 p-6 space-y-6 overflow-y-auto scrollbar-hide"
        >
          {messages.length === 0 && (
            <div className="text-center py-12 text-white/20">
              <MessageSquare className="w-12 h-12 mx-auto mb-4" />
              <p className="text-sm italic">
                "The harder you train, the lucky you get. Ask me anything about
                your journey."
              </p>
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col max-w-[85%]",
                m.role === "user" ? "ml-auto items-end" : "mr-auto items-start",
              )}
            >
              <span className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                {m.role === "user" ? "You" : "Sensei"}
              </span>
              <div
                className={cn(
                  "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                  m.role === "user"
                    ? "bg-brand-red text-white rounded-tr-none"
                    : "bg-white/5 border border-white/10 text-white/80 rounded-tl-none shadow-xl",
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex flex-col mr-auto max-w-[85%] items-start">
              <span className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                Sensei
              </span>
              <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl rounded-tl-none flex gap-1">
                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce" />
                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>
        <div className="p-4 bg-white/5 border-t border-white/10 flex gap-2">
          {/* <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'ENTER' && handleSend()}
            placeholder="Ask Sensei..."
            className="flex-1 bg-brand-black border border-white/10 rounded-full px-6 py-2 text-sm focus:outline-none focus:border-brand-red transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white disabled:opacity-50 hover:scale-105 transition-transform"
          >
            <Send className="w-4 h-4" />
          </button> */}
        </div>
      </div>
    </section>
  );
};

const VideoGrid = () => {
  const videos = [
    {
      title: "The Perfect Kata",
      duration: "5:20",
      thumbnail: "https://picsum.photos/seed/karate1/800/600",
    },
    {
      title: "Core Power HIIT",
      duration: "12:45",
      thumbnail: "https://picsum.photos/seed/fitness2/800/600",
    },
    {
      title: "Combat Agility",
      duration: "8:15",
      thumbnail: "https://picsum.photos/seed/dojo3/800/600",
    },
    {
      title: "Mindset of a Warrior",
      duration: "3:30",
      thumbnail: "https://picsum.photos/seed/peace4/800/600",
    },
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-16">
          MASTER
          <br />
          <span className="text-white/40">LIBRARY</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((v, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-video bg-white/5 overflow-hidden rounded-sm mb-4">
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-brand-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-brand-black/80 px-2 py-1 rounded text-[10px] font-mono">
                  {v.duration}
                </div>
              </div>
              <h3 className="font-display text-lg uppercase group-hover:text-brand-red transition-colors">
                {v.title}
              </h3>
              <p className="text-xs text-white/40 uppercase tracking-widest mt-1">
                Premium Tutorial
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/5 bg-brand-black">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <span className="font-display text-3xl mb-2">CAPTAIN FATMA</span>
        <p className="text-sm text-white/30 tracking-widest uppercase">
          The Path of the Warrior
        </p>
      </div>

      <div className="flex gap-8">
        {[
          { icon: <Zap className="w-5 h-5" />, label: "Instagram" },
          { icon: <Video className="w-5 h-5" />, label: "YouTube" },
          { icon: <MessageSquare className="w-5 h-5" />, label: "Contact" },
        ].map((social, i) => (
          <a
            key={i}
            href="#"
            className="flex flex-col items-center gap-2 group transition-all"
          >
            <div className="w-10 h-10 border border-white/10 group-hover:bg-brand-red group-hover:border-brand-red flex items-center justify-center transition-all">
              {social.icon}
            </div>
            <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">
              {social.label}
            </span>
          </a>
        ))}
      </div>
    </div>
    <div className="mt-20 text-center text-[10px] text-white/20 uppercase tracking-[0.4em]">
      © 2026 Captain Fatma ElSayed. Built with AI.
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    rank: "Black Belt 1st Dan",
    gymName: "",
    savedScripts: [],
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Load profile on mount
  useEffect(() => {
    const saved = localStorage.getItem("fatma_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load profile");
      }
    }
  }, []);

  // Save profile whenever it changes
  useEffect(() => {
    localStorage.setItem("fatma_profile", JSON.stringify(profile));
  }, [profile]);

  const saveScript = (topic: string, content: string) => {
    const newScript = {
      id: crypto.randomUUID(),
      topic,
      content,
      date: new Date().toLocaleDateString(),
    };
    setProfile((prev) => ({
      ...prev,
      savedScripts: [newScript, ...prev.savedScripts].slice(0, 10), // Keep last 10
    }));
  };

  return (
    <div className="min-h-screen text-brand-white">
      <Nav
        onOpenProfile={() => setIsProfileOpen(true)}
        profileName={profile.name}
      />
      <Hero />
      <TrainingSection />
      <VideoGrid />
      <AIStudio onSaveScript={saveScript} />
      <SenseiChat />
      <Footer />

      {/* Profile Sidebar */}
      <AnimatePresence>
        {isProfileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProfileOpen(false)}
              className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-black border-l border-white/10 z-[70] p-8 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="font-display text-4xl uppercase">
                  DOJO
                  <br />
                  <span className="text-brand-red text-2xl">PROFILE</span>
                </h2>
                <button
                  onClick={() => setIsProfileOpen(false)}
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/5"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Captain Fatma..."
                      className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-red outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">
                      Dojo / Gym Name
                    </label>
                    <input
                      type="text"
                      value={profile.gymName}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          gymName: e.target.value,
                        }))
                      }
                      placeholder="Thunder Dojo..."
                      className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-red outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">
                      Rank / Title
                    </label>
                    <select
                      value={profile.rank}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          rank: e.target.value,
                        }))
                      }
                      className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-red outline-none transition-colors appearance-none"
                    >
                      <option className="bg-brand-black">White Belt</option>
                      <option className="bg-brand-black">Yellow Belt</option>
                      <option className="bg-brand-black">Green Belt</option>
                      <option className="bg-brand-black">Brown Belt</option>
                      <option className="bg-brand-black">
                        Black Belt 1st Dan
                      </option>
                      <option className="bg-brand-black">
                        Black Belt 2nd Dan
                      </option>
                      <option className="bg-brand-black">
                        Black Belt 3rd Dan
                      </option>
                      <option className="bg-brand-black">
                        Captain / Head Coach
                      </option>
                    </select>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h3 className="font-display text-xl uppercase mb-6 flex items-center gap-2">
                    <Video className="w-4 h-4 text-brand-red" />
                    Script Vault
                  </h3>
                  <div className="space-y-4">
                    {profile.savedScripts.length === 0 ? (
                      <p className="text-xs text-white/20 italic text-center py-10">
                        No scripts saved in the vault yet.
                      </p>
                    ) : (
                      profile.savedScripts.map((s) => (
                        <div
                          key={s.id}
                          className="p-4 bg-white/5 border border-white/10 rounded-sm"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                              {s.topic}
                            </span>
                            <span className="text-[10px] text-white/20">
                              {s.date}
                            </span>
                          </div>
                          <p className="text-[10px] text-white/40 line-clamp-2 italic">
                            {s.content.substring(0, 100)}...
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cinematic Overlays */}
      <div className="fixed inset-0 pointer-events-none z-10 border-[20px] border-brand-black" />
      <div className="fixed inset-0 pointer-events-none z-[100] mix-blend-overlay opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
}
