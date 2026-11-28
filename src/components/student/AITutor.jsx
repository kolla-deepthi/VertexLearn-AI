
import React, { useState } from "react";
import {
  Bot,
  Send,
  Sparkles,
  BookOpen,
  Brain,
  GraduationCap,
  FileText,
  Lightbulb,
  RotateCcw,
  User,
  Copy,
  Check,
  ChevronDown,
} from "lucide-react";
import "./AITutor.css";

const suggestions = [
  "Explain React hooks with examples",
  "What is the difference between HTML and CSS?",
  "Create a study plan for JavaScript",
  "Give me a quick quiz on frontend development",
];

const initialMessages = [
  {
    role: "assistant",
    text: "Hello! I'm your VertexLearn AI Tutor. 👋\n\nI can help you understand difficult concepts, summarize lessons, create study plans, and prepare for quizzes.\n\nWhat would you like to learn today?",
  },
];

const sampleResponses = [
  {
    keywords: ["react", "hooks", "usestate", "useeffect"],
    response:
      "React Hooks are special functions that let functional components use React features.\n\n**Important React Hooks:**\n\n1. **useState:** Manages component state.\n2. **useEffect:** Handles side effects such as API calls.\n3. **useContext:** Shares data between components.\n4. **useRef:** References DOM elements or stores values.\n\n**Example:**\n\n`const [count, setCount] = useState(0);`\n\nThis creates a state variable called count and a function to update it.\n\nRemember: Hooks should be called at the top level of React components.",
  },
  {
    keywords: ["html", "css"],
    response:
      "**HTML and CSS are fundamental frontend technologies.**\n\n- **HTML:** Defines the structure of a webpage.\n- **CSS:** Controls the appearance, colors, spacing, and layout.\n\nThink of HTML as the skeleton of a house and CSS as its design and decoration.\n\nThey work together to create attractive web pages.",
  },
  {
    keywords: ["javascript", "js"],
    response:
      "**JavaScript** is a programming language used to make websites interactive.\n\nSome important concepts are:\n\n1. Variables: Store information.\n2. Functions: Reusable blocks of code.\n3. Arrays: Store collections of values.\n4. Objects: Store related information.\n5. DOM: Allows JavaScript to interact with webpage elements.\n\nStart by learning variables, conditions, loops, and functions.",
  },
  {
    keywords: ["study plan", "schedule"],
    response:
      "**Your 7-Day Frontend Development Study Plan**\n\n- Day 1: HTML fundamentals\n- Day 2: CSS selectors and styling\n- Day 3: Flexbox and Grid\n- Day 4: JavaScript basics\n- Day 5: Functions, arrays and objects\n- Day 6: React components and props\n- Day 7: React hooks and a mini project\n\nTry studying for 1–2 hours daily and practice each topic.",
  },
  {
    keywords: ["quiz", "questions"],
    response:
      "**Quick Frontend Knowledge Check**\n\n1. What does HTML stand for?\n2. Which language adds interactivity to websites?\n3. Which React Hook manages state?\n4. What does CSS control?\n5. What is a React component?\n\nTry answering these questions without looking at your notes!",
  },
  {
    keywords: ["summary", "summarize", "revision"],
    response:
      "**Frontend Development – Quick Summary**\n\n- HTML defines webpage structure.\n- CSS controls webpage presentation.\n- JavaScript adds interactivity.\n- React builds reusable UI components.\n- Props pass information between components.\n- State stores changing component data.\n- Hooks provide React features to functional components.\n\nRevise these concepts regularly and practice with small projects.",
  },
];

