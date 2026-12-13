# The Bedrock Bastion: building agents on AWS, aligned to the AWS Certified Generative AI
# Developer - Professional (AIP-C01) exam guide. Original practice text written 12 December 2026
# from AWS documentation (paraphrased, not copied). Unofficial study aid.
from qhelp import q, o, m, one, tf
from agent_links import *

D1, D2, D3, D4, D5 = "d1", "d2", "d3", "d4", "d5"
NEW = []
A = NEW.append

# ---- Domain 1: FM integration, data management, and compliance (31%) -> 11
A(q(id="aws-01", section=D1, title="Start from the requirement", skill="Analyze requirements and design GenAI solutions", type="scenario",
    prompt="A team wants answers about its internal HR policies, which change monthly. The answers must cite the policy text. What is usually the first design choice to consider?",
    **one("b", "Retrieval-augmented generation over the policies with Bedrock Knowledge Bases", [
        "Fine-tune a foundation model every month on the latest policy documents",
        "Train a new foundation model from scratch on the HR documents",
        "Put every policy into the system prompt and hope it fits the context window",
    ]),
    explanation="Frequently changing, citable content is a classic RAG case: the documents are indexed and retrieved at query time, so updates only need a re-sync, and responses can include source citations. Model training is out of scope for AIP-C01, and fine-tuning doesn't give citations.",
    learn=W_KB))
A(q(id="aws-02", section=D1, title="Pick the model for the job", skill="Select and configure FMs", type="multi",
    prompt="Which factors should drive the choice of a foundation model on Amazon Bedrock for an agent? Select all that apply.",
    options=o(("a", "Task quality on your own evaluation data"), ("b", "Latency and cost per request"), ("c", "Context window and modalities needed"),
              ("d", "Which model has the longest name"), ("e", "Regional availability and compliance needs")),
    answer=["a", "b", "c", "e"],
    explanation="Task 1.2 is about selecting and configuring FMs. Quality on your own data, latency, cost, context length, modalities, and regional or compliance constraints all matter. Bedrock model evaluations help compare candidates.",
    learn=W_EVAL))
A(q(id="aws-03", section=D1, title="Pieces of a knowledge base", skill="Design and implement vector store solutions", type="rank",
    prompt="Put the steps of building an Amazon Bedrock knowledge base in order.",
    options=o(("src", "Connect a data source such as an Amazon S3 bucket"), ("chunk", "Split documents into chunks"), ("embed", "Create embeddings with an embedding model"), ("store", "Write the vectors to a vector store"), ("query", "Retrieve relevant chunks at query time")),
    answer=["src", "chunk", "embed", "store", "query"],
    explanation="A knowledge base ingests documents from a data source, splits them into chunks, embeds each chunk, and stores the vectors in a vector store. At query time it retrieves the most relevant chunks for the model.",
    learn=W_KB))
A(q(id="aws-04", section=D1, title="How to cut the documents", skill="Design retrieval mechanisms for FM augmentation", type="match",
    prompt="Match each Knowledge Bases chunking strategy with its description.",
    options=m([("fixed", "Fixed-size"), ("hier", "Hierarchical"), ("sem", "Semantic"), ("none", "No chunking")],
              [("r1", "Each file is treated as one chunk, for documents you already split yourself"),
               ("r2", "Splits by meaning, grouping sentences that belong together"),
               ("r3", "Splits into chunks of a set token size with optional overlap"),
               ("r4", "Uses small child chunks for search and returns larger parent chunks for context")]),
    answer={"fixed": "r3", "hier": "r4", "sem": "r2", "none": "r1"},
    explanation="Bedrock Knowledge Bases supports fixed-size, hierarchical (child chunks for precise matching, parent chunks returned for context), semantic, and no chunking. Skill 1.5.1 covers choosing segmentation to improve retrieval.",
    learn=W_CHUNK))
A(q(id="aws-05", section=D1, title="Retrieve, or retrieve and answer?", skill="Design retrieval mechanisms for FM augmentation", type="mc",
    prompt="An app needs only the matching chunks from a knowledge base so it can build its own prompt. Which Knowledge Bases API fits?",
    **one("a", "Retrieve, which returns relevant chunks without generating an answer", [
        "RetrieveAndGenerate, because it is the only API that reads a knowledge base",
        "InvokeModel with the bucket name in the prompt",
        "CreateGuardrail, which also returns the source chunks",
    ]),
    explanation="Retrieve returns the relevant chunks (with metadata) and leaves generation to you. RetrieveAndGenerate retrieves and then calls a model to answer with citations in one call.",
    learn=W_KB))
