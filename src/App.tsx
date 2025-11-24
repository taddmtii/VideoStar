import { useEffect, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import VideoCard, { type VideoCardProps } from "./components/VideoCard";
import Recommendations from "./components/Recommendations";

function App() {
  const [videos, setVideos] = useState<VideoCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<VideoCardProps[]>([]); // stores specific users favorites.
  const [cart, setCart] = useState<VideoCardProps[]>([]);
  const [showCart, setShowCart] = useState(false); // controls showing the cart.
  const [playingVideo, setPlayingVideo] = useState<VideoCardProps | null>(null);
  const [currentFilter, setCurrentFilter] = useState("AllVideos");
  const [selectedSort, setSelectedSort] = useState("Default");
  const [searchQuery, setSearchQuery] = useState("");

  async function fetchVideos() {
    try {
      const response: Response = await fetch("https://videostar.dacoder.io/");
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error("Error in fetching the videos: ", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchVideos();
  }, []);

  if (loading) {
    return <div>Loading videos from dacoder.io...</div>;
  }

  function getRandomUniqueVideos(videos: VideoCardProps[], count: number) {
    // Create copy of array, function returns number between -0.5 and 0.5. Slice takes first 3 (or whatever count is) items from the shuffled array.
    const copy = [...videos].sort(() => Math.random() - 0.5);
    return copy.slice(0, count);
  }

  // convert durations to seconds for sorting.
  function toSeconds(duration: string) {
    const parts = duration.split(":").map(Number);
    // DD HH MM SS
    const [minutes, seconds] = String(parts[2]).split(".");
    return 60 * Number(minutes) + Number(seconds);
  }

  // -----------------------------------------------------------
  function toggleFavorite(video: VideoCardProps) {
    // prev = current state of favorites array.
    setFavorites((prev) => {
      // exists: returns video object if it finds one with matching id
      const exists = prev.find((v) => v.id === video.id);
      if (exists) {
        // if video already is in favorites... create array with all videos except the one we
        // are removing. that way, it removes the video from favorites.
        return prev.filter((v) => v.id !== video.id);
      } else {
        // if video is not in favorites, add new video to the end of the current favorites array.
        return [...prev, video];
      }
    });
  }

  function addToCart(video: VideoCardProps) {
    // capture previous cart state
    setCart((prev) => {
      // check if video is in cart already. if video is not in cart, add it to cart. Otherwise return unchanged cart.
      const exists = prev.find((v) => v.id === video.id);
      if (!exists) {
        return [...prev, video];
      }
      return prev;
    });
  }

  function removeFromCart(id: number) {
    // filter only keeps videos where video is not the id we passed in.
    setCart((prev) => prev.filter((v) => v.id !== id));
  }

  // stores video object in state.
  function playVideo(video: VideoCardProps) {
    setPlayingVideo(video);
  }
  // -----------------------------------------------------------

  const randomRecommendedVideos = videos.filter((video) => !video.isFree);
  const [video1, video2, video3] = getRandomUniqueVideos(
    randomRecommendedVideos,
    3,
  );

  // This is the array that changes and gets altered as you apply filters, sorts, search etc...
  let filteredVideos = [...videos];

  // FILTERS
  if (currentFilter === "FreeVideos") {
    filteredVideos = filteredVideos.filter((v) => v.isFree);
  } else if (currentFilter === "PaidVideos") {
    filteredVideos = filteredVideos.filter((v) => !v.isFree);
  } else if (currentFilter === "Favorites") {
    filteredVideos = filteredVideos.filter((v) =>
      favorites.some((fav) => fav.id === v.id),
    );
  }

  // SEARCH
  // filter each video by converting each videos name to lower case and comparing to the search term.
  filteredVideos = filteredVideos.filter((v) =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // SORTS
  if (selectedSort === "Title (A-Z)") {
    filteredVideos.sort((a, b) => a.name.localeCompare(b.name));
  } else if (selectedSort === "Title (Z-A)") {
    filteredVideos.sort((a, b) => b.name.localeCompare(a.name));
  } else if (selectedSort === "Length (Shortest to Longest)") {
    filteredVideos.sort(
      (a, b) => toSeconds(a.duration) - toSeconds(b.duration),
    );
  } else if (selectedSort === "Length (Longest to Shortest)") {
    filteredVideos.sort(
      (a, b) => toSeconds(b.duration) - toSeconds(a.duration),
    );
  } else if (selectedSort === "Free to Paid") {
    filteredVideos.sort((a, b) =>
      a.isFree === b.isFree ? 0 : a.isFree ? -1 : 1,
    );
  } else if (selectedSort === "Paid to Free") {
    filteredVideos.sort((a, b) =>
      a.isFree === b.isFree ? 0 : a.isFree ? 1 : -1,
    );
  }

  return (
    <>
      {/* Little header with a cart button */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          padding: "20px",
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => setShowCart(true)}
          style={{
            fontSize: "24px",
            background: "white",
            border: "1px solid #cccccc",
            borderRadius: "8px",
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          🛒 {cart.length > 0 && `(${cart.length})`}
        </button>
      </div>
      <div
        style={{
          display: "flex",
          width: "100%",
        }}
      >
        <Sidebar
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
          selectedSort={selectedSort}
          setSelectedSort={setSelectedSort}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        {/*Main Content | should stack vertically...*/}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            padding: "40px",
          }}
        >
          {/*Videos container*/}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "30px",
              padding: "40px",
            }}
          >
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Recommendations Video1={video1} Video2={video2} Video3={video3} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
