import { create } from "zustand";
import { getLikedPhotoIds, getStoredPhotos, saveLikedPhotoIds, saveUploadedPhotos } from "../services/storage.js";

export const usePhotoStore = create((set, get) => ({
  photos: getStoredPhotos(),
  likedPhotoIds: getLikedPhotoIds(),
  addPhotos: (photos) => {
    saveUploadedPhotos(photos);
    set({ photos: getStoredPhotos() });
  },
  toggleLike: (photoId) => {
    const liked = get().likedPhotoIds;
    const next = liked.includes(photoId)
      ? liked.filter((id) => id !== photoId)
      : [...liked, photoId];
    saveLikedPhotoIds(next);
    set({ likedPhotoIds: next });
  }
}));
