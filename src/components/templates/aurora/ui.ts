// Design 1 ("Aurora") kit for the colorectal and doctor pages: one set of classes so every
// section, card, icon and button lines up the same way.
//
// Layout rules
//   • Every section is a full-width band (Band.astro): white and lavender alternate, and every
//     band has the same padding (py-14 / md:py-20), so the gap between sections is always equal.
//   • Content sits in one container: max-w-6xl, px-4. Nothing is wider or narrower.
//   • Section headings are left-aligned (Head.astro); content starts mt-10 / md:mt-12 below them.
//   • Grids use gap-5 / md:gap-6. Cards are rounded-3xl with p-6 / md:p-7.
//   • Feature blocks (gradient cost/booking/CTA cards, the layers card) are rounded-3xl with
//     p-6 / md:p-12; panels nested inside them step down to rounded-2xl.
//   • Buttons: main CTAs min-h-14, rounded-2xl, px-7. Compact ones (header, footer, map card)
//     min-h-11/12, rounded-xl, px-4/5. Chips and badges are rounded-full.
//
// Bright brand palette (from the site's styles and logo)
//   violet #7966af · purple #68559e / #625587 · plum #99509f / #ab5fb1 · gold #F8B956
//   White text is only used on the violet→plum gradient (≥ 4.8:1 contrast everywhere on it).

export const brandGradient = "bg-gradient-to-br from-[#68559e] via-[#7966af] to-[#99509f]";
export const iconTile =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7966af] to-[#ab5fb1] text-white shadow-lg shadow-[#7966af]/25";
export const card =
  "rounded-3xl bg-white p-6 border border-[#e6e0f3] shadow-[0_2px_12px_rgb(121_102_175/0.06)] md:p-7";
export const cardHover =
  "transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(121_102_175/0.45)] hover:border-[#cdc2ea]";
export const grid = "mt-10 grid gap-5 md:mt-12 md:gap-6";
export const glass = "bg-white/75 backdrop-blur-xl ring-1 ring-white/80 shadow-[0_8px_32px_rgb(121_102_175/0.18)]";

export const btnPrimary =
  "tpl-shine inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#68559e] via-[#7966af] to-[#99509f] px-7 font-semibold text-white shadow-lg shadow-[#7966af]/35 transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgb(121_102_175/0.6)]";
export const btnGold =
  "tpl-shine inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#F8B956] px-7 font-semibold text-[#1b1530] shadow-lg shadow-[#F8B956]/30 transition hover:-translate-y-0.5 hover:bg-[#ffc56a]";
export const btnGhost =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-white px-7 font-semibold text-[#625587] border border-[#d8cfee] transition hover:-translate-y-0.5 hover:border-[#b3a5dc]";
export const btnOnBrand =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-white/15 px-7 font-semibold text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25";
export const linkArrow = "inline-flex items-center gap-1.5 font-semibold text-[#625587] transition-all hover:gap-2.5";
