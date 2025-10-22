import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MessageSquare, Users, Plus, ThumbsUp, Flag, Search, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/AuthContext";

interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: Date;
  category: string;
  likes: number;
  replies: number;
  isAnonymous: boolean;
}

interface ForumReply {
  id: string;
  postId: string;
  content: string;
  author: string;
  timestamp: Date;
  isAnonymous: boolean;
}

const mockPosts: ForumPost[] = [
  {
    id: "1",
    title: "How to file RTI for village development funds?",
    content: "I want to know about the procedure to file RTI application for checking how village development funds are being utilized in my area.",
    author: "Anonymous User",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: "legal-help",
    likes: 12,
    replies: 5,
    isAnonymous: true
  },
  {
    id: "2",
    title: "Success story: Got justice through MGNREGA",
    content: "After 6 months of struggle, I finally got my pending wages through MGNREGA. Here's how I did it...",
    author: "Anonymous User",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    category: "success-stories",
    likes: 28,
    replies: 8,
    isAnonymous: true
  },
  {
    id: "3",
    title: "Need help with property dispute",
    content: "My neighbor has encroached on my land. What legal steps should I take?",
    author: "Anonymous User",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    category: "legal-help",
    likes: 7,
    replies: 3,
    isAnonymous: true
  }
];

