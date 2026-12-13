/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["awsagents"] = [
  {
    "id": "aws-01",
    "title": "Start from the requirement",
    "skill": "Analyze requirements and design GenAI solutions",
    "type": "scenario",
    "prompt": "A team wants answers about its internal HR policies, which change monthly. The answers must cite the policy text. What is usually the first design choice to consider?",
    "options": [
      {
        "id": "a",
        "text": "Fine-tune a foundation model every month on the latest policy documents"
      },
      {
        "id": "b",
        "text": "Retrieval-augmented generation over the policies with Bedrock Knowledge Bases"
      },
      {
        "id": "c",
        "text": "Train a new foundation model from scratch on the HR documents"
      },
      {
        "id": "d",
        "text": "Put every policy into the system prompt and hope it fits the context window"
      }
    ],
    "answer": "b",
    "explanation": "Frequently changing, citable content is a classic RAG case: the documents are indexed and retrieved at query time, so updates only need a re-sync, and responses can include source citations. Model training is out of scope for AIP-C01, and fine-tuning doesn't give citations.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-02",
    "title": "Pick the model for the job",
    "skill": "Select and configure FMs",
    "type": "multi",
    "prompt": "Which factors should drive the choice of a foundation model on Amazon Bedrock for an agent? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Task quality on your own evaluation data"
      },
      {
        "id": "b",
        "text": "Latency and cost per request"
      },
      {
        "id": "c",
        "text": "Context window and modalities needed"
      },
      {
        "id": "d",
        "text": "Which model has the longest name"
      },
      {
        "id": "e",
        "text": "Regional availability and compliance needs"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Task 1.2 is about selecting and configuring FMs. Quality on your own data, latency, cost, context length, modalities, and regional or compliance constraints all matter. Bedrock model evaluations help compare candidates.",
    "learn": {
      "title": "Amazon Bedrock evaluations",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-03",
    "title": "Pieces of a knowledge base",
    "skill": "Design and implement vector store solutions",
    "type": "rank",
    "prompt": "Put the steps of building an Amazon Bedrock knowledge base in order.",
    "options": [
      {
        "id": "src",
        "text": "Connect a data source such as an Amazon S3 bucket"
      },
      {
        "id": "chunk",
        "text": "Split documents into chunks"
      },
      {
        "id": "embed",
        "text": "Create embeddings with an embedding model"
      },
      {
        "id": "store",
        "text": "Write the vectors to a vector store"
      },
      {
        "id": "query",
        "text": "Retrieve relevant chunks at query time"
      }
    ],
    "answer": [
      "src",
      "chunk",
      "embed",
      "store",
      "query"
    ],
    "explanation": "A knowledge base ingests documents from a data source, splits them into chunks, embeds each chunk, and stores the vectors in a vector store. At query time it retrieves the most relevant chunks for the model.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-04",
    "title": "How to cut the documents",
    "skill": "Design retrieval mechanisms for FM augmentation",
    "type": "match",
    "prompt": "Match each Knowledge Bases chunking strategy with its description.",
    "options": {
      "left": [
        {
          "id": "fixed",
          "text": "Fixed-size"
        },
        {
          "id": "hier",
          "text": "Hierarchical"
        },
        {
          "id": "sem",
          "text": "Semantic"
        },
        {
          "id": "none",
          "text": "No chunking"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Each file is treated as one chunk, for documents you already split yourself"
        },
        {
          "id": "r2",
          "text": "Splits by meaning, grouping sentences that belong together"
        },
        {
          "id": "r3",
          "text": "Splits into chunks of a set token size with optional overlap"
        },
        {
          "id": "r4",
          "text": "Uses small child chunks for search and returns larger parent chunks for context"
        }
      ]
    },
    "answer": {
      "fixed": "r3",
      "hier": "r4",
      "sem": "r2",
      "none": "r1"
    },
    "explanation": "Bedrock Knowledge Bases supports fixed-size, hierarchical (child chunks for precise matching, parent chunks returned for context), semantic, and no chunking. Skill 1.5.1 covers choosing segmentation to improve retrieval.",
    "learn": {
      "title": "Knowledge Bases: chunking",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-05",
    "title": "Retrieve, or retrieve and answer?",
    "skill": "Design retrieval mechanisms for FM augmentation",
    "type": "mc",
    "prompt": "An app needs only the matching chunks from a knowledge base so it can build its own prompt. Which Knowledge Bases API fits?",
    "options": [
      {
        "id": "a",
        "text": "Retrieve, which returns relevant chunks without generating an answer"
      },
      {
        "id": "b",
        "text": "RetrieveAndGenerate, because it is the only API that reads a knowledge base"
      },
      {
        "id": "c",
        "text": "InvokeModel with the bucket name in the prompt"
      },
      {
        "id": "d",
        "text": "CreateGuardrail, which also returns the source chunks"
      }
    ],
    "answer": "a",
    "explanation": "Retrieve returns the relevant chunks (with metadata) and leaves generation to you. RetrieveAndGenerate retrieves and then calls a model to answer with citations in one call.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-06",
    "title": "Filter before you search",
    "skill": "Design and implement vector store solutions",
    "type": "tf",
    "prompt": "Adding metadata such as department or year to chunks lets a knowledge base query filter results and improve precision.",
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
    "explanation": "True. Skill 1.4.2 is about metadata frameworks for search precision. Knowledge Bases supports metadata filtering so a query can be limited to, say, one department's documents.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-07",
    "title": "Keep the index fresh",
    "skill": "Design and implement vector store solutions",
    "type": "mc",
    "prompt": "Policy documents in S3 change weekly, and answers keep quoting the old versions. What is the most direct fix?",
    "options": [
      {
        "id": "a",
        "text": "Increase the model's temperature so it ignores outdated chunks"
      },
      {
        "id": "b",
        "text": "Switch the embedding model on every request"
      },
      {
        "id": "c",
        "text": "Re-sync the knowledge base data source on a schedule so changed documents are re-ingested"
      },
      {
        "id": "d",
        "text": "Delete the vector store and rely on the model's training data"
      }
    ],
    "answer": "c",
    "explanation": "Skill 1.4.5 covers data maintenance so vector stores stay current. Knowledge bases are updated by syncing the data source again (for example on a schedule or when objects change).",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-08",
    "title": "Prompts as managed assets",
    "skill": "Implement prompt engineering strategies and governance",
    "type": "multi",
    "prompt": "What does Amazon Bedrock Prompt management give a team? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Saved prompts with variables"
      },
      {
        "id": "b",
        "text": "Versions you can compare and roll back to"
      },
      {
        "id": "c",
        "text": "Testing a prompt against different models"
      },
      {
        "id": "d",
        "text": "Automatic retraining of the model on each prompt"
      },
      {
        "id": "e",
        "text": "Reuse of the same prompt across applications"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Prompt management stores prompts with variables, lets you test them across models and configurations, and keeps versions so applications can reference a specific one. It does not retrain models. Task 1.6 covers prompt governance.",
    "learn": {
      "title": "Amazon Bedrock Prompt management",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-09",
    "title": "Who wrote this answer?",
    "skill": "Implement prompt engineering strategies and governance",
    "type": "tf",
    "prompt": "For audits, Amazon Bedrock model invocation logging can record requests and responses to CloudWatch Logs or Amazon S3.",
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
    "explanation": "True. Model invocation logging captures input and output data for Bedrock invocations and delivers it to CloudWatch Logs and/or S3, which supports compliance and troubleshooting.",
    "learn": {
      "title": "Model invocation logging",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-10",
    "title": "Find the right words and the right meaning",
    "skill": "Design retrieval mechanisms for FM augmentation",
    "type": "scenario",
    "prompt": "Users search for exact product codes and also ask fuzzy questions. Pure vector search misses some exact codes. What helps?",
    "options": [
      {
        "id": "a",
        "text": "A bigger embedding model, which always matches codes exactly"
      },
      {
        "id": "b",
        "text": "Removing the product codes from the documents"
      },
      {
        "id": "c",
        "text": "Turning off chunking so each file is one vector"
      },
      {
        "id": "d",
        "text": "Hybrid search, which combines keyword matching with semantic vector search"
      }
    ],
    "answer": "d",
    "explanation": "Skill 1.5.4 covers search architectures for relevance. Hybrid search blends keyword (lexical) matching, which catches exact identifiers, with vector similarity, which catches meaning. Knowledge Bases supports hybrid search with compatible vector stores.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-11",
    "title": "Embedding choices",
    "skill": "Design retrieval mechanisms for FM augmentation",
    "type": "tf",
    "prompt": "Changing the embedding model of a knowledge base means the existing documents must be re-embedded, because vectors from different models are not comparable.",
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
    "explanation": "True. Each embedding model maps text into its own vector space, so query and document vectors must come from the same model. Switching models requires re-ingesting the data.",
    "learn": {
      "title": "Amazon Bedrock Knowledge Bases",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d1"
  },
  {
    "id": "aws-12",
    "title": "Which AgentCore piece?",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "match",
    "prompt": "Match each Amazon Bedrock AgentCore service with its job.",
    "options": {
      "left": [
        {
          "id": "rt",
          "text": "Runtime"
        },
        {
          "id": "gw",
          "text": "Gateway"
        },
        {
          "id": "mem",
          "text": "Memory"
        },
        {
          "id": "id",
          "text": "Identity"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Short-term and long-term memory that can persist across sessions"
        },
        {
          "id": "r2",
          "text": "Serverless hosting with session isolation for agents built in any framework"
        },
        {
          "id": "r3",
          "text": "Agent identity and access, working with providers such as Cognito, Okta, or Entra ID"
        },
        {
          "id": "r4",
          "text": "Turns APIs and Lambda functions into MCP-compatible tools for agents"
        }
      ]
    },
    "answer": {
      "rt": "r2",
      "gw": "r4",
      "mem": "r1",
      "id": "r3"
    },
    "explanation": "AgentCore is modular. Runtime hosts agents securely at scale with session isolation; Gateway exposes APIs, Lambda functions, and existing services as MCP tools; Memory gives short- and long-term memory; Identity manages agent identity and credentials with existing identity providers.",
    "learn": {
      "title": "What is Amazon Bedrock AgentCore?",
      "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-13",
    "title": "Bring your own framework",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "tf",
    "prompt": "AgentCore Runtime only runs agents built with Amazon Bedrock Agents.",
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
    "explanation": "False. AgentCore Runtime works with custom code and open-source frameworks such as Strands Agents, LangGraph, CrewAI, LlamaIndex, Google ADK, and the OpenAI Agents SDK, with models inside or outside Amazon Bedrock, and protocols such as MCP and A2A.",
    "learn": {
      "title": "AgentCore Runtime",
      "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-14",
    "title": "Model-driven, in your process",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "mc",
    "prompt": "How does the Strands Agents SDK describe itself?",
    "options": [
      {
        "id": "a",
        "text": "A library in your own process, with Amazon Bedrock as the default model provider"
      },
      {
        "id": "b",
        "text": "A managed AWS service that you must provision in a Region before writing any code"
      },
      {
        "id": "c",
        "text": "A no-code console for drawing agent workflows as boxes and arrows"
      },
      {
        "id": "d",
        "text": "A vector database that stores agent memories and conversation history"
      }
    ],
    "answer": "a",
    "explanation": "Strands documentation says it is 'a library, not a platform': you construct an agent object in your code, Bedrock is the default provider, and other providers change the model object rather than the agent loop. You can then deploy it, for example on AgentCore Runtime.",
    "learn": {
      "title": "Strands Agents documentation",
      "url": "https://strandsagents.com/latest/documentation/docs/"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-15",
    "title": "Classic agents today",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "tf",
    "prompt": "As of December 2026, new customers can no longer sign up for Amazon Bedrock Agents, now called Bedrock Agents Classic, and AWS points new code-defined agents to Strands Agents and AgentCore.",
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
    "explanation": "True. The Bedrock user guide says Bedrock Agents is now Agents Classic, in maintenance mode, closed to new sign-ups, and points to the Strands Agents SDK with AgentCore. Existing users can keep using it, and exam questions may still describe its concepts.",
    "learn": {
      "title": "How Amazon Bedrock Agents (Classic) works",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-16",
    "title": "Parts of a classic agent",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "multi",
    "prompt": "Which are build-time components of an Amazon Bedrock Agents (Classic) agent? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A foundation model"
      },
      {
        "id": "b",
        "text": "Instructions"
      },
      {
        "id": "c",
        "text": "Action groups defined by an OpenAPI schema or function details"
      },
      {
        "id": "d",
        "text": "Knowledge bases"
      },
      {
        "id": "e",
        "text": "A Kubernetes cluster you manage"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "explanation": "A classic Bedrock agent has a foundation model, instructions, and at least one action group or knowledge base. Action groups use an OpenAPI schema or a function detail schema, optionally backed by a Lambda function.",
    "learn": {
      "title": "How Amazon Bedrock Agents (Classic) works",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-17",
    "title": "A supervisor and its team",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "scenario",
    "prompt": "A mortgage assistant should hand credit questions to one specialist agent and property questions to another, then combine the results. Which Bedrock pattern fits?",
    "options": [
      {
        "id": "a",
        "text": "One agent with a single action group for every possible question"
      },
      {
        "id": "b",
        "text": "A guardrail that blocks every question outside one topic"
      },
      {
        "id": "c",
        "text": "Multi-agent collaboration with a supervisor agent that delegates to collaborator agents"
      },
      {
        "id": "d",
        "text": "Provisioned Throughput, which splits requests between models"
      }
    ],
    "answer": "c",
    "explanation": "Bedrock multi-agent collaboration lets a supervisor agent break down a request, delegate to collaborator agents, and combine their answers (or route simple requests directly). The exam guide also names Strands Agents and AWS Agent Squad for multi-agent systems.",
    "learn": {
      "title": "Bedrock Agents: multi-agent collaboration",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-multi-agent-collaboration.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-18",
    "title": "Reason in steps, stop in time",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "multi",
    "prompt": "According to the AIP-C01 guide, which safeguards keep an agentic workflow under control? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Stopping conditions in an AWS Step Functions workflow"
      },
      {
        "id": "b",
        "text": "Timeouts in Lambda functions"
      },
      {
        "id": "c",
        "text": "IAM policies that bound which resources the agent can touch"
      },
      {
        "id": "d",
        "text": "Circuit breakers that stop calling a failing dependency"
      },
      {
        "id": "e",
        "text": "Unlimited retries until the tool succeeds"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "explanation": "Skill 2.1.3 lists Step Functions stopping conditions, Lambda timeouts, IAM resource boundaries, and circuit breakers. Unlimited retries can turn a fault into a runaway loop and a large bill.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-19",
    "title": "A person approves the step",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "mc",
    "prompt": "Before an agent sends a contract, a lawyer must approve it. Which AWS service does the exam guide name for orchestrating review and approval?",
    "options": [
      {
        "id": "a",
        "text": "Amazon Bedrock Provisioned Throughput"
      },
      {
        "id": "b",
        "text": "AWS Step Functions"
      },
      {
        "id": "c",
        "text": "Amazon S3 Lifecycle rules"
      },
      {
        "id": "d",
        "text": "AWS Cost Explorer"
      }
    ],
    "answer": "b",
    "explanation": "Skill 2.1.5 describes collaborative systems with human expertise, using Step Functions to orchestrate review and approval, and API Gateway to collect feedback.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-20",
    "title": "Light tool, heavy tool",
    "skill": "Implement agentic AI solutions and tool integrations",
    "type": "match",
    "prompt": "The exam guide suggests two ways to host MCP servers. Match each with when it fits.",
    "options": {
      "left": [
        {
          "id": "lambda",
          "text": "AWS Lambda"
        },
        {
          "id": "ecs",
          "text": "Amazon ECS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Complex tools that need long-running or stateful containers"
        },
        {
          "id": "r2",
          "text": "Stateless, lightweight tool access"
        }
      ]
    },
    "answer": {
      "lambda": "r2",
      "ecs": "r1"
    },
    "explanation": "Skill 2.1.7 names Lambda for stateless MCP servers that provide lightweight tool access and Amazon ECS for MCP servers that provide complex tools, with MCP client libraries for consistent access. AgentCore Gateway can also turn existing APIs and Lambda functions into MCP tools.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d2"
  },
  {
    "id": "aws-21",
    "title": "Which guardrail policy?",
    "skill": "Implement input and output safety controls",
    "type": "match",
    "prompt": "Match each Amazon Bedrock Guardrails policy with what it does.",
    "options": {
      "left": [
        {
          "id": "content",
          "text": "Content filters"
        },
        {
          "id": "topics",
          "text": "Denied topics"
        },
        {
          "id": "pii",
          "text": "Sensitive information filters"
        },
        {
          "id": "ground",
          "text": "Contextual grounding check"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Detects and blocks or masks personal data such as emails and phone numbers"
        },
        {
          "id": "r2",
          "text": "Blocks harmful categories such as hate, violence, or prompt attacks"
        },
        {
          "id": "r3",
          "text": "Flags responses that are not supported by the source or not relevant to the query"
        },
        {
          "id": "r4",
          "text": "Keeps the conversation away from subjects you define, such as investment advice"
        }
      ]
    },
    "answer": {
      "content": "r2",
      "topics": "r4",
      "pii": "r1",
      "ground": "r3"
    },
    "explanation": "Bedrock Guardrails combines several policies: content filters (including prompt attacks), denied topics, word filters, sensitive information filters, contextual grounding checks, and automated reasoning checks. One guardrail can apply to both inputs and outputs.",
    "learn": {
      "title": "Amazon Bedrock Guardrails",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-22",
    "title": "Grounded and relevant",
    "skill": "Implement input and output safety controls",
    "type": "tf",
    "prompt": "A Bedrock Guardrails contextual grounding check scores a response for grounding in the reference source and for relevance to the user's query.",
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
    "explanation": "True. The contextual grounding check uses grounding and relevance thresholds to catch hallucinated or off-topic responses in RAG and agent apps.",
    "learn": {
      "title": "Guardrails: contextual grounding check",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-23",
    "title": "Guard any model",
    "skill": "Implement input and output safety controls",
    "type": "mc",
    "prompt": "An app calls a model hosted outside Amazon Bedrock but must use the same guardrail policies. Which option fits?",
    "options": [
      {
        "id": "a",
        "text": "Guardrails only work when the model is invoked with InvokeModel on Bedrock, so it cannot be done"
      },
      {
        "id": "b",
        "text": "Copy the guardrail's policies into the system prompt"
      },
      {
        "id": "c",
        "text": "Use Provisioned Throughput, which includes guardrails for external models"
      },
      {
        "id": "d",
        "text": "Call the ApplyGuardrail API on the inputs and outputs, independent of model invocation"
      }
    ],
    "answer": "d",
    "explanation": "The ApplyGuardrail API evaluates text against a guardrail without invoking a Bedrock model, so the same policies can protect other models or pipeline steps.",
    "learn": {
      "title": "Amazon Bedrock Guardrails",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-24",
    "title": "Keep the data private",
    "skill": "Implement data security and privacy controls",
    "type": "multi",
    "prompt": "Which controls help protect sensitive data in a generative AI app on AWS? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "VPC endpoints (AWS PrivateLink) so traffic to Bedrock stays off the public internet"
      },
      {
        "id": "b",
        "text": "Least-privilege IAM policies for the app and the agent"
      },
      {
        "id": "c",
        "text": "Guardrails that mask personal data in responses"
      },
      {
        "id": "d",
        "text": "Encryption with AWS KMS keys"
      },
      {
        "id": "e",
        "text": "Logging full prompts to a public bucket for transparency"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "explanation": "Task 3.2 covers data security and privacy: private connectivity, least privilege, PII detection and masking, and encryption. Prompts can contain personal data, so logs must be protected, not public.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-25",
    "title": "Act on the user's behalf",
    "skill": "Implement data security and privacy controls",
    "type": "scenario",
    "prompt": "An agent must call a third-party SaaS API as the signed-in user, without the developer handling raw credentials in code. Which AgentCore service is designed for this?",
    "options": [
      {
        "id": "a",
        "text": "AgentCore Identity, which handles agent identity and OAuth tokens with your identity provider"
      },
      {
        "id": "b",
        "text": "AgentCore Browser, which signs in by typing the user's saved password into the page"
      },
      {
        "id": "c",
        "text": "AgentCore Code Interpreter, which keeps the user's password in a session variable"
      },
      {
        "id": "d",
        "text": "AgentCore Payments, which pays the SaaS provider instead of signing in"
      }
    ],
    "answer": "a",
    "explanation": "AgentCore Identity provides agent identity and access management and works with providers such as Cognito, Okta, Entra ID, and Auth0, so agents can get scoped tokens rather than embedding secrets.",
    "learn": {
      "title": "AgentCore Identity",
      "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-26",
    "title": "Show your sources",
    "skill": "Implement responsible AI principles",
    "type": "tf",
    "prompt": "Showing source citations from a knowledge base alongside an answer supports transparency, one of the responsible AI practices in the AIP-C01 guide.",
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
    "explanation": "True. Task 3.4 covers responsible AI, including evidence presentation for source attribution. RetrieveAndGenerate returns citations that an app can display.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-27",
    "title": "A record of how it was built",
    "skill": "Implement AI governance and compliance mechanisms",
    "type": "mc",
    "prompt": "Auditors ask for documentation of a model's intended use, limitations, and evaluation results. Which artefact fits?",
    "options": [
      {
        "id": "a",
        "text": "A Lambda layer"
      },
      {
        "id": "b",
        "text": "An S3 Lifecycle rule"
      },
      {
        "id": "c",
        "text": "A model card"
      },
      {
        "id": "d",
        "text": "A CloudFront distribution"
      }
    ],
    "answer": "c",
    "explanation": "The exam guide mentions model cards in its governance and responsible AI tasks. A model card documents intended use, risks, and evaluation details, which supports audits.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d3"
  },
  {
    "id": "aws-28",
    "title": "Pay less for the same prefix",
    "skill": "Implement cost optimization and resource efficiency",
    "type": "mc",
    "prompt": "Every request to an agent repeats the same long system prompt and tool definitions. Which Bedrock feature reduces cost and latency for that repeated part?",
    "options": [
      {
        "id": "a",
        "text": "Cross-Region inference"
      },
      {
        "id": "b",
        "text": "Prompt caching"
      },
      {
        "id": "c",
        "text": "Model invocation logging"
      },
      {
        "id": "d",
        "text": "Denied topics"
      }
    ],
    "answer": "b",
    "explanation": "Prompt caching lets supported models reuse a cached prompt prefix across requests, which lowers input-token cost and latency for long repeated context.",
    "learn": {
      "title": "Prompt caching",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d4"
  },
  {
    "id": "aws-29",
    "title": "Match capacity to the workload",
    "skill": "Implement cost optimization and resource efficiency",
    "type": "match",
    "prompt": "Match each Bedrock option with the workload it suits.",
    "options": {
      "left": [
        {
          "id": "od",
          "text": "On-demand"
        },
        {
          "id": "pt",
          "text": "Provisioned Throughput"
        },
        {
          "id": "cris",
          "text": "Cross-Region inference"
        },
        {
          "id": "route",
          "text": "Intelligent prompt routing"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Spread bursts of traffic across Regions for higher throughput"
        },
        {
          "id": "r2",
          "text": "Send simple prompts to a cheaper model and harder ones to a stronger model in the same family"
        },
        {
          "id": "r3",
          "text": "Variable, unpredictable traffic billed per token"
        },
        {
          "id": "r4",
          "text": "Steady, high-volume traffic, or a custom model, with reserved capacity"
        }
      ]
    },
    "answer": {
      "od": "r3",
      "pt": "r4",
      "cris": "r1",
      "route": "r2"
    },
    "explanation": "On-demand bills per use, Provisioned Throughput reserves model units for steady or custom-model workloads, cross-Region inference routes requests across Regions to absorb bursts, and intelligent prompt routing picks between models by predicted difficulty.",
    "learn": {
      "title": "Provisioned Throughput",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d4"
  },
  {
    "id": "aws-30",
    "title": "See every step",
    "skill": "Implement monitoring systems for GenAI applications",
    "type": "tf",
    "prompt": "AgentCore Observability emits OpenTelemetry-compatible telemetry, so agent traces can go to CloudWatch or another compatible observability stack.",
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
    "explanation": "True. AgentCore Observability gives step-by-step traces of an agent's execution path, and works with any stack that accepts OpenTelemetry (OTEL) data, with CloudWatch as the AWS default.",
    "learn": {
      "title": "AgentCore Observability",
      "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d4"
  },
  {
    "id": "aws-31",
    "title": "What to watch",
    "skill": "Implement monitoring systems for GenAI applications",
    "type": "multi",
    "prompt": "Which signals are worth monitoring for a production agent? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Token usage and cost per request"
      },
      {
        "id": "b",
        "text": "Latency, including tool-call latency"
      },
      {
        "id": "c",
        "text": "Error and throttling rates"
      },
      {
        "id": "d",
        "text": "The colour scheme of the chat window"
      },
      {
        "id": "e",
        "text": "Tool call counts per task, to spot loops"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Task 4.3 covers monitoring GenAI apps: usage baselines, cost, latency, errors, and multi-agent coordination tracking. Rising tool-call counts per task can reveal loops.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d4"
  },
  {
    "id": "aws-32",
    "title": "Grade the agent, not just the model",
    "skill": "Implement evaluation systems for GenAI",
    "type": "mc",
    "prompt": "Which AWS service is purpose-built to assess how well deployed agents and tools carry out tasks and handle edge cases?",
    "options": [
      {
        "id": "a",
        "text": "AgentCore Evaluations"
      },
      {
        "id": "b",
        "text": "AWS Budgets"
      },
      {
        "id": "c",
        "text": "Amazon Route 53"
      },
      {
        "id": "d",
        "text": "AWS Artifact"
      }
    ],
    "answer": "a",
    "explanation": "AgentCore Evaluations provides automated, consistent assessment of agents and tools. Bedrock evaluations also cover model and knowledge base (RAG) evaluation, including LLM-as-a-judge.",
    "learn": {
      "title": "AgentCore Evaluations",
      "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d5"
  },
  {
    "id": "aws-33",
    "title": "Is retrieval the problem?",
    "skill": "Implement evaluation systems for GenAI",
    "type": "scenario",
    "prompt": "A RAG agent gives wrong answers. You want to know whether retrieval finds the right chunks or the model misuses them. What should you evaluate?",
    "options": [
      {
        "id": "a",
        "text": "Only the final answer, because the quality of retrieval cannot be measured"
      },
      {
        "id": "b",
        "text": "Only latency, because slow answers are usually the wrong ones"
      },
      {
        "id": "c",
        "text": "Nothing yet; switch to a larger model first and see whether it helps"
      },
      {
        "id": "d",
        "text": "Retrieval and generation separately, with a knowledge base (RAG) evaluation"
      }
    ],
    "answer": "d",
    "explanation": "Bedrock evaluations can judge RAG with metrics for retrieval (such as context relevance and coverage) and for retrieve-and-generate (such as correctness and faithfulness). Splitting them shows where the fault is.",
    "learn": {
      "title": "Amazon Bedrock evaluations",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d5"
  },
  {
    "id": "aws-34",
    "title": "Trace the failure",
    "skill": "Troubleshoot GenAI applications",
    "type": "multi",
    "prompt": "Which tools does the AIP-C01 guide name for troubleshooting FM applications? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "CloudWatch Logs Insights to analyse prompts and responses"
      },
      {
        "id": "b",
        "text": "AWS X-Ray to trace FM API calls"
      },
      {
        "id": "c",
        "text": "Amazon Q Developer to help recognise error patterns"
      },
      {
        "id": "d",
        "text": "Amazon Rekognition to read the logs"
      },
      {
        "id": "e",
        "text": "AWS Snowball to export the traces"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Skill 2.5.6 names CloudWatch Logs Insights, X-Ray, and Amazon Q Developer for troubleshooting FM applications.",
    "learn": {
      "title": "AIP-C01 exam guide",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d5"
  },
  {
    "id": "aws-35",
    "title": "Compare before you switch",
    "skill": "Implement evaluation systems for GenAI",
    "type": "rank",
    "prompt": "Put the steps of safely switching a production agent to a new model in order.",
    "options": [
      {
        "id": "set",
        "text": "Build an evaluation dataset from real, representative tasks"
      },
      {
        "id": "base",
        "text": "Measure the current model as a baseline"
      },
      {
        "id": "cand",
        "text": "Run the same evaluation on the candidate model"
      },
      {
        "id": "roll",
        "text": "Roll out gradually and monitor quality and cost"
      }
    ],
    "answer": [
      "set",
      "base",
      "cand",
      "roll"
    ],
    "explanation": "Task 5.1 covers evaluation systems, including version comparison and systematic refinement. Use the same dataset for the baseline and the candidate, then roll out gradually while monitoring.",
    "learn": {
      "title": "Amazon Bedrock evaluations",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
    },
    "flavor": "",
    "technical": false,
    "section": "d5"
  }
];
