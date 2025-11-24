import type { VideoCardProps } from "./VideoCard";
import VideoCard from "./VideoCard";

interface RecommendationsProps {
  Video1: VideoCardProps;
  Video2: VideoCardProps;
  Video3: VideoCardProps;
}

export default function Recommendations({
  Video1,
  Video2,
  Video3,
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
        {/*Recommended Banner Container*/}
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
          <VideoCard {...Video1} />
          <VideoCard {...Video2} />
          <VideoCard {...Video3} />
        </div>
      </div>
    </>
  );
}
