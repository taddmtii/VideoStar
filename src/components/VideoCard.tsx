export interface VideoCardProps {
  id: number;
  name: string;
  isFree: boolean;
  isPurchased: boolean;
  duration: string;
  size: number;
  price: number;
  url: string;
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
}: VideoCardProps) {
  // Determine if thumbnail should be blurred. If video is paid and it is not purchased...
  const shouldBlur = !isFree && !isPurchased;

  function reformatDuration(duration: string) {
    // Expecting format: DD:HH:MM.SS
    const splitDuration = duration.split(":");
    return `${splitDuration[2]}`;
  }

  return (
    <>
      {/*Main Container*/}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          cursor: isPurchased ? "pointer" : "default",
          height: "250px",
          width: "300px",

          border: "1px solid black",
        }}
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
                color: "black",
                fontSize: "14px",
                fontWeight: "bold",
                padding: "10px",
                height: "50%",
              }}
            >
              {/*If the video is paid and/or not purchased, show a cart icon*/}
              {shouldBlur || !isPurchased ? "🛒" : ""}
              {/*You can only favorite free videos*/}
              {isFree ? "💟" : ""}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
