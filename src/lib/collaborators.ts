import fs from "node:fs";
import path from "node:path";

export interface CollaboratorLogo {
  filename: string;
  src: string;
  alt: string;
}

const IMAGE_EXTENSION_REGEX = /\.(png|jpe?g|webp|svg)$/i;
const TRAILING_IMAGE_EXTENSIONS_REGEX = /(\.(png|jpe?g|webp|svg))+$/i;

/**
 * Formats a collaborator logo filename into clean alt text
 * (e.g. "logo-airasia-foundation.png" -> "Airasia Foundation").
 */
export function formatCollaboratorAlt(filename: string): string {
  const withoutExt = filename.replace(TRAILING_IMAGE_EXTENSIONS_REGEX, "");
  const cleaned = withoutExt
    .replace(/[-_.]+/g, " ")
    .replace(/\blogo\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) {
    return "Kolaborator Natural Aceh";
  }

  return cleaned
    .split(" ")
    .map((word) => {
      if (word !== word.toLowerCase()) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Reads all supported image files from `public/images/kolaborator`.
 * Returns an empty array if the directory does not exist.
 */
export function getCollaboratorLogos(): CollaboratorLogo[] {
  const collaboratorDir = path.join(process.cwd(), "public/images/kolaborator");

  if (!fs.existsSync(collaboratorDir)) {
    return [];
  }

  const entries = fs.readdirSync(collaboratorDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSION_REGEX.test(entry.name))
    .map((entry) => ({
      filename: entry.name,
      src: `/images/kolaborator/${encodeURIComponent(entry.name)}`,
      alt: formatCollaboratorAlt(entry.name),
    }))
    .sort((a, b) => a.alt.localeCompare(b.alt, "en", { sensitivity: "base" }));
}