A(q(id="aws-06", section=D1, title="Filter before you search", skill="Design and implement vector store solutions", type="tf",
    prompt="Adding metadata such as department or year to chunks lets a knowledge base query filter results and improve precision.",
    **tf(True),
    explanation="True. Skill 1.4.2 is about metadata frameworks for search precision. Knowledge Bases supports metadata filtering so a query can be limited to, say, one department's documents.",
    learn=W_KB))
A(q(id="aws-07", section=D1, title="Keep the index fresh", skill="Design and implement vector store solutions", type="mc",
    prompt="Policy documents in S3 change weekly, and answers keep quoting the old versions. What is the most direct fix?",
    **one("c", "Re-sync the knowledge base data source on a schedule so changed documents are re-ingested", [
        "Increase the model's temperature so it ignores outdated chunks",
        "Switch the embedding model on every request",
        "Delete the vector store and rely on the model's training data",
    ]),
    explanation="Skill 1.4.5 covers data maintenance so vector stores stay current. Knowledge bases are updated by syncing the data source again (for example on a schedule or when objects change).",
    learn=W_KB))
A(q(id="aws-08", section=D1, title="Prompts as managed assets", skill="Implement prompt engineering strategies and governance", type="multi",
    prompt="What does Amazon Bedrock Prompt management give a team? Select all that apply.",
    options=o(("a", "Saved prompts with variables"), ("b", "Versions you can compare and roll back to"), ("c", "Testing a prompt against different models"),
              ("d", "Automatic retraining of the model on each prompt"), ("e", "Reuse of the same prompt across applications")),
    answer=["a", "b", "c", "e"],
    explanation="Prompt management stores prompts with variables, lets you test them across models and configurations, and keeps versions so applications can reference a specific one. It does not retrain models. Task 1.6 covers prompt governance.",
    learn=W_PROMPTS))
A(q(id="aws-09", section=D1, title="Who wrote this answer?", skill="Implement prompt engineering strategies and governance", type="tf",
    prompt="For audits, Amazon Bedrock model invocation logging can record requests and responses to CloudWatch Logs or Amazon S3.",
    **tf(True),
    explanation="True. Model invocation logging captures input and output data for Bedrock invocations and delivers it to CloudWatch Logs and/or S3, which supports compliance and troubleshooting.",
    learn=W_LOGS))
A(q(id="aws-10", section=D1, title="Find the right words and the right meaning", skill="Design retrieval mechanisms for FM augmentation", type="scenario",
    prompt="Users search for exact product codes and also ask fuzzy questions. Pure vector search misses some exact codes. What helps?",
    **one("d", "Hybrid search, which combines keyword matching with semantic vector search", [
        "A bigger embedding model, which always matches codes exactly",
        "Removing the product codes from the documents",
        "Turning off chunking so each file is one vector",
    ]),
    explanation="Skill 1.5.4 covers search architectures for relevance. Hybrid search blends keyword (lexical) matching, which catches exact identifiers, with vector similarity, which catches meaning. Knowledge Bases supports hybrid search with compatible vector stores.",
    learn=W_KB))
A(q(id="aws-11", section=D1, title="Embedding choices", skill="Design retrieval mechanisms for FM augmentation", type="tf",
    prompt="Changing the embedding model of a knowledge base means the existing documents must be re-embedded, because vectors from different models are not comparable.",
    **tf(True),
    explanation="True. Each embedding model maps text into its own vector space, so query and document vectors must come from the same model. Switching models requires re-ingesting the data.",
    learn=W_KB))

