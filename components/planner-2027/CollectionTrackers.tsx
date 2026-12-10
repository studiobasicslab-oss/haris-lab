"use client";

import React, { useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Camera,
  Check,
  Film,
  Heart,
  ListChecks,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Utensils,
  Wrench,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import { getTodayLocalIso } from "@/lib/planner2027/dates";
import type { PhotoWallItem } from "@/lib/planner2027/types";

type TrackerTab =
  | "things27"
  | "places"
  | "books"
  | "movies"
  | "skills"
  | "recipes"
  | "proud"
  | "memories"
  | "photos";

const TABS: { id: TrackerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "things27", label: "27 Things in 2027", icon: ListChecks },
  { id: "places", label: "Places to Visit", icon: MapPin },
  { id: "books", label: "Books Read", icon: BookOpen },
  { id: "movies", label: "Movies & Series", icon: Film },
  { id: "skills", label: "New Skills", icon: Wrench },
  { id: "recipes", label: "Recipes Tried", icon: Utensils },
  { id: "proud", label: "Things I'm Proud Of", icon: Award },
  { id: "memories", label: "Memories Worth Keeping", icon: Heart },
  { id: "photos", label: "2027 Photo Wall", icon: Camera },
];

async function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

const POLAROID_TINTS: Record<PhotoWallItem["tint"], string> = {
  terracotta: "#F3DDD4",
  forest: "#DCE6DF",
  mustard: "#F6E9C6",
  burgundy: "#EEDADF",
  sage: "#E4ECE3",
};

