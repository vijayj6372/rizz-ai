"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import {
  Upload,
  RefreshCw,
  Copy,
  Check,
  MessageSquare,
  Shield,
  FileText,
  Image as ImageIcon,
  X,
  Info,
  SlidersHorizontal,
  AlertCircle,
  Zap,
  Flame,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { CopiedToast } from "@/components/CopiedToast";
import { ChiliIcon } from "@/components/ChiliIcon";
import { playClickSound } from "@/lib/sound";
import {
  getSpiceTierFromSlider,
  SPICE_TIERS,
  type ScreenshotAnalysisResult,
  type SpiceTierKey,
} from "@/lib/uploadScreenshotTypes";
import { buildPickupLineFallback } from "@/lib/uploadScreenshotFallback";
import styles from "./UploadScreenshot.module.css";

type AnalysisSource =
  | { mode: "image"; imageBase64: string; mimeType: string }
  | { mode: "text"; text: string }
  | { mode: "sample" };

const SAMPLE_ANALYSES: ScreenshotAnalysisResult[] = [
  {
    isValidConversation: true,
    invalidReason: "",
    platform: "Hinge Sample",
    matchName: "Elena",
    detectedMessagesSummary:
      'Elena said: "Haha that profile photo is giving main character energy"',
    conversationVibe: "Playful test — she is teasing you to see if you stay confident.",
    wingmanAdvice:
      "Match her playful energy without getting defensive. Flip the movie metaphor back on her and invite her into the story.",
    repliesBySpice: {
      mild: [
        {
          id: "sample-mild-1",
          style: "Warm & Genuine",
          emoji: "mild",
          text: "Haha I'll take that as a compliment! Which photo gave it away?",
        },
        {
          id: "sample-mild-2",
          style: "Sweet Wit",
          emoji: "mild",
          text: "Just trying to keep the soundtrack good too — what are you listening to lately?",
        },
        {
          id: "sample-mild-3",
          style: "Thoughtful Hook",
          emoji: "mild",
          text: "Only if every good story needs a great co-star. How's your week going?",
        },
      ],
      smooth: [
        {
          id: "sample-smooth-1",
          style: "Smooth & Charming",
          emoji: "smooth",
          text: "Main character? I thought I was the NPC you're supposed to talk to.",
        },
        {
          id: "sample-smooth-2",
          style: "Playful Tease",
          emoji: "smooth",
          text: "Careful, every main character needs a co-star — you auditioning?",
        },
        {
          id: "sample-smooth-3",
          style: "Clever Banter",
          emoji: "smooth",
          text: "My lawyer advised me not to answer without seeing your Spotify Wrapped first.",
        },
      ],
      bold: [
        {
          id: "sample-bold-1",
          style: "Bold & Confident",
          emoji: "bold",
          text: "Well, you just scored a VIP front-row seat. Drinks this Thursday?",
        },
        {
          id: "sample-bold-2",
          style: "Flirty Spark",
          emoji: "bold",
          text: "Only because I haven't met my favorite plot twist yet. Ready to change that?",
        },
        {
          id: "sample-bold-3",
          style: "Direct Move",
          emoji: "bold",
          text: "Less typing, more main-character energy in person — coffee or cocktails this week?",
        },
      ],
    },
  },
  {
    isValidConversation: true,
    invalidReason: "",
    platform: "Tinder Sample",
    matchName: "Maya",
    detectedMessagesSummary:
      'Maya asked: "Okay be honest, do you actually cook or is that pasta photo just for Hinge?"',
    conversationVibe: "Curious & flirty — she is already picturing dinner with you.",
    wingmanAdvice:
      "Tease a little mystery around your signature dish, then turn it into a playful team-up idea for a first date.",
    repliesBySpice: {
      mild: [
        {
          id: "sample2-mild-1",
          style: "Warm & Genuine",
          emoji: "mild",
          text: "Guilty of making homemade pesto from scratch! What's your favorite comfort meal?",
        },
        {
          id: "sample2-mild-2",
          style: "Sweet Wit",
          emoji: "mild",
          text: "100% real — though I always appreciate a second opinion on seasoning.",
        },
        {
          id: "sample2-mild-3",
          style: "Thoughtful Hook",
          emoji: "mild",
          text: "Actually cook! If you're into spicy vodka rigatoni, I can share the secret.",
        },
      ],
      smooth: [
        {
          id: "sample2-smooth-1",
          style: "Smooth & Charming",
          emoji: "smooth",
          text: "I make a mean homemade pasta, but you have to promise to bring the good playlist.",
        },
        {
          id: "sample2-smooth-2",
          style: "Playful Tease",
          emoji: "smooth",
          text: "I only burn things when I'm distracted by someone cute. Tonight's dinner might be at risk.",
        },
        {
          id: "sample2-smooth-3",
          style: "Clever Banter",
          emoji: "smooth",
          text: "Depends — are you applying to be sous-chef or official taste tester?",
        },
      ],
      bold: [
        {
          id: "sample2-bold-1",
          style: "Bold & Confident",
          emoji: "bold",
          text: "Come find out. Worst case, we burn dinner and end up sharing takeout with a great story.",
        },
        {
          id: "sample2-bold-2",
          style: "Flirty Spark",
          emoji: "bold",
          text: "I cook, you pour the wine. Deal? Tell me what night works.",
        },
        {
          id: "sample2-bold-3",
          style: "Direct Move",
          emoji: "bold",
          text: "Only one way to verify it's not AI. Let's grab drinks first and negotiate dinner later.",
        },
      ],
    },
  },
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });
}

