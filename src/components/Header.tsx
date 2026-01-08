import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toggleMenu } from "../store/appSlice";
import { cacheSearchResult } from "../store/searchSlice";
import { setVideos } from "../store/videoSlice";
import { logout } from "../store/authSlice";
import type { AppDispatch, RootState } from "../store/store";
import { GOOGLE_API_KEY, YOUTUBE_SEARCH_API, SEARCH_DEBOUNCE_DELAY } from "../utils/constants";

const Header = () => {
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const searchCache = useSelector((state: RootState) => state.search.cacheSearch);
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  // Debounced search suggestions
  useEffect(() => {
    if (!searchText.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      console.log("searchCache", searchCache);
      if (searchCache[searchText]) {
        setSuggestions(searchCache[searchText]);
      } else {
        getSuggestions();
      }
    }, SEARCH_DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getSuggestions = async () => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchText);
      const json = await data.json();
      setSuggestions(json[1] || []);
      console.log("Suggestions:", json[1]);
      dispatch(cacheSearchResult({ [searchText]: json[1] }));
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  const handleSearch = () => {
    if (!searchText.trim()) return;
    fetchVideos(searchText);
    setShowSuggestions(false);
  };

  const fetchVideos = async (query: string) => {
    try {
      const data = await fetch(
        `https://youtube.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&q=${query}&key=${GOOGLE_API_KEY}`
      );
      const json = await data.json();
      console.log("Search Videos:", json.items);
      dispatch(setVideos(json.items));
      navigate("/");
    } catch (err) {
      console.error("Error fetching search videos:", err);
    }
  };

  const handleSuggestionClick = (text: string) => {
    setSearchText(text);
    setShowSuggestions(false);
    fetchVideos(text);
  };

  const handleLogout = () => {
    dispatch(logout());
    setShowUserMenu(false);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="flex items-center justify-between px-4 py-2">
        {/* Left - Menu & Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => dispatch(toggleMenu())}
            className="p-2 hover:bg-secondary rounded-full transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link to="/" className="flex items-center gap-1.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">▶</span>
            </div>
            <span className="text-lg font-semibold hidden sm:block">YouTube</span>
          </Link>
        </div>

        {/* Center - Search */}
        <div ref={searchRef} className="flex-1 max-w-2xl mx-4 relative">
          <div className="flex">
            <input
              type="search"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              onFocus={() => setShowSuggestions(true)}
              className="search-input flex-1 min-w-0"
            />
            <button onClick={handleSearch} className="search-btn" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg overflow-hidden">
              <ul>
                {suggestions.map((text, index) => (
                  <li
                    key={index}
                    onMouseDown={() => handleSuggestionClick(text)}
                    className="suggestion-item"
                  >
                    <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-sm">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right - User */}
        <div ref={userMenuRef} className="relative">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium hover:opacity-90 transition-opacity"
              >
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-lg shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="font-medium truncate">{user?.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left hover:bg-secondary transition-colors text-sm"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 px-3 py-1.5 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-sm font-medium">Sign in</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
