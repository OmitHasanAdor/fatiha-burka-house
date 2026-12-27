export async function uploadToCloudinary(file) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !preset) {
    throw new Error("Cloudinary env missing (cloud name / upload preset)");
  }
  if (!file) throw new Error("No file selected");

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", preset);
  body.append("folder", "fatiha-products");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body }
  );

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || "Upload failed");
  }

  return data.secure_url; // https://res.cloudinary.com/...
}