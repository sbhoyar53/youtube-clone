import type { VideoCardProps } from "../types/youtube";
import { formatViewCount, formatRelativeTime, truncateText } from "../utils/formatters";

const VideoCard = ({ info }: VideoCardProps) => {
  if (!info) return null;

  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails, publishedAt } = snippet;

  return (
    <div className="video-card">
      <div className="relative aspect-video">
        <img
          src={thumbnails.medium?.url || thumbnails.default?.url}
          alt={title}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
      <div className="py-3">
        <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-1">
          {truncateText(title, 60)}
        </h3>
        <p className="text-muted-foreground text-xs">{channelTitle}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
          {statistics?.viewCount && <span>{formatViewCount(statistics.viewCount)}</span>}
          {statistics?.viewCount && publishedAt && <span>•</span>}
          {publishedAt && <span>{formatRelativeTime(publishedAt)}</span>}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