# ---- Domain 2: Implementation and integration (26%) -> 9
A(q(id="aws-12", section=D2, title="Which AgentCore piece?", skill="Implement agentic AI solutions and tool integrations", type="match",
    prompt="Match each Amazon Bedrock AgentCore service with its job.",
    options=m([("rt", "Runtime"), ("gw", "Gateway"), ("mem", "Memory"), ("id", "Identity")],
              [("r1", "Short-term and long-term memory that can persist across sessions"),
               ("r2", "Serverless hosting with session isolation for agents built in any framework"),
               ("r3", "Agent identity and access, working with providers such as Cognito, Okta, or Entra ID"),
               ("r4", "Turns APIs and Lambda functions into MCP-compatible tools for agents")]),
    answer={"rt": "r2", "gw": "r4", "mem": "r1", "id": "r3"},
    explanation="AgentCore is modular. Runtime hosts agents securely at scale with session isolation; Gateway exposes APIs, Lambda functions, and existing services as MCP tools; Memory gives short- and long-term memory; Identity manages agent identity and credentials with existing identity providers.",
    learn=W_AC))
A(q(id="aws-13", section=D2, title="Bring your own framework", skill="Implement agentic AI solutions and tool integrations", type="tf",
    prompt="AgentCore Runtime only runs agents built with Amazon Bedrock Agents.",
    **tf(False),
    explanation="False. AgentCore Runtime works with custom code and open-source frameworks such as Strands Agents, LangGraph, CrewAI, LlamaIndex, Google ADK, and the OpenAI Agents SDK, with models inside or outside Amazon Bedrock, and protocols such as MCP and A2A.",
    learn=W_ACRUN))
A(q(id="aws-14", section=D2, title="Model-driven, in your process", skill="Implement agentic AI solutions and tool integrations", type="mc",
    prompt="How does the Strands Agents SDK describe itself?",
    **one("a", "A library in your own process, with Amazon Bedrock as the default model provider", [
        "A managed AWS service that you must provision in a Region before writing any code",
        "A no-code console for drawing agent workflows as boxes and arrows",
        "A vector database that stores agent memories and conversation history",
    ]),
    explanation="Strands documentation says it is 'a library, not a platform': you construct an agent object in your code, Bedrock is the default provider, and other providers change the model object rather than the agent loop. You can then deploy it, for example on AgentCore Runtime.",
    learn=W_STRANDS))
A(q(id="aws-15", section=D2, title="Classic agents today", skill="Implement agentic AI solutions and tool integrations", type="tf",
    prompt="As of December 2026, new customers can no longer sign up for Amazon Bedrock Agents, now called Bedrock Agents Classic, and AWS points new code-defined agents to Strands Agents and AgentCore.",
    **tf(True),
    explanation="True. The Bedrock user guide says Bedrock Agents is now Agents Classic, in maintenance mode, closed to new sign-ups, and points to the Strands Agents SDK with AgentCore. Existing users can keep using it, and exam questions may still describe its concepts.",
    learn=W_AGENTS))
A(q(id="aws-16", section=D2, title="Parts of a classic agent", skill="Implement agentic AI solutions and tool integrations", type="multi",
    prompt="Which are build-time components of an Amazon Bedrock Agents (Classic) agent? Select all that apply.",
    options=o(("a", "A foundation model"), ("b", "Instructions"), ("c", "Action groups defined by an OpenAPI schema or function details"),
              ("d", "Knowledge bases"), ("e", "A Kubernetes cluster you manage")),
    answer=["a", "b", "c", "d"],
    explanation="A classic Bedrock agent has a foundation model, instructions, and at least one action group or knowledge base. Action groups use an OpenAPI schema or a function detail schema, optionally backed by a Lambda function.",
    learn=W_AGENTS))
A(q(id="aws-17", section=D2, title="A supervisor and its team", skill="Implement agentic AI solutions and tool integrations", type="scenario",
    prompt="A mortgage assistant should hand credit questions to one specialist agent and property questions to another, then combine the results. Which Bedrock pattern fits?",
    **one("c", "Multi-agent collaboration with a supervisor agent that delegates to collaborator agents", [
        "One agent with a single action group for every possible question",
        "A guardrail that blocks every question outside one topic",
        "Provisioned Throughput, which splits requests between models",
    ]),
    explanation="Bedrock multi-agent collaboration lets a supervisor agent break down a request, delegate to collaborator agents, and combine their answers (or route simple requests directly). The exam guide also names Strands Agents and AWS Agent Squad for multi-agent systems.",
    learn=W_MULTI))
