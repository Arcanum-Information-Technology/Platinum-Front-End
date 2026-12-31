export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const MAX_UPLOAD_BYTES = 1.5 * 1024 * 1024;
const COMPRESSIBLE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

async function compressImageIfNeeded(file: File): Promise<File> {
  if (
    typeof window === "undefined" ||
    !COMPRESSIBLE_TYPES.has(file.type) ||
    file.size <= MAX_UPLOAD_BYTES
  ) {
    return file;
  }

  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;

  const maxDim = 1920;
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return file;
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  if (!blob || blob.size >= file.size) return file;

  const nextName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
  return new File([blob], nextName, { type: "image/jpeg" });
}

export async function uploadImageApi(
  file: File,
  scope?: "library"
): Promise<string> {
  const readyFile = await compressImageIfNeeded(file);
  const formData = new FormData();
  formData.append("file", readyFile);
  if (scope) formData.append("scope", scope);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    if (res.status === 413) {
      throw new Error("Image is too large for the server (max 4MB).");
    }
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to upload image");
  }

  const data = (await res.json()) as { url: string };
  return data.url;
}
