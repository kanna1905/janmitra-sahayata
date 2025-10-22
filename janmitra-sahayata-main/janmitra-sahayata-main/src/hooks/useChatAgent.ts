import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { generateEmpatheticReply } from "@/lib/gemini";
import { isSpeechSupported, startListening, stopListening, speak } from "@/lib/voice";
import { lookupFaq } from "@/lib/faq";
import { getTemplatesByCategory, searchTemplates, getTemplateById } from "@/lib/legal-templates";
import { searchTerms, getTermInLanguage, getTermsByCategory } from "@/lib/multilingual-legal-terms";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

type ConversationStage =
  | "greeting"
  | "respond_only"
  | "ask_category"
  | "ask_urgency"
  | "offer_actions";

interface IncidentContext {
  category?:
    | "harassment"
    | "violence"
    | "corruption"
    | "consumer_rights"
    | "property_dispute"
    | "cyber_crime"
    | "labor_rights"
    | "child_protection"
    | "environmental"
    | "motor_vehicle"
    | "legal_assistance"
    | "human_rights"
    | "municipal_services"
    | "government_services"
    | "welfare_schemes"
    | "transparency_rights"
    | "other";
  description?: string;
  location?: string;
  time?: string;
  urgency?: "immediate" | "soon" | "info" | "planning";
}

// Define a minimal interface for SpeechRecognition to satisfy TypeScript
// if the global DOM types are not available.
interface SpeechRecognition {
  stop: () => void;
}

const mapLangToBCP47 = (label: string): string => {
  if (label.startsWith("English")) return "en-IN";
  if (label.includes("Hindi")) return "hi-IN";
  if (label.includes("Bengali")) return "bn-IN";
  if (label.includes("Telugu")) return "te-IN";
  if (label.includes("Marathi")) return "mr-IN";
  if (label.includes("Tamil")) return "ta-IN";
  if (label.includes("Gujarati")) return "gu-IN";
  if (label.includes("Kannada")) return "kn-IN";
  if (label.includes("Malayalam")) return "ml-IN";
  if (label.includes("Punjabi")) return "pa-IN";
  if (label.includes("Odia")) return "or-IN";
  if (label.includes("Assamese")) return "as-IN";
  return "en-IN";
};