A(q(id="aws-18", section=D2, title="Reason in steps, stop in time", skill="Implement agentic AI solutions and tool integrations", type="multi",
    prompt="According to the AIP-C01 guide, which safeguards keep an agentic workflow under control? Select all that apply.",
    options=o(("a", "Stopping conditions in an AWS Step Functions workflow"), ("b", "Timeouts in Lambda functions"), ("c", "IAM policies that bound which resources the agent can touch"),
              ("d", "Circuit breakers that stop calling a failing dependency"), ("e", "Unlimited retries until the tool succeeds")),
    answer=["a", "b", "c", "d"],
    explanation="Skill 2.1.3 lists Step Functions stopping conditions, Lambda timeouts, IAM resource boundaries, and circuit breakers. Unlimited retries can turn a fault into a runaway loop and a large bill.",
    learn=W_GUIDE))
A(q(id="aws-19", section=D2, title="A person approves the step", skill="Implement agentic AI solutions and tool integrations", type="mc",
    prompt="Before an agent sends a contract, a lawyer must approve it. Which AWS service does the exam guide name for orchestrating review and approval?",
    **one("b", "AWS Step Functions", [
        "Amazon Bedrock Provisioned Throughput",
        "Amazon S3 Lifecycle rules",
        "AWS Cost Explorer",
    ]),
    explanation="Skill 2.1.5 describes collaborative systems with human expertise, using Step Functions to orchestrate review and approval, and API Gateway to collect feedback.",
    learn=W_GUIDE))
A(q(id="aws-20", section=D2, title="Light tool, heavy tool", skill="Implement agentic AI solutions and tool integrations", type="match",
    prompt="The exam guide suggests two ways to host MCP servers. Match each with when it fits.",
    options=m([("lambda", "AWS Lambda"), ("ecs", "Amazon ECS")],
              [("r1", "Complex tools that need long-running or stateful containers"),
               ("r2", "Stateless, lightweight tool access")]),
    answer={"lambda": "r2", "ecs": "r1"},
    explanation="Skill 2.1.7 names Lambda for stateless MCP servers that provide lightweight tool access and Amazon ECS for MCP servers that provide complex tools, with MCP client libraries for consistent access. AgentCore Gateway can also turn existing APIs and Lambda functions into MCP tools.",
    learn=W_GUIDE))

# ---- Domain 3: AI safety, security, and governance (20%) -> 7
A(q(id="aws-21", section=D3, title="Which guardrail policy?", skill="Implement input and output safety controls", type="match",
    prompt="Match each Amazon Bedrock Guardrails policy with what it does.",
    options=m([("content", "Content filters"), ("topics", "Denied topics"), ("pii", "Sensitive information filters"), ("ground", "Contextual grounding check")],
              [("r1", "Detects and blocks or masks personal data such as emails and phone numbers"),
               ("r2", "Blocks harmful categories such as hate, violence, or prompt attacks"),
               ("r3", "Flags responses that are not supported by the source or not relevant to the query"),
               ("r4", "Keeps the conversation away from subjects you define, such as investment advice")]),
    answer={"content": "r2", "topics": "r4", "pii": "r1", "ground": "r3"},
    explanation="Bedrock Guardrails combines several policies: content filters (including prompt attacks), denied topics, word filters, sensitive information filters, contextual grounding checks, and automated reasoning checks. One guardrail can apply to both inputs and outputs.",
    learn=W_GR))
A(q(id="aws-22", section=D3, title="Grounded and relevant", skill="Implement input and output safety controls", type="tf",
    prompt="A Bedrock Guardrails contextual grounding check scores a response for grounding in the reference source and for relevance to the user's query.",
    **tf(True),
    explanation="True. The contextual grounding check uses grounding and relevance thresholds to catch hallucinated or off-topic responses in RAG and agent apps.",
    learn=W_GROUND))
A(q(id="aws-23", section=D3, title="Guard any model", skill="Implement input and output safety controls", type="mc",
    prompt="An app calls a model hosted outside Amazon Bedrock but must use the same guardrail policies. Which option fits?",
    **one("d", "Call the ApplyGuardrail API on the inputs and outputs, independent of model invocation", [
        "Guardrails only work when the model is invoked with InvokeModel on Bedrock, so it cannot be done",
        "Copy the guardrail's policies into the system prompt",
        "Use Provisioned Throughput, which includes guardrails for external models",
    ]),
    explanation="The ApplyGuardrail API evaluates text against a guardrail without invoking a Bedrock model, so the same policies can protect other models or pipeline steps.",
    learn=W_GR))
