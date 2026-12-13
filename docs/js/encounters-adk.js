/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["adk"] = [
  {
    "id": "adk-01",
    "title": "Pages, routes, and events",
    "skill": "Configure agentic workflows with low-code tools",
    "type": "mc",
    "prompt": "A support team wants a state-based agent flow with pages, transition routes, and event handlers, built in a console rather than in code. Which kind of tool does the exam guide point to?",
    "options": [
      {
        "id": "a",
        "text": "A hand-written LoopAgent that repeats until a page changes"
      },
      {
        "id": "b",
        "text": "A Cloud Run service with a custom web framework and no agent features"
      },
      {
        "id": "c",
        "text": "Gemini Enterprise low-code tools such as Workflow Builder and CX Agent Studio"
      },
      {
        "id": "d",
        "text": "Model Armor templates, which define the steps a conversation follows"
      }
    ],
    "answer": "c",
    "explanation": "The exam guide's low-code section names Gemini Enterprise tools — Workflow Builder (formerly Agent Designer) and Customer Experience Agent Studio (CX Agent Studio) — for configuring state-based flows with pages, transition routes, and event handlers. Model Armor screens content; it does not design flows.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "lowcode"
  },
  {
    "id": "adk-02",
    "title": "Teach by example",
    "skill": "Configure agentic workflows with low-code tools",
    "type": "match",
    "prompt": "Match each prompt technique with what it does inside a low-code agent's instructions.",
    "options": {
      "left": [
        {
          "id": "sys",
          "text": "System instructions"
        },
        {
          "id": "few",
          "text": "Few-shot examples"
        },
        {
          "id": "cot",
          "text": "Chain-of-thought prompting"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Shows the model a handful of worked input-and-output pairs to copy the pattern"
        },
        {
          "id": "r2",
          "text": "Sets the agent's role, tone, and rules for every turn"
        },
        {
          "id": "r3",
          "text": "Asks the model to reason through intermediate steps before answering"
        }
      ]
    },
    "answer": {
      "sys": "r2",
      "few": "r1",
      "cot": "r3"
    },
    "explanation": "The guide lists system instructions and in-console prompt templates such as few-shot and chain-of-thought. System instructions set standing behaviour, few-shot examples demonstrate the expected pattern, and chain-of-thought asks for step-by-step reasoning.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "lowcode"
  },
  {
    "id": "adk-03",
    "title": "Let it read the company files",
    "skill": "Connect enterprise data to Gemini Enterprise",
    "type": "scenario",
    "prompt": "Employees want a Gemini Enterprise agent that answers questions from the company's own documents, with permissions respected. Which approach matches the exam guide?",
    "options": [
      {
        "id": "a",
        "text": "Connect the proprietary data sources securely through Gemini Enterprise and Agent Search"
      },
      {
        "id": "b",
        "text": "Paste every document into the system instructions so the model always sees them"
      },
      {
        "id": "c",
        "text": "Fine-tune a model on the documents and turn off access checks"
      },
      {
        "id": "d",
        "text": "Export the documents to a public bucket so the agent can browse them"
      }
    ],
    "answer": "a",
    "explanation": "The guide's item 1.2 is about configuring agents to securely connect to and query enterprise data sources with Gemini Enterprise and Agent Search (formerly Vertex AI Search). Stuffing everything into a prompt doesn't scale, and making data public breaks the security requirement.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "lowcode"
  },
  {
    "id": "adk-04",
    "title": "Not only text",
    "skill": "Connect enterprise data to Gemini Enterprise",
    "type": "tf",
    "prompt": "The low-code section of the Professional Agentic Architect exam guide includes ingesting unstructured multimodal data, such as video, audio, and images, into an agentic workflow.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. Item 1.2 lists ingesting and processing unstructured multimodal data (videos, audio, and images) into the agentic workflow, alongside connecting enterprise data sources.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "lowcode"
  },
  {
    "id": "adk-05",
    "title": "Give the coding agent hands",
    "skill": "Use coding agents effectively",
    "type": "mc",
    "prompt": "A developer wants a coding agent to query a team's internal ticket system while it works. What does the exam guide suggest configuring?",
    "options": [
      {
        "id": "a",
        "text": "A larger context window, so the agent can guess the ticket contents"
      },
      {
        "id": "b",
        "text": "A Model Context Protocol (MCP) server that exposes the ticket system as tools"
      },
      {
        "id": "c",
        "text": "A LoopAgent with max_iterations set to the number of tickets"
      },
      {
        "id": "d",
        "text": "A public API key pasted into the source code the agent edits"
      }
    ],
    "answer": "b",
    "explanation": "Item 2.1 covers configuring coding agents (for example Antigravity, or Claude Code on Google Cloud) with MCP servers, custom skills, and tool access. MCP is the standard way to expose an external system's actions to an agent. Hard-coding secrets in source is never the answer.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-06",
    "title": "Where the coding agent runs",
    "skill": "Use coding agents effectively",
    "type": "multi",
    "prompt": "Which places does the exam guide name as secure sandboxes for running coding agents? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Google Kubernetes Engine (GKE)"
      },
      {
        "id": "b",
        "text": "Cloud Workstations"
      },
      {
        "id": "c",
        "text": "Antigravity"
      },
      {
        "id": "d",
        "text": "A shared admin laptop with production credentials"
      },
      {
        "id": "e",
        "text": "A public Cloud Storage bucket"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "The guide lists GKE, Cloud Workstations, and Antigravity as secure sandboxes for coding agents. The point of a sandbox is to limit what generated code can reach, so a laptop holding production credentials or a public bucket are the opposite.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-07",
    "title": "What a coding agent is asked to do",
    "skill": "Use coding agents effectively",
    "type": "tf",
    "prompt": "According to the exam guide, using coding agents to refactor code, optimise runtimes, and patch application-layer vulnerabilities is in scope.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. Item 2.1 lists refactoring source code, optimising execution runtimes, and patching application-layer vulnerabilities as uses of coding agents. A human still reviews the change before it ships.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-08",
    "title": "Shaping the coding agent",
    "skill": "Customize coding agents for enterprise workflows",
    "type": "match",
    "prompt": "Match each customisation from the exam guide's item 2.2 with a plain description.",
    "options": {
      "left": [
        {
          "id": "skill",
          "text": "Skill"
        },
        {
          "id": "rule",
          "text": "Rule"
        },
        {
          "id": "sub",
          "text": "Subagent"
        },
        {
          "id": "hook",
          "text": "Hook"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A standing constraint, such as 'never commit directly to main'"
        },
        {
          "id": "r2",
          "text": "Code that runs automatically at a lifecycle point, such as before a tool call"
        },
        {
          "id": "r3",
          "text": "A reusable bundle of instructions and resources the agent can load on demand"
        },
        {
          "id": "r4",
          "text": "A narrower helper agent the main agent can hand a task to"
        }
      ]
    },
    "answer": {
      "skill": "r3",
      "rule": "r1",
      "sub": "r4",
      "hook": "r2"
    },
    "explanation": "The guide lists creating skills, plugins, extension hooks, rules, and subagents in Antigravity. Skills package reusable know-how that loads on demand, rules constrain behaviour, hooks run at lifecycle points, and subagents take delegated work.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-09",
    "title": "From idea to scaffold",
    "skill": "Customize coding agents for enterprise workflows",
    "type": "mc",
    "prompt": "What is Agents CLI for, according to the ADK documentation?",
    "options": [
      {
        "id": "a",
        "text": "Replacing ADK with a closed, hosted agent builder that needs no code at all"
      },
      {
        "id": "b",
        "text": "Training new Gemini models from scratch on a developer laptop"
      },
      {
        "id": "c",
        "text": "Converting ADK agents into Workflow Builder pages and routes automatically"
      },
      {
        "id": "d",
        "text": "Scaffolding, testing, evaluating, and deploying ADK agents"
      }
    ],
    "answer": "d",
    "explanation": "The ADK site describes Agents CLI as a way to go from an idea to a coded ADK agent, and to scaffold, build, test, evaluate, and deploy with it. ADK's deployment guide also offers an Agents CLI path that sets up CI/CD and infrastructure as code for Agent Runtime.",
    "learn": {
      "title": "ADK: Agents CLI",
      "url": "https://adk.dev/get-started/agents-cli/"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-10",
    "title": "Skills on demand",
    "skill": "Customize coding agents for enterprise workflows",
    "type": "tf",
    "prompt": "Loading agent skills only when they are needed helps keep token use down and the agent's design manageable.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. Google's partner learning path for this certification (linked from the certification page) notes that ADK skills are modular, reusable instructions, references, and tools, and that loading them on demand optimises token usage and keeps the architecture clean.",
    "learn": {
      "title": "Professional Agentic Architect certification",
      "url": "https://cloud.google.com/learn/certification/agentic-architect"
    },
    "flavor": "",
    "technical": false,
    "section": "coding"
  },
  {
    "id": "adk-11",
    "title": "The smallest ADK agent",
    "skill": "Design and build agentic workflows in code",
    "type": "mc",
    "prompt": "Which three settings make up the core of a basic ADK LLM agent in the docs' first example?",
    "options": [
      {
        "id": "a",
        "text": "A name, a model, and an instruction — plus any tools it may call"
      },
      {
        "id": "b",
        "text": "A container image, a port, and a load balancer"
      },
      {
        "id": "c",
        "text": "A dataset, a training loop, and a learning rate"
      },
      {
        "id": "d",
        "text": "A page, a transition route, and an event handler"
      }
    ],
    "answer": "a",
    "explanation": "An ADK LlmAgent (Agent) is defined with a name, a model such as a Gemini model, an instruction that steers its behaviour, and optionally tools. The description field matters too in multi-agent setups, because other agents read it when deciding where to delegate.",
    "learn": {
      "title": "ADK: LLM agents",
      "url": "https://adk.dev/agents/llm-agents/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-12",
    "title": "Pick the right workflow agent",
    "skill": "Orchestrate and coordinate agentic workflows",
    "type": "match",
    "prompt": "Match each ADK prebuilt workflow agent with the job it fits.",
    "options": {
      "left": [
        {
          "id": "seq",
          "text": "SequentialAgent"
        },
        {
          "id": "par",
          "text": "ParallelAgent"
        },
        {
          "id": "loop",
          "text": "LoopAgent"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Draft, critique, and revise until a condition is met or a maximum number of rounds is reached"
        },
        {
          "id": "r2",
          "text": "Run a researcher, then a writer, then an editor, always in that order"
        },
        {
          "id": "r3",
          "text": "Fetch from three independent sources at the same time, then combine the results"
        }
      ]
    },
    "answer": {
      "seq": "r2",
      "par": "r3",
      "loop": "r1"
    },
    "explanation": "Workflow agents control the flow deterministically rather than asking the model. SequentialAgent runs sub-agents in order, ParallelAgent runs them concurrently, and LoopAgent repeats them until a stop condition or max_iterations.",
    "learn": {
      "title": "ADK: Sequential agents",
      "url": "https://adk.dev/agents/workflow-agents/sequential-agents/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-13",
    "title": "When a prompt is not enough",
    "skill": "Orchestrate and coordinate agentic workflows",
    "type": "scenario",
    "prompt": "A flight-upgrade process must branch on eligibility, call a pricing function without any model, pause for a human decision, and then let an LLM write the message. Which ADK 2.0 feature fits best?",
    "options": [
      {
        "id": "a",
        "text": "One LlmAgent with a very long instruction that describes every branch"
      },
      {
        "id": "b",
        "text": "A ParallelAgent, because every step should run at the same time"
      },
      {
        "id": "c",
        "text": "A graph-based workflow of nodes and edges that mixes functions, human input, tools, and LLM agents"
      },
      {
        "id": "d",
        "text": "A memory service, because the routing rules can be remembered"
      }
    ],
    "answer": "c",
    "explanation": "ADK 2.0 graph workflows let you define nodes and edges with explicit routing, combine deterministic code with AI reasoning, run functions without calling a model, and include human input. The docs' own example is a flight-upgrade graph.",
    "learn": {
      "title": "ADK: Graph-based agent workflows",
      "url": "https://adk.dev/graphs/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-14",
    "title": "Hand the next agent a note",
    "skill": "Design and build agentic workflows in code",
    "type": "mc",
    "prompt": "In a SequentialAgent, the first agent should pass its summary to the second. Which LlmAgent setting saves the agent's final response into session state?",
    "options": [
      {
        "id": "a",
        "text": "include_contents"
      },
      {
        "id": "b",
        "text": "output_key"
      },
      {
        "id": "c",
        "text": "max_iterations"
      },
      {
        "id": "d",
        "text": "temperature"
      }
    ],
    "answer": "b",
    "explanation": "If output_key is set, ADK stores the agent's final response in session.state under that key, and the next agent can read it — for example by placing {key} in its instruction. include_contents controls how much conversation history the agent sees.",
    "learn": {
      "title": "ADK: LLM agents",
      "url": "https://adk.dev/agents/llm-agents/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-15",
    "title": "Which state lasts?",
    "skill": "Configure sessions and memory",
    "type": "match",
    "prompt": "Match each ADK state key prefix with its scope.",
    "options": {
      "left": [
        {
          "id": "none",
          "text": "No prefix (e.g. 'cart')"
        },
        {
          "id": "user",
          "text": "user:"
        },
        {
          "id": "app",
          "text": "app:"
        },
        {
          "id": "temp",
          "text": "temp:"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Shared by every user and session of the app"
        },
        {
          "id": "r2",
          "text": "Only for the current invocation; discarded afterwards"
        },
        {
          "id": "r3",
          "text": "Tied to one user across all of their sessions"
        },
        {
          "id": "r4",
          "text": "Tied to the current session only"
        }
      ]
    },
    "answer": {
      "none": "r4",
      "user": "r3",
      "app": "r1",
      "temp": "r2"
    },
    "explanation": "ADK state keys without a prefix belong to the session. user: keys follow a user across sessions, app: keys are app-wide, and temp: keys live only for the current invocation (shared by sub-agents in that invocation) and are not persisted.",
    "learn": {
      "title": "ADK: State",
      "url": "https://adk.dev/sessions/state/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-16",
    "title": "Session or memory?",
    "skill": "Configure sessions and memory",
    "type": "scenario",
    "prompt": "A travel agent should recall, in a new conversation next month, that the user prefers aisle seats mentioned in an older conversation. Which ADK concept handles searching past conversations?",
    "options": [
      {
        "id": "a",
        "text": "temp: state, which is kept until the user logs out"
      },
      {
        "id": "b",
        "text": "A ParallelAgent, which runs old and new conversations together"
      },
      {
        "id": "c",
        "text": "An artifact, which stores the entire chat as a binary file by default"
      },
      {
        "id": "d",
        "text": "A memory service, which ingests completed sessions and lets the agent search them later"
      }
    ],
    "answer": "d",
    "explanation": "A Session holds one conversation's events and state. A MemoryService (InMemoryMemoryService for testing, or Memory Bank on Agent Platform) takes completed sessions via add_session_to_memory and lets the agent search across them, for example with a load_memory tool.",
    "learn": {
      "title": "ADK: Memory",
      "url": "https://adk.dev/sessions/memory/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-17",
    "title": "Not for production memory",
    "skill": "Configure sessions and memory",
    "type": "tf",
    "prompt": "InMemorySessionService keeps sessions in the application's memory, so they are lost when the app restarts.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. The in-memory services are for local development and tests. For persistence you choose a database-backed session service or the managed sessions of Agent Runtime (VertexAiSessionService).",
    "learn": {
      "title": "ADK: Session",
      "url": "https://adk.dev/sessions/session/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-18",
    "title": "The docstring is the contract",
    "skill": "Design and build agentic workflows in code",
    "type": "mc",
    "prompt": "An ADK function tool keeps being called with the wrong arguments. What does the model use to decide when and how to call it?",
    "options": [
      {
        "id": "a",
        "text": "The file name of the module that defines the function"
      },
      {
        "id": "b",
        "text": "The order in which the function appears in the tools list only"
      },
      {
        "id": "c",
        "text": "The function's name, docstring, parameters, and type hints"
      },
      {
        "id": "d",
        "text": "The return value from the last time the tool was called"
      }
    ],
    "answer": "c",
    "explanation": "ADK builds a function tool's schema from its signature — name, docstring, parameters, type hints, and defaults — and the docstring becomes the description. Clear names, docstrings, and types are the main fix for wrong calls. A ToolContext parameter is injected by ADK and is not shown to the model.",
    "learn": {
      "title": "ADK: Function tools",
      "url": "https://adk.dev/tools-custom/function-tools/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-19",
    "title": "Talk to tools the standard way",
    "skill": "Integrate enterprise domain knowledge",
    "type": "tf",
    "prompt": "An ADK agent can use tools from an external MCP server, and ADK tools can also be exposed through an MCP server.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. ADK's MCP tools support both directions: consuming tools from MCP servers inside an ADK agent, and serving ADK tools to other MCP clients. The exam guide also lists Google Cloud MCP servers and custom MCP servers for third-party SaaS.",
    "learn": {
      "title": "ADK: MCP tools",
      "url": "https://adk.dev/tools-custom/mcp-tools/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-20",
    "title": "Local sub-agent or A2A?",
    "skill": "Orchestrate and coordinate agentic workflows",
    "type": "multi",
    "prompt": "When does the ADK documentation suggest a remote agent over the Agent2Agent (A2A) protocol rather than a local sub-agent? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The other agent is a separate, standalone service"
      },
      {
        "id": "b",
        "text": "Another team or organisation maintains it"
      },
      {
        "id": "c",
        "text": "It is written in a different language or framework"
      },
      {
        "id": "d",
        "text": "You want the fastest possible in-memory call"
      },
      {
        "id": "e",
        "text": "You want a formal contract between components"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Local sub-agents run in the same process and talk in memory, which is fastest. A2A fits separate services, other teams, other languages or frameworks, and cases that need a strong, formal protocol contract.",
    "learn": {
      "title": "ADK: Introduction to A2A",
      "url": "https://adk.dev/a2a/intro/"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-21",
    "title": "Find it, then answer",
    "skill": "Integrate enterprise domain knowledge",
    "type": "rank",
    "prompt": "Put the steps of a basic retrieval-augmented generation (RAG) query in order.",
    "options": [
      {
        "id": "embed",
        "text": "Turn the user's question into an embedding"
      },
      {
        "id": "search",
        "text": "Find the most similar chunks in the vector index"
      },
      {
        "id": "rerank",
        "text": "Rerank the candidates and keep the best few"
      },
      {
        "id": "gen",
        "text": "Give the chunks to the model and generate a grounded answer"
      }
    ],
    "answer": [
      "embed",
      "search",
      "rerank",
      "gen"
    ],
    "explanation": "The guide's item 3.2 covers RAG pipelines with embedding models, similarity scoring, and reranking, using services such as Vector Search, Agent Retrieval, or RAG Engine. The question is embedded, similar chunks are retrieved, a reranker sharpens the list, and the model answers from that context.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-22",
    "title": "Big model or small?",
    "skill": "Design and build agentic workflows in code",
    "type": "scenario",
    "prompt": "A high-volume classification step in an agent only routes tickets to one of five queues. Cost matters, and the data must stay inside the company's environment. What does the exam guide expect you to weigh?",
    "options": [
      {
        "id": "a",
        "text": "Weigh a smaller, possibly self-hosted model against cost, security, and architecture"
      },
      {
        "id": "b",
        "text": "Always pick the largest proprietary LLM, because routing tickets needs the deepest reasoning"
      },
      {
        "id": "c",
        "text": "Skip the model and make every user pick the right queue by hand each time"
      },
      {
        "id": "d",
        "text": "Use any SaaS model, because data residency is never part of the design"
      }
    ],
    "answer": "a",
    "explanation": "Item 3.1 asks you to choose between LLM and SLM, self-hosted and SaaS, and open-source and proprietary models with cost, security, and architecture in mind. A narrow, high-volume task is often a good fit for a smaller model.",
    "learn": {
      "title": "Professional Agentic Architect exam guide",
      "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
    },
    "flavor": "",
    "technical": false,
    "section": "custom"
  },
  {
    "id": "adk-23",
    "title": "Judge the path, not only the answer",
    "skill": "Evaluate agents in development and in production",
    "type": "mc",
    "prompt": "Why does ADK's evaluation guide say agents need more than pass/fail unit tests?",
    "options": [
      {
        "id": "a",
        "text": "Agents never call tools, so only the wording of the final text matters"
      },
      {
        "id": "b",
        "text": "Model output varies, so you judge both the final response and the tool-call trajectory"
      },
      {
        "id": "c",
        "text": "Unit tests cannot run in Python, which is the only language ADK supports"
      },
      {
        "id": "d",
        "text": "Evaluation is needed only after the agent is deployed to production"
      }
    ],
    "answer": "b",
    "explanation": "Because models are probabilistic, ADK evaluates two things: the trajectory (the steps and tool calls) and the final response. Defining success criteria and critical tasks up front guides which metrics you choose.",
    "learn": {
      "title": "ADK: Why evaluate agents",
      "url": "https://adk.dev/evaluate/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-24",
    "title": "Test file or evalset?",
    "skill": "Evaluate agents in development and in production",
    "type": "match",
    "prompt": "Match each ADK evaluation format with its typical use.",
    "options": {
      "left": [
        {
          "id": "test",
          "text": "Test file (*.test.json)"
        },
        {
          "id": "evalset",
          "text": "Evalset file"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Many, possibly long, multi-turn sessions — closer to integration tests"
        },
        {
          "id": "r2",
          "text": "One simple session per file for fast checks during development — like unit tests"
        }
      ]
    },
    "answer": {
      "test": "r2",
      "evalset": "r1"
    },
    "explanation": "ADK test files hold a single session each and suit rapid unit-style testing; the framework only checks the .test.json suffix. Evalsets hold multiple, possibly lengthy sessions and suit integration testing. Both record the user query, expected tool use, and a reference response.",
    "learn": {
      "title": "ADK: Why evaluate agents",
      "url": "https://adk.dev/evaluate/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-25",
    "title": "Which metric catches it?",
    "skill": "Evaluate agents in development and in production",
    "type": "match",
    "prompt": "Match each ADK evaluation criterion with what it measures.",
    "options": {
      "left": [
        {
          "id": "traj",
          "text": "tool_trajectory_avg_score"
        },
        {
          "id": "rouge",
          "text": "response_match_score"
        },
        {
          "id": "hall",
          "text": "hallucinations_v1"
        },
        {
          "id": "safe",
          "text": "safety_v1"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Whether the response is grounded in the available context"
        },
        {
          "id": "r2",
          "text": "Exact match of the tool calls against the expected trajectory"
        },
        {
          "id": "r3",
          "text": "Harmlessness of the agent's response"
        },
        {
          "id": "r4",
          "text": "ROUGE-1 similarity of the response to a reference"
        }
      ]
    },
    "answer": {
      "traj": "r2",
      "rouge": "r4",
      "hall": "r1",
      "safe": "r3"
    },
    "explanation": "ADK's built-in criteria include tool_trajectory_avg_score (exact tool-call match), response_match_score (ROUGE-1), hallucinations_v1 (groundedness), and safety_v1. Some LLM-judged criteria use the Gen AI evaluation service.",
    "learn": {
      "title": "ADK: Evaluation criteria",
      "url": "https://adk.dev/evaluate/criteria/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-26",
    "title": "Counted, not judged",
    "skill": "Evaluate agents in development and in production",
    "type": "tf",
    "prompt": "ADK's efficiency criteria, such as tool_call_count_v1 and token_usage_v1, report values but never pass or fail an eval case.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. The efficiency criteria (tool call count, inference call count, token usage, and invocation duration) are reported for every eval without being listed in the config, and they never decide pass or fail.",
    "learn": {
      "title": "ADK: Why evaluate agents",
      "url": "https://adk.dev/evaluate/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-27",
    "title": "Where should it run?",
    "skill": "Deploy and scale production workloads",
    "type": "match",
    "prompt": "Match each deployment target for an ADK agent with the situation it suits best.",
    "options": {
      "left": [
        {
          "id": "rt",
          "text": "Agent Runtime (formerly Agent Engine)"
        },
        {
          "id": "run",
          "text": "Cloud Run"
        },
        {
          "id": "gke",
          "text": "GKE"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Full control over a Kubernetes environment, for example to also run open models"
        },
        {
          "id": "r2",
          "text": "A fully managed, auto-scaling service built specifically for deploying and governing agents"
        },
        {
          "id": "r3",
          "text": "A managed, auto-scaling container platform where the agent runs as a container app"
        }
      ]
    },
    "answer": {
      "rt": "r2",
      "run": "r3",
      "gke": "r1"
    },
    "explanation": "ADK's deployment docs list Agent Runtime on Agent Platform (managed and agent-specific), Cloud Run (managed containers), and GKE (more control, including open models). The exam guide asks you to choose by use case, requirements, and cost.",
    "learn": {
      "title": "ADK: Deploying your agent",
      "url": "https://adk.dev/deploy/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-28",
    "title": "One command to Cloud Run",
    "skill": "Deploy and scale production workloads",
    "type": "mc",
    "prompt": "Which command does the ADK documentation recommend for deploying a Python agent to Cloud Run?",
    "options": [
      {
        "id": "a",
        "text": "adk eval --deploy"
      },
      {
        "id": "b",
        "text": "gcloud storage cp agent.py gs://run"
      },
      {
        "id": "c",
        "text": "adk deploy cloud_run"
      },
      {
        "id": "d",
        "text": "adk web --production"
      }
    ],
    "answer": "c",
    "explanation": "The docs recommend adk deploy cloud_run for Python (gcloud run deploy also works). Because the command uses Cloud Build, the default compute service account needs permission to use it.",
    "learn": {
      "title": "ADK: Deploy to Cloud Run",
      "url": "https://adk.dev/deploy/cloud-run/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-29",
    "title": "The agent keeps looping",
    "skill": "Deploy and scale production workloads",
    "type": "multi",
    "prompt": "A deployed agent sometimes calls the same tool again and again without finishing. Which steps help find and contain the problem? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Inspect traces in Cloud Trace and logs in Cloud Logging to see the repeated calls"
      },
      {
        "id": "b",
        "text": "Set a maximum number of iterations or a stop condition on the loop"
      },
      {
        "id": "c",
        "text": "Add an eval case that expects the correct, shorter trajectory"
      },
      {
        "id": "d",
        "text": "Raise the model temperature so it tries something new"
      },
      {
        "id": "e",
        "text": "Delete the session service so no history is kept"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Item 4.2 lists troubleshooting reasoning loops and tool latency, and monitoring with Google Cloud Observability. Traces show the loop, a max_iterations or stop condition bounds it, and an eval case guards against regressions. Randomness and deleting history don't fix the cause.",
    "learn": {
      "title": "ADK: Observability",
      "url": "https://adk.dev/observability/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-30",
    "title": "What ships to Agent Runtime",
    "skill": "Deploy and scale production workloads",
    "type": "tf",
    "prompt": "When you deploy a Python ADK agent to Agent Runtime, the ADK web UI is uploaded with it so users can chat in the browser.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "false",
    "explanation": "False. The deployment payload is your agent code and its dependencies. For Python it does not include the ADK API server or the ADK web UI; Agent Runtime provides the API server functions itself.",
    "learn": {
      "title": "ADK: Deploy to Agent Runtime",
      "url": "https://adk.dev/deploy/agent-runtime/"
    },
    "flavor": "",
    "technical": false,
    "section": "evaldeploy"
  },
  {
    "id": "adk-31",
    "title": "Whose identity does the tool use?",
    "skill": "Configure agent security and governance",
    "type": "scenario",
    "prompt": "A tool lets an agent read a user's calendar. Each user must only reach their own calendar. Which identity pattern from the ADK safety guide fits?",
    "options": [
      {
        "id": "a",
        "text": "Agent auth: one service account with read access to every calendar"
      },
      {
        "id": "b",
        "text": "User auth: the tool acts with the controlling user's OAuth token"
      },
      {
        "id": "c",
        "text": "No auth: the model decides which calendar the user may read"
      },
      {
        "id": "d",
        "text": "A shared password stored in the agent's instruction"
      }
    ],
    "answer": "b",
    "explanation": "The ADK safety guide describes agent auth (the agent's own identity, such as a service account) and user auth (acting as the controlling user, typically via OAuth). Per-user data calls for user auth, so the external system enforces the user's own permissions. The exam guide also covers OAuth 2.0 for agent-to-tool calls.",
    "learn": {
      "title": "ADK: Safety and security",
      "url": "https://adk.dev/safety/"
    },
    "flavor": "",
    "technical": false,
    "section": "security"
  },
  {
    "id": "adk-32",
    "title": "Stop it before it runs",
    "skill": "Implement secure agent behavior and execution",
    "type": "mc",
    "prompt": "Before a database tool runs, you want to block any query outside the approved tables. Which ADK hook can inspect the arguments and skip the tool?",
    "options": [
      {
        "id": "a",
        "text": "An after_agent callback, which runs once the reply is already sent"
      },
      {
        "id": "b",
        "text": "output_key, which stores the tool's arguments in state"
      },
      {
        "id": "c",
        "text": "A ParallelAgent, which runs the tool and the check at the same time"
      },
      {
        "id": "d",
        "text": "A before_tool callback that returns a result to skip the call (or a plugin doing the same)"
      }
    ],
    "answer": "d",
    "explanation": "Callbacks run before and after agents, models, and tools. Returning None lets the default behaviour proceed; returning a value from a before_tool callback skips the tool and uses that value instead. ADK recommends plugins for guardrails that apply across the whole app.",
    "learn": {
      "title": "ADK: Types of callbacks",
      "url": "https://adk.dev/callbacks/types-of-callbacks/"
    },
    "flavor": "",
    "technical": false,
    "section": "security"
  },
  {
    "id": "adk-33",
    "title": "Screen the prompt and the reply",
    "skill": "Configure agent security and governance",
    "type": "tf",
    "prompt": "Model Armor is a Google Cloud service for screening prompts and responses, for example against prompt injection and sensitive data, and it appears in the exam guide's governance section.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "True. Model Armor screens LLM prompts and responses for risks such as prompt injection, jailbreaks, and sensitive data. The guide names it with Agent Registry for governance, and with Agent Gateway and human-in-the-loop for guardrails.",
    "learn": {
      "title": "Model Armor overview",
      "url": "https://docs.cloud.google.com/model-armor/overview"
    },
    "flavor": "",
    "technical": false,
    "section": "security"
  },
  {
    "id": "adk-34",
    "title": "Layers of defence",
    "skill": "Implement secure agent behavior and execution",
    "type": "multi",
    "prompt": "Which measures does the ADK safety and security guide recommend? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "In-tool guardrails that limit what each tool can do, such as allowed tables"
      },
      {
        "id": "b",
        "text": "Sandboxed execution of model-generated code"
      },
      {
        "id": "c",
        "text": "Network controls such as VPC Service Controls"
      },
      {
        "id": "d",
        "text": "Giving the agent's service account owner rights so tools never fail"
      },
      {
        "id": "e",
        "text": "Evaluation and tracing to check safety and quality"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "ADK's guide lists identity and authorisation, in-tool guardrails, callbacks and plugins, built-in Gemini safety features, sandboxed code execution, evaluation and tracing, and network controls such as VPC-SC. Broad owner rights widen the blast radius instead of limiting it.",
    "learn": {
      "title": "ADK: Safety and security",
      "url": "https://adk.dev/safety/"
    },
    "flavor": "",
    "technical": false,
    "section": "security"
  },
  {
    "id": "adk-35",
    "title": "Ask a human first",
    "skill": "Implement secure agent behavior and execution",
    "type": "scenario",
    "prompt": "An agent can issue refunds. Refunds above a set amount must be approved by a person before they happen. Which design fits the exam guide and ADK?",
    "options": [
      {
        "id": "a",
        "text": "A human-in-the-loop step, such as a human-input node in a graph workflow, before the refund tool runs"
      },
      {
        "id": "b",
        "text": "A longer instruction telling the model to be careful with big refunds"
      },
      {
        "id": "c",
        "text": "A LoopAgent that retries the refund until it succeeds"
      },
      {
        "id": "d",
        "text": "Turning off logging so the refund is processed faster"
      }
    ],
    "answer": "a",
    "explanation": "The guide lists human-in-the-loop (HITL) among safety frameworks, and ADK graph workflows support human input nodes that pause for a decision. Instructions alone don't guarantee a control; a structural approval step does.",
    "learn": {
      "title": "ADK: Human input in graph workflows",
      "url": "https://adk.dev/graphs/human-input/"
    },
    "flavor": "",
    "technical": false,
    "section": "security"
  }
];
