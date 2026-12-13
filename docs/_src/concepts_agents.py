"""Codex notes for the three agent-building realms. Original summaries written 12 December 2026."""
from agent_links import *


def T(title, points, learn):
    return {"title": title, "points": list(points), "learn": learn}


def sec(summary, *topics):
    return {"summary": summary, "topics": list(topics)}


AGENT_CONCEPTS = {
    "adk": {
        "overview": {
            "title": "Google ADK and the Professional Agentic Architect exam",
            "summary": [
                "Agent Development Kit (ADK) is Google's open-source framework for building, evaluating, and deploying agents in Python, TypeScript, Go, Java, and Kotlin. ADK 2.0 adds graph-based workflows.",
                "This realm follows the Google Cloud Professional Agentic Architect exam guide (five sections). Google exams have no exam code. The exam is professional level, and certification also needs hands-on labs after the multiple-choice exam.",
            ],
            "tips": [
                "Several products were renamed in 2026: Agent Runtime was Agent Engine, Agent Search was Vertex AI Search, and Workflow Builder was Agent Designer.",
                "The multiple-choice exam tests design choices; the labs test hands-on work, so build a few agents yourself.",
            ],
            "learn": G_GUIDE,
        },
        "sections": {
            "lowcode": sec("Low-code agents in Gemini Enterprise: state-based flows, prompts, and enterprise data.",
                T("Low-code building", ["Workflow Builder and CX Agent Studio configure flows with pages, transition routes, and event handlers.", "System instructions plus few-shot and chain-of-thought templates steer behaviour.", "Agent Search connects agents to enterprise data with permissions respected."], G_GUIDE)),
            "coding": sec("Coding agents such as Antigravity: tools through MCP, sandboxes, skills, rules, hooks, and subagents, plus Agents CLI.",
                T("Coding agents", ["Give coding agents tools through MCP servers and skills, and run them in sandboxes such as GKE or Cloud Workstations.", "Customise with skills, plugins, hooks, rules, and subagents.", "Agents CLI scaffolds, tests, evaluates, and deploys ADK agents."], A_CLI)),
            "custom": sec("Custom agents in code with ADK: models, tools, state, memory, RAG, and multi-agent orchestration with MCP and A2A.",
                T("ADK building blocks", ["An LlmAgent has a name, model, instruction, description, and tools; output_key writes the final reply to state.", "Workflow agents (Sequential, Parallel, Loop) and graph workflows control flow deterministically.", "State prefixes: none = session, user: = per user, app: = app-wide, temp: = this invocation only."], A_LLM),
                T("Memory, tools, and protocols", ["Sessions hold one conversation; a memory service searches past sessions (Memory Bank in production).", "Function tools are described by name, docstring, and type hints. MCP connects tools; A2A connects remote agents."], A_MEMORY)),
            "evaldeploy": sec("Evaluate trajectories and responses, then deploy to Agent Runtime, Cloud Run, or GKE and troubleshoot in production.",
                T("Evaluate and deploy", ["Test files (one session) suit unit-style checks; evalsets (many sessions) suit integration tests.", "Criteria include tool_trajectory_avg_score, response_match_score, hallucinations_v1, and safety_v1.", "Agent Runtime is the managed agent service; Cloud Run runs containers (adk deploy cloud_run); GKE gives most control."], A_EVAL)),
            "security": sec("Identity, guardrails, and governance: OAuth, Agent Identity, Agent Gateway, Agent Registry, Model Armor, and human-in-the-loop.",
                T("Secure agents", ["Choose agent auth (service account) or user auth (OAuth as the user) per tool.", "Use before_tool callbacks or plugins for policy checks, sandbox generated code, and use VPC-SC.", "Model Armor screens prompts and responses; human-in-the-loop steps guard risky actions."], A_SAFETY)),
        },
    },
    "awsagents": {
        "overview": {
            "title": "Agents on AWS and the AIP-C01 exam",
            "summary": [
                "On AWS you build agents with the Strands Agents SDK (or another framework) and run them on Amazon Bedrock AgentCore, using Bedrock models, Knowledge Bases, and Guardrails. Bedrock Agents is now 'Agents Classic', closed to new sign-ups.",
                "This realm follows the AWS Certified Generative AI Developer - Professional (AIP-C01) exam guide and its five domains. It is broader than agents: RAG, safety, cost, and evaluation carry most of the weight.",
            ],
            "tips": [
                "Read each question's example services: Step Functions, Lambda, and IAM appear often as safeguards around agents.",
                "AgentCore services are modular: Runtime, Memory, Gateway, Identity, Code Interpreter, Browser, Observability, and Evaluations.",
            ],
            "learn": W_GUIDE,
        },
        "sections": {
            "d1": sec("Design GenAI solutions, choose models, and build RAG with vector stores, chunking, and prompt governance.",
                T("RAG on Bedrock", ["Knowledge Bases ingest, chunk, embed, and store documents in a vector store, then retrieve at query time.", "Chunking: fixed-size, hierarchical, semantic, or none. Metadata filters and hybrid search improve precision.", "Retrieve returns chunks; RetrieveAndGenerate also answers with citations."], W_KB)),
            "d2": sec("Implement agents and tools: AgentCore, Strands Agents, multi-agent collaboration, MCP servers, and Step Functions.",
                T("Agents and tools", ["AgentCore Runtime hosts agents from any framework; Gateway turns APIs and Lambda functions into MCP tools.", "Bedrock Agents (Classic) use instructions, action groups, and knowledge bases; a supervisor agent can delegate to collaborators.", "Safeguards: Step Functions stop conditions, Lambda timeouts, IAM boundaries, circuit breakers, human approval."], W_AC)),
            "d3": sec("Safety, security, and governance: Guardrails, data protection, identity, and responsible AI.",
                T("Guardrails and protection", ["Guardrails: content filters, denied topics, word filters, sensitive information filters, contextual grounding, automated reasoning.", "ApplyGuardrail works without invoking a Bedrock model.", "Use PrivateLink, least-privilege IAM, KMS encryption, and AgentCore Identity for tokens."], W_GR)),
            "d4": sec("Cost and performance: prompt caching, capacity options, routing, and monitoring.",
                T("Optimise and monitor", ["Prompt caching reuses long, repeated prefixes.", "On-demand vs Provisioned Throughput vs cross-Region inference vs intelligent prompt routing.", "AgentCore Observability emits OpenTelemetry traces (CloudWatch by default)."], W_CACHE)),
            "d5": sec("Evaluate and troubleshoot: agent and RAG evaluations, tracing, and log analysis.",
                T("Test and fix", ["AgentCore Evaluations assesses agents; Bedrock evaluations cover models and RAG.", "Evaluate retrieval and generation separately to locate faults.", "CloudWatch Logs Insights, X-Ray, and Amazon Q Developer help troubleshoot."], W_EVAL)),
        },
    },
    "azagents": {
        "overview": {
            "title": "Agents on Azure and the AI-103 exam",
            "summary": [
                "On Azure you build agents with Microsoft Foundry Agent Service (prompt, voice-based, and hosted agents) and with Microsoft Agent Framework, the open-source successor that unites Semantic Kernel and AutoGen.",
                "This realm follows the AI-103 study guide (skills measured as of 16 April 2026). AI-103 replaced AI-102, which retired on 30 June 2026.",
            ],
            "tips": [
                "Half the exam is planning, securing, and building agents and generative apps; the rest covers vision, text, speech, and information extraction.",
                "Expect Python-based scenarios; know keyless auth with managed identity.",
            ],
            "learn": M_GUIDE,
        },
        "sections": {
            "plan": sec("Choose Foundry services and models, set up and secure deployments, and apply responsible AI.",
                T("Plan and secure", ["Agent types: prompt (configuration only), voice-based prompt, hosted (your container).", "Toolboxes share tools through one managed MCP endpoint.", "Use managed identity, private networking, quotas, content filters, Prompt Shields, and evaluators."], M_AGENTS)),
            "genai": sec("Build generative apps and agents: RAG, tools, multi-agent workflows, approvals, and observability.",
                T("Build agents", ["Tools: file search, code interpreter, web search, MCP servers, custom functions.", "Agent Framework workflows give explicit control; agents fit open-ended reasoning.", "Observability: tracing, token analytics, safety signals, latency; evaluate and tune."], M_MAF)),
            "vision": sec("Image and video generation and editing, multimodal understanding, and multimodal safety.",
                T("Vision", ["Inpainting and mask-based edits change only part of an image.", "Captions, alt text, and visual Q&A; Content Understanding for visual and video analysis.", "Treat text inside images as untrusted (indirect prompt injection)."], M_CU)),
            "text": sec("LLM-first text analysis, translation, and speech for agents.",
                T("Text and speech", ["Extract entities, summaries, and JSON with prompts and Foundry Tools; detect sensitive content.", "Azure Translator for predictable volume; LLM flows for translation plus adaptation.", "Speech to text, text to speech, speech translation, and audio reasoning."], M_SPEECH)),
            "extract": sec("Retrieval and grounding pipelines with Azure AI Search and Content Understanding.",
                T("Retrieval", ["Hybrid search merges keyword and vector results with RRF; the semantic ranker reranks the top.", "Ingestion: OCR and layout, chunking, embeddings, indexing.", "Content Understanding analyzers output clean markdown or structured data for agents."], M_HYBRID)),
        },
    },
}
