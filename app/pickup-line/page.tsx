"use client";

import React, { useState, useCallback, useEffect } from "react";
import { PageLayout } from "@/components/PageLayout";
import { CopiedToast } from "@/components/CopiedToast";
import { useLanguage } from "@/context/LanguageContext";
import { getRandomPickupLines, localizedPickupLines, poeticLines } from "@/data/pickupLines";
import { playClickSound } from "@/lib/sound";
import styles from "./PickupLine.module.css";

export default function PickupLinePage() {
  const { language, messages } = useLanguage();
  const p = messages.pickupLine;

  const [lines, setLines] = useState<string[]>(() => [poeticLines[0]]);
  const [sliderValue, setSliderValue] = useState(0.5);
  const [toastVisible, setToastVisible] = useState(false);
  const [copiedLine, setCopiedLine] = useState("");
  const [isShuffling, setIsShuffling] = useState(false);

  const generateNewLines = useCallback((spiceLevel: number) => {
    const generatedLines = getRandomPickupLines(language);
    const intensityIndex = spiceLevel < 0.34 ? 0 : spiceLevel < 0.67 ? 1 : 2;
    return [generatedLines[intensityIndex] ?? generatedLines[0]];
  }, [language]);

  useEffect(() => {
    const loc = localizedPickupLines[language];
    if (language === "en") {
      setLines([poeticLines[0]]);
    } else if (loc?.poetic?.[0]) {
      setLines([loc.poetic[0]]);
    } else {
      const generatedLines = getRandomPickupLines(language);
      setLines([generatedLines[0] ?? poeticLines[0]]);
    }
  }, [language]);

  const handleCopy = useCallback(async (line: string) => {
    try {
      await navigator.clipboard.writeText(line);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = line;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    playClickSound();
    setCopiedLine(line);
    setToastVisible(true);
  }, []);

  const handleGimmeAnother = useCallback(() => {
    playClickSound();
    setIsShuffling(true);
    setLines([]);
    setTimeout(() => {
      setLines(generateNewLines(sliderValue));
      setIsShuffling(false);
    }, 200);
  }, [generateNewLines, sliderValue]);

  return (
    <PageLayout
      showBack
      backHref="/"
      backVariant="icon"
      title={p.title}
      subtitle={p.subtitle}
    >
      <div className="mx-auto flex w-full max-w-[680px] flex-col gap-8">
        <section
          aria-label={p.title}
          className="flex min-h-[220px] flex-col justify-end gap-4"
        >
          {lines.map((line, idx) => {
            const isCopied = copiedLine === line && toastVisible;

            return (
              <button
                type="button"
                key={`${line}-${idx}`}
                onClick={() => handleCopy(line)}
                aria-label={isCopied ? p.copiedAria : p.copyAria}
                className={`group relative ml-auto block max-w-[94%] border-0 px-4 py-3.5 text-[16px] font-medium leading-[1.3] transition-transform hover:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A84FF] sm:px-[18px] sm:py-3.5 sm:text-[18px] ${styles.messageBubble}`}
              >
                {line}
                <span className="sr-only"> {isCopied ? p.copiedSr : p.tapToCopySr}</span>
              </button>
            );
          })}
        </section>

        <section aria-label={p.sliderAria}>
          <label htmlFor="pickup-spice-slider" className="sr-only">
            {p.sliderAria}
          </label>
          <input
            id="pickup-spice-slider"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={sliderValue}
            onChange={(e) => setSliderValue(parseFloat(e.target.value))}
            aria-valuetext={
              sliderValue < 0.34
                ? p.sliderMild
                : sliderValue < 0.67
                  ? p.sliderSmooth
                  : p.sliderBold
            }
            className={styles.spiceSlider}
          />

          <div className="mt-7 flex justify-center">
            <button
              onClick={handleGimmeAnother}
              disabled={isShuffling}
              className="flex min-h-[58px] min-w-[225px] items-center justify-center rounded-full bg-[#F66668] px-7 py-3.5 text-[18px] font-extrabold text-white shadow-[0_5px_12px_rgba(246,102,104,0.38)] transition-all hover:bg-[#EE5255] disabled:cursor-wait disabled:opacity-80 sm:text-[20px]"
            >
              {p.gimmeNewLines}
            </button>
          </div>
          <p className="mt-5 text-center text-[12px] font-medium text-[#3E4463]/75">
            {p.tapToCopy}
          </p>
        </section>
      </div>

      <CopiedToast visible={toastVisible} onHide={() => setToastVisible(false)} message={p.copiedToast} />
    </PageLayout>
  );
}
