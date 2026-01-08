"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, Heart, Bookmark, Share2, Clock, Eye, Calendar } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import { mockBlogPosts } from "@/data/mockData";
import { useState } from "react";
import Link from "next/link";

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const post = mockBlogPosts.find((p) => p.id === params.id);

  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likes, setLikes] = useState(post?.likes || 0);

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Article not found</h1>
          <Button onClick={() => router.push("/home")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <Navbar />

      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Button
            onClick={() => router.push("/home")}
            variant="primary"
            size="sm"
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Feed
          </Button>
        </motion.div>

        {/* Cover Image */}
        {post.coverImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative h-96 rounded-2xl overflow-hidden mb-8"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
          </motion.div>
        )}

        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
            {post.category}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-bold text-white mb-6 leading-tight"
        >
          {post.title}
        </motion.h1>

        {/* Meta Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10"
        >
          <div className="flex items-center space-x-3">
            <Image
              src={post.author.avatar || ""}
              alt={post.author.name}
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <Link href="/profile">
                <p className="font-semibold text-white hover:text-purple-400 transition-colors">
                  {post.author.name}
                </p>
              </Link>
              <p className="text-sm text-gray-400">{post.author.bio}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-gray-400 text-sm">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min read</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{post.views.toLocaleString()} views</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center space-x-4 mb-8"
        >
          <Button
            onClick={handleLike}
            variant="secondary"
            className={`flex items-center space-x-2 ${
              isLiked ? "text-red-400 border-red-400" : ""
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            <span>{likes}</span>
          </Button>
          <Button
            onClick={() => setIsBookmarked(!isBookmarked)}
            variant="secondary"
            className={isBookmarked ? "text-yellow-400 border-yellow-400" : ""}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
          </Button>
          <Button onClick={handleShare} variant="secondary">
            <Share2 className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
            <article className="prose prose-invert prose-lg max-w-none">
              <div className="text-gray-100 leading-[1.8] whitespace-pre-line">
                {post.content.split('\n').map((line, index) => {
                  // Handle headings
                  if (line.startsWith('# ')) {
                    return <h1 key={index} className="text-4xl font-bold text-white mt-8 mb-6 first:mt-0">{line.substring(2)}</h1>;
                  }
                  if (line.startsWith('## ')) {
                    return <h2 key={index} className="text-3xl font-bold text-white mt-8 mb-4">{line.substring(3)}</h2>;
                  }
                  if (line.startsWith('### ')) {
                    return <h3 key={index} className="text-2xl font-semibold text-purple-300 mt-6 mb-3">{line.substring(4)}</h3>;
                  }
                  // Handle bold text
                  if (line.includes('**')) {
                    const parts = line.split('**');
                    return (
                      <p key={index} className="mb-4 text-lg">
                        {parts.map((part, i) =>
                          i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
                        )}
                      </p>
                    );
                  }
                  // Handle list items
                  if (line.trim().startsWith('- ')) {
                    return <li key={index} className="mb-2 ml-6 text-lg list-disc text-gray-200">{line.trim().substring(2)}</li>;
                  }
                  // Handle code blocks
                  if (line.startsWith('```')) {
                    return null; // Handle in a more sophisticated way if needed
                  }
                  // Regular paragraphs
                  if (line.trim()) {
                    return <p key={index} className="mb-4 text-lg">{line}</p>;
                  }
                  return <br key={index} />;
                })}
              </div>
            </article>
          </div>
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12 pb-8 border-b border-white/10"
        >
          <h3 className="text-white font-semibold mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-sm transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Author Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-white font-semibold mb-4">About the Author</h3>
          <div className="flex items-start space-x-4">
            <Image
              src={post.author.avatar || ""}
              alt={post.author.name}
              width={64}
              height={64}
              className="rounded-full"
            />
            <div className="flex-1">
              <Link href="/profile">
                <h4 className="text-white font-semibold mb-1 hover:text-purple-400 transition-colors">
                  {post.author.name}
                </h4>
              </Link>
              <p className="text-gray-400 text-sm mb-3">{post.author.bio}</p>
              <Link href="/profile">
                <Button size="sm" variant="outline">
                  View Profile
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
