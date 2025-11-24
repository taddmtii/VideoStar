import { useState } from "react";

interface SidebarProps {
  currentFilter: string;
  setCurrentFilter: React.Dispatch<React.SetStateAction<string>>;
  selectedSort: string;
  setSelectedSort: React.Dispatch<React.SetStateAction<string>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

export default function Sidebar({
  currentFilter,
  setCurrentFilter,
  selectedSort,
  setSelectedSort,
  searchQuery,
  setSearchQuery,
}: SidebarProps) {
  const [dropDownOpen, setDropdownOpen] = useState(false);

  const sortOptions = [
    { value: "Select sort option...", label: "Default" },
    { value: "titleA-Z", label: "Title (A-Z)" },
    { value: "titleZ-A", label: "Title (Z-A)" },
    { value: "lengthS-L", label: "Length (Shortest to Longest)" },
    { value: "lengthL-S", label: "Length (Longest to Shortest)" },
    { value: "freetopaid", label: "Free to Paid" },
    { value: "paidtofree", label: "Paid to Free" },
  ];

  function handleChange(event) {
    setCurrentFilter(event.target.value);
  }

  function toggleDropdown() {
    setDropdownOpen(!dropDownOpen);
  }

  function handleSelectedSort(option) {
    setSelectedSort(option.label);
    setDropdownOpen(false);
  }

  return (
    <>
      {/*Main Container*/}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#525E75",
          width: "300px",
          height: "100vh",
          alignItems: "center",
          position: "sticky",
          top: "0",
        }}
      >
        {/*Title*/}
        <h3 style={{ display: "flex", color: "#F1DDBF" }}>VideoStar</h3>
        {/*Search bar*/}
        <div
          style={{
            display: "flex",
            backgroundColor: "#92BA92",
            width: "250px",
            height: "50px",
            borderRadius: "5px",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px",
              alignItems: "center",
            }}
          >
            🔍
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              backgroundColor: "transparent",
              color: "#F1DDBF",
              width: "100%",
              border: "none",
              outline: "none",
              fontSize: "16px",
            }}
            placeholder="Search videos..."
          ></input>
        </div>
        {/*Filter Section*/}
        <div style={{ padding: "10px" }}>
          <h4
            style={{
              display: "flex",
              // alignItems: "center",
              justifyContent: "center",
              color: "#F1DDBF",
              paddingTop: "40px",
            }}
          >
            Filter
          </h4>
          <form>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="radio"
                name="filters"
                value="AllVideos"
                checked={currentFilter === "AllVideos"}
                onChange={handleChange}
              ></input>
              All Videos
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="radio"
                name="filters"
                value="FreeVideos"
                checked={currentFilter === "FreeVideos"}
                onChange={handleChange}
              ></input>
              Free Videos
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="radio"
                name="filters"
                value="PaidVideos"
                checked={currentFilter === "PaidVideos"}
                onChange={handleChange}
              ></input>
              Paid Videos
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="radio"
                name="filters"
                value="Favorites"
                checked={currentFilter === "Favorites"}
                onChange={handleChange}
              ></input>
              Favorites
            </label>
          </form>
        </div>
        {/*Horizontal Rule in between filter options and sort by*/}
        <hr
          style={{
            borderColor: "#F1DDBF",
            borderStyle: "solid",
            width: "100%",
          }}
        />
        {/*Sort By Section*/}
        <div style={{ position: "relative", width: "250px" }}>
          <h4
            style={{
              display: "flex",
              // alignItems: "center",
              justifyContent: "center",
              color: "#F1DDBF",
            }}
          >
            Sort By
          </h4>
          <div
            style={{
              display: "flex",
              backgroundColor: "#92BA92",
              width: "250px",
              height: "50px",
              borderRadius: "5px",
              position: "relative",
            }}
          >
            {/*<div
              style={{
                display: "flex",
                padding: "10px",
                alignItems: "center",
              }}
            ></div>*/}
            <button
              style={{
                width: "100%",
                fontFamily: "inherit",
                backgroundColor: "transparent",
                cursor: "pointer",
                border: "none",
                color: "#F1DDBF",
                fontSize: "16px",
                textAlign: "left",
                padding: "0 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={toggleDropdown}
            >
              <span>{selectedSort}</span>
              <span>{dropDownOpen ? "▲" : "▼"}</span>
            </button>
            {dropDownOpen && (
              <ul
                style={{
                  display: "flex",
                  position: "absolute",
                  flexDirection: "column",
                  top: "100%",
                  left: "0",
                  right: "0",
                  backgroundColor: "#92BA92",
                  padding: "0",
                  margin: "0",
                  borderRadius: "5px",
                  zIndex: "10",
                  overflowY: "auto",
                  listStyle: "none",
                }}
              >
                {sortOptions.map((option) => (
                  <li
                    key={option.value}
                    onClick={() => handleSelectedSort(option)}
                    style={{
                      padding: "12px 15px",
                      cursor: "pointer",
                      color: "#F1DDBF",
                      fontSize: "14px",
                    }}
                  >
                    {option.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
