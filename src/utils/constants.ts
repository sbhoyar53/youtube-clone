// YouTube API Configuration
// Note: Replace with your own API key for production
export const GOOGLE_API_KEY = "AIzaSyBQ_KKl_AZZ_YOUR_KEY_HERE";

export const YOUTUBE_VIDEOS_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=20&regionCode=US&key=${GOOGLE_API_KEY}`;

export const YOUTUBE_SEARCH_API = "http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=";

export const YOUTUBE_VIDEO_DETAILS_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&key=${GOOGLE_API_KEY}&id=`;

// Live Chat simulation interval (ms)
export const LIVE_CHAT_POLL_INTERVAL = 2000;

// Debounce delay for search (ms)
export const SEARCH_DEBOUNCE_DELAY = 200;

// JWT Token key for localStorage
export const JWT_TOKEN_KEY = "yt_clone_token";
export const USER_DATA_KEY = "yt_clone_user";

// Mock API endpoints (for demo purposes)
export const AUTH_API = {
  LOGIN: "/api/auth/login",
  REGISTER: "/api/auth/register",
  VERIFY: "/api/auth/verify",
};