const Community = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [replies, setReplies] = useState<ForumReply[]>([]);
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newReplyContent, setNewReplyContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const { user, token, isAuthenticated } = useAuth(); // Use AuthContext
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const { toast } = useToast();

  const categories = [
    "all",
    "legal-help",
    "rights-awareness",
    "government-schemes",
    "complaints",
    "success-stories",
    "general"
  ];

  const fallbackToMockData = (error?: any) => {
    if (error) {
      console.error("Failed to fetch posts:", error);
      toast({ title: "Error fetching posts", description: error.message || "Could not connect to the server. Displaying mock data.", variant: "destructive" });
    }
    setPosts(mockPosts);
  };

  // Fetch posts from backend API
  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoadingPosts(true); // Set loading true before fetch
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/community/posts`);
        if (response.ok) {
          const data = await response.json();
          const formattedPosts = data.posts.map((post: { _id: string; title: string; content: string; author: { name: string }; createdAt: string; category: string; likes: number; replies: number; isAnonymous: boolean }) => ({
            id: post._id,
            title: post.title,
            content: post.content,
            author: post.isAnonymous ? "Anonymous User" : post.author?.name || "User",
            timestamp: new Date(post.createdAt),
            category: post.category,
            likes: post.likes || 0,
            replies: post.replies || 0,
            isAnonymous: post.isAnonymous
          }));
          setPosts(formattedPosts);
          toast({ title: "Posts Loaded", description: "Community posts fetched successfully." });
        } else {
          fallbackToMockData();
        }
      } catch (error: any) {
        fallbackToMockData(error);
      } finally {
        setIsLoadingPosts(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreatePost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast({
        title: "Error",
        description: "Please fill in both title and content",
        variant: "destructive"
      });
      return;
    }

    if (!isAuthenticated && !isAnonymous) {
      toast({
        title: "Authentication Required",
        description: "Please log in or post anonymously.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/community/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Corrected header
          ...(token && { 'Authorization': `Bearer ${token}` }), // Add auth token if available
        },
        body: JSON.stringify({
          title: newPostTitle,
          content: newPostContent,
          category: selectedCategory === "all" ? "general" : selectedCategory,
          isAnonymous,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      const data = await response.json();
      const newPost: ForumPost = {
        id: data.post._id,
        title: data.post.title,
        content: data.post.content,
        author: data.post.isAnonymous ? "Anonymous User" : user?.name || "User", // Use logged-in user's name
        timestamp: new Date(data.post.createdAt),
        category: data.post.category,
        likes: data.post.likes || 0,
        replies: data.post.replies || 0,
        isAnonymous: data.post.isAnonymous
      };

      setPosts([newPost, ...posts]);
      setNewPostTitle("");
      setNewPostContent("");
      toast({
        title: "Post Created",
        description: "Your post has been published successfully"
      });
    } catch (error) {
      console.error("Failed to create post:", error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateReply = async () => {
    if (!newReplyContent.trim() || !selectedPost) {
      toast({ title: "Error", description: "Reply content cannot be empty.", variant: "destructive" });
      return;
    }
    if (!isAuthenticated && !isAnonymous) {
      toast({ title: "Authentication Required", description: "Please log in or post anonymously to reply.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/community/posts/${selectedPost.id}/replies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Corrected header
          ...(token && { 'Authorization': `Bearer ${token}` }), // Add auth token if available
        },
        body: JSON.stringify({
          content: newReplyContent,
          isAnonymous,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create reply');
      }

      const data = await response.json();
      const newReply: ForumReply = {
        id: data.reply._id,
        postId: selectedPost.id,
        content: data.reply.content,
        author: data.reply.isAnonymous ? "Anonymous User" : user?.name || "User", // Use logged-in user's name
        timestamp: new Date(data.reply.createdAt),
        isAnonymous: data.reply.isAnonymous
      };

      setReplies([...replies, newReply]);
      setNewReplyContent("");

      // Update post reply count
      setPosts(posts.map(post =>
        post.id === selectedPost.id
          ? { ...post, replies: post.replies + 1 }
          : post
      ));

      toast({
        title: "Reply Added",
        description: "Your reply has been posted"
      });
    } catch (error) {
      console.error("Failed to create reply:", error);
      toast({
        title: "Error",
        description: "Failed to add reply. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLikePost = async (postId: string) => {
    if (!isAuthenticated) {
      toast({ title: "Login Required", description: "Please log in to like posts.", variant: "destructive" });
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/community/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to like post');
      }

      // Optimistically update UI, then confirm with backend if needed
      setPosts(posts.map(post => post.id === postId ? { ...post, likes: post.likes + 1 } : post));
    } catch (error) {
      toast({ title: "Error", description: "Failed to like post. Please try again.", variant: "destructive" });
    }
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  const postReplies = replies.filter(reply => reply.postId === selectedPost?.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Community Forum</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Filters */}
            <Card className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-border rounded-lg bg-background"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat.replace("-", " ").toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </Card>

            {isLoadingPosts && (
              <div className="flex justify-center items-center p-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {/* Create Post */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Create New Post
              </h3>
              <div className="space-y-4">
                <Input
                  placeholder="Post title..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                />
                <Textarea
                  placeholder="Share your experience, ask for help, or discuss legal matters..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={4}
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="anonymous-post"
                      checked={isAnonymous}
                      onCheckedChange={(checked: boolean) => setIsAnonymous(checked)}
                      disabled={isLoading}
                    />
                    <label htmlFor="anonymous-post" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Post anonymously</label>
                  </div>
                  <Button onClick={handleCreatePost}>
                    Post
                  </Button>
                </div>
              </div>
            </Card>

            {/* Posts List */}
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="p-6 hover:shadow-strong transition-smooth cursor-pointer">
                  <div onClick={() => setSelectedPost(post)}>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-foreground hover:text-primary">
                        {post.title}
                      </h3>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {post.category.replace("-", " ")}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-3 line-clamp-3">
                      {post.content}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>{post.author}</span>
                        <span>{formatTimeAgo(post.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLikePost(post.id); // Use the new authenticated like handler
                          }}
                          className="flex items-center gap-1 hover:text-primary"
                        >
                          <ThumbsUp className="w-4 h-4" />
                          {post.likes}
                        </button>
                        <div className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {post.replies}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Details */}
            {selectedPost && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Post Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">{selectedPost.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">
                      {selectedPost.content}
                    </p>
                  </div>

                  {/* Replies */}
                  <div className="space-y-3">
                    <h5 className="font-medium">Replies ({postReplies.length})</h5>
                    {postReplies.map((reply) => (
                      <div key={reply.id} className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-sm">{reply.content}</p>
                        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                          <span>{reply.author}</span>
                          <span>{formatTimeAgo(reply.timestamp)}</span>
                        </div>
                      </div>
                    ))}

                    {/* Add Reply */}
                    <div className="space-y-2">
                      <Textarea
                        placeholder="Write a reply..."
                        value={newReplyContent}
                        onChange={(e) => setNewReplyContent(e.target.value)}
                        rows={3}
                      />
                      <Button
                        onClick={handleCreateReply}
                        size="sm" className="w-full"
                        disabled={isLoading}>
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Community Guidelines */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Community Guidelines</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Respect others' privacy and anonymity</li>
                <li>• Share experiences constructively</li>
                <li>• Report harassment or abuse</li>
                <li>• Seek legal advice from professionals</li>
                <li>• Help fellow community members</li>
              </ul>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link to="/report">
                    <Flag className="w-4 h-4 mr-2" />
                    Report Issue
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link to="/chat">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Ask AI Assistant
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