async function prepareImagePayload(file: File): Promise<{
  previewUrl: string;
  imageBase64: string;
  mimeType: string;
}> {
  const previewUrl = await readFileAsDataUrl(file);
  const match = previewUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    throw new Error("Invalid image format. Please choose a PNG, JPG, or WebP screenshot.");
  }

  const originalMime = match[1].toLowerCase();
  const originalBase64 = match[2];

  // Resize oversized screenshots so Gemini Vision runs fast and reliably
  const img = new window.Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () =>
      reject(new Error("Unsupported image format. Please upload a PNG, JPG, or WebP file."));
    img.src = previewUrl;
  });

  const maxDimension = 1400;
  const needsResize =
    img.width > maxDimension ||
    img.height > maxDimension ||
    file.size > 1_200_000 ||
    !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(originalMime);

  if (!needsResize) {
    return {
      previewUrl,
      imageBase64: originalBase64,
      mimeType: originalMime,
    };
  }

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return {
      previewUrl,
      imageBase64: originalBase64,
      mimeType: originalMime,
    };
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.88);
  const compressedBase64 = compressedDataUrl.split(",")[1] ?? originalBase64;

  return {
    previewUrl,
    imageBase64: compressedBase64,
    mimeType: "image/jpeg",
  };
}

export default function UploadScreenshotPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeRequestIdRef = useRef(0);

  useEffect(() => {
    return () => {
      activeRequestIdRef.current += 1;
    };
  }, []);

  const [inputMode, setInputMode] = useState<"upload" | "text">("upload");
  const [pastedText, setPastedText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ScreenshotAnalysisResult | null>(null);
  const [lastSource, setLastSource] = useState<AnalysisSource | null>(null);
  const [sampleIndex, setSampleIndex] = useState(0);

  const [sliderValue, setSliderValue] = useState(0.5);
  const [toastVisible, setToastVisible] = useState(false);
  const [copiedLine, setCopiedLine] = useState("");

  const activeTier: SpiceTierKey = getSpiceTierFromSlider(sliderValue);
  const activeTierMeta = SPICE_TIERS[activeTier];

  const displayedReplies = analysisResult?.isValidConversation
    ? analysisResult.repliesBySpice[activeTier]
    : [];
  const hasGenerated = Boolean(analysisResult?.isValidConversation && displayedReplies.length > 0);

  const runAnalysis = useCallback(
    async (
      source: Exclude<AnalysisSource, { mode: "sample" }>,
      options?: {
        refresh?: boolean;
        previousReplies?: string[];
      }
    ) => {
      const requestId = ++activeRequestIdRef.current;

      setIsAnalyzing(true);
      setErrorMessage(null);
      setLastSource(source);

      try {
        const response = await fetch("/api/upload-screenshot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...(source.mode === "image"
              ? {
                  mode: "image",
                  imageBase64: source.imageBase64,
                  mimeType: source.mimeType,
                }
              : {
                  mode: "text",
                  text: source.text,
                }),
            spiceLevel: sliderValue,
            refresh: options?.refresh ?? false,
            previousReplies: options?.previousReplies ?? [],
          }),
        });

        const payload = (await response.json()) as ScreenshotAnalysisResult & {
          error?: string;
        };

        if (activeRequestIdRef.current !== requestId) {
          return;
        }

        if (response.status === 400) {
          throw new Error(
            payload.error || "Please check your screenshot or message input."
          );
        }

        if (!response.ok) {
          setAnalysisResult(
            buildPickupLineFallback({
              previousReplies: options?.previousReplies,
              reason:
                payload.error || `API returned status ${response.status}`,
            })
          );
          return;
        }

        if (!payload.isValidConversation) {
          setAnalysisResult(null);
          setErrorMessage(
            payload.invalidReason ||
              "We could not find a chat message or profile prompt in this image. Try a clearer screenshot or paste the text directly."
          );
          return;
        }

        setAnalysisResult(payload);
      } catch (err) {
        if (activeRequestIdRef.current !== requestId) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while analyzing.";
        // If input validation failed (400), show error; for API/network errors, show pickup-line fallback
        if (
          message.includes("Please check") ||
          message.includes("Please paste") ||
          message.includes("Unsupported image") ||
          message.includes("too large") ||
          message.includes("missing")
        ) {
          setAnalysisResult(null);
          setErrorMessage(message);
        } else {
          setAnalysisResult(
            buildPickupLineFallback({
              previousReplies: options?.previousReplies,
              reason: message,
            })
          );
        }
      } finally {
        if (activeRequestIdRef.current === requestId) {
          setIsAnalyzing(false);
        }
      }
    },
    [sliderValue]
  );

  const processImageFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        setErrorMessage("Please upload an image file (PNG, JPG, WebP, or GIF).");
        return;
      }

      const selectionId = ++activeRequestIdRef.current;
      setErrorMessage(null);
      setAnalysisResult(null);

      try {
        const { previewUrl, imageBase64, mimeType } = await prepareImagePayload(file);
        if (activeRequestIdRef.current !== selectionId) {
          return;
        }
        setImagePreview(previewUrl);
        await runAnalysis({ mode: "image", imageBase64, mimeType });
      } catch (err) {
        if (activeRequestIdRef.current !== selectionId) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : "Could not read that screenshot."
        );
      }
    },
    [runAnalysis]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      void processImageFile(file);
    },
    [processImageFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) {
        void processImageFile(file);
      }
    },
    [processImageFile]
  );

  // Support pasting an image screenshot from clipboard (Ctrl+V / Cmd+V)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (inputMode !== "upload") return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void processImageFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [inputMode, processImageFile]);

  const handleTextAnalyze = useCallback(() => {
    const trimmed = pastedText.trim();
    if (!trimmed) return;
    playClickSound();
    void runAnalysis({ mode: "text", text: trimmed });
  }, [pastedText, runAnalysis]);

  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    playClickSound();
    setCopiedLine(text);
    setToastVisible(true);
  }, []);

  const handleShuffle = useCallback(() => {
    if (isAnalyzing) return;
    playClickSound();

    if (!lastSource || lastSource.mode === "sample") {
      const nextIdx = (sampleIndex + 1) % SAMPLE_ANALYSES.length;
      setSampleIndex(nextIdx);
      setAnalysisResult(SAMPLE_ANALYSES[nextIdx]);
      setLastSource({ mode: "sample" });
      return;
    }

    const previousReplies = analysisResult
      ? [
          ...analysisResult.repliesBySpice.mild,
          ...analysisResult.repliesBySpice.smooth,
          ...analysisResult.repliesBySpice.bold,
        ].map((r) => r.text)
      : [];

    void runAnalysis(lastSource, { refresh: true, previousReplies });
  }, [analysisResult, isAnalyzing, lastSource, runAnalysis, sampleIndex]);

  const handleGenerateSample = useCallback(() => {
    playClickSound();
    setErrorMessage(null);
    setLastSource({ mode: "sample" });
    setAnalysisResult(SAMPLE_ANALYSES[sampleIndex]);
  }, [sampleIndex]);

  const handleSelectTier = useCallback((tier: SpiceTierKey) => {
    playClickSound();
    setSliderValue(SPICE_TIERS[tier].snapValue);
  }, []);

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const resetUpload = () => {
    activeRequestIdRef.current += 1;
    setIsAnalyzing(false);
    setImagePreview(null);
    setAnalysisResult(null);
    setErrorMessage(null);
    setLastSource(null);
    setPastedText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <PageLayout
      showBack
      backHref="/"
      backVariant="icon"
      title="AI Wingman"
      subtitle="Screenshot reply generator & conversation coach for dating apps"
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={handleFileChange}
        className="hidden"
        id="screenshot-file-input"
        aria-label="Upload screenshot"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Upload / Input Zone & Chili Slider Controls */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-3xl p-6 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)]">
            {/* Input Mode Selector */}
            <div className="flex p-1 bg-[var(--background)] rounded-2xl mb-5 border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setInputMode("upload")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                  inputMode === "upload"
                    ? "bg-white text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <ImageIcon size={16} />
                <span>Upload Screenshot</span>
              </button>

              <button
                type="button"
                onClick={() => setInputMode("text")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                  inputMode === "text"
                    ? "bg-white text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <FileText size={16} />
                <span>Paste Text</span>
              </button>
            </div>

            {/* Mode 1: Screenshot Dropzone */}
            {inputMode === "upload" && (
              <div>
                {!imagePreview ? (
                  <div
                    onClick={triggerUpload}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        triggerUpload();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    tabIndex={0}
                    role="button"
                    aria-label="Drop chat screenshot here or browse file"
                    className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all group ${
                      isDragging
                        ? "border-[#FF5B72] bg-[#FFF0F2]/70 scale-[0.99]"
                        : "border-[#FF5B72]/30 hover:border-[#FF5B72] bg-[var(--background)] hover:bg-[#FFF0F2]/40"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#FFF0F2] text-[#FF5B72] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <Upload size={24} />
                    </div>
                    <span className="text-[15px] font-bold text-[var(--foreground)] mb-1">
                      Drop chat screenshot here
                    </span>
                    <span className="text-[12.5px] text-[var(--muted)] max-w-[250px] leading-relaxed">
                      Supports Tinder, Hinge, Bumble, or Instagram DM screenshots (or paste with Ctrl+V)
                    </span>
                    <span className="mt-4 px-3.5 py-1.5 rounded-full bg-white border border-[var(--border)] text-[12px] font-bold text-[#FF5B72]">
                      Browse File
                    </span>
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--background)] p-3">
                    <div className="relative h-[220px] w-full rounded-xl overflow-hidden bg-white/60">
                      <Image
                        src={imagePreview}
                        alt="Uploaded conversation preview"
                        fill
                        unoptimized
                        className="object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={resetUpload}
                      className="absolute top-5 right-5 p-1.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
                      title="Remove image"
                      aria-label="Remove uploaded screenshot"
                    >
                      <X size={16} />
                    </button>
                    <div className="mt-3 flex items-center justify-between text-[12px] font-bold text-[var(--muted)] px-1">
                      <span>
                        {isAnalyzing ? "Analyzing screenshot..." : "Screenshot Loaded"}
                      </span>
                      <div className="flex items-center gap-3">
                        {lastSource?.mode === "image" && !isAnalyzing && (
                          <button
                            type="button"
                            onClick={() => void runAnalysis(lastSource)}
                            className="text-[var(--foreground)] hover:text-[#FF5B72] cursor-pointer"
                          >
                            Re-analyze
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={triggerUpload}
                          className="text-[#FF5B72] hover:underline cursor-pointer"
                        >
                          Change Photo
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mode 2: Direct Text Input */}
            {inputMode === "text" && (
              <div className="flex flex-col gap-3">
                <textarea
                  rows={5}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      e.preventDefault();
                      handleTextAnalyze();
                    }
                  }}
                  placeholder="Paste what your match wrote (e.g. 'You look like trouble lol, what's your weekend vibe?')..."
                  className="w-full p-4 rounded-2xl bg-[var(--background)] border border-[var(--border)] text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[#FF5B72] resize-none"
                />

                <button
                  type="button"
                  onClick={handleTextAnalyze}
                  disabled={!pastedText.trim() || isAnalyzing}
                  className="w-full py-3 rounded-xl bg-[#FF5B72] hover:bg-[#F04860] disabled:opacity-50 text-white font-bold text-[14px] transition-all cursor-pointer shadow-sm"
                >
                  {isAnalyzing ? "Analyzing Message..." : "Generate Replies"}
                </button>
              </div>
            )}

            {/* Chili Spice Level Slider */}
            <div className="mt-6 pt-5 border-t border-[var(--border)]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-[var(--foreground)]">
                    Spice Level:
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[12px] font-extrabold ${activeTierMeta.badgeClass}`}
                  >
                    {activeTierMeta.label}
                  </span>
                </div>
                <ChiliIcon size={20} />
              </div>

              <label htmlFor="screenshot-spice-slider" className="sr-only">
                Spice Level
              </label>
              <input
                id="screenshot-spice-slider"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={sliderValue}
                onChange={(e) => setSliderValue(parseFloat(e.target.value))}
                aria-valuetext={`${activeTierMeta.label} (${activeTierMeta.shortLabel})`}
                className={styles.spiceSlider}
              />

              <div className="grid grid-cols-3 gap-1.5 mt-1">
                {(["mild", "smooth", "bold"] as const).map((tierKey) => {
                  const tier = SPICE_TIERS[tierKey];
                  const isActive = activeTier === tierKey;
                  const alignClass =
                    tierKey === "mild"
                      ? "text-left"
                      : tierKey === "smooth"
                      ? "text-center"
                      : "text-right";

                  return (
                    <button
                      key={tierKey}
                      type="button"
                      onClick={() => handleSelectTier(tierKey)}
                      className={`text-[11px] font-semibold transition-colors cursor-pointer bg-transparent border-0 p-0 ${alignClass} ${
                        isActive
                          ? "text-[#FF5B72] font-extrabold"
                          : "text-[var(--muted)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {tier.shortLabel}
                    </button>
                  );
                })}
              </div>

              <p className="text-[11.5px] text-[var(--muted)] mt-2 mb-0">
                {activeTierMeta.description}
              </p>
            </div>

            {/* Privacy notice */}
            <div className="mt-5 flex items-center gap-2 p-3 rounded-xl bg-[#FAF9F7] text-[12px] text-[var(--muted)]">
              <Shield size={16} className="text-[#2E9B71] shrink-0" />
              <span>100% private. All processing runs in memory without storage.</span>
            </div>
          </div>
        </div>

        {/* Right Column: AI Suggested Responses Arena */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)] min-h-[460px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                <div>
                  <h2 className="text-[20px] font-extrabold text-[var(--foreground)] m-0">
                    AI Suggested Responses
                  </h2>
                  <p className="text-[13px] text-[var(--muted)] m-0 mt-0.5">
                    {hasGenerated
                      ? `${displayedReplies.length} ${activeTierMeta.label} replies ready for ${analysisResult?.platform || "this chat"}`
                      : "Upload a screenshot or paste text to generate custom replies"}
                  </p>
                </div>

                {hasGenerated && (
                  <button
                    type="button"
                    onClick={handleShuffle}
                    disabled={isAnalyzing}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--background)] hover:bg-[#FAF9F7] border border-[var(--border)] text-[12px] font-bold text-[var(--foreground)] transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                  >
                    <RefreshCw
                      size={13}
                      className={isAnalyzing ? "animate-spin text-[#FF5B72]" : ""}
                    />
                    <span>Shuffle</span>
                  </button>
                )}
              </div>

              {/* Analyzing Loader */}
              {isAnalyzing && (
                <div className="py-16 flex flex-col items-center justify-center gap-3 animate-in fade-in duration-150">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF0F2] text-[#FF5B72] flex items-center justify-center animate-spin">
                    <RefreshCw size={24} />
                  </div>
                  <span className="text-[15px] font-bold text-[var(--foreground)]">
                    Analyzing screenshot & conversation...
                  </span>
                  <span className="text-[12px] text-[var(--muted)] text-center max-w-[280px]">
                    Reading message text and crafting {activeTierMeta.label.toLowerCase()} replies
                  </span>
                </div>
              )}

              {/* Error State */}
              {!isAnalyzing && errorMessage && (
                <div className="p-5 rounded-2xl bg-[#FFF0F2] border border-[#FFB3BE] flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-[#E82E4D] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[14.5px] font-bold text-[#8E2231] m-0">
                        Could not analyze this conversation
                      </h3>
                      <p className="text-[13px] text-[#8E2231]/90 m-0 mt-1 leading-relaxed">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                  {lastSource && lastSource.mode !== "sample" && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => void runAnalysis(lastSource)}
                        className="px-3.5 py-1.5 rounded-xl bg-white border border-[#FFB3BE] text-[#E82E4D] text-[12px] font-bold hover:bg-[#FFE1E6] transition-colors cursor-pointer"
                      >
                        Try Again
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Empty State */}
              {!isAnalyzing && !errorMessage && !hasGenerated && (
                <div className="py-14 flex flex-col items-center justify-center text-center gap-3">
                  <div className="w-16 h-16 rounded-3xl bg-[var(--background)] text-[#FF5B72] flex items-center justify-center">
                    <MessageSquare size={32} />
                  </div>
                  <h3 className="text-[17px] font-bold text-[var(--foreground)] m-0">
                    No conversation loaded yet
                  </h3>
                  <p className="text-[13.5px] text-[var(--muted)] max-w-[340px] leading-relaxed m-0">
                    Upload a match&apos;s screenshot on the left or click below to test with sample suggestions across all spice levels.
                  </p>
                  <button
                    type="button"
                    onClick={handleGenerateSample}
                    className="mt-2 px-4 py-2 rounded-xl bg-[#FFF0F2] text-[#FF5B72] text-[13px] font-bold hover:bg-[#FFE0E5] transition-colors cursor-pointer"
                  >
                    Generate Sample Replies
                  </button>
                </div>
              )}

              {/* Analyzed Context + Generated Replies List */}
              {!isAnalyzing && !errorMessage && hasGenerated && analysisResult && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200">
                  {/* Fallback Notice Banner (shown ONLY when Gemini hits an API error or daily quota limit) */}
                  {analysisResult.isFallback && (
                    <div className="p-3.5 rounded-2xl bg-[#FFF6E8] border border-[#FFD599] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <AlertCircle size={17} className="text-[#CC6416] shrink-0 mt-0.5" />
                        <p className="text-[12.5px] font-medium text-[#854110] m-0 leading-snug">
                          {analysisResult.fallbackReason}
                        </p>
                      </div>
                      {lastSource && lastSource.mode !== "sample" && (
                        <button
                          type="button"
                          onClick={() => void runAnalysis(lastSource)}
                          disabled={isAnalyzing}
                          className="px-3 py-1 rounded-xl bg-white border border-[#FFD599] text-[#CC6416] text-[11.5px] font-bold hover:bg-[#FFF0E1] transition-colors cursor-pointer shrink-0"
                        >
                          Retry AI
                        </button>
                      )}
                    </div>
                  )}

                  {/* Detected Text & Vibe Banner */}
                  {analysisResult.detectedMessagesSummary && (
                    <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-[#D5DFF8] flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <SlidersHorizontal size={14} strokeWidth={1.75} className="text-[#0A84FF] shrink-0" aria-hidden="true" />
                          <span className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#17192E]">
                            Screenshot Read
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {analysisResult.platform && (
                            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#D5DFF8] text-[11px] font-bold text-[#3E4463]">
                              {analysisResult.platform}
                            </span>
                          )}
                          {analysisResult.matchName && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0F2] border border-[#FFC5CD] text-[11px] font-bold text-[#F66668]">
                              {analysisResult.matchName}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-[13.5px] font-semibold text-[#17192E] m-0 leading-relaxed">
                        {analysisResult.detectedMessagesSummary}
                      </p>

                      {analysisResult.conversationVibe && (
                        <p className="text-[12px] text-[var(--muted)] m-0">
                          <strong className="text-[#3E4463]">Vibe:</strong>{" "}
                          {analysisResult.conversationVibe}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Quick Spice Tier Switcher Strip (mirrors chili slider) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="text-[12px] font-bold text-[var(--muted)]">
                      Showing replies for:
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(["mild", "smooth", "bold"] as const).map((tierKey) => {
                        const tier = SPICE_TIERS[tierKey];
                        const isActive = activeTier === tierKey;
                        return (
                          <button
                            key={tierKey}
                            type="button"
                            onClick={() => handleSelectTier(tierKey)}
                            className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold border transition-all cursor-pointer ${
                              isActive
                                ? `${tier.badgeClass} shadow-xs`
                                : "bg-white text-[var(--muted)] border-[var(--border)] hover:text-[var(--foreground)]"
                            }`}
                          >
                            {tier.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reply Cards */}
                  {displayedReplies.map((line) => {
                    const isCopied = copiedLine === line.text && toastVisible;
                    return (
                      <div
                        key={line.id}
                        className="p-4 sm:p-5 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[#FF5B72]/40 transition-all flex flex-col justify-between gap-3 group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[11px] font-extrabold text-[var(--foreground)] border border-[var(--border)]">
                            {line.id.includes("bold") || activeTier === "bold" ? (
                              <ChiliIcon size={13} />
                            ) : line.id.includes("smooth") || activeTier === "smooth" ? (
                              <Flame size={13} strokeWidth={1.75} className="shrink-0 text-[#F66668]" aria-hidden="true" />
                            ) : (
                              <Zap size={13} strokeWidth={1.75} className="shrink-0 text-[#4F6DF5]" aria-hidden="true" />
                            )}
                            <span>{line.style}</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => handleCopy(line.text)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold transition-all cursor-pointer shadow-xs ${
                              isCopied
                                ? "bg-[#2E9B71] text-white"
                                : "bg-white text-[var(--foreground)] border border-[var(--border)] hover:border-[#FF5B72] hover:text-[#FF5B72]"
                            }`}
                          >
                            {isCopied ? <Check size={13} /> : <Copy size={13} />}
                            <span>{isCopied ? "Copied" : "Copy"}</span>
                          </button>
                        </div>

                        <div className="plug-chat-bubble px-4 py-3 text-[15px] sm:text-[16px] font-semibold leading-relaxed">
                          {line.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Dynamic Wingman Advice Box */}
            <div className="mt-8 pt-4 border-t border-[var(--border)] flex items-start gap-3 text-[12.5px] text-[var(--muted)]">
              <Info size={16} className="text-[#A18BFF] shrink-0 mt-0.5" />
              <span>
                <strong>Wingman Tip:</strong>{" "}
                {analysisResult?.wingmanAdvice ||
                  "Always personalize the generated response with a detail from their bio or photos for the highest conversion rate."}
              </span>
            </div>
          </div>
        </div>
      </div>

      <CopiedToast
        visible={toastVisible}
        onHide={() => setToastVisible(false)}
        message="Reply copied to clipboard!"
      />
    </PageLayout>
  );
}
