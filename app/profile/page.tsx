"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Edit2, MapPin, Link as LinkIcon, Calendar, BookOpen, Heart, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import BlogCard from "@/components/blog/BlogCard";
import { useAuth } from "@/contexts/AuthContext";
import { mockBlogPosts } from "@/data/mockData";

export default function ProfilePage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"posts" | "liked">("posts");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  // Filter posts by the current user (for demo, we'll use posts from the same author)
  const userPosts = mockBlogPosts.filter((post) => post.author.email === user.email);
  const likedPosts = mockBlogPosts.slice(0, 2); // Demo: showing some posts as "liked"

  const stats = [
    { label: "Articles", value: userPosts.length, icon: <BookOpen className="w-5 h-5" /> },
    {
      label: "Total Likes",
      value: userPosts.reduce((sum, post) => sum + post.likes, 0),
      icon: <Heart className="w-5 h-5" />,
    },
    {
      label: "Total Views",
      value: userPosts.reduce((sum, post) => sum + post.views, 0).toLocaleString(),
      icon: <BookOpen className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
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

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <div className="relative">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-32 h-32 rounded-full border-4 border-purple-500"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold border-4 border-purple-500">
                  {user.name.charAt(0)}
                </div>
              )}
              <button className="absolute bottom-0 right-0 bg-purple-600 p-2 rounded-full hover:bg-purple-700 transition-colors">
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
                  <p className="text-gray-400 mb-3">{user.bio || "No bio yet"}</p>
                </div>
                <Button size="sm" variant="outline">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 text-gray-400 text-sm">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Joined {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-1">
                  <LinkIcon className="w-4 h-4" />
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    website.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-2 text-purple-400">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex space-x-1 bg-white/5 backdrop-blur-sm rounded-lg p-1 border border-white/10 inline-flex">
            <button
              onClick={() => setActiveTab("posts")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === "posts"
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              My Articles ({userPosts.length})
            </button>
            <button
              onClick={() => setActiveTab("liked")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === "liked"
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Liked ({likedPosts.length})
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {activeTab === "posts" && (
            <div>
              {userPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userPosts.map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                  <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-400 mb-2">
                    No articles yet
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Start writing to share your stories with the world
                  </p>
                  <Button onClick={() => router.push("/write")}>Write Your First Article</Button>
                </div>
              )}
            </div>
          )}

          {activeTab === "liked" && (
            <div>
              {likedPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {likedPosts.map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                  <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-400 mb-2">
                    No liked articles
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Explore articles and save your favorites here
                  </p>
                  <Button onClick={() => router.push("/home")}>Explore Articles</Button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
