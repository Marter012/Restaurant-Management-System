import { api } from "./api.ts";

export interface UploadedImage {
  image: string;
  image_public_id: string;
  width?: number;
  height?: number;
  format?: string;
}

export const uploadImageAPI = async (
  file: File,
  folder = "boutique-sabores",
): Promise<UploadedImage> => {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post<UploadedImage>("/media/upload", form, {
    params: { folder },
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteImageAPI = async (
  publicId?: string | null,
): Promise<void> => {
  if (!publicId) return;
  await api.delete(
    `/media/${publicId.split("/").map(encodeURIComponent).join("/")}`,
  );
};
