import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Mic,
  Send,
  Shield,
  ShieldOff,
  MessageSquare,
  FileText,
  Landmark,
  BookOpen,
  Users,
  Phone,
  Loader2,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useChatAgent, type Message } from "@/hooks/useChatAgent";
import { motion, AnimatePresence } from "framer-motion";

const Chat = () => {
  const {
    messages,
    input,
    isAnonymous,
    isRecording,
    isLoading,
    ttsEnabled,
    selectedLanguage,
    setInput,
    setIsAnonymous,
    setTtsEnabled,
    setSelectedLanguage,
    handleSend,
    handleVoiceToggle,
    quickRepliesForStage,
    handleQuickReply,
  } = useChatAgent();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const languages = [
    "English", "हिंदी (Hindi)", "বাংলা (Bengali)", "తెలుగు (Telugu)",
    "मराठी (Marathi)", "தமிழ் (Tamil)", "ગુજરાતી (Gujarati)", "ಕನ್ನಡ (Kannada)",
    "മലയാളം (Malayalam)", "ਪੰਜਾਬੀ (Punjabi)", "ଓଡ଼ିଆ (Odia)", "অসমীয়া (Assamese)"
  ];

  const quickActions = [
    { icon: <FileText className="w-5 h-5" />, label: "Report Issue", link: "/report" },
    { icon: <Landmark className="w-5 h-5" />, label: "View Schemes", link: "/schemes" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Legal Help", link: "/learn" },
    { icon: <Users className="w-5 h-5" />, label: "Community", link: "/community" },
  ];

  const currentQuickReplies = quickRepliesForStage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-teal-50 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900 flex flex-col"
    >
      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <h1 className="text-xl font-semibold">Janmitra AI Assistant</h1>
              </div>
            </div>

            <Button
              variant={isAnonymous ? "default" : "outline"}
              size="sm"
              onClick={() => setIsAnonymous(!isAnonymous)}
              className="gap-2"
            >
              {isAnonymous ? (
                <>
                  <Shield className="w-4 h-4" /> Anonymous
                </>
              ) : (
                <>
                  <ShieldOff className="w-4 h-4" /> Identified
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
        {/* Language Selection */}
        <div className="mb-6">
          <label className="text-sm font-medium mb-2 block">Select Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full p-2 border rounded-md bg-background"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        {/* Voice Controls */}
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-center">
          <Button
            variant={isRecording ? "destructive" : "outline"}
            onClick={handleVoiceToggle}
            className="gap-2"
            disabled={!navigator.mediaDevices?.getUserMedia}
          >
            <Mic className="w-4 h-4" />
            {isRecording ? "Stop Recording" : "Start Voice Input"}
          </Button>

          <Button
            variant={ttsEnabled ? "default" : "outline"}
            onClick={() => setTtsEnabled(!ttsEnabled)}
            className="gap-2"
          >
            <Phone className="w-4 h-4" />
            {ttsEnabled ? "Voice On" : "Voice Off"}
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-sm font-medium mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={action.link}
                  className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent hover:shadow-md transition-all duration-300"
                >
                  {action.icon}
                  <span className="text-sm font-medium">{action.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <Card className="flex-1 p-4 sm:p-6 mb-6 min-h-[400px] max-h-[600px] overflow-y-auto shadow-inner bg-white/50 dark:bg-gray-900/50">
          <div className="space-y-4">
            <AnimatePresence>
              {messages
                .filter(Boolean)
                .map((message: Message) => (
                  <motion.div
                    key={message.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`flex gap-3 items-end ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shadow-sm">
                        <MessageSquare className="w-4 h-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-muted text-foreground rounded-bl-none"
                      }`}
                    >
                      <div className="whitespace-pre-wrap text-sm">
                        {message.content}
                      </div>
                      <div className="text-xs opacity-70 mt-1 text-right">
                        {message.timestamp
                          ? message.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : ""}
                      </div>
                    </div>
                    {message.role === "user" && (
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shadow-sm">
                        <User className="w-4 h-4 text-accent" />
                      </div>
                    )}
                  </motion.div>
                ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Quick Replies */}
        {currentQuickReplies?.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2 justify-end">
              {currentQuickReplies.map((reply) => (
                <motion.div
                  key={reply}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickReply(reply)}
                    disabled={isLoading}
                    className="bg-white/80"
                  >
                    {reply}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
            placeholder="Ask about your rights, report an issue, or get legal help..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Chat;