A(q(id="aws-24", section=D3, title="Keep the data private", skill="Implement data security and privacy controls", type="multi",
    prompt="Which controls help protect sensitive data in a generative AI app on AWS? Select all that apply.",
    options=o(("a", "VPC endpoints (AWS PrivateLink) so traffic to Bedrock stays off the public internet"), ("b", "Least-privilege IAM policies for the app and the agent"), ("c", "Guardrails that mask personal data in responses"),
              ("d", "Encryption with AWS KMS keys"), ("e", "Logging full prompts to a public bucket for transparency")),
    answer=["a", "b", "c", "d"],
    explanation="Task 3.2 covers data security and privacy: private connectivity, least privilege, PII detection and masking, and encryption. Prompts can contain personal data, so logs must be protected, not public.",
    learn=W_GUIDE))
A(q(id="aws-25", section=D3, title="Act on the user's behalf", skill="Implement data security and privacy controls", type="scenario",
    prompt="An agent must call a third-party SaaS API as the signed-in user, without the developer handling raw credentials in code. Which AgentCore service is designed for this?",
    **one("a", "AgentCore Identity, which handles agent identity and OAuth tokens with your identity provider", [
        "AgentCore Browser, which signs in by typing the user's saved password into the page",
        "AgentCore Code Interpreter, which keeps the user's password in a session variable",
        "AgentCore Payments, which pays the SaaS provider instead of signing in",
    ]),
    explanation="AgentCore Identity provides agent identity and access management and works with providers such as Cognito, Okta, Entra ID, and Auth0, so agents can get scoped tokens rather than embedding secrets.",
    learn=W_ACID))
A(q(id="aws-26", section=D3, title="Show your sources", skill="Implement responsible AI principles", type="tf",
    prompt="Showing source citations from a knowledge base alongside an answer supports transparency, one of the responsible AI practices in the AIP-C01 guide.",
    **tf(True),
    explanation="True. Task 3.4 covers responsible AI, including evidence presentation for source attribution. RetrieveAndGenerate returns citations that an app can display.",
    learn=W_GUIDE))
A(q(id="aws-27", section=D3, title="A record of how it was built", skill="Implement AI governance and compliance mechanisms", type="mc",
    prompt="Auditors ask for documentation of a model's intended use, limitations, and evaluation results. Which artefact fits?",
    **one("c", "A model card", [
        "A Lambda layer", "An S3 Lifecycle rule", "A CloudFront distribution",
    ]),
    explanation="The exam guide mentions model cards in its governance and responsible AI tasks. A model card documents intended use, risks, and evaluation details, which supports audits.",
    learn=W_GUIDE))

# ---- Domain 4: Operational efficiency and optimisation (12%) -> 4
A(q(id="aws-28", section=D4, title="Pay less for the same prefix", skill="Implement cost optimization and resource efficiency", type="mc",
    prompt="Every request to an agent repeats the same long system prompt and tool definitions. Which Bedrock feature reduces cost and latency for that repeated part?",
    **one("b", "Prompt caching", [
        "Cross-Region inference", "Model invocation logging", "Denied topics",
    ]),
    explanation="Prompt caching lets supported models reuse a cached prompt prefix across requests, which lowers input-token cost and latency for long repeated context.",
    learn=W_CACHE))
A(q(id="aws-29", section=D4, title="Match capacity to the workload", skill="Implement cost optimization and resource efficiency", type="match",
    prompt="Match each Bedrock option with the workload it suits.",
    options=m([("od", "On-demand"), ("pt", "Provisioned Throughput"), ("cris", "Cross-Region inference"), ("route", "Intelligent prompt routing")],
              [("r1", "Spread bursts of traffic across Regions for higher throughput"),
               ("r2", "Send simple prompts to a cheaper model and harder ones to a stronger model in the same family"),
               ("r3", "Variable, unpredictable traffic billed per token"),
               ("r4", "Steady, high-volume traffic, or a custom model, with reserved capacity")]),
    answer={"od": "r3", "pt": "r4", "cris": "r1", "route": "r2"},
    explanation="On-demand bills per use, Provisioned Throughput reserves model units for steady or custom-model workloads, cross-Region inference routes requests across Regions to absorb bursts, and intelligent prompt routing picks between models by predicted difficulty.",
    learn=W_PT))
