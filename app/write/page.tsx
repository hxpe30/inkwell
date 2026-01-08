"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Save, Eye, Image as ImageIcon, X, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/contexts/AuthContext";
import { categories } from "@/data/mockData";

export default function WritePage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Writing");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleAddTag = () => {
    if (tagInput.trim() && tags.length < 5 && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handlePublish = () => {
    if (!title || !content) {
      alert("Please fill in the title and content");
      return;
    }

    // Simulate publishing
    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      excerpt: excerpt || content.substring(0, 150) + "...",
      category,
      tags,
      coverImage: coverImageUrl,
      author: user,
      createdAt: new Date().toISOString(),
      likes: 0,
      bookmarks: 0,
      views: 0,
      readTime: Math.ceil(content.split(" ").length / 200),
    };

    console.log("Publishing post:", newPost);
    alert("Article published successfully!");
    router.push("/home");
  };

  const handleSaveDraft = () => {
    localStorage.setItem(
      "inkwell_draft",
      JSON.stringify({ title, content, excerpt, category, tags, coverImageUrl })
    );
    alert("Draft saved!");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Back Button */}
        <Button
          onClick={() => router.push("/home")}
          variant="primary"
          size="sm"
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Feed
        </Button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Write Your Story</h1>
            <p className="text-gray-300">Share your thoughts with the world</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button onClick={handleSaveDraft} variant="secondary" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button
              onClick={() => setIsPreview(!isPreview)}
              variant="ghost"
              size="sm"
            >
              <Eye className="w-4 h-4 mr-2" />
              {isPreview ? "Edit" : "Preview"}
            </Button>
            <Button onClick={handlePublish} size="sm">
              Publish
            </Button>
          </div>
        </motion.div>

        {!isPreview ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Cover Image */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <label className="block text-white font-semibold mb-3">
                Cover Image URL (optional)
              </label>
              <div className="flex items-center space-x-3">
                <Input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                />
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
              {coverImageUrl && (
                <div className="mt-4 relative h-48 rounded-lg overflow-hidden">
                  <img
                    src={coverImageUrl}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Title */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <input
                type="text"
                placeholder="Article Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-4xl font-bold text-white bg-transparent border-none outline-none placeholder-gray-500"
              />
            </div>

            {/* Excerpt */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <label className="block text-white font-semibold mb-3">
                Excerpt (optional)
              </label>
              <textarea
                placeholder="A brief summary of your article..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={2}
                className="w-full text-gray-300 bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-purple-400 transition-all resize-none"
              />
            </div>

            {/* Category & Tags */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <label className="block text-white font-semibold mb-3">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white/10 text-white border border-white/20 rounded-lg p-3 outline-none focus:border-purple-400 transition-all"
                >
                  {categories.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat} className="bg-gray-800">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <label className="block text-white font-semibold mb-3">
                  Tags (max 5)
                </label>
                <div className="flex items-center space-x-2 mb-3">
                  <input
                    type="text"
                    placeholder="Add a tag..."
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                    className="flex-1 bg-white/10 text-white border border-white/20 rounded-lg p-2 outline-none focus:border-purple-400 transition-all"
                  />
                  <Button onClick={handleAddTag} size="sm" disabled={tags.length >= 5}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center space-x-1 px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                    >
                      <span>#{tag}</span>
                      <button onClick={() => handleRemoveTag(tag)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <label className="block text-white font-semibold mb-3">Content</label>
              <textarea
                placeholder="Write your story here... (supports Markdown)"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={20}
                className="w-full text-gray-300 bg-white/5 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-400 transition-all resize-none font-mono text-sm leading-relaxed"
              />
              <p className="text-gray-400 text-sm mt-2">
                {content.split(" ").filter((w) => w).length} words • ~
                {Math.ceil(content.split(" ").filter((w) => w).length / 200)} min read
              </p>
            </div>
          </motion.div>
        ) : (
          /* Preview Mode */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
          >
            {coverImageUrl && (
              <div className="relative h-64 rounded-lg overflow-hidden mb-6">
                <img
                  src={coverImageUrl}
                  alt="Cover"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
                {category}
              </span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-6">{title || "Untitled"}</h1>
            {excerpt && <p className="text-xl text-gray-400 mb-6">{excerpt}</p>}
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/5 text-gray-400 rounded-lg text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">
              {content || "Start writing to see your preview..."}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
