export interface ReelItem {
  id: string;
  instagramUrl: string;
  thumbnail: string;
  title: string;
  /**
   * Path to the local MP4 video file.
   * Drop your MP4 files in `public/reels/` (e.g. `public/reels/reel_1.mp4`).
   * When the video file is present, it will play directly inside the website without redirecting.
   */
  videoSrc: string;
}

export const instagramReels: ReelItem[] = [
  {
    id: "DeRs8VIBYAq",
    instagramUrl: "https://www.instagram.com/reel/DeRs8VIBYAq/",
    thumbnail: "/reels/reel_1.jpg",
    title: "1998 to 2025 – The Story of Sri Rasthu Swagruha Foods",
    videoSrc: "/reels/reel_1.mp4",
  },
  {
    id: "DfeRcVRBdsP",
    instagramUrl: "https://www.instagram.com/reel/DfeRcVRBdsP/",
    thumbnail: "/reels/reel_2.jpg",
    title: "Homemade Sweets & Snacks in Warangal",
    videoSrc: "/reels/reel_2.mp4",
  },
  {
    id: "DgKhTD8vUa6",
    instagramUrl: "https://www.instagram.com/reel/DgKhTD8vUa6/",
    thumbnail: "/reels/reel_3.jpg",
    title: "Healthiest Traditional Snack Box for Full Family",
    videoSrc: "/reels/reel_3.mp4",
  },
];

export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/srirasthu_swagruhafoods/";
