import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { closeMenu } from "../store/appSlice";
import { CommentsContainer } from "./CommentsContainer";
import { LiveChat } from "./LiveChat";
import type { AppDispatch } from "../store/store";
import Header from "./Header";

export const WatchPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex flex-col lg:flex-row gap-6 p-4 max-w-[1800px] mx-auto">
        {/* Video & Comments Section */}
        <div className="flex-1">
          <div className="aspect-video max-w-3xl">
            <iframe
              className="w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <CommentsContainer />
        </div>

        {/* Live Chat Section */}
        <div className="w-full lg:w-[400px]">
          <LiveChat />
        </div>
      </div>
    </div>
  );
};