A(q(id="aws-30", section=D4, title="See every step", skill="Implement monitoring systems for GenAI applications", type="tf",
    prompt="AgentCore Observability emits OpenTelemetry-compatible telemetry, so agent traces can go to CloudWatch or another compatible observability stack.",
    **tf(True),
    explanation="True. AgentCore Observability gives step-by-step traces of an agent's execution path, and works with any stack that accepts OpenTelemetry (OTEL) data, with CloudWatch as the AWS default.",
    learn=W_ACOBS))
A(q(id="aws-31", section=D4, title="What to watch", skill="Implement monitoring systems for GenAI applications", type="multi",
    prompt="Which signals are worth monitoring for a production agent? Select all that apply.",
    options=o(("a", "Token usage and cost per request"), ("b", "Latency, including tool-call latency"), ("c", "Error and throttling rates"),
              ("d", "The colour scheme of the chat window"), ("e", "Tool call counts per task, to spot loops")),
    answer=["a", "b", "c", "e"],
    explanation="Task 4.3 covers monitoring GenAI apps: usage baselines, cost, latency, errors, and multi-agent coordination tracking. Rising tool-call counts per task can reveal loops.",
    learn=W_GUIDE))

# ---- Domain 5: Testing, validation, and troubleshooting (11%) -> 4
A(q(id="aws-32", section=D5, title="Grade the agent, not just the model", skill="Implement evaluation systems for GenAI", type="mc",
    prompt="Which AWS service is purpose-built to assess how well deployed agents and tools carry out tasks and handle edge cases?",
    **one("a", "AgentCore Evaluations", [
        "AWS Budgets", "Amazon Route 53", "AWS Artifact",
    ]),
    explanation="AgentCore Evaluations provides automated, consistent assessment of agents and tools. Bedrock evaluations also cover model and knowledge base (RAG) evaluation, including LLM-as-a-judge.",
    learn=W_ACEVAL))
A(q(id="aws-33", section=D5, title="Is retrieval the problem?", skill="Implement evaluation systems for GenAI", type="scenario",
    prompt="A RAG agent gives wrong answers. You want to know whether retrieval finds the right chunks or the model misuses them. What should you evaluate?",
    **one("d", "Retrieval and generation separately, with a knowledge base (RAG) evaluation", [
        "Only the final answer, because the quality of retrieval cannot be measured",
        "Only latency, because slow answers are usually the wrong ones",
        "Nothing yet; switch to a larger model first and see whether it helps",
    ]),
    explanation="Bedrock evaluations can judge RAG with metrics for retrieval (such as context relevance and coverage) and for retrieve-and-generate (such as correctness and faithfulness). Splitting them shows where the fault is.",
    learn=W_EVAL))
A(q(id="aws-34", section=D5, title="Trace the failure", skill="Troubleshoot GenAI applications", type="multi",
    prompt="Which tools does the AIP-C01 guide name for troubleshooting FM applications? Select all that apply.",
    options=o(("a", "CloudWatch Logs Insights to analyse prompts and responses"), ("b", "AWS X-Ray to trace FM API calls"), ("c", "Amazon Q Developer to help recognise error patterns"),
              ("d", "Amazon Rekognition to read the logs"), ("e", "AWS Snowball to export the traces")),
    answer=["a", "b", "c"],
    explanation="Skill 2.5.6 names CloudWatch Logs Insights, X-Ray, and Amazon Q Developer for troubleshooting FM applications.",
    learn=W_GUIDE))
A(q(id="aws-35", section=D5, title="Compare before you switch", skill="Implement evaluation systems for GenAI", type="rank",
    prompt="Put the steps of safely switching a production agent to a new model in order.",
    options=o(("set", "Build an evaluation dataset from real, representative tasks"), ("base", "Measure the current model as a baseline"), ("cand", "Run the same evaluation on the candidate model"), ("roll", "Roll out gradually and monitor quality and cost")),
    answer=["set", "base", "cand", "roll"],
    explanation="Task 5.1 covers evaluation systems, including version comparison and systematic refinement. Use the same dataset for the baseline and the candidate, then roll out gradually while monitoring.",
    learn=W_EVAL))
