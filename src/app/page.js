"use client";
import Image from "next/image";
import React, { useState } from "react";

// components imports
import Navbar from "../components/NavBar";
import Sidebar from "../components/SideBar";
import SignInPage from "../components/auth_components/SignInForm";

// constants imports
import { VIDEOS, CATEGORIES } from "../constant/homePageConst";

import { MoreVertical } from "lucide-react";

export default function StreamTubePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState("Home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAuthForms, setShowAuthForms] = useState(false);

  const filteredVideos = VIDEOS.filter((video) => {
    const matchesCategory =
      activeCategory === "All" || video.category === activeCategory;
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className="min-h-screen bg-white text-neutral-900">
        {/* Top Navbar */}
        <Navbar
          setSidebarOpen={setSidebarOpen}
          setSearchQuery={setSearchQuery}
          setShowAuthForms={setShowAuthForms}
        />

        {/* Main Layout */}
        <div className="flex">
          {/* Left Sidebar */}
          {sidebarOpen && (
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
          )}

          {/* Feed Section */}
          <main className="min-w-0 flex-1 px-4 pb-10 pt-2 sm:px-6">
            {/* Category Pills */}
            <div className="mb-6 flex items-center gap-2.5 overflow-x-auto pb-1">
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-neutral-900 text-white"
                        : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.map((video) => (
                <article key={video.id} className="group cursor-pointer">
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-200">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      width={640}
                      height={360}
                    />

                    {video.isLive ? (
                      <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-red-600 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        LIVE
                      </span>
                    ) : (
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
                        {video.duration}
                      </span>
                    )}
                  </div>

                  {/* Metadata */}
                  <div className="mt-3 flex items-start gap-3">
                    <Image
                      src={video.avatar}
                      alt={video.channel}
                      className="h-9 w-9 shrink-0 rounded-full bg-neutral-200 object-cover"
                      width={36}
                      height={36}
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-neutral-900">
                        {video.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-neutral-600 hover:text-neutral-900">
                        {video.channel}
                      </p>
                      <p className="text-xs text-neutral-600">{video.meta}</p>
                    </div>

                    <button
                      type="button"
                      aria-label="More options"
                      className="-mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-700 opacity-80 hover:bg-neutral-100 hover:opacity-100"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* Show Auth Forms */}
      {showAuthForms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 "
          onClick={() => setShowAuthForms(false)}
        >
          <SignInPage />
        </div>
      )}
    </>
  );
}
