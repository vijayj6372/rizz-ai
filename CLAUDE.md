@AGENTS.md

# Next.js UI & Design System Rules

## 1. Zero-Emoji Policy (Strict)
- NEVER output Unicode emojis (🚀, ✨, 📊, 🔥, ✅, etc.) in JSX, metadata, config arrays, toast notifications, or empty states.
- Use `lucide-react` exclusively for all icons (`size={16}` for buttons/inline text, `size={20}` for nav/headers, `strokeWidth={1.75}`, `className="shrink-0"`).
- NEVER use `Sparkles` from `lucide-react`. Use literal icons (`Cpu`, `Terminal`, `SlidersHorizontal`, `ArrowUpRight`).

## 2. Next.js & Tailwind Anti-Slop Rules
- **Colors:** Use a crisp neutral palette (`zinc` or `neutral`) with ONE primary accent color for main CTAs and active states only.
- **No Slop Styling:** Ban purple/indigo gradients (`from-purple-600 to-blue-600`), neon glow shadows, glassmorphism blobs, and pastel icon boxes (`bg-blue-500/10 text-blue-500 p-2 rounded-lg`).
- **Cards & Layout:** Never nest cards inside cards. Use whitespace, subtle 1px borders (`border-zinc-200 dark:border-zinc-800`), and left-aligned typography instead of centered marketing blocks.
- **Typography:** Configure a clean sans + mono pairing via `next/font/google` (e.g., `Plus_Jakarta_Sans` or `Geist` + `JetBrains_Mono`). Apply `tracking-tight` on headings and `tabular-nums` on numbers.

## 3. Next.js Architecture & States
- Keep icon imports compatible with React Server Components (direct imports from `lucide-react`).
- Every async route or data section must include a `loading.tsx` or clean skeleton loader and a minimal, emoji-free empty state.
- Ban AI buzzwords ("Supercharge", "Unlock", "Seamless", "Elevate"). Use clear, functional labels.
