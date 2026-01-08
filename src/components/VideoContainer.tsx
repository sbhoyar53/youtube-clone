import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setVideos } from "../store/videoSlice";
import { loadSpinner } from "../store/appSlice";
import type { AppDispatch, RootState } from "../store/store";
import type { Video } from "../types/youtube";
import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import VideoCard from "./VideoCard";
import { WithLoading } from "./WithLoading";

const VideoContainer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const videos = useSelector((state: RootState) => state.video.videos);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
      //dispatch(loadSpinner(true));
      const data = await fetch(YOUTUBE_VIDEOS_API);
      const json = await data.json();
      console.log("Videos fetched:", json.items?.length);
      dispatch(setVideos(json.items || []));
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      dispatch(loadSpinner(false));
    }
  };

  if (!videos || videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl">🎬</span>
        </div>
        <p className="text-muted-foreground">No videos found</p>
        <p className="text-sm text-muted-foreground mt-1">Try searching for something else</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {videos.map((video: Video) => {
        const videoId = typeof video.id === "string" ? video.id : video.id.videoId;
        return (
          <Link to={`/watch?v=${videoId}`} key={videoId}>
            <VideoCard info={video} />
          </Link>
        );
      })}
    </div>
  );
};

export const VideoContainerWithLoading = WithLoading(VideoContainer);
export default VideoContainer;
