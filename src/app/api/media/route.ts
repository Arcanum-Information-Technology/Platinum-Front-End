import { NextResponse } from "next/server";
import { readdir, stat, unlink } from "fs/promises";
import path from "path";

export interface MediaAssetItem {
  id: string;
  name: string;
  url: string;
  kind: "image" | "video";
  size: number;
  modifiedAt: string;
  deletable: boolean;
}

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".avif"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);

async function scanDirectory(
  dirPath: string,
  urlPrefix: string,
  kind: "image" | "video",
  deletable: boolean,
  recursive = false
): Promise<MediaAssetItem[]> {
  try {
    const entries = await readdir(dirPath, { withFileTypes: true });
    const items: MediaAssetItem[] = [];
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory() && recursive) {
        const sub = await scanDirectory(
          fullPath,
          `${urlPrefix}/${entry.name}`,
          kind,
          deletable,
          true
        );
        items.push(...sub);
        continue;
      }
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (kind === "image" && !IMAGE_EXTS.has(ext)) continue;
      if (kind === "video" && !VIDEO_EXTS.has(ext)) continue;

      const info = await stat(fullPath);
      const url = `${urlPrefix}/${entry.name}`;
      items.push({
        id: url,
        name: entry.name,
        url,
        kind,
        size: info.size,
        modifiedAt: info.mtime.toISOString(),
        deletable,
      });
    }
    return items;
  } catch {
    return [];
  }
}

export async function GET() {
  const pubDir = path.join(process.cwd(), "public");
  const [libraryImages, libraryVideos, cateringImages, assetImages] =
    await Promise.all([
      scanDirectory(path.join(pubDir, "media", "images"), "/media/images", "image", true),
      scanDirectory(path.join(pubDir, "media", "videos"), "/media/videos", "video", true),
      scanDirectory(path.join(pubDir, "images", "catering"), "/images/catering", "image", false),
      scanDirectory(path.join(pubDir, "assets"), "/assets", "image", false, true),
    ]);

  const all = [
    ...libraryVideos,
    ...libraryImages,
    ...cateringImages,
    ...assetImages,
  ].sort(
    (a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime()
  );
  return NextResponse.json(all);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url") || "";

  const isLibraryImage = url.startsWith("/media/images/");
  const isLibraryVideo = url.startsWith("/media/videos/");
  if (!isLibraryImage && !isLibraryVideo) {
    return NextResponse.json(
      { error: "Only Media Library files can be deleted" },
      { status: 400 }
    );
  }

  const pubDir = path.resolve(process.cwd(), "public");
  const target = path.resolve(pubDir, url.slice(1));
  if (!target.startsWith(pubDir + path.sep)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  try {
    await unlink(target);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
