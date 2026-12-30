"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";
import { posts } from "@/lib/blog";

const ALL = "All";
const FIRST = 9;

/** Blog list with topic buttons. "All" leads with the newest article as a wide card. */
export default function BlogBrowser() {
  const [topic, setTopic] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const topics = [ALL, ...Array.from(new Set(posts.map((p) => p.category)))];
  const shown = topic === ALL ? posts : posts.filter((p) => p.category === topic);
  const [featured, ...rest] = shown;
  const showFeatured = topic === ALL;
  const list = showFeatured ? rest : shown;
  const hiddenCount = showAll ? 0 : Math.max(0, list.length - FIRST);

  return (
    <>
      <div className="ip-filter ip-filter--row" role="group" aria-label="Filter articles by topic">
        {topics.map((item) => {
          const count = item === ALL ? posts.length : posts.filter((p) => p.category === item).length;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={topic === item}
              className={topic === item ? "is-active" : ""}
              onClick={() => {
                setTopic(item);
                setShowAll(false);
              }}
            >
              {item}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      {showFeatured && featured && <BlogCard post={featured} featured />}

      <div className={`ip-tiles ip-tiles--three ${showFeatured ? "ip-blog--grid" : ""}`}>
        {/* later articles stay in the page for search engines, hidden until asked for */}
        {list.map((post, i) => (
          <BlogCard key={post.slug} post={post} hidden={!showAll && i >= FIRST} />
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="pg-more">
          <button type="button" className="ip-btn ip-btn--ghost" onClick={() => setShowAll(true)}>
            Show {hiddenCount} more articles
          </button>
        </div>
      )}
    </>
  );
}
