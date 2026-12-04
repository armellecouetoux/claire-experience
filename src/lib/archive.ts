import "server-only";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { archive } from "@/data/claire";

export type ArchiveItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  width: number;
  height: number;
  file: string;
  caption?: string;
  date?: string;
  alt: string;
};

const IMG = /\.(jpe?g|png|webp|avif|gif)$/i;
const VID = /\.(mp4|webm|mov)$/i;

/** Reads /public/media/archive at build time — drop files in, rebuild, done. */
export function getArchive(): ArchiveItem[] {
  const dir = path.join(process.cwd(), "public", "media", "archive");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith(".")).sort();
  const items: ArchiveItem[] = [];
  for (const file of files) {
    if (file.includes(".poster.")) continue;
    const meta = archive.captions[file] ?? {};
    const stem = file.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "");
    const pretty = /^img[-_ ]?\d+$/i.test(stem) ? `Memory no. ${items.length + 1}` : stem.replace(/[-_]+/g, " ");
    const alt = meta.alt ?? (meta.caption && !meta.caption.startsWith("[") ? meta.caption : pretty);
    if (IMG.test(file)) {
      let width = 1200, height = 1500;
      try {
        const d = imageSize(fs.readFileSync(path.join(dir, file)));
        if (d.width && d.height) ({ width, height } = d);
        if (d.orientation && d.orientation >= 5) [width, height] = [height, width];
      } catch {}
      items.push({ type: "image", src: `/media/archive/${encodeURIComponent(file)}`, width, height, file, alt, ...meta });
    } else if (VID.test(file)) {
      const base = file.replace(/\.[^.]+$/, "");
      const poster = files.find((f) => f.startsWith(base + ".poster."));
      let width = 4, height = 5;
      if (poster) {
        try {
          const d = imageSize(fs.readFileSync(path.join(dir, poster)));
          if (d.width && d.height) ({ width, height } = d);
        } catch {}
      }
      items.push({
        type: "video", src: `/media/archive/${encodeURIComponent(file)}`,
        poster: poster ? `/media/archive/${encodeURIComponent(poster)}` : undefined,
        width, height, file, alt, ...meta,
      });
    }
  }
  return items;
}
