export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function uploadImageApi(
  file: File,
  scope?: "library"
): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  if (scope) formData.append("scope", scope);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to upload image");
  }

  const data = (await res.json()) as { url: string };
  return data.url;
}
