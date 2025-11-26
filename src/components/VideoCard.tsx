export interface VideoCardProps {
  id: number;
  name: string;
  isFree: boolean;
  isPurchased: boolean;
  duration: string;
  size: number;
  price: number;
  url: string;
  isFavorited?: boolean;
  onToggleFavorite?: (video: VideoCardProps) => void;
  onAddToCart?: (video: VideoCardProps) => void;
  onPlay?: (video: VideoCardProps) => void;
}

export default function VideoCard({
  id,
  name,
  isFree,
  isPurchased,
  duration,
  size,
  price,
  url,
  isFavorited,
  onToggleFavorite,
  onAddToCart,
  onPlay,
}: VideoCardProps) {
  // Determine if thumbnail should be blurred. If video is paid and it is not purchased...
  const shouldBlur = !isFree && !isPurchased;

  function reformatDuration(duration: string) {
    // Expecting format: DD:HH:MM.SS
    if (!duration) return "0:00";
    const splitDuration = duration.split(":");
    return `${splitDuration[2]}`;
  }

  // this acts as a mock video object to pass to functions
  const videoData: VideoCardProps = {
    id,
    name,
    isFree,
    isPurchased,
    duration,
    size,
    price,
    url,
  };

  return (
    <>
      {/*Main Container*/}
      <div
        className="video-card"
        style={{
          display: "flex",
          flexDirection: "column",
          cursor: isPurchased || isFree ? "pointer" : "default",
          height: "250px",
          width: "300px",
          border: "1px solid black",
        }}
        onClick={() => (isFree || isPurchased) && onPlay?.(videoData)}
        // play only if video is unlocked (free or purchased)
        // if ((isFree || isPurchased) && onPlay) {
        //   onPlay(videoData);
        // }
      >
        {/*Thumbnail Container*/}
        <div
          style={{
            display: "flex",
            position: "relative",
            height: "150px",
            width: "100%",
            // backgroundColor: "s,
          }}
        >
          {/*Thumbnail Content*/}
          <div>
            <video
              src={url}
              crossOrigin="anonymous"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block", // because brave browser is so weird and this should just work for other browsers too
                filter: shouldBlur ? "blur(8px)" : "none",
              }}
            ></video>
            {shouldBlur && (
              // Add $ overlayed on top of blurred thumbnail.
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "48px",
                  color: "white",
                }}
              >
                $
              </div>
            )}
            {/*duration at bottom right of thumbnail*/}
            <div
              style={{
                position: "absolute",
                top: "80%",
                left: "83%",
                fontSize: "16px",
                color: "white",
                backgroundColor: "black",
                borderRadius: "3px",
              }}
            >
              {reformatDuration(duration)}
            </div>
          </div>
        </div>

        {/*Content Container*/}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100px",
          }}
        >
          {/*Video Title*/}
          <span
            style={{
              color: "black",
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px",
              height: "50%",
            }}
          >
            {name}
          </span>

          {/*Free or Paid, Cart if paid.*/}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                color: "black",
                fontSize: "14px",
                fontWeight: "bold",
                padding: "10px",
                height: "50%",
              }}
            >
              {isFree ? "FREE" : `$${price}`}
            </span>
            <div
              style={{
                gap: "5px",
                padding: "10px",
              }}
            >
              {/*Cart button - show ONLY if video is paid and NOT purchased*/}
              {shouldBlur && onAddToCart && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(videoData);
                  }}
                  style={{
                    fontSize: "20px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  🛒
                </button>
              )}
              {/*Favorite button should only show for free videos and change when user has already favorited it.*/}
              {isFree && onToggleFavorite && (
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // added this to not trigger parents onclick.
                    onToggleFavorite(videoData);
                  }}
                  style={{
                    fontSize: "20px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {isFavorited ? "💖" : "💟"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