export default function CollectionTrackers() {
  const { state, updateState } = usePlanner2027();
  const [activeTab, setActiveTab] = useState<TrackerTab>("things27");
  const photoFileRef = useRef<HTMLInputElement | null>(null);

  // Add form states
  const [new27Text, setNew27Text] = useState("");
  const [placeForm, setPlaceForm] = useState({ name: "", region: "", notes: "" });
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    status: "to-read" as "to-read" | "reading" | "finished",
    rating: 0,
    notes: "",
  });
  const [movieForm, setMovieForm] = useState({
    title: "",
    kind: "movie" as "movie" | "series",
    status: "watchlist" as "watchlist" | "watching" | "watched",
    rating: 0,
    notes: "",
  });
  const [skillForm, setSkillForm] = useState({ name: "", progress: 10, notes: "" });
  const [recipeForm, setRecipeForm] = useState({ name: "", cuisine: "", rating: 5, notes: "" });
  const [proudForm, setProudForm] = useState({
    title: "",
    date: getTodayLocalIso(),
    story: "",
  });
  const [memoryForm, setMemoryForm] = useState({
    title: "",
    date: getTodayLocalIso(),
    tag: "Joy",
    note: "",
  });
  const [photoForm, setPhotoForm] = useState({
    caption: "",
    location: "",
    date: getTodayLocalIso(),
    imageDataUrl: "",
    tint: "mustard" as PhotoWallItem["tint"],
  });

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setPhotoForm((f) => ({ ...f, imageDataUrl: dataUrl }));
    } catch {
      // ignore invalid image
    }
    e.target.value = "";
  };

  return (
    <section className="scrapbook-card p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#B85D3B]">
            9 Interactive Scrapbook Trackers
          </span>
          <h2 className="planner-font-display text-3xl sm:text-4xl font-bold text-[#244738]">
            Adventure Collection
          </h2>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                active
                  ? "bg-[#244738] text-[#FCF8EF] border-[#244738] shadow-sm"
                  : "bg-[#F6EFE0] text-[#27221C] border-[#244738]/20 hover:bg-[#EBDDC4]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. 27 THINGS TO DO IN 2027 */}
      {activeTab === "things27" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
              27 Things to Do in 2027
            </h3>
            <span className="px-3 py-1 rounded-full bg-[#E6EDE4] text-[#244738] text-xs font-semibold">
              {state.adventures.things27.filter((t) => t.done).length} / 27 Completed (
              {state.adventures.things27.length} listed)
            </span>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.adventures.things27.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6EFE0]/80 border border-[#244738]/12"
              >
                <span className="planner-font-stamp text-xs text-[#B85D3B] w-6">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        things27: prev.adventures.things27.map((t) =>
                          t.id === item.id ? { ...t, done: !t.done } : t
                        ),
                      },
                    }))
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                    item.done
                      ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                      : "bg-white border-[#244738]/35"
                  }`}
                >
                  {item.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        things27: prev.adventures.things27.map((t) =>
                          t.id === item.id ? { ...t, text: e.target.value } : t
                        ),
                      },
                    }))
                  }
                  className={`flex-1 bg-transparent text-sm focus:outline-none ${
                    item.done ? "line-through text-[#5C5346]" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        things27: prev.adventures.things27.filter((t) => t.id !== item.id),
                      },
                    }))
                  }
                  className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!new27Text.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  things27: [
                    ...prev.adventures.things27,
                    { id: makeId("t27"), text: new27Text.trim(), done: false },
                  ],
                },
              }));
              setNew27Text("");
            }}
            className="flex gap-2 max-w-xl"
          >
            <input
              type="text"
              value={new27Text}
              onChange={(e) => setNew27Text(e.target.value)}
              placeholder="Add an item to your 27-in-2027 list..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>
      )}

      {/* 2. PLACES I WANT TO VISIT */}
      {activeTab === "places" && (
        <div id="places" className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Places I Want to Visit
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.adventures.places.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl p-4 bg-[#F6EFE0]/80 border border-[#244738]/15 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-1">
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            places: prev.adventures.places.map((item) =>
                              item.id === p.id ? { ...item, name: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={p.region}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            places: prev.adventures.places.map((item) =>
                              item.id === p.id ? { ...item, region: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      placeholder="Country / region..."
                      className="w-full bg-transparent text-xs text-[#B85D3B] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          places: prev.adventures.places.map((item) =>
                            item.id === p.id ? { ...item, visited: !item.visited } : item
                          ),
                        },
                      }))
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition ${
                      p.visited
                        ? "bg-[#244738] text-[#FCF8EF]"
                        : "bg-[#FCF8EF] border border-[#244738]/25 text-[#244738]"
                    }`}
                  >
                    {p.visited ? "Visited ✓" : "Wishlist"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          places: prev.adventures.places.filter((item) => item.id !== p.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={p.notes}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        places: prev.adventures.places.map((item) =>
                          item.id === p.id ? { ...item, notes: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  placeholder="Notes, cafes, trails..."
                  className="planner-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!placeForm.name.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  places: [
                    ...prev.adventures.places,
                    { id: makeId("pl"), ...placeForm, name: placeForm.name.trim(), visited: false },
                  ],
                },
              }));
              setPlaceForm({ name: "", region: "", notes: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={placeForm.name}
              onChange={(e) => setPlaceForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Destination name..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={placeForm.region}
              onChange={(e) => setPlaceForm((f) => ({ ...f, region: e.target.value }))}
              placeholder="Region / Country..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={placeForm.notes}
              onChange={(e) => setPlaceForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Notes..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add Place
            </button>
          </form>
        </div>
      )}

      {/* 3. BOOKS I'VE READ */}
      {activeTab === "books" && (
        <div id="books" className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Books I&apos;ve Read &amp; Reading Shelf
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.adventures.books.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl p-4 bg-[#F6EFE0]/80 border border-[#244738]/15 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            books: prev.adventures.books.map((item) =>
                              item.id === b.id ? { ...item, title: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={b.author}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            books: prev.adventures.books.map((item) =>
                              item.id === b.id ? { ...item, author: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      placeholder="Author..."
                      className="w-full bg-transparent text-xs text-[#5C5346] focus:outline-none"
                    />
                  </div>

                  <select
                    value={b.status}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          books: prev.adventures.books.map((item) =>
                            item.id === b.id
                              ? { ...item, status: e.target.value as typeof b.status }
                              : item
                          ),
                        },
                      }))
                    }
                    className="planner-input px-2.5 py-1 rounded-full text-xs font-medium"
                  >
                    <option value="to-read">To Read</option>
                    <option value="reading">Reading</option>
                    <option value="finished">Finished</option>
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          books: prev.adventures.books.filter((item) => item.id !== b.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            books: prev.adventures.books.map((item) =>
                              item.id === b.id ? { ...item, rating: star } : item
                            ),
                          },
                        }))
                      }
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          b.rating >= star
                            ? "text-[#CFA034] fill-[#CFA034]"
                            : "text-[#5C5346]/35"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={b.notes}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        books: prev.adventures.books.map((item) =>
                          item.id === b.id ? { ...item, notes: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  placeholder="Favourite quote or thoughts..."
                  className="planner-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!bookForm.title.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  books: [
                    ...prev.adventures.books,
                    { id: makeId("bk"), ...bookForm, title: bookForm.title.trim() },
                  ],
                },
              }));
              setBookForm({ title: "", author: "", status: "to-read", rating: 0, notes: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={bookForm.title}
              onChange={(e) => setBookForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Book title..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={bookForm.author}
              onChange={(e) => setBookForm((f) => ({ ...f, author: e.target.value }))}
              placeholder="Author..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <select
              value={bookForm.status}
              onChange={(e) =>
                setBookForm((f) => ({ ...f, status: e.target.value as typeof f.status }))
              }
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-xs"
            >
              <option value="to-read">To Read</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add Book
            </button>
          </form>
        </div>
      )}

      {/* 4. MOVIES & SERIES WATCHED */}
      {activeTab === "movies" && (
        <div className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Movies &amp; Series Watched
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.adventures.moviesSeries.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl p-4 bg-[#F6EFE0]/80 border border-[#244738]/15 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={m.title}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          moviesSeries: prev.adventures.moviesSeries.map((item) =>
                            item.id === m.id ? { ...item, title: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="flex-1 bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                  />
                  <select
                    value={m.status}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          moviesSeries: prev.adventures.moviesSeries.map((item) =>
                            item.id === m.id
                              ? { ...item, status: e.target.value as typeof m.status }
                              : item
                          ),
                        },
                      }))
                    }
                    className="planner-input px-2.5 py-1 rounded-full text-xs"
                  >
                    <option value="watchlist">Watchlist</option>
                    <option value="watching">Watching</option>
                    <option value="watched">Watched</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          moviesSeries: prev.adventures.moviesSeries.filter(
                            (item) => item.id !== m.id
                          ),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase planner-font-stamp text-[#B85D3B]">
                    {m.kind}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() =>
                          updateState((prev) => ({
                            ...prev,
                            adventures: {
                              ...prev.adventures,
                              moviesSeries: prev.adventures.moviesSeries.map((item) =>
                                item.id === m.id ? { ...item, rating: star } : item
                              ),
                            },
                          }))
                        }
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            m.rating >= star
                              ? "text-[#CFA034] fill-[#CFA034]"
                              : "text-[#5C5346]/35"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={m.notes}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        moviesSeries: prev.adventures.moviesSeries.map((item) =>
                          item.id === m.id ? { ...item, notes: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  placeholder="Review or who you watched with..."
                  className="planner-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!movieForm.title.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  moviesSeries: [
                    ...prev.adventures.moviesSeries,
                    { id: makeId("mv"), ...movieForm, title: movieForm.title.trim() },
                  ],
                },
              }));
              setMovieForm({ title: "", kind: "movie", status: "watchlist", rating: 0, notes: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={movieForm.title}
              onChange={(e) => setMovieForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Movie or series title..."
              className="planner-input sm:col-span-5 px-3 py-2 rounded-xl text-sm"
            />
            <select
              value={movieForm.kind}
              onChange={(e) =>
                setMovieForm((f) => ({ ...f, kind: e.target.value as typeof f.kind }))
              }
              className="planner-input sm:col-span-2 px-3 py-2 rounded-xl text-xs"
            >
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
            <select
              value={movieForm.status}
              onChange={(e) =>
                setMovieForm((f) => ({ ...f, status: e.target.value as typeof f.status }))
              }
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-xs"
            >
              <option value="watchlist">Watchlist</option>
              <option value="watching">Watching</option>
              <option value="watched">Watched</option>
            </select>
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add Entry
            </button>
          </form>
        </div>
      )}

      {/* 5. NEW SKILLS I'M LEARNING */}
      {activeTab === "skills" && (
        <div className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            New Skills I&apos;m Learning
          </h3>

          <div className="space-y-3">
            {state.adventures.skills.map((sk) => (
              <div
                key={sk.id}
                className="rounded-2xl p-4 bg-[#F6EFE0]/80 border border-[#244738]/15 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={sk.name}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          skills: prev.adventures.skills.map((item) =>
                            item.id === sk.id ? { ...item, name: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="flex-1 bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                  />
                  <span className="planner-font-stamp text-xs text-[#7A2838]">
                    {sk.progress}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          skills: prev.adventures.skills.filter((item) => item.id !== sk.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={sk.progress}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        skills: prev.adventures.skills.map((item) =>
                          item.id === sk.id ? { ...item, progress: Number(e.target.value) } : item
                        ),
                      },
                    }))
                  }
                  className="w-full accent-[#244738] cursor-pointer"
                />

                <input
                  type="text"
                  value={sk.notes}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        skills: prev.adventures.skills.map((item) =>
                          item.id === sk.id ? { ...item, notes: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  placeholder="Practice milestones or resources..."
                  className="planner-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!skillForm.name.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  skills: [
                    ...prev.adventures.skills,
                    { id: makeId("sk"), ...skillForm, name: skillForm.name.trim() },
                  ],
                },
              }));
              setSkillForm({ name: "", progress: 10, notes: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={skillForm.name}
              onChange={(e) => setSkillForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Skill name (e.g. Pottery, Spanish, Chess)..."
              className="planner-input sm:col-span-5 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={skillForm.notes}
              onChange={(e) => setSkillForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Notes or goal..."
              className="planner-input sm:col-span-5 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add Skill
            </button>
          </form>
        </div>
      )}

      {/* 6. RECIPES I'VE TRIED */}
      {activeTab === "recipes" && (
        <div className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Recipes I&apos;ve Tried
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.adventures.recipes.map((rc) => (
              <div
                key={rc.id}
                className="rounded-2xl p-4 bg-[#F6EFE0]/80 border border-[#244738]/15 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={rc.name}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            recipes: prev.adventures.recipes.map((item) =>
                              item.id === rc.id ? { ...item, name: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      className="w-full bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={rc.cuisine}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            recipes: prev.adventures.recipes.map((item) =>
                              item.id === rc.id ? { ...item, cuisine: e.target.value } : item
                            ),
                          },
                        }))
                      }
                      placeholder="Cuisine..."
                      className="w-full bg-transparent text-xs text-[#B85D3B] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          recipes: prev.adventures.recipes.filter((item) => item.id !== rc.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            recipes: prev.adventures.recipes.map((item) =>
                              item.id === rc.id ? { ...item, rating: star } : item
                            ),
                          },
                        }))
                      }
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          rc.rating >= star
                            ? "text-[#CFA034] fill-[#CFA034]"
                            : "text-[#5C5346]/35"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={rc.notes}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        recipes: prev.adventures.recipes.map((item) =>
                          item.id === rc.id ? { ...item, notes: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  placeholder="Kitchen tweaks & notes..."
                  className="planner-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!recipeForm.name.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  recipes: [
                    ...prev.adventures.recipes,
                    { id: makeId("rc"), ...recipeForm, name: recipeForm.name.trim() },
                  ],
                },
              }));
              setRecipeForm({ name: "", cuisine: "", rating: 5, notes: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={recipeForm.name}
              onChange={(e) => setRecipeForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Recipe name..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={recipeForm.cuisine}
              onChange={(e) => setRecipeForm((f) => ({ ...f, cuisine: e.target.value }))}
              placeholder="Cuisine / Category..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={recipeForm.notes}
              onChange={(e) => setRecipeForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Tasting notes..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#B85D3B] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add Recipe
            </button>
          </form>
        </div>
      )}

      {/* 7. THINGS I'M PROUD OF */}
      {activeTab === "proud" && (
        <div className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Things I&apos;m Proud Of
          </h3>

          <div className="space-y-3">
            {state.adventures.proudOf.map((pr) => (
              <div
                key={pr.id}
                className="rounded-2xl p-4 bg-[#FBF5E4] border border-[#CFA034]/45 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={pr.title}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          proudOf: prev.adventures.proudOf.map((item) =>
                            item.id === pr.id ? { ...item, title: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="flex-1 bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                  />
                  <span className="planner-font-stamp text-xs text-[#7A2838]">{pr.date}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          proudOf: prev.adventures.proudOf.filter((item) => item.id !== pr.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={pr.story}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        proudOf: prev.adventures.proudOf.map((item) =>
                          item.id === pr.id ? { ...item, story: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  className="planner-input w-full p-2.5 rounded-xl text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!proudForm.title.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  proudOf: [
                    { id: makeId("pr"), ...proudForm, title: proudForm.title.trim() },
                    ...prev.adventures.proudOf,
                  ],
                },
              }));
              setProudForm({ title: "", date: getTodayLocalIso(), story: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={proudForm.title}
              onChange={(e) => setProudForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Milestone or brave step..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="date"
              value={proudForm.date}
              onChange={(e) => setProudForm((f) => ({ ...f, date: e.target.value }))}
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-xs"
            />
            <input
              type="text"
              value={proudForm.story}
              onChange={(e) => setProudForm((f) => ({ ...f, story: e.target.value }))}
              placeholder="Why it mattered..."
              className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Celebrate
            </button>
          </form>
        </div>
      )}

      {/* 8. MEMORIES WORTH KEEPING */}
      {activeTab === "memories" && (
        <div className="space-y-4">
          <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
            Memories Worth Keeping
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.adventures.memories.map((mem) => (
              <div
                key={mem.id}
                className="postage-frame rounded-2xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={mem.title}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          memories: prev.adventures.memories.map((item) =>
                            item.id === mem.id ? { ...item, title: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="flex-1 bg-transparent font-semibold text-base text-[#244738] focus:outline-none"
                  />
                  <span className="px-2 py-0.5 rounded-full bg-[#E6EDE4] text-[10px] font-medium text-[#244738]">
                    {mem.tag || "Memory"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          memories: prev.adventures.memories.filter((item) => item.id !== mem.id),
                        },
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="planner-font-stamp text-[10px] text-[#B85D3B]">{mem.date}</p>
                <textarea
                  rows={2}
                  value={mem.note}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        memories: prev.adventures.memories.map((item) =>
                          item.id === mem.id ? { ...item, note: e.target.value } : item
                        ),
                      },
                    }))
                  }
                  className="planner-input w-full p-2.5 rounded-xl text-xs"
                />
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!memoryForm.title.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  memories: [
                    { id: makeId("mem"), ...memoryForm, title: memoryForm.title.trim() },
                    ...prev.adventures.memories,
                  ],
                },
              }));
              setMemoryForm({ title: "", date: getTodayLocalIso(), tag: "Joy", note: "" });
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-[#244738]/12"
          >
            <input
              type="text"
              value={memoryForm.title}
              onChange={(e) => setMemoryForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Memory headline..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={memoryForm.tag}
              onChange={(e) => setMemoryForm((f) => ({ ...f, tag: e.target.value }))}
              placeholder="Tag (Travel, Family...)"
              className="planner-input sm:col-span-2 px-3 py-2 rounded-xl text-sm"
            />
            <input
              type="text"
              value={memoryForm.note}
              onChange={(e) => setMemoryForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Story..."
              className="planner-input sm:col-span-4 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Keep Memory
            </button>
          </form>
        </div>
      )}

      {/* 9. 2027 PHOTO WALL */}
      {activeTab === "photos" && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
                2027 Polaroid Photo Wall
              </h3>
              <p className="text-xs text-[#5C5346]">
                Upload snapshots from your device, paste an image link, or pin an illustrated Polaroid card.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.adventures.photoWall.map((photo, idx) => (
              <div
                key={photo.id}
                style={{ transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)` }}
                className="bg-white p-3.5 pb-5 rounded-xl border border-[#244738]/20 shadow-md relative flex flex-col justify-between gap-3"
              >
                <div
                  className="washi-tape w-16 h-4 -top-2 left-1/2 -translate-x-1/2 absolute rounded-xs"
                  aria-hidden="true"
                />
                <div
                  className="h-48 rounded-lg overflow-hidden flex items-center justify-center border border-[#244738]/10"
                  style={{ backgroundColor: POLAROID_TINTS[photo.tint] }}
                >
                  {photo.imageDataUrl ? (
                    <img
                      src={photo.imageDataUrl}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-1">
                      <Sparkles className="w-7 h-7 mx-auto text-[#7A2838]" />
                      <p className="planner-font-hand text-xl text-[#244738]">
                        {photo.location || "2027 Snapshot"}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={photo.caption}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        adventures: {
                          ...prev.adventures,
                          photoWall: prev.adventures.photoWall.map((item) =>
                            item.id === photo.id ? { ...item, caption: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="w-full bg-transparent planner-font-hand text-2xl text-[#27221C] focus:outline-none"
                  />
                  <div className="flex items-center justify-between text-[11px] text-[#5C5346]">
                    <span>
                      {photo.date} {photo.location ? `· ${photo.location}` : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateState((prev) => ({
                          ...prev,
                          adventures: {
                            ...prev.adventures,
                            photoWall: prev.adventures.photoWall.filter(
                              (item) => item.id !== photo.id
                            ),
                          },
                        }))
                      }
                      className="text-[#7A2838] hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Polaroid Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!photoForm.caption.trim()) return;
              updateState((prev) => ({
                ...prev,
                adventures: {
                  ...prev.adventures,
                  photoWall: [
                    {
                      id: makeId("ph"),
                      ...photoForm,
                      caption: photoForm.caption.trim(),
                    },
                    ...prev.adventures.photoWall,
                  ],
                },
              }));
              setPhotoForm({
                caption: "",
                location: "",
                date: getTodayLocalIso(),
                imageDataUrl: "",
                tint: "mustard",
              });
            }}
            className="rounded-2xl bg-[#F6EFE0] border border-[#244738]/20 p-4 space-y-3"
          >
            <p className="text-xs font-semibold text-[#244738]">Pin a New Polaroid</p>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={photoForm.caption}
                onChange={(e) => setPhotoForm((f) => ({ ...f, caption: e.target.value }))}
                placeholder="Handwritten Polaroid caption..."
                className="planner-input sm:col-span-5 px-3 py-2 rounded-xl text-sm"
              />
              <input
                type="text"
                value={photoForm.location}
                onChange={(e) => setPhotoForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="Location..."
                className="planner-input sm:col-span-3 px-3 py-2 rounded-xl text-sm"
              />
              <input
                type="date"
                value={photoForm.date}
                onChange={(e) => setPhotoForm((f) => ({ ...f, date: e.target.value }))}
                className="planner-input sm:col-span-2 px-3 py-2 rounded-xl text-xs"
              />
              <select
                value={photoForm.tint}
                onChange={(e) =>
                  setPhotoForm((f) => ({ ...f, tint: e.target.value as PhotoWallItem["tint"] }))
                }
                className="planner-input sm:col-span-2 px-2.5 py-2 rounded-xl text-xs"
              >
                <option value="mustard">Mustard</option>
                <option value="terracotta">Terracotta</option>
                <option value="forest">Forest</option>
                <option value="burgundy">Burgundy</option>
                <option value="sage">Sage</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => photoFileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{photoForm.imageDataUrl ? "Photo Ready ✓" : "Upload Image"}</span>
              </button>
              <input
                ref={photoFileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoUpload}
              />
              <input
                type="text"
                value={photoForm.imageDataUrl.startsWith("data:") ? "" : photoForm.imageDataUrl}
                onChange={(e) => setPhotoForm((f) => ({ ...f, imageDataUrl: e.target.value }))}
                placeholder="...or paste an image URL (optional)"
                className="planner-input flex-1 min-w-[180px] px-3 py-2 rounded-xl text-xs"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
              >
                Pin to Wall
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
