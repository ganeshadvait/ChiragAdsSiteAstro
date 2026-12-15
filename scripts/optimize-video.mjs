// Compress a video for the web with the project's bundled ffmpeg (ffmpeg-static).
//
//   npm run optimize:video -- <input> <output> [--bg] [--width=1280] [--crf=28]
//
//   --bg        background/decorative video: removes the audio track
//   --width=N   resize to N px wide (keeps aspect ratio; never upscales)
//   --crf=N     quality: lower = better + bigger. 23–28 is a good range (default 28)
//
// Output is H.264 MP4 with +faststart, so playback starts before the file finishes downloading.
// Examples (used for the current site assets):
//   npm run optimize:video -- "public/in.mp4" public/bengaluru-hero-mobile.mp4 --bg --width=720
//   npm run optimize:video -- public/chirag-piles-video.mp4 public/chirag-piles-video-optimized.mp4 --crf=27
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

const args = process.argv.slice(2);
const [input, output] = args.filter((a) => !a.startsWith("--"));
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];

if (!input || !output) {
  console.error("Usage: npm run optimize:video -- <input> <output> [--bg] [--width=1280] [--crf=28]");
  process.exit(1);
}

const width = flag("width");
const crf = flag("crf") ?? "28";
const background = args.includes("--bg");

execFileSync(
  ffmpeg,
  [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", input,
    ...(width ? ["-vf", `scale='min(${width},iw)':-2`] : []),
    "-c:v", "libx264", "-preset", "slow", "-crf", crf,
    "-profile:v", "main", "-pix_fmt", "yuv420p",
    ...(background ? ["-an"] : ["-c:a", "aac", "-b:a", "80k"]),
    "-movflags", "+faststart",
    output,
  ],
  { stdio: "inherit" },
);

const kb = (f) => Math.round(statSync(f).size / 1024);
console.log(`${input}: ${kb(input)} KB -> ${output}: ${kb(output)} KB`);
