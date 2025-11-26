import type { VideoCardProps } from "./VideoCard";
import VideoCard from "./VideoCard";

interface RecommendationsProps {
  Video1: VideoCardProps;
  Video2: VideoCardProps;
  Video3: VideoCardProps;
  onAddToCart: (video: VideoCardProps) => void;
  onPlay: (video: VideoCardProps) => void;
}

export default function Recommendations({
  Video1,
  Video2,
  Video3,
  onAddToCart,
  onPlay,
}: RecommendationsProps) {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/*recommended banner Container*/}
        <div
          style={{
            display: "flex",
            width: "70%",
            height: "100px",
            backgroundColor: "#92BA92",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span>Recommended</span>
        </div>
        {/*Videos container*/}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            padding: "40px",
          }}
        >
          <VideoCard {...Video1} onAddToCart={onAddToCart} onPlay={onPlay} />

          <VideoCard {...Video2} onAddToCart={onAddToCart} onPlay={onPlay} />

          <VideoCard {...Video3} onAddToCart={onAddToCart} onPlay={onPlay} />
        </div>
      </div>
    </>
  );
}
