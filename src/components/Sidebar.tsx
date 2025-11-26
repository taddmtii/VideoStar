import { useState } from "react";

interface SidebarProps {
  currentFilters: string[];
  setCurrentFilters: React.Dispatch<React.SetStateAction<string[]>>;
  selectedSort: string;
  setSelectedSort: React.Dispatch<React.SetStateAction<string>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

export default function Sidebar({
  currentFilters,
  setCurrentFilters,
  selectedSort,
  setSelectedSort,
  searchQuery,
  setSearchQuery,
}: SidebarProps) {
  const [dropDownOpen, setDropdownOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");

  const sortOptions = [
    { value: "Select sort option...", label: "Default" },
    { value: "titleA-Z", label: "Title (A-Z)" },
    { value: "titleZ-A", label: "Title (Z-A)" },
    { value: "lengthS-L", label: "Length (Shortest to Longest)" },
    { value: "lengthL-S", label: "Length (Longest to Shortest)" },
    { value: "freetopaid", label: "Free to Paid" },
    { value: "paidtofree", label: "Paid to Free" },
  ];

  function executeSearch() {
    setSearchQuery(localSearch);
  }

  function handleFilterChange(filterValue: string) {
    setCurrentFilters((prev) => {
      if (prev.includes(filterValue)) {
        // if filter already active, remove.
        return prev.filter((f) => f !== filterValue);
      } else {
        // filter is not active, so add.
        return [...prev, filterValue];
      }
    });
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
        className="sidebar"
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
          className="search-container"
          style={{
            display: "flex",
            backgroundColor: "#92BA92",
            width: "250px",
            height: "50px",
            borderRadius: "5px",
            alignItems: "center",
          }}
        >
          {/*Search icon (should be clickable and only search then, not on every rerender.) */}
          <button
            onClick={executeSearch}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "20px",
              padding: "10px",
              color: "#F1DDBF",
            }}
          >
            🔍
          </button>
          {/*Serach input*/}
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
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
        <div className="filter-section" style={{ padding: "10px" }}>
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
            {/*<label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="checkbox"
                name="filters"
                value="AllVideos"
                checked={currentFilters === "AllVideos"}
                onChange={handleChange}
              ></input>
              All Videos
            </label>*/}
            <label
              style={{
                display: "flex",
                alignItems: "center",
                color: "#F1DDBF",
              }}
            >
              <input
                type="checkbox"
                name="filters"
                value="FreeVideos"
                checked={currentFilters.includes("FreeVideos")}
                onChange={() => handleFilterChange("FreeVideos")}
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
                type="checkbox"
                name="filters"
                value="PaidVideos"
                checked={currentFilters.includes("PaidVideos")}
                onChange={() => handleFilterChange("PaidVideos")}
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
                type="checkbox"
                name="filters"
                value="Favorites"
                checked={currentFilters.includes("Favorites")}
                onChange={() => handleFilterChange("Favorites")}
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
        <div
          className="sort-container"
          style={{ position: "relative", width: "250px" }}
        >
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
