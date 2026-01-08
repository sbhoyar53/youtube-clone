import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Video } from "../types/youtube";

interface VideoState {
  videos: Video[];
  currentVideo: Video | null;
}

const initialState: VideoState = {
  videos: [],
  currentVideo: null,
};

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    setVideos: (state, action: PayloadAction<Video[]>) => {
      state.videos = action.payload;
    },
    setCurrentVideo: (state, action: PayloadAction<Video | null>) => {
      state.currentVideo = action.payload;
    },
    clearVideos: (state) => {
      state.videos = [];
    },
  },
});

export const { setVideos, setCurrentVideo, clearVideos } = videoSlice.actions;
export default videoSlice.reducer;
