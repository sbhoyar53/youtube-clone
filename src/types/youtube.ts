export interface VideoThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface VideoSnippet {
  channelId: string;
  channelTitle: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnails: {
    default: VideoThumbnail;
    medium: VideoThumbnail;
    high: VideoThumbnail;
  };
}

export interface VideoStatistics {
  viewCount: string;
  likeCount: string;
  commentCount: string;
}

export interface Video {
  id: string | { videoId: string };
  snippet: VideoSnippet;
  statistics?: VideoStatistics;
}

export interface VideoCardProps {
  info: Video;
}

export interface Comment {
  id: string;
  name: string;
  text: string;
  replies?: Comment[];
}

export interface LiveChatMessage {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}