export function useChatAgent() {
  const { toast } = useToast();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Namaste! 🙏 I'm Janmitra, your comprehensive civic assistant and legal advisor. I can help you with:\n\n⚖️ **Legal Guidance**: Rights, laws, procedures, and legal remedies\n🏛️ **Civic Services**: Government schemes, documentation, and public services\n🛡️ **Rights Protection**: Constitutional rights, consumer rights, and safety\n📋 **Process Assistance**: Step-by-step guidance for legal and civic procedures\n🚨 **Emergency Support**: Immediate help for urgent legal and safety issues\n\nHow can I assist you today? Please describe your legal or civic concern, and I'll provide detailed guidance with relevant laws, procedures, and contacts.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recognizer, setRecognizer] = useState<SpeechRecognition | null>(null);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [isLoading, setIsLoading] = useState(false);

  const [stage, setStage] = useState<ConversationStage>("greeting");
  const [incident, setIncident] = useState<IncidentContext>({});
  const [hasShownSafety, setHasShownSafety] = useState(false);

  const pushAssistant = (content: string) => {
    const aiMessage: Message = {
      id: (Date.now() + Math.random()).toString(),
      role: "assistant",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, aiMessage]);
  };

  const normalize = (text: string) => text.toLowerCase();
  const detectCategory = (text: string): IncidentContext["category"] | undefined => {
    const t = normalize(text);
    // Legal categories
    if (/harass|stalk|molest|eve[- ]tease|sexual|domestic.*violence|dowry/.test(t)) return "harassment";
    if (/violence|assault|attack|beaten|threat|murder|rape/.test(t)) return "violence";
    if (/bribe|corrupt|fraud|scam|embezzl|black[- ]money|vigilance/.test(t)) return "corruption";
    if (/consumer|rights|defective|product|service.*complaint/.test(t)) return "consumer_rights";
    if (/property|land|dispute|encroachment|eviction/.test(t)) return "property_dispute";
    if (/cyber|online|fraud|stalking|digital/.test(t)) return "cyber_crime";
    if (/labor|employment|wages|termination|workplace/.test(t)) return "labor_rights";
    if (/child|abuse|protection|pocso|minor/.test(t)) return "child_protection";
    if (/environment|pollution|green|climate/.test(t)) return "environmental";
    if (/motor|vehicle|accident|traffic|driving/.test(t)) return "motor_vehicle";
    if (/legal.*aid|advocate|court|judge/.test(t)) return "legal_assistance";
    if (/human.*rights|discrimination|equality/.test(t)) return "human_rights";
    
    // Civic service categories
    if (/water|electric|pothole|garbage|sewage|municipal/.test(t)) return "municipal_services";
    if (/ration|passport|aadhaar|pan|voter|document/.test(t)) return "government_services";
    if (/pension|scholarship|housing|health|education/.test(t)) return "welfare_schemes";
    if (/rti|transparency|information/.test(t)) return "transparency_rights";
    
    return undefined;
  };
  const detectUrgency = (text: string): IncidentContext["urgency"] | undefined => {
    const t = normalize(text);
    // Emergency indicators
    if (/now|immediate|urgent|danger|help|emergency|life.*threat|serious|critical/.test(t)) return "immediate";
    if (/soon|asap|tomorrow|this week|quickly|fast/.test(t)) return "soon";
    if (/just info|information|know more|learn|understand|explain/.test(t)) return "info";
    if (/planning|future|later|when.*need/.test(t)) return "planning";
    return undefined;
  };

  const nextQuestionFor = () => ""; // no questions in respond-only mode

  const computeNextStage = (ctx: IncidentContext): ConversationStage => {
    if (!ctx.category) return "ask_category";
    if (!ctx.urgency) return "ask_urgency";
    return "respond_only";
  };

  const buildNextStepsText = (ctx: IncidentContext) => {
    const items: string[] = [];
    
    // Emergency protocols
    if (ctx.urgency === "immediate") {
      items.push("🚨 If you're in immediate danger, call Emergency 112 now");
      items.push("📞 Keep emergency helplines saved: Women 181, Child 1098, Legal Aid 1800-345-0050");
    }
    
    // Legal category specific guidance
    if (ctx.category === "harassment" || ctx.category === "violence") {
      items.push("📸 Preserve evidence (messages, photos, medical reports, witness statements)");
      items.push("🏛️ File FIR at nearest police station (no time limit for serious offences)");
      items.push("👩‍⚖️ Contact Women's Commission: 7827170170 or approach Protection Officer");
      items.push("🏥 Seek medical attention if needed and get medical certificate");
    }
    
    if (ctx.category === "corruption") {
      items.push("📝 Document details (who asked, amount, date/time, location)");
      items.push("📱 Report to Anti-Corruption Bureau (ACB) or Central Vigilance Commission (CVC)");
      items.push("🔒 Preserve evidence (recordings, messages, documents)");
      items.push("🛡️ Whistleblower protection available under law");
    }
    
    if (ctx.category === "consumer_rights") {
      items.push("📋 File complaint at consumerforum.nic.in or call 1800-11-4000");
      items.push("📄 Keep purchase receipts, warranty cards, and correspondence");
      items.push("⚖️ District Consumer Forum handles claims up to ₹1 crore");
      items.push("📞 Consumer helpline: 1800-11-4000");
    }
    
    if (ctx.category === "property_dispute") {
      items.push("📄 Gather property documents (deed, registration, tax receipts)");
      items.push("🏛️ Approach civil court for property disputes");
      items.push("📋 Check land records at state's land records website");
      items.push("👨‍💼 Consult property lawyer for complex cases");
    }
    
    if (ctx.category === "cyber_crime") {
      items.push("💻 Report at cybercrime.gov.in or call 1930");
      items.push("📱 Preserve evidence (screenshots, messages, call logs)");
      items.push("🏛️ Contact local cyber cell or police station");
      items.push("🔒 Change passwords and secure accounts immediately");
    }
    
    if (ctx.category === "labor_rights") {
      items.push("📋 Document workplace issues (emails, notices, witness statements)");
      items.push("🏛️ Approach Labor Court for unfair termination");
      items.push("📞 Contact Labor Commissioner's office");
      items.push("⚖️ EPF/ESI complaints through respective authorities");
    }
    
    if (ctx.category === "child_protection") {
      items.push("🚨 Report to Child Helpline 1098 immediately");
      items.push("🏛️ Contact Child Welfare Committee");
      items.push("👮‍♂️ File FIR at police station (POCSO Act 2012)");
      items.push("🏥 Seek medical examination and counseling");
    }
    
    if (ctx.category === "environmental") {
      items.push("📞 Report to State Pollution Control Board");
      items.push("📱 Use environmental complaint apps");
      items.push("📄 Document pollution with photos/videos");
      items.push("🏛️ Approach National Green Tribunal for serious violations");
    }
    
    if (ctx.category === "motor_vehicle") {
      items.push("🚨 For accidents: Call 112, file FIR within 24 hours");
      items.push("📋 Insurance claims through Motor Accident Claims Tribunal");
      items.push("📄 Keep driving license, registration, insurance documents");
      items.push("🏥 Seek medical attention and get medical certificate");
    }
    
    if (ctx.category === "legal_assistance") {
      items.push("📞 Contact National Legal Services Authority: 1800-345-0050");
      items.push("🏛️ Visit District Legal Services Authority");
      items.push("👨‍💼 Legal Aid Clinics available in courts");
      items.push("📋 Prepare case documents and evidence");
    }
    
    if (ctx.category === "human_rights") {
      items.push("📞 National Human Rights Commission: 1800-180-5522");
      items.push("📄 File complaint at nhrc.nic.in");
      items.push("🏛️ State Human Rights Commissions also available");
      items.push("📋 Document rights violations with evidence");
    }
    
    // Civic service specific guidance
    if (ctx.category === "municipal_services") {
      items.push("📱 Use municipal apps (Swachhata for waste, FixMyStreet for roads)");
      items.push("📞 Contact municipal helpline with complaint number");
      items.push("📸 Take photos as evidence");
      items.push("⏰ Follow up if not resolved within SLA");
    }
    
    if (ctx.category === "government_services") {
      items.push("💻 Apply online through official portals");
      items.push("📄 Keep required documents ready");
      items.push("📞 Contact helpline for assistance");
      items.push("📋 Track application status online");
    }
    
    if (ctx.category === "welfare_schemes") {
      items.push("💻 Check eligibility at official scheme websites");
      items.push("📄 Apply online with required documents");
      items.push("🏛️ Visit local social welfare office");
      items.push("📞 Contact scheme helplines");
    }
    
    if (ctx.category === "transparency_rights") {
      items.push("📄 Apply RTI online at rtionline.gov.in");
      items.push("💰 Fee: ₹10 for application, ₹2 per page");
      items.push("⏰ Response within 30 days (48 hours for life/liberty)");
      items.push("🏛️ Appeal to higher authority if denied");
    }
    
    // General guidance
    items.push("📚 Learn more about your rights and legal procedures");
    items.push("📋 Access relevant government schemes and benefits");
    items.push("👥 Connect with support groups and legal aid");
    
    return `**Recommended Next Steps:**\n\n${items.map(item => `• ${item}`).join('\n')}`;
  };

  const processUserInput = async (text: string) => {
    const updates: Partial<IncidentContext> = {};
    const cat = detectCategory(text);
    if (cat && !incident.category) updates.category = cat;
    const urg = detectUrgency(text);
    if (urg && !incident.urgency) updates.urgency = urg;
    if (!incident.location && /(at|near|in)\s+([\w\-\s]+)\b/.test(text)) {
      const m = text.match(/(at|near|in)\s+([\w\-\s]+)\b/i);
      if (m && m[2]) updates.location = m[2].trim();
    }
    if (!incident.time && /(today|yesterday|morning|evening|night|\b\d{1,2}\s\w+\b)/i.test(text)) {
      updates.time = text.match(/(today|yesterday|morning|evening|night|\b\d{1,2}\s\w+\b)/i)?.[0];
    }
    if (!incident.description && text.trim().split(/\s+/).length >= 6) {
      updates.description = text.trim();
    }

    const newCtx = { ...incident, ...updates };
    setIncident(newCtx);

    // Check if user is asking for legal document templates
    if (text.toLowerCase().includes('template') || text.toLowerCase().includes('form') || text.toLowerCase().includes('format')) {
      const templates = searchTemplates(text);
      if (templates.length > 0) {
        const templateInfo = templates.map(t => `📋 **${t.title}**\n${t.description}\n\n**Required Documents:**\n${t.requiredDocuments.map(doc => `• ${doc}`).join('\n')}\n\n**Filing Instructions:**\n${t.filingInstructions.map(inst => `• ${inst}`).join('\n')}\n\n**Relevant Laws:**\n${t.relevantLaws.map(law => `• ${law}`).join('\n')}\n\n**Helplines:**\n${t.helplines.map(help => `• ${help}`).join('\n')}\n\n---\n`).join('\n');
        pushAssistant(`I found these legal document templates that might help you:\n\n${templateInfo}\n\nWould you like me to provide the complete template for any of these?`);
      }
    }
    
    // Check if user is requesting a specific template
    const templateRequest = text.match(/(?:show|give|provide|send)\s+(?:me\s+)?(?:the\s+)?(?:complete\s+)?(?:template|form|format)\s+(?:for\s+)?(.+)/i);
    if (templateRequest) {
      const searchTerm = templateRequest[1].trim();
      const templates = searchTemplates(searchTerm);
      if (templates.length > 0) {
        const template = templates[0]; // Take the first match
        pushAssistant(`Here's the complete **${template.title}**:\n\n\`\`\`\n${template.template}\n\`\`\`\n\n**Required Documents:**\n${template.requiredDocuments.map(doc => `• ${doc}`).join('\n')}\n\n**Filing Instructions:**\n${template.filingInstructions.map(inst => `• ${inst}`).join('\n')}\n\n**Relevant Laws:**\n${template.relevantLaws.map(law => `• ${law}`).join('\n')}\n\n**Helplines:**\n${template.helplines.map(help => `• ${help}`).join('\n')}`);
      }
    }
    
    // Check if user is asking for legal terms in different languages
    const termRequest = text.match(/(?:what|meaning|explain|translate)\s+(?:is|does|means)\s+(.+?)(?:\s+(?:in|का|का मतलब|meaning|अर्थ))/i);
    if (termRequest) {
      const searchTerm = termRequest[1].trim();
      const terms = searchTerms(searchTerm, selectedLanguage);
      if (terms.length > 0) {
        const term = terms[0];
        const translations = [
          `🇮🇳 **English**: ${term.english}`,
          `🇮🇳 **हिंदी**: ${term.hindi}`,
          `🇮🇳 **বাংলা**: ${term.bengali}`,
          `🇮🇳 **తెలుగు**: ${term.telugu}`,
          `🇮🇳 **मराठी**: ${term.marathi}`,
          `🇮🇳 **தமிழ்**: ${term.tamil}`,
          `🇮🇳 **ગુજરાતી**: ${term.gujarati}`,
          `🇮🇳 **ಕನ್ನಡ**: ${term.kannada}`,
          `🇮🇳 **മലയാളം**: ${term.malayalam}`,
          `🇮🇳 **ਪੰਜਾਬੀ**: ${term.punjabi}`,
          `🇮🇳 **ଓଡ଼ିଆ**: ${term.odia}`,
          `🇮🇳 **অসমীয়া**: ${term.assamese}`
        ].join('\n');
        
        pushAssistant(`**${term.english}** - ${term.description}\n\n**Translations:**\n${translations}\n\n**Category:** ${term.category}`);
      }
    }
    
    const next = computeNextStage(newCtx);
    setStage(next);
    if (newCtx.urgency === "immediate" && !hasShownSafety) {
      pushAssistant("Your safety matters most. If you're in immediate danger, move to a safe place and call 112. If possible, stay with someone you trust.");
      setHasShownSafety(true);
    }
  };

  const handleSend = async (currentInput?: string): Promise<void> => {
    const value = typeof currentInput === "string" ? currentInput : input;
    if (!value.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: value,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setIsLoading(true);

    try {
      // Call backend API instead of direct Gemini
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chat/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId: 'default', // Use a default conversation ID for now
          content: value,
          language: selectedLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server');
      }

      const data = await response.json();
      const reply = data.aiMessage.content;

      pushAssistant(reply);
      if (ttsEnabled) speak(reply, { lang: mapLangToBCP47(selectedLanguage) });

      // Process user input for context (FAQ, templates, etc.)
      await processUserInput(userMessage.content);

    } catch (error) {
      console.error("Failed to get a response from the chat agent:", error);
      pushAssistant("I'm sorry, I encountered an error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceToggle = () => {
    if (!isSpeechSupported()) {
      toast({ title: "Voice not supported", description: "Your browser doesn't support speech recognition." });
      return;
    }
    if (isRecording) {
      stopListening(recognizer);
      setRecognizer(null);
      setIsRecording(false);
      toast({ title: "Recording stopped", description: "Processing your voice input..." });
      return;
    }
    const rec = startListening((text, isFinal) => {
      setInput(text);
      if (isFinal && text.trim()) {
        const finalText = text;
        setTimeout(() => {
          setInput(finalText);
          handleSend(finalText);
        }, 50);
      }
    }, { lang: mapLangToBCP47(selectedLanguage) });
    setRecognizer(rec);
    setIsRecording(true);
    toast({ title: "Recording started", description: "Speak now..." });
  };

  const quickRepliesForStage = (): string[] => {
    switch (stage) {
      case "ask_category":
        return ["Harassment", "Violence", "Corruption", "Service", "Other"];
      case "ask_urgency":
        return ["Immediate", "Soon", "Just information"];
      case "offer_actions":
        return ["Report anonymously", "Show relevant schemes", "Explain my legal options"];
      default:
        return [
          "I want to report an incident",
          "I need legal help",
          "Show schemes I can apply for",
        ];
    }
  };

  const handleQuickReply = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    await processUserInput(text);

    try {
      const turns = newMessages.slice(-10).map((m) => ({ role: m.role, content: m.content }));
      const reply = await generateEmpatheticReply(turns, incident, { language: selectedLanguage });
      pushAssistant(reply);
      if (ttsEnabled) speak(reply, { lang: mapLangToBCP47(selectedLanguage) });
    } catch (error) {
      console.error("Failed to get a response from the chat agent:", error);
      pushAssistant("I'm sorry, I encountered an error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // state
    messages,
    input,
    isAnonymous,
    isRecording,
    ttsEnabled,
    isLoading,
    selectedLanguage,
    stage,
    // setters
    setInput,
    setIsAnonymous,
    setTtsEnabled,
    setSelectedLanguage,
    // actions
    handleSend,
    handleVoiceToggle,
    quickRepliesForStage,
    handleQuickReply,
  };
}
