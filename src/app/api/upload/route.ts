import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/avif",
]);

const VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const scope = formData.get("scope");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isImage = IMAGE_TYPES.has(file.type);
    const isVideo = VIDEO_TYPES.has(file.type);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Unsupported format. Upload JPG, PNG, WebP, SVG, MP4, WebM, or MOV." },
        { status: 400 }
      );
    }

    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File must be ${isVideo ? "50MB" : "10MB"} or smaller` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name) || (isVideo ? ".mp4" : ".jpg");
    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40);

    const fileName = `${baseName || "media"}-${Date.now()}${ext}`;
    const isLibrary = scope === "library";
    const relativeDir = isVideo
      ? path.join("media", "videos")
      : isLibrary
      ? path.join("media", "images")
      : path.join("images", "uploads");
    const uploadDir = path.join(process.cwd(), "public", relativeDir);
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, fileName), buffer);

    const url = isVideo
      ? `/media/videos/${fileName}`
      : isLibrary
      ? `/media/images/${fileName}`
      : `/images/uploads/${fileName}`;

    return NextResponse.json({
      url,
      kind: isVideo ? "video" : "image",
      name: fileName,
      size: file.size,
    });
  } catch (err) {
    console.error("Upload failed:", err);
    return NextResponse.json(
      { error: "Failed to upload media" },
      { status: 500 }
    );
  }
}