function AITutor() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [activeTool, setActiveTool] = useState("Chat");
  const [copiedIndex, setCopiedIndex] = useState(null);

  const getResponse = (message) => {
    const text = message.toLowerCase();

    const match = sampleResponses.find((item) =>
      item.keywords.some((keyword) => text.includes(keyword))
    );

    let response = match
      ? match.response
      : "That's a great question! I can help you learn frontend development.\n\nTry asking me about HTML, CSS, JavaScript, React Hooks, or request a study plan, quiz, or lesson summary.\n\nThis is a frontend demonstration. Connect an AI backend to generate dynamic, course-specific answers.";

    if (level === "Beginner") {
      response += "\n\n💡 **Beginner tip:** Focus on understanding the basics before moving to advanced concepts.";
    } else if (level === "Intermediate") {
      response += "\n\n🎯 **Intermediate tip:** Try implementing this concept in a small practical project.";
    } else {
      response += "\n\n🚀 **Advanced tip:** Explore performance, architecture, and real-world implementation details.";
    }

    return response;
  };

  const sendMessage = (text = input) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage = { role: "user", text: trimmed };
    const assistantMessage = {
      role: "assistant",
      text: getResponse(trimmed),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);
    setInput("");
    setActiveTool("Chat");
  };

  const handleTool = (tool) => {
    setActiveTool(tool);

    const prompts = {
      Summary: "Give me a summary of frontend development.",
      "Study Plan": "Create a study plan for frontend development.",
      Quiz: "Give me a quick quiz on frontend development.",
      Flashcards: "Create flashcards for React and JavaScript revision.",
    };

    if (tool === "Flashcards") {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "**Frontend Revision Flashcards**\n\n**Card 1 – What is HTML?**\nAnswer: A markup language used to structure webpages.\n\n**Card 2 – What is CSS?**\nAnswer: A stylesheet language used to style webpages.\n\n**Card 3 – What is React?**\nAnswer: A JavaScript library for building user interfaces.\n\n**Card 4 – What is useState?**\nAnswer: A React Hook used to manage component state.",
        },
      ]);
      return;
    }

    sendMessage(prompts[tool]);
  };

  const resetChat = () => {
    setMessages(initialMessages);
    setInput("");
    setActiveTool("Chat");
  };

  const copyMessage = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      setCopiedIndex(null);
    }
  };

  return (
    <div className="ai-tutor-page">
      <div className="ai-tutor-header">
        <div>
          <span className="ai-tutor-eyebrow">
            <Sparkles size={14} /> YOUR PERSONAL LEARNING ASSISTANT
          </span>
          <h2>AI Tutor</h2>
          <p>Learn smarter with your personal AI-powered study companion.</p>
        </div>

        <button className="ai-reset-btn" onClick={resetChat}>
          <RotateCcw size={16} />
          New Chat
        </button>
      </div>

      <div className="ai-tutor-workspace">
        <aside className="ai-tutor-sidebar">
          <h3>Learning Tools</h3>

          {[
            { name: "Chat", icon: Bot },
            { name: "Summary", icon: FileText },
            { name: "Study Plan", icon: BookOpen },
            { name: "Quiz", icon: Brain },
            { name: "Flashcards", icon: GraduationCap },
          ].map((tool) => {
            const Icon = tool.icon;

            return (
              <button
                key={tool.name}
                className={`ai-tool-btn ${
                  activeTool === tool.name ? "active" : ""
                }`}
                onClick={() => {
                  if (tool.name === "Chat") {
                    setActiveTool("Chat");
                  } else {
                    handleTool(tool.name);
                  }
                }}
              >
                <Icon size={18} />
                {tool.name}
              </button>
            );
          })}

          <div className="ai-level-box">
            <label htmlFor="ai-level">Learning Level</label>
            <div className="ai-select-wrap">
              <select
                id="ai-level"
                value={level}
                onChange={(event) => setLevel(event.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <ChevronDown size={15} />
            </div>
            <p>Answers include tips for your selected level.</p>
          </div>

          <div className="ai-sidebar-tip">
            <Lightbulb size={20} />
            <strong>Learning tip</strong>
            <p>Ask follow-up questions whenever you need more clarity.</p>
          </div>
        </aside>

        <main className="ai-chat-panel">
          <div className="ai-chat-topbar">
            <div className="ai-chat-profile">
              <div className="ai-avatar">
                <Bot size={22} />
              </div>
              <div>
                <strong>VertexLearn AI</strong>
                <span><i /> Learning assistant</span>
              </div>
            </div>
            <span className="ai-demo-label">Demo Mode</span>
          </div>

          <div className="ai-messages">
            {messages.map((message, index) => (
              <div
                className={`ai-message-row ${
                  message.role === "user" ? "user-message-row" : ""
                }`}
                key={index}
              >
                <div className={`ai-message-avatar ${message.role}`}>
                  {message.role === "assistant" ? (
                    <Bot size={17} />
                  ) : (
                    <User size={17} />
                  )}
                </div>

                <div className={`ai-message ${message.role}`}>
                  <div className="ai-message-text">
                    {message.text.split("\n").map((line, lineIndex) => (
                      <p key={lineIndex}>
                        {line.split(/(\*\*.*?\*\*|`.*?`)/g).map((part, partIndex) => {
                          if (part.startsWith("**") && part.endsWith("**")) {
                            return (
                              <strong key={partIndex}>
                                {part.slice(2, -2)}
                              </strong>
                            );
                          }

                          if (part.startsWith("`") && part.endsWith("`")) {
                            return (
                              <code key={partIndex}>
                                {part.slice(1, -1)}
                              </code>
                            );
                          }

                          return <React.Fragment key={partIndex}>{part}</React.Fragment>;
                        })}
                      </p>
                    ))}
                  </div>

                  {message.role === "assistant" && (
                    <button
                      className="ai-copy-btn"
                      onClick={() => copyMessage(message.text, index)}
                      title="Copy response"
                    >
                      {copiedIndex === index ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                      {copiedIndex === index ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="ai-chat-bottom">
            <div className="ai-suggestions">
              <span>Try asking:</span>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              className="ai-input-area"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask your AI Tutor anything..."
                rows="2"
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
              />

              <button type="submit" disabled={!input.trim()}>
                <Send size={18} />
              </button>
            </form>

            <p className="ai-disclaimer">
              <Sparkles size={12} />
              AI Tutor demo uses sample responses. Verify important information.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AITutor;
