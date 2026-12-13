/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["ai901"] = [
  {
    "id": "fy-01",
    "title": "The scholarship sieve",
    "skill": "Describe considerations for fairness in an AI solution",
    "type": "scenario",
    "prompt": "A guild uses an AI model to shortlist scholarship applicants. Reviewers notice that applicants from one town are ranked lower than equally qualified applicants elsewhere. Which responsible AI principle is most directly at risk?",
    "options": [
      {
        "id": "a",
        "text": "Transparency"
      },
      {
        "id": "b",
        "text": "Fairness"
      },
      {
        "id": "c",
        "text": "Reliability and safety"
      },
      {
        "id": "d",
        "text": "Inclusiveness"
      }
    ],
    "answer": "b",
    "explanation": "Fairness is about not producing discriminatory outcomes. Training data chosen by people can carry unconscious bias, so developers should minimise bias in the data and test results across groups. Inclusiveness is about not excluding users from using the system at all, which is a different concern.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "The Foundry of Minds only keeps tools that can be examined, not just admired.",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-02",
    "title": "The cautious golem",
    "skill": "Describe considerations for reliability and safety in an AI solution",
    "type": "scenario",
    "prompt": "A warehouse robot uses computer vision to pick up items. Sometimes it is unsure what an object is. Which design best reflects the reliability and safety principle?",
    "options": [
      {
        "id": "a",
        "text": "Always act on the top prediction, because pausing on low-confidence results slows the line too much"
      },
      {
        "id": "b",
        "text": "Hide the confidence score from operators, and log it only for monthly audit reports instead"
      },
      {
        "id": "c",
        "text": "Act only when the model's confidence is above a set threshold, and otherwise stop and ask for help"
      },
      {
        "id": "d",
        "text": "Retrain the model every hour so it can never be wrong"
      }
    ],
    "answer": "c",
    "explanation": "AI is probabilistic, not infallible. Reliability and safety means planning for wrong or uncertain outputs, for example by using confidence thresholds before acting in the physical world and falling back safely when confidence is low.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-03",
    "title": "Faces at the gate",
    "skill": "Describe considerations for privacy and security in an AI solution",
    "type": "mc",
    "prompt": "A gate uses facial identification to grant temporary access to a secure area. Which practice best reflects privacy and security?",
    "options": [
      {
        "id": "a",
        "text": "Delete the temporary images once they are no longer needed, and restrict who can view them"
      },
      {
        "id": "b",
        "text": "Keep every image forever in case it is useful for future training"
      },
      {
        "id": "c",
        "text": "Let any operator browse the images to check the system is working"
      },
      {
        "id": "d",
        "text": "Publish the images so visitors can confirm they were recognised"
      }
    ],
    "answer": "a",
    "explanation": "Privacy and security means protecting personal data used by and around the model, and making sure the system cannot be used to reveal private details. Minimise retention, delete data when it is no longer required, and limit access to people who need it.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-04",
    "title": "A voice for every traveller",
    "skill": "Describe considerations for inclusiveness in an AI solution",
    "type": "scenario",
    "prompt": "A city builds a speech-based help agent for its museum. Some visitors have hearing impairments. Which change best supports inclusiveness?",
    "options": [
      {
        "id": "a",
        "text": "Raise the speech volume for everyone"
      },
      {
        "id": "b",
        "text": "Generate text captions alongside spoken responses"
      },
      {
        "id": "c",
        "text": "Add a disclaimer that the agent is speech-only"
      },
      {
        "id": "d",
        "text": "Use a single voice so responses sound consistent"
      }
    ],
    "answer": "b",
    "explanation": "Inclusiveness asks that AI solutions do not exclude groups of users. A speech agent that also produces captions stays usable for people with a hearing impairment. Accessibility guidelines such as WCAG are worth checking when you add voice interfaces.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-05",
    "title": "Say what you are",
    "skill": "Describe considerations for transparency in an AI solution",
    "type": "tf",
    "prompt": "A bank's loan-approval app uses AI. Under the transparency principle, the bank should tell applicants that AI is used and describe, at a suitable level, the kind of data the model was trained on, without revealing confidential details.",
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
    "explanation": "Transparency means people understand how a system works and what its limits are. Disclosing AI use and describing training data at a high level are examples. That does not require publishing confidential data or the model itself.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-06",
    "title": "Who answers for the agent",
    "skill": "Describe considerations for accountability in an AI solution",
    "type": "mc",
    "prompt": "An agent built in Microsoft Foundry sends a customer an incorrect refund decision. Which statement reflects the accountability principle?",
    "options": [
      {
        "id": "a",
        "text": "The model provider alone is responsible, because it trained the model"
      },
      {
        "id": "b",
        "text": "No one is responsible, because AI outputs are probabilistic"
      },
      {
        "id": "c",
        "text": "The customer who received the decision is responsible, because they could have rejected the agent's output"
      },
      {
        "id": "d",
        "text": "The organisation that built and deployed the agent is accountable and should have a governance framework to investigate and correct it"
      }
    ],
    "answer": "d",
    "explanation": "The people and organisations that develop and deploy AI solutions are accountable for them. Learn recommends defining a governance framework so responsible AI principles are applied from design through operation, including how errors are investigated and fixed.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-33",
    "title": "Six principles on the wall",
    "skill": "Describe principles of responsible AI",
    "type": "match",
    "prompt": "Match each scenario with the responsible AI principle it most clearly involves.",
    "options": {
      "left": [
        {
          "id": "f",
          "text": "Testing an admissions model so irrelevant demographic factors do not affect scores"
        },
        {
          "id": "r",
          "text": "Planning what happens when a model's prediction is wrong"
        },
        {
          "id": "p",
          "text": "Making sure a trained model cannot be used to reveal personal details from its training data"
        },
        {
          "id": "i",
          "text": "Making a solution usable by people with different abilities"
        },
        {
          "id": "t",
          "text": "Explaining to users how the system works and what its limits are"
        },
        {
          "id": "a",
          "text": "Defining who governs and answers for an AI system's behaviour"
        }
      ],
      "right": [
        {
          "id": "p1",
          "text": "Accountability"
        },
        {
          "id": "p2",
          "text": "Privacy and security"
        },
        {
          "id": "p3",
          "text": "Fairness"
        },
        {
          "id": "p4",
          "text": "Transparency"
        },
        {
          "id": "p5",
          "text": "Reliability and safety"
        },
        {
          "id": "p6",
          "text": "Inclusiveness"
        }
      ]
    },
    "answer": {
      "f": "p3",
      "r": "p5",
      "p": "p2",
      "i": "p6",
      "t": "p4",
      "a": "p1"
    },
    "explanation": "The six principles are fairness, reliability and safety, privacy and security, inclusiveness, transparency, and accountability. Exam scenarios often describe a symptom, such as biased ranking, unexplained output, or excluded users, and ask you to name the principle.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-34",
    "title": "More than a filter",
    "skill": "Describe principles of responsible AI",
    "type": "mc",
    "prompt": "A team says, 'We turned on content filters, so our generative AI app is now responsible.' What is the best response?",
    "options": [
      {
        "id": "a",
        "text": "Correct. Content filters cover fairness, privacy, transparency, and accountability, so nothing more is needed"
      },
      {
        "id": "b",
        "text": "Content filters help reduce harmful output, but responsible AI also needs the principles applied from design through deployment and operation"
      },
      {
        "id": "c",
        "text": "Content filters are unnecessary when the model is large enough, because larger models already avoid all harmful output"
      },
      {
        "id": "d",
        "text": "Responsible AI applies only to models that make loan decisions"
      }
    ],
    "answer": "b",
    "explanation": "Learn describes content filters as one guardrail against harmful content. A responsible solution considers the principles throughout its lifecycle, from conception and design to implementation and operation, including testing, monitoring, and governance.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-07",
    "title": "How a generative model writes",
    "skill": "Describe how generative AI models work",
    "type": "rank",
    "prompt": "Put these steps in the order a transformer-based language model uses to produce the next part of a reply.",
    "options": [
      {
        "id": "tok",
        "text": "Break the prompt into tokens"
      },
      {
        "id": "emb",
        "text": "Turn tokens into vectors (embeddings) with position information"
      },
      {
        "id": "att",
        "text": "Use attention layers to relate each token to the tokens around it"
      },
      {
        "id": "pred",
        "text": "Predict the most probable next token, append it, and repeat"
      }
    ],
    "answer": [
      "tok",
      "emb",
      "att",
      "pred"
    ],
    "explanation": "An LLM tokenises the input, represents tokens as vectors that capture meaning and position, uses attention to build context, and predicts the next token one step at a time. That is why output is fluent but probabilistic, and why grounding matters for factual answers.",
    "learn": {
      "title": "Large language models (LLMs)",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-35",
    "title": "Meaning as coordinates",
    "skill": "Describe how generative AI models work",
    "type": "mc",
    "prompt": "In language models and RAG solutions, what is an embedding?",
    "options": [
      {
        "id": "a",
        "text": "A numeric vector that represents a token or passage so that items with similar meaning sit close together"
      },
      {
        "id": "b",
        "text": "A system prompt that is embedded in every request so the model keeps the same style and tone"
      },
      {
        "id": "c",
        "text": "A compressed copy of the model's training data"
      },
      {
        "id": "d",
        "text": "A preprocessing rule that removes stop words and punctuation before statistical text analysis"
      }
    ],
    "answer": "a",
    "explanation": "Embeddings are vectors with many dimensions that capture semantic relationships. Similarity measures such as cosine similarity can then find related text even when the words differ, which is the basis of vector search in RAG.",
    "learn": {
      "title": "Semantic language models",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/4-semantic-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-08",
    "title": "Pick a model that fits the job",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "match",
    "prompt": "Match each requirement with the kind of model that fits it best.",
    "options": {
      "left": [
        {
          "id": "slm",
          "text": "Run AI features inside a lightweight phone app"
        },
        {
          "id": "mm",
          "text": "Answer questions about a photo a customer uploads"
        },
        {
          "id": "img",
          "text": "Create a new poster image from a text description"
        },
        {
          "id": "emb",
          "text": "Find support articles with a similar meaning to a question"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An image-generation model"
        },
        {
          "id": "r2",
          "text": "An embeddings model"
        },
        {
          "id": "r3",
          "text": "A small language model"
        },
        {
          "id": "r4",
          "text": "A multimodal (vision-enabled) model"
        }
      ]
    },
    "answer": {
      "slm": "r3",
      "mm": "r4",
      "img": "r1",
      "emb": "r2"
    },
    "explanation": "Choose by capability, then balance quality, safety, and cost. Small language models suit constrained devices, multimodal models accept image and text input, image-generation models produce visuals, and embeddings models produce vectors for semantic search. The Foundry model catalog lets you filter and compare models by these capabilities.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-36",
    "title": "Reading the model's label",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "multi",
    "prompt": "When comparing models in the Microsoft Foundry model catalog, which information can help you choose? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Model descriptions and capabilities, such as reasoning, coding, multimodal, or embeddings"
      },
      {
        "id": "b",
        "text": "Benchmark results and performance comparisons"
      },
      {
        "id": "c",
        "text": "Responsible AI documentation, such as model cards and known limitations"
      },
      {
        "id": "d",
        "text": "A guarantee that every model is available in every region with unlimited quota"
      },
      {
        "id": "e",
        "text": "Supported inference tasks and fine-tuning options"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "The catalog includes models sold directly by Azure and models from partners and the community. Each comes with descriptions, benchmarks, supported tasks, fine-tuning options, and responsible AI documentation. Availability can still be restricted by region and quota.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-09",
    "title": "Deployment types",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "scenario",
    "prompt": "A team will send a very large set of documents to a model for overnight processing and does not need immediate responses. Which Foundry deployment type is designed for this kind of workload?",
    "options": [
      {
        "id": "a",
        "text": "Standard"
      },
      {
        "id": "b",
        "text": "Regional provisioned throughput"
      },
      {
        "id": "c",
        "text": "A playground session"
      },
      {
        "id": "d",
        "text": "Global batch"
      }
    ],
    "answer": "d",
    "explanation": "Deployment types such as standard, global batch, and provisioned throughput control where and how inference runs and how throughput is handled. Batch suits large asynchronous jobs. Provisioned throughput suits predictable, high-volume traffic that needs reserved capacity. Standard is the usual starting point.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-37",
    "title": "Too many tokens at the gate",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "scenario",
    "prompt": "A Foundry deployment starts returning rate-limit errors at busy times. The app sends long prompts with a high max output tokens setting. What is a sensible first fix?",
    "options": [
      {
        "id": "a",
        "text": "Raise the temperature so the model answers faster"
      },
      {
        "id": "b",
        "text": "Lower max output tokens or reduce concurrent requests, or raise the deployment's tokens-per-minute (TPM) allocation"
      },
      {
        "id": "c",
        "text": "Move the system prompt into the user prompt so each request is counted as a single message"
      },
      {
        "id": "d",
        "text": "Switch the app to a different Azure region without changing anything else"
      }
    ],
    "answer": "b",
    "explanation": "Each deployment has a TPM allocation, which also implies a requests-per-minute limit. Long prompts and high max output tokens use up TPM faster, which leads to throttling. Reducing token use or concurrency, or assigning more TPM, addresses the cause. Temperature affects randomness, not capacity.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-38",
    "title": "Temperature and length",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "match",
    "prompt": "Match each setting with its effect.",
    "options": {
      "left": [
        {
          "id": "temp",
          "text": "Temperature"
        },
        {
          "id": "max",
          "text": "Max output tokens"
        },
        {
          "id": "inst",
          "text": "Instructions (system prompt)"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Caps how long a response can be, which also affects token consumption and throttling"
        },
        {
          "id": "r2",
          "text": "Sets the model's role, tone, tools, and constraints"
        },
        {
          "id": "r3",
          "text": "Controls how creative (higher) or deterministic (lower) the output is"
        }
      ]
    },
    "answer": {
      "temp": "r3",
      "max": "r1",
      "inst": "r2"
    },
    "explanation": "In the Foundry playground you can set temperature and max output tokens, and write instructions. Lower temperature gives more consistent output, and higher temperature gives more variety. None of these settings makes a model factually reliable on its own. Grounding does that.",
    "learn": {
      "title": "Using a generative AI model",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/3-using-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-10",
    "title": "Name the workload",
    "skill": "Identify scenarios for common AI workloads",
    "type": "match",
    "prompt": "Match each scenario with the AI workload it best represents.",
    "options": {
      "left": [
        {
          "id": "g",
          "text": "Draft a product description from a few bullet points"
        },
        {
          "id": "a",
          "text": "An assistant that checks stock in an inventory system and places a reorder"
        },
        {
          "id": "t",
          "text": "Find people, places, and overall sentiment in customer reviews"
        },
        {
          "id": "s",
          "text": "Turn a caller's question into text, then read the answer aloud"
        },
        {
          "id": "v",
          "text": "Count products on a shelf from store camera images"
        },
        {
          "id": "e",
          "text": "Pull vendor, date, and total from scanned receipts into a database"
        }
      ],
      "right": [
        {
          "id": "w1",
          "text": "Computer vision"
        },
        {
          "id": "w2",
          "text": "Information extraction"
        },
        {
          "id": "w3",
          "text": "Generative AI"
        },
        {
          "id": "w4",
          "text": "Speech"
        },
        {
          "id": "w5",
          "text": "Text analysis"
        },
        {
          "id": "w6",
          "text": "Agentic AI"
        }
      ]
    },
    "answer": {
      "g": "w3",
      "a": "w6",
      "t": "w5",
      "s": "w4",
      "v": "w1",
      "e": "w2"
    },
    "explanation": "AI-901 names these workloads: generative and agentic AI, text analysis, speech, computer vision, and information extraction. An agent goes beyond generating text by using tools to take actions for a user. Real solutions often combine several workloads.",
    "learn": {
      "title": "Introduction to AI concepts: Generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/2-generative-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-11",
    "title": "Four ways to read a review",
    "skill": "Describe common text analysis techniques",
    "type": "match",
    "prompt": "Match each text analysis technique with its output.",
    "options": {
      "left": [
        {
          "id": "kw",
          "text": "Keyword (key phrase) extraction"
        },
        {
          "id": "ent",
          "text": "Entity detection"
        },
        {
          "id": "sent",
          "text": "Sentiment analysis"
        },
        {
          "id": "sum",
          "text": "Summarization"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A shorter version that keeps the most important points"
        },
        {
          "id": "r2",
          "text": "A list of the main concepts discussed in the text"
        },
        {
          "id": "r3",
          "text": "Typed items such as Person, Location, Organization, or DateTime"
        },
        {
          "id": "r4",
          "text": "A judgement such as positive, negative, or neutral"
        }
      ]
    },
    "answer": {
      "kw": "r2",
      "ent": "r3",
      "sent": "r4",
      "sum": "r1"
    },
    "explanation": "These are the four techniques the study guide names. Key phrases help with indexing and search, entities are categorised and sometimes sub-typed (for example DateTime: Date), sentiment can be scored per sentence or per document, and summaries condense long text.",
    "learn": {
      "title": "Understand text analysis in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/2-azure-language"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-39",
    "title": "Rare words weigh more",
    "skill": "Describe common text analysis techniques",
    "type": "mc",
    "prompt": "Which statistical technique scores a word as important when it appears often in one document but rarely across the rest of a collection?",
    "options": [
      {
        "id": "a",
        "text": "Embedding similarity"
      },
      {
        "id": "b",
        "text": "Term frequency - inverse document frequency (TF-IDF)"
      },
      {
        "id": "c",
        "text": "Speech synthesis"
      },
      {
        "id": "d",
        "text": "Optical character recognition"
      }
    ],
    "answer": "b",
    "explanation": "TF-IDF combines how often a term appears in a document with how rare it is across the corpus, which highlights distinctive words. It is a classic statistical method. Semantic models use embeddings to capture meaning instead of counting words.",
    "learn": {
      "title": "Statistical text analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/3-statistical-techniques"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-12",
    "title": "Speech in, speech out",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "match",
    "prompt": "Match each term with its role in speech AI.",
    "options": {
      "left": [
        {
          "id": "ac",
          "text": "Acoustic model"
        },
        {
          "id": "lm",
          "text": "Language model (in speech recognition)"
        },
        {
          "id": "pros",
          "text": "Prosody"
        },
        {
          "id": "voice",
          "text": "Voice selection"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Maps phonemes to likely words and word sequences"
        },
        {
          "id": "r2",
          "text": "The pitch, timing, and stress that make synthesised speech sound natural"
        },
        {
          "id": "r3",
          "text": "Converts audio features into phonemes, the smallest units of sound"
        },
        {
          "id": "r4",
          "text": "One of the two inputs text-to-speech needs, alongside the text itself"
        }
      ]
    },
    "answer": {
      "ac": "r3",
      "lm": "r1",
      "pros": "r2",
      "voice": "r4"
    },
    "explanation": "Speech recognition (speech to text) uses an acoustic model to recognise phonemes and a language model to turn them into words. Speech synthesis (text to speech) needs the text and a voice, and generates prosody so the output sounds natural.",
    "learn": {
      "title": "Speech recognition concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-40",
    "title": "Live or later?",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "scenario",
    "prompt": "A call centre has thousands of recorded calls in Azure Storage that need transcripts by next week. Which Azure Speech approach fits?",
    "options": [
      {
        "id": "a",
        "text": "Real-time transcription from a microphone stream"
      },
      {
        "id": "b",
        "text": "Speech synthesis with a neural voice, reading each recording back so it can be checked"
      },
      {
        "id": "c",
        "text": "Batch transcription, pointing to the stored audio files and receiving results asynchronously"
      },
      {
        "id": "d",
        "text": "Voice Live speech-to-speech conversations"
      }
    ],
    "answer": "c",
    "explanation": "Batch transcription processes stored audio, for example referenced by a SAS URI, and returns results asynchronously. Jobs run on a best-effort basis, so they are not for live captions. Real-time transcription suits live speakers, presentations, and demos.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-13",
    "title": "Seeing in three ways",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "match",
    "prompt": "Match each computer vision task with its output.",
    "options": {
      "left": [
        {
          "id": "cls",
          "text": "Image classification"
        },
        {
          "id": "det",
          "text": "Object detection"
        },
        {
          "id": "seg",
          "text": "Semantic segmentation"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A label for each pixel showing which object or area it belongs to"
        },
        {
          "id": "r2",
          "text": "One label describing what the whole image shows"
        },
        {
          "id": "r3",
          "text": "Each object's class and a bounding box showing where it is"
        }
      ]
    },
    "answer": {
      "cls": "r2",
      "det": "r3",
      "seg": "r1"
    },
    "explanation": "Classification labels the whole image, detection locates and classifies multiple objects with bounding boxes, and segmentation classifies individual pixels. Modern multimodal models add contextual image analysis, describing a scene in natural language.",
    "learn": {
      "title": "Computer vision tasks and techniques",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/2-overview"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-41",
    "title": "Painting from noise",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "mc",
    "prompt": "Most modern image-generation models use diffusion. What does that mean?",
    "options": [
      {
        "id": "a",
        "text": "The model retrieves the closest existing photo from the internet"
      },
      {
        "id": "b",
        "text": "The model starts from random pixels and removes noise step by step, checking against the prompt, until an image matches the description"
      },
      {
        "id": "c",
        "text": "The model sharpens and upscales an uploaded reference photo without changing what the picture shows"
      },
      {
        "id": "d",
        "text": "The model draws an outline, then a person colours it in"
      }
    ],
    "answer": "b",
    "explanation": "Diffusion builds an image iteratively from noise, guided by visual features linked to the prompt. Video generation extends the idea and must also handle physical behaviour and the progression of time across frames.",
    "learn": {
      "title": "Image generation",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/5a-generate-images"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-14",
    "title": "From pixels to fields",
    "skill": "Identify techniques to extract information from text, images, audio, and videos",
    "type": "rank",
    "prompt": "Put these stages of a document information-extraction pipeline in a sensible order.",
    "options": [
      {
        "id": "ocr",
        "text": "Use OCR to turn the image of the page into machine-readable text"
      },
      {
        "id": "map",
        "text": "Map values to fields, such as matching '1,234.00' to InvoiceTotal"
      },
      {
        "id": "norm",
        "text": "Normalise and validate values, for example dates in ISO format and totals that add up"
      },
      {
        "id": "int",
        "text": "Send the structured data to a business system or database"
      }
    ],
    "answer": [
      "ocr",
      "map",
      "norm",
      "int"
    ],
    "explanation": "Information extraction turns unstructured content into fields and values. OCR reads the text, field extraction and mapping associate labels with values (increasingly with semantic or generative models), normalisation and validation catch errors, and the result feeds downstream systems.",
    "learn": {
      "title": "Field extraction and mapping",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/4-form-extraction"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-31",
    "title": "Grounding versus hoping",
    "skill": "Identify AI workloads and effective prompts",
    "type": "scenario",
    "prompt": "Employees ask an assistant about the company's current travel-expense limits. The base model gives generic, sometimes outdated answers. What is the most appropriate fix?",
    "options": [
      {
        "id": "a",
        "text": "Increase temperature so the model explores more possible answers and is less likely to repeat old ones"
      },
      {
        "id": "b",
        "text": "Retrain a new foundation model on the full policy library every time any policy document changes"
      },
      {
        "id": "c",
        "text": "Use retrieval-augmented generation: retrieve the relevant current policy passages and add them to the prompt as context"
      },
      {
        "id": "d",
        "text": "Lower max output tokens so the model has less room to add made-up details to its answers"
      }
    ],
    "answer": "c",
    "explanation": "Models do not automatically know private or current information. RAG retrieves relevant content and adds it to the prompt so the response is grounded and verifiable. Updating the source data is far cheaper than retraining a model whenever a document changes.",
    "learn": {
      "title": "Understand retrieval-augmented generation",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/2-understand-rag"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-42",
    "title": "Check the sources first",
    "skill": "Identify AI workloads and effective prompts",
    "type": "scenario",
    "prompt": "A RAG assistant gives a fluent answer with the wrong refund limit. What should you examine first?",
    "options": [
      {
        "id": "a",
        "text": "Whether the correct, current policy passage was actually retrieved and supplied as context"
      },
      {
        "id": "b",
        "text": "Whether the model can be made to write longer, more detailed answers when users ask follow-up questions"
      },
      {
        "id": "c",
        "text": "Whether more unrelated documents can be added to the prompt"
      },
      {
        "id": "d",
        "text": "Whether the model's temperature can be raised"
      }
    ],
    "answer": "a",
    "explanation": "Evaluate retrieval and generation separately. First check relevance, coverage, and ranking of retrieved chunks. Then check whether the answer is grounded, relevant, complete, and correctly cited. A good generator cannot fix a wrong or missing source.",
    "learn": {
      "title": "Evaluate a RAG solution",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/5-evaluate-rag"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-30",
    "title": "AI-901 is not AI-900",
    "skill": "Exam focus and audience",
    "type": "mc",
    "prompt": "How does Exam AI-901 differ most clearly from the retired Exam AI-900?",
    "options": [
      {
        "id": "a",
        "text": "AI-901 drops AI concepts and responsible AI entirely and tests only Python syntax for calling Azure APIs"
      },
      {
        "id": "b",
        "text": "AI-901 keeps AI concepts and responsible AI (40-45%) and gives most weight (55-60%) to implementing solutions with Microsoft Foundry, expecting basic Python and familiarity with Azure resources"
      },
      {
        "id": "c",
        "text": "AI-901 focuses on training custom models with Azure Machine Learning designer and automated ML"
      },
      {
        "id": "d",
        "text": "AI-901 is identical to AI-900 under a new number, with the same conceptual workload domains and no coding"
      }
    ],
    "answer": "b",
    "explanation": "The AI-901 study guide (skills as of 15 April 2026) has two domains: identify AI concepts and capabilities, and implement AI solutions with Foundry. Topics from the older exam, such as the Azure Machine Learning designer and automated ML, are not in the AI-901 skills list.",
    "learn": {
      "title": "AI-901 study guide (skills as of 15 April 2026)",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-83",
    "title": "The hiring sieve",
    "skill": "Describe considerations for fairness in an AI solution",
    "type": "scenario",
    "prompt": "A CV-screening model is trained on ten years of past hiring decisions, and most past hires came from one demographic group. What does the fairness principle call for?",
    "options": [
      {
        "id": "a",
        "text": "Deploy it as it is, because historical decisions show what a good candidate looks like"
      },
      {
        "id": "b",
        "text": "Check the training data for bias and test whether outcomes differ unfairly across groups"
      },
      {
        "id": "c",
        "text": "Hide the model's scores from recruiters, so nobody can see which candidates were rejected"
      },
      {
        "id": "d",
        "text": "Raise the model's temperature, so its choices become more varied for each applicant"
      }
    ],
    "answer": "b",
    "explanation": "People choose and collect training data, so it can carry unconscious bias that leads a model to discriminate. Fairness means reducing bias in the training data and testing whether outcomes differ unfairly between groups, so decisions rest on relevant criteria rather than demographic factors.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-84",
    "title": "When the model isn't sure",
    "skill": "Describe considerations for reliability and safety in an AI solution",
    "type": "mc",
    "prompt": "A warehouse system uses AI to decide whether an automated arm should pick up an item. Which design best reflects the reliability and safety principle?",
    "options": [
      {
        "id": "a",
        "text": "Act on every prediction, because a trained model's top prediction is always the correct one"
      },
      {
        "id": "b",
        "text": "Act after a fixed delay, because waiting a moment makes any prediction more trustworthy"
      },
      {
        "id": "c",
        "text": "Act on whichever object is largest, because the model's confidence scores are not useful"
      },
      {
        "id": "d",
        "text": "Act only when the model's confidence is above a set threshold, and otherwise take no action"
      }
    ],
    "answer": "d",
    "explanation": "AI systems rest on probabilistic models and aren't infallible, so the application has to manage the risk of a wrong prediction. A robot arm can treat the prediction's probability as a confidence measure and act only above a threshold. Other safe designs send uncertain cases to a person.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-85",
    "title": "What the model might reveal",
    "skill": "Describe considerations for privacy and security in an AI solution",
    "type": "mc",
    "prompt": "A health chatbot's model was trained on patient records. Which safeguard falls under the privacy and security principle?",
    "options": [
      {
        "id": "a",
        "text": "Training data stays secure, and the model can't be used to reveal private details"
      },
      {
        "id": "b",
        "text": "Every user must be told that they are talking to an AI system before the conversation begins"
      },
      {
        "id": "c",
        "text": "The system must also work for people who rely on captions, screen readers, or other aids"
      },
      {
        "id": "d",
        "text": "A named team must own the system's outcomes and apply a governance framework to its work"
      }
    ],
    "answer": "a",
    "explanation": "Models are often trained on data that includes personal information, so developers must keep that data secure and make sure the trained model can't be used to leak private personal or organisational details. Disclosing AI use is transparency, supporting captions and screen readers is inclusiveness, and owning outcomes under a governance framework is accountability.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-86",
    "title": "A kiosk for every customer",
    "skill": "Describe considerations for inclusiveness in an AI solution",
    "type": "scenario",
    "prompt": "A city launches an AI help kiosk that only accepts spoken English and shows answers only as speech. Which change best supports inclusiveness?",
    "options": [
      {
        "id": "a",
        "text": "Make the spoken voice louder, so that more people nearby can hear each reply"
      },
      {
        "id": "b",
        "text": "Record every conversation, so that staff can review the kiosk's answers later"
      },
      {
        "id": "c",
        "text": "Offer text input and captions as well as speech, in more languages"
      },
      {
        "id": "d",
        "text": "Add a notice that the kiosk uses AI, so users know what is answering them"
      }
    ],
    "answer": "c",
    "explanation": "Inclusiveness means everyone should be able to benefit from AI, so a solution shouldn't shut some users out. Adding text input, captions, and more languages lets people with hearing impairments or other needs use the kiosk. Telling users that AI is involved supports transparency rather than inclusiveness.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-87",
    "title": "Honest about the limits",
    "skill": "Describe considerations for transparency in an AI solution",
    "type": "mc",
    "prompt": "A lender uses AI to help assess loan applications. Which action best supports transparency?",
    "options": [
      {
        "id": "a",
        "text": "Publish every applicant's training record, so outsiders can check each decision for themselves"
      },
      {
        "id": "b",
        "text": "Disclose the use of AI and describe its training data, without confidential details"
      },
      {
        "id": "c",
        "text": "Keep the use of AI private, so that applicants judge the decisions only by their outcomes"
      },
      {
        "id": "d",
        "text": "Make the model larger, so that its reasoning becomes too complex to need any explanation"
      }
    ],
    "answer": "b",
    "explanation": "Transparency means helping people understand how a system works and where its limits are, because AI can otherwise seem like magic. A lender can disclose that AI is used and describe the kind of data it was trained on, without revealing anything confidential. Publishing applicants' personal data would break the privacy principle.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-88",
    "title": "Only looking backwards",
    "skill": "Describe how generative AI models work",
    "type": "mc",
    "prompt": "When a transformer's decoder is trained to predict the next token, which tokens can its attention consider?",
    "options": [
      {
        "id": "a",
        "text": "Only the tokens that come before the token it is predicting"
      },
      {
        "id": "b",
        "text": "Every token in the sequence, including the ones after it"
      },
      {
        "id": "c",
        "text": "Only the single token that sits right before the gap"
      },
      {
        "id": "d",
        "text": "Only tokens that were removed as stop words in advance"
      }
    ],
    "answer": "a",
    "explanation": "The decoder uses attention too, but its context is limited to the tokens before the one being predicted. During training, later tokens are masked so the model learns to predict each next token only from what comes before it. When generating, the predicted token is appended and the process repeats.",
    "learn": {
      "title": "Large language models (LLMs)",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-89",
    "title": "Where in the line?",
    "skill": "Describe how generative AI models work",
    "type": "mc",
    "prompt": "Why are token vectors fed into a transformer together with a positional encoding?",
    "options": [
      {
        "id": "a",
        "text": "So the model can store the full training text inside each vector, ready to copy out later"
      },
      {
        "id": "b",
        "text": "So every token gets the same vector values, which lets attention treat all tokens equally"
      },
      {
        "id": "c",
        "text": "So the model knows where each token sits, because word order affects meaning"
      },
      {
        "id": "d",
        "text": "So the model can skip the attention layers for tokens that appear early in the prompt"
      }
    ],
    "answer": "c",
    "explanation": "Token vectors start with random values and pass through the transformer with a positional encoding that shows where each token sits in the sequence. Order matters, because the same tokens in a different order can mean something different. Attention then learns how surrounding tokens influence each token, producing embeddings with contextual meaning.",
    "learn": {
      "title": "Large language models (LLMs)",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-90",
    "title": "Big brain or small one?",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "scenario",
    "prompt": "A team needs a model for one focused task, classifying support tickets into a few categories, and wants to keep costs low. How do LLMs and SLMs compare for this?",
    "options": [
      {
        "id": "a",
        "text": "SLMs can only generate images, so a ticket classifier must use an LLM whatever its budget or scope"
      },
      {
        "id": "b",
        "text": "LLMs are always cheaper to run, because their larger number of variables makes each call faster"
      },
      {
        "id": "c",
        "text": "Both are identical except for their names, so model size makes no difference to cost or ability"
      },
      {
        "id": "d",
        "text": "SLMs tend to suit focused tasks at lower cost; LLMs generalise well but cost more to use"
      }
    ],
    "answer": "d",
    "explanation": "Large and small language models differ in how much data they were trained on and how many parameters they have. LLMs are powerful and generalise well, but cost more to train and run. SLMs often do well in narrower, focused scenarios such as a ticket classifier, at lower cost.",
    "learn": {
      "title": "Introduction to AI concepts: Generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/2-generative-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-91",
    "title": "Brain, job description, and hands",
    "skill": "Identify scenarios for common AI workloads, including generative and agentic AI, text analysis, speech, computer vision, and information extraction",
    "type": "match",
    "prompt": "Match each element of an AI agent with its role.",
    "options": {
      "left": [
        {
          "id": "llm",
          "text": "Language model"
        },
        {
          "id": "inst",
          "text": "Instructions"
        },
        {
          "id": "know",
          "text": "Knowledge tools"
        },
        {
          "id": "act",
          "text": "Action tools"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Perform tasks, such as sending emails or updating calendars"
        },
        {
          "id": "r2",
          "text": "The agent's 'brain', for understanding language and reasoning"
        },
        {
          "id": "r3",
          "text": "Give access to information, such as search engines or databases"
        },
        {
          "id": "r4",
          "text": "A system prompt that works as the agent's job description"
        }
      ]
    },
    "answer": {
      "llm": "r2",
      "inst": "r4",
      "know": "r3",
      "act": "r1"
    },
    "explanation": "An agent is a generative AI app that reasons, uses tools to automate tasks, and responds to context. It combines a language model (the brain), instructions (a system prompt that acts as its job description), and tools. Knowledge tools fetch information, and action tools carry out tasks.",
    "learn": {
      "title": "Introduction to AI concepts: Generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/2-generative-ai"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-92",
    "title": "Picked, not written",
    "skill": "Describe common text analysis techniques, including keyword extraction, entity detection, sentiment analysis, and summarization",
    "type": "mc",
    "prompt": "A summariser uses TextRank to score sentences by how similar they are to other important sentences, then returns the top-scoring ones. What kind of summarisation is this?",
    "options": [
      {
        "id": "a",
        "text": "Abstractive: the model writes brand-new sentences that paraphrase the main points it found"
      },
      {
        "id": "b",
        "text": "Extractive: the summary is a subset of the original sentences, and no new text is written"
      },
      {
        "id": "c",
        "text": "Sentiment-based: sentences with the strongest positive or negative opinions are kept first"
      },
      {
        "id": "d",
        "text": "Translation-based: the text is translated into another language, which shortens it naturally"
      }
    ],
    "answer": "b",
    "explanation": "TextRank is an unsupervised, graph-based algorithm, similar to PageRank, in which sentences are nodes scored by their similarity to other sentences. Choosing the highest-ranked sentences is extractive summarisation, because no new text is generated. Abstractive summarisation, made possible by newer semantic models, generates new wording. TextRank can also be applied to words for keyword extraction.",
    "learn": {
      "title": "Statistical text analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/3-statistical-techniques"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-93",
    "title": "Chopped or looked up?",
    "skill": "Describe common text analysis techniques, including keyword extraction, entity detection, sentiment analysis, and summarization",
    "type": "mc",
    "prompt": "How does lemmatization differ from stemming when you prepare text for analysis?",
    "options": [
      {
        "id": "a",
        "text": "Lemmatization removes common words such as 'the', while stemming joins words together into phrases"
      },
      {
        "id": "b",
        "text": "Lemmatization converts text to lowercase, while stemming removes punctuation from all of the tokens"
      },
      {
        "id": "c",
        "text": "Lemmatization uses rules and vocabulary to return a real base word; stemming cuts endings"
      },
      {
        "id": "d",
        "text": "Lemmatization counts how often each word appears, while stemming weights rare words above common ones"
      }
    ],
    "answer": "c",
    "explanation": "Both reduce words to a base form, so that related forms are counted together. Stemming simply cuts off word endings, while lemmatization uses linguistic rules and vocabulary so the result is a valid word (a lemma). Removing words such as 'the' is stop-word removal, grouping word sequences is n-gram extraction, and weighting rare words is TF-IDF.",
    "learn": {
      "title": "Tokenization",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/2-how-it-works"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-94",
    "title": "Their, there, or they're?",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "mc",
    "prompt": "The acoustic model hears the same sounds for 'their' and 'there'. Which stage of speech recognition picks the right word?",
    "options": [
      {
        "id": "a",
        "text": "The language model, using vocabulary, grammar, and word patterns"
      },
      {
        "id": "b",
        "text": "The audio capture stage, which samples the sound at a higher rate"
      },
      {
        "id": "c",
        "text": "The MFCC feature step, which keeps only the loudest frequencies"
      },
      {
        "id": "d",
        "text": "The neural vocoder, which turns the mel-spectrogram into audio"
      }
    ],
    "answer": "a",
    "explanation": "The acoustic model predicts phonemes from audio features such as MFCCs, but words that sound identical share the same phonemes. The language model resolves this with knowledge of vocabulary, grammar, and common word sequences, and decoding, often with beam search, finds the transcription that fits both. A neural vocoder belongs to speech synthesis, not recognition.",
    "learn": {
      "title": "Speech recognition concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-95",
    "title": "The flat, robotic voice",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "mc",
    "prompt": "Synthesised speech pronounces every word correctly but sounds flat and robotic. Which stage of speech synthesis is the most likely cause?",
    "options": [
      {
        "id": "a",
        "text": "Text normalization, which expands numbers and symbols into words"
      },
      {
        "id": "b",
        "text": "Grapheme-to-phoneme conversion, which maps letters to sounds"
      },
      {
        "id": "c",
        "text": "Audio capture, which samples the speaker's voice at 16 kHz"
      },
      {
        "id": "d",
        "text": "Prosody generation, which sets the pitch, timing, and stress"
      }
    ],
    "answer": "d",
    "explanation": "Speech synthesis runs in four stages: text normalisation, linguistic analysis (including grapheme-to-phoneme conversion), prosody generation, and waveform generation with a neural vocoder. Correct words with a robotic delivery point to flat, monotone prosody rather than to wrong phonemes. Audio capture belongs to speech recognition, not synthesis.",
    "learn": {
      "title": "Speech synthesis concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/4-speech-synthesis"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-96",
    "title": "Numbers in, numbers out",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "match",
    "prompt": "Match each processing step with what it does.",
    "options": {
      "left": [
        {
          "id": "tn",
          "text": "Text normalization (speech synthesis)"
        },
        {
          "id": "itn",
          "text": "Inverse text normalization (speech recognition)"
        },
        {
          "id": "g2p",
          "text": "Grapheme-to-phoneme conversion"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Maps written letters to the sounds used to pronounce them"
        },
        {
          "id": "r2",
          "text": "Expands '$25.50' into words before the text is spoken"
        },
        {
          "id": "r3",
          "text": "Turns spoken words such as 'three p m' into '3 PM' in a transcript"
        }
      ]
    },
    "answer": {
      "tn": "r2",
      "itn": "r3",
      "g2p": "r1"
    },
    "explanation": "In speech synthesis, text normalization expands abbreviations, numbers, and symbols into spoken forms, and linguistic analysis uses grapheme-to-phoneme conversion to map letters to phonemes. In speech recognition, post-processing includes inverse text normalization, which converts spoken forms back into written ones, along with punctuation restoration.",
    "learn": {
      "title": "Speech synthesis concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/4-speech-synthesis"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-97",
    "title": "Two vocabularies combined",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "mc",
    "prompt": "A model can describe a photo in words and answer questions about what it shows. What makes this link between images and text possible?",
    "options": [
      {
        "id": "a",
        "text": "The model first turns each image into speech, then transcribes the speech, so it only ever handles text"
      },
      {
        "id": "b",
        "text": "A vision transformer learns visual features, and captioned training images link them to language"
      },
      {
        "id": "c",
        "text": "The model keeps a database of labelled photos and returns the caption of the closest matching picture"
      },
      {
        "id": "d",
        "text": "The model counts pixel colours in each image and maps the most common colour to a word in a fixed list"
      }
    ],
    "answer": "b",
    "explanation": "Vision transformers split an image into patches and use attention to learn contextual relationships between them, creating a visual vocabulary, much as language transformers create a linguistic one. When training data includes images with text descriptions, a multimodal model learns to relate visual features to language, which enables tasks such as describing an image or answering questions about it.",
    "learn": {
      "title": "Vision transformers and multimodal models",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/5-modern-vision-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-98",
    "title": "Same date, many spellings",
    "skill": "Identify techniques to extract information from text, images, audio, and videos",
    "type": "scenario",
    "prompt": "Fields extracted from forms show dates as '03/04/2026', '4 March 2026', and '2026-03-04', and amounts use both commas and points as the decimal separator. Which step in the extraction pipeline deals with this?",
    "options": [
      {
        "id": "a",
        "text": "Optical character recognition, which reads the page again until every date looks the same"
      },
      {
        "id": "b",
        "text": "Template-based detection, which rejects any form whose dates don't match the first template"
      },
      {
        "id": "c",
        "text": "Data normalization and standardization, before the values are mapped to the target schema"
      },
      {
        "id": "d",
        "text": "Confidence scoring, which removes every value with a score below the highest one in the form"
      }
    ],
    "answer": "c",
    "explanation": "Field extraction includes a normalisation and standardisation step that puts dates, decimals, and letter case into one consistent format, followed by schema mapping that fits the values to downstream structures such as database columns. Confidence scores at OCR, pattern, and field level then help decide which values need validation or review.",
    "learn": {
      "title": "Field extraction and mapping",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/4-form-extraction"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "fy-29",
    "title": "Resource and project",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "match",
    "prompt": "Match each Microsoft Foundry term with its description.",
    "options": {
      "left": [
        {
          "id": "res",
          "text": "Foundry resource"
        },
        {
          "id": "proj",
          "text": "Foundry project"
        },
        {
          "id": "tools",
          "text": "Foundry Tools"
        },
        {
          "id": "iq",
          "text": "Foundry IQ"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A workspace inside a resource where you build agents, evaluations, datasets, and connections for one use case"
        },
        {
          "id": "r2",
          "text": "The Azure resource that provides model hosting, the agent service, quotas, security boundaries, and monitoring"
        },
        {
          "id": "r3",
          "text": "A managed knowledge layer that gives agents permission-aware, grounded access to organisational data"
        },
        {
          "id": "r4",
          "text": "Prebuilt Azure AI capabilities such as Azure Speech, Azure Language, Azure Vision, and Azure Content Understanding"
        }
      ]
    },
    "answer": {
      "res": "r2",
      "proj": "r1",
      "tools": "r4",
      "iq": "r3"
    },
    "explanation": "Foundry is a PaaS platform built on Azure for building, deploying, and managing AI apps and agents. A team might have one Foundry resource with many projects. Foundry Tools add prebuilt AI services, and Foundry IQ supplies knowledge to agents.",
    "learn": {
      "title": "Microsoft Foundry for AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/4-microsoft-foundry"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-43",
    "title": "Keys to the endpoint",
    "skill": "Create a lightweight chat client application by using the Foundry SDK",
    "type": "mc",
    "prompt": "Which statement best describes how an endpoint, a key, and Azure Key Vault work together in a Foundry-based app?",
    "options": [
      {
        "id": "a",
        "text": "The key is where model responses are stored, and the endpoint reads them from Key Vault"
      },
      {
        "id": "b",
        "text": "The endpoint stores secrets, and the key decides how many tokens a response can contain"
      },
      {
        "id": "c",
        "text": "The endpoint and key are the same value, so either one can be shared publicly"
      },
      {
        "id": "d",
        "text": "The endpoint is the URL the app calls. The key (or a Microsoft Entra ID token) authenticates the call, and secrets like the key belong in Key Vault, not in code"
      }
    ],
    "answer": "d",
    "explanation": "Foundry resources are reached through REST endpoints, either project-level or model endpoints. Requests must present an API key or an Entra ID token. Store keys as secrets in Azure Key Vault and fetch them securely at runtime, for example with a managed identity.",
    "learn": {
      "title": "Developing AI apps on Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/3-develop-ai-apps"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-16",
    "title": "From catalog to client",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "rank",
    "prompt": "Put these steps for building a simple generative AI app with Foundry in order.",
    "options": [
      {
        "id": "proj",
        "text": "Sign in to the Foundry portal and create a project"
      },
      {
        "id": "pick",
        "text": "Choose a model from the model catalog and deploy it"
      },
      {
        "id": "play",
        "text": "Test prompts and parameters in the playground"
      },
      {
        "id": "code",
        "text": "Call the deployed model from your own client application"
      }
    ],
    "answer": [
      "proj",
      "pick",
      "play",
      "code"
    ],
    "explanation": "Learn describes this workflow: create a project, pick and deploy a model, experiment in the playground to capture working settings, then use the configured model in code. Deploying allocates compute, creates an endpoint, fixes the configuration, and turns on monitoring.",
    "learn": {
      "title": "Microsoft Foundry for AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/4-microsoft-foundry"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-15",
    "title": "System prompt, user prompt",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "multi",
    "prompt": "You are building a museum guide chatbot. Which of these texts belong in the system prompt (Instructions) rather than in a user prompt? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "You are a friendly museum guide. Answer only about the exhibits and keep replies under 80 words."
      },
      {
        "id": "b",
        "text": "Which room has the medieval armour?"
      },
      {
        "id": "c",
        "text": "If you do not know the answer, say so and suggest asking staff at the front desk."
      },
      {
        "id": "d",
        "text": "Summarise the history of the dragon tapestry for a ten-year-old."
      }
    ],
    "answer": [
      "a",
      "c"
    ],
    "explanation": "The system prompt, called Instructions in Foundry, sets the model's role, tone, constraints, and fallback behaviour, and is usually set by the application. User prompts carry the specific question or task. Instructions shape behaviour. They are not an access-control mechanism and do not change rate limits.",
    "learn": {
      "title": "Prompts",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-44",
    "title": "A clearer request",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "multi",
    "prompt": "Which changes usually improve a prompt? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Be clear and specific about the task"
      },
      {
        "id": "b",
        "text": "Add context, such as the audience, topic, or source document"
      },
      {
        "id": "c",
        "text": "Include an example of the style or format you want"
      },
      {
        "id": "d",
        "text": "Ask for structure, such as a numbered list or a table"
      },
      {
        "id": "e",
        "text": "Keep the request vague so the model can be creative about what you meant"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "explanation": "Learn's prompt tips are to be clear and specific, add context, use examples, and ask for structure. Apps also keep conversation history and can add retrieved data (RAG) so responses stay relevant. Vague prompts tend to produce generic answers.",
    "learn": {
      "title": "Prompts",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-17",
    "title": "A small chat client",
    "skill": "Create a lightweight chat client application by using the Foundry SDK",
    "type": "mc",
    "prompt": "A Python chat client calls a Foundry model through the OpenAI-compatible Responses API with client.responses.create(model=..., input=[...]). What should the model argument contain?",
    "options": [
      {
        "id": "a",
        "text": "The name of the Foundry resource"
      },
      {
        "id": "b",
        "text": "The name of the Azure subscription that contains the Foundry project"
      },
      {
        "id": "c",
        "text": "The deployment name you gave the model when you deployed it"
      },
      {
        "id": "d",
        "text": "The API key for the endpoint"
      }
    ],
    "answer": "c",
    "explanation": "You call a deployment, not a base model. If you did not rename it, the deployment name matches the model name. The input list carries messages with roles such as system and user, and the reply text is read from the response, for example response.output_text.",
    "learn": {
      "title": "Using a generative AI model",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/3-using-generative-ai-models"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-18",
    "title": "A single agent in the portal",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "multi",
    "prompt": "In Microsoft Foundry, which components make up an agent's definition? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A generative AI model for reasoning"
      },
      {
        "id": "b",
        "text": "Instructions that define the agent's role, behaviour, and limits"
      },
      {
        "id": "c",
        "text": "Tools the agent can call to take actions or fetch knowledge"
      },
      {
        "id": "d",
        "text": "A virtual machine scale set that hosts the agent's code"
      },
      {
        "id": "e",
        "text": "An Azure Data Box device for storing its memory"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "An agent packages a model, instructions (its system prompt), and tools, and can also use knowledge sources. Models generate responses. Agents are reusable, task-oriented workers built on top of them. Foundry handles the hosting and orchestration.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-45",
    "title": "Choosing the agent's tools",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "match",
    "prompt": "Match each agent need with a suitable Foundry tool type.",
    "options": {
      "left": [
        {
          "id": "ci",
          "text": "Analyse an uploaded spreadsheet and produce a chart"
        },
        {
          "id": "know",
          "text": "Answer from current public information or approved documents"
        },
        {
          "id": "fn",
          "text": "Create a ticket in the company's helpdesk system"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A custom function or API tool"
        },
        {
          "id": "r2",
          "text": "Code Interpreter"
        },
        {
          "id": "r3",
          "text": "Knowledge sources or web search"
        }
      ]
    },
    "answer": {
      "ci": "r2",
      "know": "r3",
      "fn": "r1"
    },
    "explanation": "Tools let a model act on external systems. Code Interpreter handles data analysis and files, knowledge and web search tools provide information, and custom functions or APIs connect the agent to business systems. When tools are enabled, the model decides when to call them.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-46",
    "title": "Publishing the agent",
    "skill": "Create a lightweight client application for an agent",
    "type": "mc",
    "prompt": "What is the main outcome of publishing an agent in Microsoft Foundry?",
    "options": [
      {
        "id": "a",
        "text": "The agent becomes free to run, whatever its token and tool usage"
      },
      {
        "id": "b",
        "text": "The agent becomes a managed Azure resource with a stable endpoint that other apps can call, without exposing your project or source code"
      },
      {
        "id": "c",
        "text": "The agent can then be used only inside the Foundry portal playground, not from other applications"
      },
      {
        "id": "d",
        "text": "The agent's model is retrained on the conversations it has had"
      }
    ],
    "answer": "b",
    "explanation": "Publishing turns the agent into a shareable Azure resource with a stable endpoint, so you can integrate it into apps. Usage still costs money for model tokens, tools, and connected data services.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-19",
    "title": "A client for an agent",
    "skill": "Create a lightweight client application for an agent",
    "type": "mc",
    "prompt": "A Python app should talk to an existing Foundry agent named helpdesk-agent. Using the Foundry Projects SDK (azure-ai-projects), which approach matches the Learn example?",
    "options": [
      {
        "id": "a",
        "text": "Create an AIProjectClient with the project endpoint and DefaultAzureCredential, get an OpenAI client bound to the agent, then create a conversation and a response"
      },
      {
        "id": "b",
        "text": "Call the Azure Speech SDK's SpeechRecognizer with the agent name as the audio file"
      },
      {
        "id": "c",
        "text": "Upload the agent definition to a storage account and wait for an email"
      },
      {
        "id": "d",
        "text": "Send the agent's instructions as the user prompt to a model deployment, which turns the model into the agent"
      }
    ],
    "answer": "a",
    "explanation": "The Projects SDK connects to the project endpoint with an Entra ID credential. project_client.get_openai_client(agent_name=...) binds an OpenAI-compatible client to the agent, and responses are created within a conversation. This calls the agent with its tools and instructions, not just a bare model.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-20",
    "title": "Flexible or deterministic?",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "scenario",
    "prompt": "An automated pipeline must detect the language of each support ticket and return the same structured result (language code and confidence score) every time for the same input. Which approach fits best?",
    "options": [
      {
        "id": "a",
        "text": "Prompt a general-purpose model through the Responses API and parse its free-text reply"
      },
      {
        "id": "b",
        "text": "Use the Azure Language SDK (Azure Language in Foundry Tools), which returns structured, deterministic results"
      },
      {
        "id": "c",
        "text": "Use the chat playground, because it supports follow-up questions"
      },
      {
        "id": "d",
        "text": "Use an image-generation model to render the ticket and read it back"
      }
    ],
    "answer": "b",
    "explanation": "Foundry offers two approaches to text analysis. General-purpose models are flexible and driven by prompts, but their output can vary between calls. Azure Language's purpose-built analyzers return consistent, structured output such as an ISO 639-1 code and a confidence score, which suits automated pipelines.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-47",
    "title": "Redact before you store",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "mc",
    "prompt": "A Python app uses TextAnalyticsClient from the Azure Language SDK. Which method returns both a redacted version of the text and a list of personal details found, such as names, phone numbers, and addresses?",
    "options": [
      {
        "id": "a",
        "text": "detect_language()"
      },
      {
        "id": "b",
        "text": "recognize_pii_entities()"
      },
      {
        "id": "c",
        "text": "responses.create()"
      },
      {
        "id": "d",
        "text": "SpeechSynthesizer.speak_text()"
      }
    ],
    "answer": "b",
    "explanation": "recognize_pii_entities() finds personally identifiable information, returns each entity's category and confidence, and provides redacted_text. detect_language() returns the primary language and a confidence score. The client object is created with your Foundry resource endpoint and a credential.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-48",
    "title": "Language tools for an agent",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "mc",
    "prompt": "An agent needs consistent entity recognition and PII detection as part of its workflow. What does the Azure Language MCP server provide?",
    "options": [
      {
        "id": "a",
        "text": "It exposes Azure Language capabilities to agents as tools through the Model Context Protocol, so no custom integration code is needed"
      },
      {
        "id": "b",
        "text": "It replaces the agent's generative model with a rules engine"
      },
      {
        "id": "c",
        "text": "It requires a separate Azure Language resource in addition to the Foundry resource"
      },
      {
        "id": "d",
        "text": "It stores every agent conversation permanently so that the language model can be retrained on it later"
      }
    ],
    "answer": "a",
    "explanation": "MCP is an open standard for connecting agents to tools and data. The agent is the MCP client and the server exposes capabilities. In the Foundry playground you add the Azure Language MCP server as a tool using your Foundry resource name, and no separate Language resource is needed.",
    "learn": {
      "title": "Use Azure Language with an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/4-language-mcp"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-21",
    "title": "Talking with the agent",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "mc",
    "prompt": "You want a real-time spoken conversation with an AI agent: the user speaks, the agent reasons with a generative model, and it replies with speech, including handling interruptions. What does Azure Speech Voice Live provide?",
    "options": [
      {
        "id": "a",
        "text": "Only offline batch transcription of recorded files, with results returned asynchronously later"
      },
      {
        "id": "b",
        "text": "A text-only chat API that needs a separate speech pipeline"
      },
      {
        "id": "c",
        "text": "A fully managed speech-to-speech service that combines speech recognition, a generative model, and speech synthesis in one real-time API"
      },
      {
        "id": "d",
        "text": "A storage service that keeps audio recordings and transcripts together for later batch analysis"
      }
    ],
    "answer": "c",
    "explanation": "Speech-to-speech chains speech to text, reasoning, and text to speech. Voice Live manages this in one service, and you choose a generative model for it. You can also turn on Voice mode for a Foundry agent so the speech configuration lives in the agent. The azure-ai-voicelive Python package handles streaming and interruptions in code.",
    "learn": {
      "title": "Creating a speech-capable agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/4-voice-live"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-22",
    "title": "Azure Speech in a small app",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "match",
    "prompt": "Match each Azure Speech SDK class with its role in a Python app (azure-cognitiveservices-speech).",
    "options": {
      "left": [
        {
          "id": "cfg",
          "text": "SpeechConfig"
        },
        {
          "id": "audio",
          "text": "AudioConfig / AudioOutputConfig"
        },
        {
          "id": "rec",
          "text": "SpeechRecognizer"
        },
        {
          "id": "syn",
          "text": "SpeechSynthesizer"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Converts text into spoken audio with a chosen voice"
        },
        {
          "id": "r2",
          "text": "Holds the endpoint and credentials for connecting to Azure Speech"
        },
        {
          "id": "r3",
          "text": "Transcribes audio from a microphone or file into text"
        },
        {
          "id": "r4",
          "text": "Chooses the audio input or output, such as the default microphone, speaker, or a file"
        }
      ]
    },
    "answer": {
      "cfg": "r2",
      "audio": "r4",
      "rec": "r3",
      "syn": "r1"
    },
    "explanation": "A Speech app first creates a SpeechConfig with the Foundry resource endpoint and a key or Entra ID credential. It then picks audio input or output and uses a recogniser (speech to text) or a synthesiser (text to speech). The SDK handles networking, streaming, and response parsing.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-49",
    "title": "Why leave the playground?",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "mc",
    "prompt": "A team has tested Azure Speech - Text to Speech in the Foundry playground. Why would they move to the Text-to-Speech SDK?",
    "options": [
      {
        "id": "a",
        "text": "The SDK is needed before you can choose and preview a neural voice in the Foundry playground"
      },
      {
        "id": "b",
        "text": "The SDK replaces the need for Azure Speech models"
      },
      {
        "id": "c",
        "text": "The SDK stores synthesised audio permanently in Azure Storage"
      },
      {
        "id": "d",
        "text": "The SDK lets their own application generate speech, while handling authentication, network communication, and audio output"
      }
    ],
    "answer": "d",
    "explanation": "The playground is for experimenting with voices, speed, and pitch. The SDK brings the capability into application code, either in a client app that plays speech immediately or in a back-end service that writes audio files for later.",
    "learn": {
      "title": "Speech synthesis in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/3-speech-synthesis"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-23",
    "title": "An image in the prompt",
    "skill": "Interpret visual input in prompts by using a deployed multimodal model",
    "type": "multi",
    "prompt": "Using the Responses API with a vision-capable deployment, how can an app send an image along with a text question? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "As an image URL in the same request as the text"
      },
      {
        "id": "b",
        "text": "As base64-encoded image data in the same request as the text"
      },
      {
        "id": "c",
        "text": "By first converting the image to speech with Azure Speech"
      },
      {
        "id": "d",
        "text": "By attaching it as a resource tag on the deployment"
      }
    ],
    "answer": [
      "a",
      "b"
    ],
    "explanation": "One request can combine a text instruction with one or more images, sent as URLs or base64 data, and a multimodal model reasons over both together. Base64 turns binary image bytes into text that can travel inside JSON.",
    "learn": {
      "title": "Multimodal models for image analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/2-vision-enabled-models"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-24",
    "title": "New pictures from a prompt",
    "skill": "Create new visual outputs by using generative models",
    "type": "mc",
    "prompt": "For most new image-generation projects in Microsoft Foundry, which model family does Learn recommend starting with?",
    "options": [
      {
        "id": "a",
        "text": "The GPT-Image-1 family, especially GPT-Image-1.5"
      },
      {
        "id": "b",
        "text": "GPT-4.1-mini, because vision-enabled chat models are the recommended image generators"
      },
      {
        "id": "c",
        "text": "DALL-E 2, which Learn lists as the default for new projects"
      },
      {
        "id": "d",
        "text": "Sora 2, because it is Foundry's main still-image model"
      }
    ],
    "answer": "a",
    "explanation": "Learn recommends GPT-Image-1.5 for quality, editing support, and enterprise readiness. GPT-Image-1-Mini is a cheaper, faster option, and partner models such as FLUX are also in the catalog. Older study notes often mention DALL-E. GPT-Image-1 builds on those earlier models.",
    "learn": {
      "title": "Image generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/3-image-generation"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-50",
    "title": "Moving pictures take time",
    "skill": "Create new visual outputs by using generative models",
    "type": "rank",
    "prompt": "Put the steps for generating a video with a Sora deployment through the Foundry REST interface in order.",
    "options": [
      {
        "id": "create",
        "text": "Send a request that creates a video generation job and returns a job ID"
      },
      {
        "id": "poll",
        "text": "Poll the job status until it is completed"
      },
      {
        "id": "dl",
        "text": "Download the finished MP4"
      }
    ],
    "answer": [
      "create",
      "poll",
      "dl"
    ],
    "explanation": "Video generation is resource-intensive, so it runs as an asynchronous job, often taking one to five minutes. You need a Sora deployment in a supported region and an API key or Entra ID credential. Sora 2 supports text to video, image to video, and video remix.",
    "learn": {
      "title": "Video generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/4-video-generation"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-25",
    "title": "Which visual model?",
    "skill": "Build a lightweight application that includes vision capabilities",
    "type": "match",
    "prompt": "Match each app feature with the kind of Foundry model to deploy.",
    "options": {
      "left": [
        {
          "id": "ana",
          "text": "Explain the chart in an uploaded screenshot"
        },
        {
          "id": "img",
          "text": "Create an illustration for a newsletter from a description"
        },
        {
          "id": "vid",
          "text": "Produce an eight-second promotional clip from a prompt"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A video-generation model such as Sora 2"
        },
        {
          "id": "r2",
          "text": "A vision-enabled multimodal model such as GPT-4.1-mini"
        },
        {
          "id": "r3",
          "text": "An image-generation model such as GPT-Image-1.5"
        }
      ]
    },
    "answer": {
      "ana": "r2",
      "img": "r3",
      "vid": "r1"
    },
    "explanation": "Multimodal models analyse images and answer in text. Image-generation models create or edit images. Video models create clips through an asynchronous job. In each case the app authenticates to the Foundry resource and passes the deployment name.",
    "learn": {
      "title": "Multimodal models for image analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/2-vision-enabled-models"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-26",
    "title": "More than reading the page",
    "skill": "Extract information from documents and forms by using Azure Content Understanding in Foundry Tools",
    "type": "mc",
    "prompt": "What is the key advantage of Azure Content Understanding over basic OCR when processing invoices?",
    "options": [
      {
        "id": "a",
        "text": "It skips image preprocessing, so text is extracted faster"
      },
      {
        "id": "b",
        "text": "It only works on invoices that use one fixed template"
      },
      {
        "id": "c",
        "text": "It applies a schema to understand document structure and map values to defined fields, even when labels differ or are missing"
      },
      {
        "id": "d",
        "text": "It translates the invoice into another language before extracting text"
      }
    ],
    "answer": "c",
    "explanation": "Basic OCR reads text but does not understand meaning or relationships. Content Understanding uses OCR plus language and multimodal models, and applies a schema semantically. Invoice No., Invoice #, or an unlabelled number can all map to InvoiceNumber, including nested fields such as line items.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-52",
    "title": "The analyzer's job",
    "skill": "Extract information from documents and forms by using Azure Content Understanding in Foundry Tools",
    "type": "mc",
    "prompt": "In Azure Content Understanding, what does an analyzer do?",
    "options": [
      {
        "id": "a",
        "text": "It stores extracted data in a database for reporting"
      },
      {
        "id": "b",
        "text": "It defines how content is processed and which structured fields are returned, applying the same schema to every request"
      },
      {
        "id": "c",
        "text": "It converts the JSON output of each analysis into a formatted PDF report for business users"
      },
      {
        "id": "d",
        "text": "It trains a new foundation model from each uploaded document"
      }
    ],
    "answer": "b",
    "explanation": "An analyzer takes input, applies AI analysis with its schema, and returns structured JSON with fields, values, and confidence scores. You can use prebuilt analyzers, such as prebuilt-invoice, or create custom analyzers for your own schema.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-27",
    "title": "An analyzer for every medium",
    "skill": "Extract information from images, audio, and video by using Content Understanding",
    "type": "match",
    "prompt": "Match each content type with the prebuilt Content Understanding analyzer ID that Learn uses for it.",
    "options": {
      "left": [
        {
          "id": "inv",
          "text": "A supplier invoice PDF"
        },
        {
          "id": "aud",
          "text": "A recorded voicemail"
        },
        {
          "id": "vid",
          "text": "A recorded team meeting"
        },
        {
          "id": "img",
          "text": "A photo from a conference-room camera"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "prebuilt-videoSearch"
        },
        {
          "id": "r2",
          "text": "prebuilt-imageSearch"
        },
        {
          "id": "r3",
          "text": "prebuilt-invoice"
        },
        {
          "id": "r4",
          "text": "prebuilt-audioSearch"
        }
      ]
    },
    "answer": {
      "inv": "r3",
      "aud": "r4",
      "vid": "r1",
      "img": "r2"
    },
    "explanation": "Content Understanding handles documents, images, audio, and video with the same ingest, analyse, and return-structured-output workflow. With a schema, a voicemail can yield caller, summary, requested actions, and callback number, and a meeting image can yield attendance counts.",
    "learn": {
      "title": "Extract information from audio and video",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/3-audio-video"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-28",
    "title": "A small extraction app",
    "skill": "Build a lightweight application with information extraction capabilities by using Content Understanding",
    "type": "mc",
    "prompt": "A Python app uses the Content Understanding SDK (azure-ai-contentunderstanding) to analyse an invoice from a URL. What happens after the content is submitted?",
    "options": [
      {
        "id": "a",
        "text": "The analysis runs asynchronously, so the app polls until the job completes and then reads the JSON result"
      },
      {
        "id": "b",
        "text": "The full result always returns immediately in the same response"
      },
      {
        "id": "c",
        "text": "The analyzer retrains itself on the submitted invoice"
      },
      {
        "id": "d",
        "text": "The result is written to a storage account, and the app must wait for an email confirmation"
      }
    ],
    "answer": "a",
    "explanation": "Content Understanding analysis is asynchronous: submit the content to an analyzer, poll the operation, then parse the JSON result (markdown, fields, values, and confidence). The app authenticates with the Foundry resource endpoint and an API key or Entra ID.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-53",
    "title": "One library for many agents",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "An organisation is building finance, facilities, and HR agents. Each needs reliable, permission-aware answers from internal documents. What does Foundry IQ offer?",
    "options": [
      {
        "id": "a",
        "text": "It trains a new foundation model from every document in the organisation"
      },
      {
        "id": "b",
        "text": "It replaces agents with a keyword search page that employees query directly instead of chatting"
      },
      {
        "id": "c",
        "text": "It requires a separate RAG pipeline to be built and maintained for each agent"
      },
      {
        "id": "d",
        "text": "A managed knowledge layer with reusable knowledge bases that several agents can query, with citations and source permissions respected"
      }
    ],
    "answer": "d",
    "explanation": "Foundry IQ is built on Azure AI Search. A knowledge base groups knowledge sources, such as SharePoint, Blob Storage, OneLake, existing search indexes, or web data. Agentic retrieval plans searches, ranks results, and returns cited evidence, so several agents can share one knowledge layer instead of separate pipelines.",
    "learn": {
      "title": "What is Foundry IQ?",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-54",
    "title": "Plan the knowledge base",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "multi",
    "prompt": "Which considerations does Learn recommend when planning a Foundry IQ knowledge base? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Scope: which questions the knowledge base should answer"
      },
      {
        "id": "b",
        "text": "Authority: which systems hold the approved source of truth"
      },
      {
        "id": "c",
        "text": "Freshness and access: how current the data must be and who may retrieve each item"
      },
      {
        "id": "d",
        "text": "Add every available source to one knowledge base so nothing is missed"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Good knowledge bases group sources that belong together. Consider scope, authority, freshness, metadata, content quality, and access. Unrelated or contradictory sources make retrieval less precise.",
    "learn": {
      "title": "Foundry IQ knowledge bases",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/3-knowledge-bases"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-55",
    "title": "Instructions for grounded answers",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "scenario",
    "prompt": "An agent has a Foundry IQ knowledge base connected as an MCP tool, but it sometimes answers from general knowledge. What should you change first?",
    "options": [
      {
        "id": "a",
        "text": "Raise the temperature so the agent explores more of the knowledge base and gives broader, more creative answers"
      },
      {
        "id": "b",
        "text": "Update the agent's instructions: say when to use the knowledge base, base claims on retrieved content, cite sources, and say 'I don't know' when evidence is missing"
      },
      {
        "id": "c",
        "text": "Remove the knowledge base and paste every document into the user prompt"
      },
      {
        "id": "d",
        "text": "Give the agent's identity access to every document in the company so it always finds something"
      }
    ],
    "answer": "b",
    "explanation": "Connecting a knowledge base does not guarantee the agent uses it. Instructions should define when to retrieve, how to use and cite evidence, and what to do when evidence is missing. Identities should have only the permissions they need, and testing should include content that tries to change the agent's instructions.",
    "learn": {
      "title": "Connect an agent to Foundry IQ",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/4-connect-agents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-56",
    "title": "The caller who pauses",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "scenario",
    "prompt": "A Foundry voice agent uses Basic turn detection. Callers who pause mid-sentence to find a booking number get interrupted by the agent. What should you adjust first?",
    "options": [
      {
        "id": "a",
        "text": "Choose a slower-speaking voice so users have more time to finish their sentences before it replies"
      },
      {
        "id": "b",
        "text": "Add more interim responses such as 'One moment...'"
      },
      {
        "id": "c",
        "text": "Increase the silence duration in the turn detection settings, or try semantic turn detection"
      },
      {
        "id": "d",
        "text": "Switch the agent's interaction mode from voice to text"
      }
    ],
    "answer": "c",
    "explanation": "Turn detection decides when the caller has finished. With Basic detection, a longer silence duration allows natural pauses but can delay replies. Azure semantic detection uses the meaning of the speech instead. Voice choice changes the sound, not the timing. An existing agent's interaction mode cannot be switched between text and voice.",
    "learn": {
      "title": "Test and improve a voice agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/4-test-improve-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-57",
    "title": "Explaining is not doing",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "A voice agent for a shop has returns-policy instructions but no connected tools. A caller asks it to issue a refund now. What is the right behaviour?",
    "options": [
      {
        "id": "a",
        "text": "Explain that it cannot issue refunds and point the caller to the support team or process that can"
      },
      {
        "id": "b",
        "text": "Confirm the refund is complete, because the item meets the policy"
      },
      {
        "id": "c",
        "text": "Ask for the caller's card details so it can process the refund in the conversation"
      },
      {
        "id": "d",
        "text": "End the call without explanation"
      }
    ],
    "answer": "a",
    "explanation": "Learn stresses separating advice from action. An agent should not claim to complete an action it has no tool for, and should avoid collecting unnecessary sensitive data. Guardrails in the instructions should cover this, and real actions need tools, permissions, and confirmation.",
    "learn": {
      "title": "Configure a voice agent for a scenario",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-58",
    "title": "Written for the ear",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "mc",
    "prompt": "A voice agent gives accurate but long answers that callers struggle to follow. Which instruction change helps most?",
    "options": [
      {
        "id": "a",
        "text": "Format every answer as a detailed markdown table"
      },
      {
        "id": "b",
        "text": "Explain every policy detail before letting the caller respond"
      },
      {
        "id": "c",
        "text": "Switch to a different voice"
      },
      {
        "id": "d",
        "text": "Reply in one or two short sentences and ask one question at a time"
      }
    ],
    "answer": "d",
    "explanation": "Callers cannot scan or scroll. Voice instructions should ask for short replies, one question at a time, and clarification instead of guesses. Response length belongs in the instructions, because changing the voice changes only how the answer sounds.",
    "learn": {
      "title": "Configure a voice agent for a scenario",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-32",
    "title": "A last check before you demo",
    "skill": "Responsible use when implementing Foundry solutions",
    "type": "multi",
    "prompt": "Before demoing a knowledge-grounded Foundry agent, which tests are worth running? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Questions the knowledge base cannot answer, to check the agent admits it does not know"
      },
      {
        "id": "b",
        "text": "Questions from users with different permissions, to check they only see what they are allowed to"
      },
      {
        "id": "c",
        "text": "Content that tries to change the agent's instructions, to check it resists"
      },
      {
        "id": "d",
        "text": "Only the single question used to build the demo, since it already works"
      },
      {
        "id": "e",
        "text": "Separate checks of retrieval quality and of the final answer's groundedness and citations"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Learn recommends realistic tests: clear questions, multi-source questions, ambiguous ones, unanswerable ones, different permissions, and attempts to override instructions. Evaluate retrieval and response separately, and keep monitoring after launch.",
    "learn": {
      "title": "Connect an agent to Foundry IQ",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/4-connect-agents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-59",
    "title": "Where the bill is tied",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "match",
    "prompt": "Match each level of Azure's organisation with its role.",
    "options": {
      "left": [
        {
          "id": "tenant",
          "text": "Tenant"
        },
        {
          "id": "sub",
          "text": "Subscription"
        },
        {
          "id": "rg",
          "text": "Resource group"
        },
        {
          "id": "res",
          "text": "Resource"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A folder of related items managed together, with its own permissions and policies"
        },
        {
          "id": "r2",
          "text": "An individual service you create, such as a storage account or a Foundry resource"
        },
        {
          "id": "r3",
          "text": "The organisation's home base and identity, holding users, groups, and policies"
        },
        {
          "id": "r4",
          "text": "A billing container that links usage to payment and sets cost and quota limits"
        }
      ]
    },
    "answer": {
      "tenant": "r3",
      "sub": "r4",
      "rg": "r1",
      "res": "r2"
    },
    "explanation": "Azure is organised as tenant, then subscription, then resource group, then resource. A tenant is the organisation's identity home in Microsoft's cloud. One tenant can hold many subscriptions, each a billing container with its own limits on cost, quotas, and access. Resource groups hold related resources, and a resource is any individual service, such as a Foundry resource.",
    "learn": {
      "title": "Understand Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/2-what-is-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-60",
    "title": "Which side is the server?",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "mc",
    "prompt": "A chat app sends a user's prompt to a model in Microsoft Foundry and shows the reply. In client-server terms, what is the server?",
    "options": [
      {
        "id": "a",
        "text": "The chat app that the user types prompts into"
      },
      {
        "id": "b",
        "text": "The model deployment that answers the requests"
      },
      {
        "id": "c",
        "text": "The .env file that holds the endpoint settings"
      },
      {
        "id": "d",
        "text": "The browser tab that displays the Foundry portal"
      }
    ],
    "answer": "b",
    "explanation": "A client application sends requests and gets results back from a model hosted on the server, or back end. In Foundry, that server is your model deployment, and the chat app is the client. Foundry itself is a platform as a service (PaaS) for building, deploying, and managing AI apps and agents.",
    "learn": {
      "title": "Microsoft Foundry for AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/4-microsoft-foundry"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-61",
    "title": "What deploying sets in motion",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "multi",
    "prompt": "A developer deploys a model from the Foundry catalog. Which of these does the deployment itself do? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Compute resources are allocated to run the model"
      },
      {
        "id": "b",
        "text": "An endpoint is created to call the model securely"
      },
      {
        "id": "c",
        "text": "The model is retrained on your project's own files"
      },
      {
        "id": "d",
        "text": "A copy of the model is downloaded to every client"
      },
      {
        "id": "e",
        "text": "Monitoring of usage, latency, errors, and cost begins"
      }
    ],
    "answer": [
      "a",
      "b",
      "e"
    ],
    "explanation": "Deploying a model allocates compute (CPUs or GPUs, memory, networking, and scaling rules), creates an API endpoint, fixes configuration such as the model version and safety settings, and starts monitoring and logging. It doesn't retrain the model, and clients call the endpoint rather than downloading a copy.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-62",
    "title": "Sold by Azure, or from the community?",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "scenario",
    "prompt": "A regulated team wants a catalog model with enterprise-grade SLAs, preconfigured security, and tight Azure integration. Which group of models in the Foundry catalog fits that need best?",
    "options": [
      {
        "id": "a",
        "text": "Partner and community models, because open-source models always carry the strongest SLAs"
      },
      {
        "id": "b",
        "text": "Any model at all, because each catalog model has the same SLA once it has been deployed"
      },
      {
        "id": "c",
        "text": "Only models the team fine-tunes itself, because catalog models never include an SLA"
      },
      {
        "id": "d",
        "text": "Models sold directly by Azure, hosted by Microsoft under the Microsoft Product Terms"
      }
    ],
    "answer": "d",
    "explanation": "The Foundry catalog has two broad groups. Models sold directly by Azure are hosted by Microsoft under the Microsoft Product Terms, and come with enterprise-grade SLAs, ready-made security settings, and alignment with compliance needs. Partner and community models widen the choice for experimentation and specialised tasks. Some models are also limited by region and quota.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-63",
    "title": "Not every model, everywhere",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "tf",
    "prompt": "Some models in the Foundry model catalog can only be deployed in certain regions, and deployments are subject to quota limits.",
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
    "explanation": "True. Some models are only offered in certain regions, and deployments are bound by quota. Deployment-level quotas, such as a tokens-per-minute allocation, also cap how much work a deployment can do before requests are throttled.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-64",
    "title": "The name that didn't match",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "scenario",
    "prompt": "A text analysis app loads settings with load_dotenv(). The .env file defines LANGUAGE_KEY, but the code calls os.getenv(\"API_KEY\"), and the client fails because the key is missing. What is the fix?",
    "options": [
      {
        "id": "a",
        "text": "Use the same variable name in both places, because each key in .env must match the name the code asks for"
      },
      {
        "id": "b",
        "text": "Move the key into the prompt text, because the Language service reads keys from the analysed text itself"
      },
      {
        "id": "c",
        "text": "Rename the .env file to .json, because load_dotenv() only reads JSON configuration files at runtime"
      },
      {
        "id": "d",
        "text": "Switch to temperature 0, because a lower temperature makes the client find environment variables"
      }
    ],
    "answer": "a",
    "explanation": "python-dotenv loads the .env file, and os.getenv() then reads each value by name, so the name in .env must match the name in the code exactly or the value is missing at runtime. In production, keep secrets in Azure Key Vault and read them with a managed identity rather than shipping a .env file.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-65",
    "title": "What language was that?",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "mc",
    "prompt": "A support inbox receives messages in many languages, and each one must be routed to the right regional team before anything else happens. Which Azure Language result does the app need for each message?",
    "options": [
      {
        "id": "a",
        "text": "A translated copy of the text, with the original language name kept in a separate field"
      },
      {
        "id": "b",
        "text": "A sentiment label for each message, plus the language that the model was trained in"
      },
      {
        "id": "c",
        "text": "The language it found, its two-letter ISO 639-1 code, and a confidence score from 0 to 1"
      },
      {
        "id": "d",
        "text": "A list of the personal details found in the text, together with a redacted version"
      }
    ],
    "answer": "c",
    "explanation": "Language detection takes a batch of text and, for each item, returns the language it found, its ISO 639-1 code, and a 0-to-1 confidence score, which is exactly what routing needs. Translation, sentiment, and PII redaction are separate features. Prebuilt Language features give predictable, structured output, unlike the freer and more variable replies of a general-purpose model.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-66",
    "title": "No second resource needed",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "tf",
    "prompt": "Before a Foundry agent can use the Azure Language MCP server, you must create a separate Azure Language resource and connect the agent to it.",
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
    "explanation": "False. A Foundry resource already includes access to the Language tools, so no separate Azure Language resource is needed for the Azure Language MCP server. In the playground you add Azure Language in Foundry Tools as a tool, and the connection uses your Foundry resource name.",
    "learn": {
      "title": "Use Azure Language with an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/4-language-mcp"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-67",
    "title": "Who asks and who answers",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "match",
    "prompt": "Match each part of the Model Context Protocol (MCP) picture with its role.",
    "options": {
      "left": [
        {
          "id": "client",
          "text": "MCP client"
        },
        {
          "id": "server",
          "text": "MCP server"
        },
        {
          "id": "lang",
          "text": "Azure Language MCP server"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A managed service that exposes Azure Language features, such as entity recognition and PII detection, as tools"
        },
        {
          "id": "r2",
          "text": "The agent, or the app hosting it, that discovers the available tools and sends requests"
        },
        {
          "id": "r3",
          "text": "Any service that exposes tools, data, or actions and returns a structured result"
        }
      ]
    },
    "answer": {
      "client": "r2",
      "server": "r3",
      "lang": "r1"
    },
    "explanation": "MCP is an open standard for how agents connect to tools and data, a bit like a universal adapter. The client is the agent, or the host application. The server exposes tools, data, or actions and returns structured results. The Azure Language MCP server is a managed MCP server for Azure Language, so the agent doesn't call the REST API directly or manage tokens in its code.",
    "learn": {
      "title": "Use Azure Language with an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/4-language-mcp"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-68",
    "title": "No promise of when",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "mc",
    "prompt": "A developer submits a batch transcription job and wants the app to block on the call until the transcript comes back. Why is that a poor design?",
    "options": [
      {
        "id": "a",
        "text": "Batch jobs can only read audio that is streamed from a microphone, never stored files"
      },
      {
        "id": "b",
        "text": "Batch transcription returns the speech as synthesised audio rather than as text"
      },
      {
        "id": "c",
        "text": "Jobs are scheduled on a best-effort basis, so there's no estimate of when one starts"
      },
      {
        "id": "d",
        "text": "Each batch job must first be approved by an administrator in the Azure portal"
      }
    ],
    "answer": "c",
    "explanation": "Batch transcription works on stored audio that you point to with a SAS URI, and it is meant to run asynchronously. Jobs are scheduled on a best-effort basis: most start within a few minutes, but there's no guaranteed time for a job to begin running, so the app should submit the job and check back for results. Real-time transcription is the option for live microphone or stream input.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-69",
    "title": "Captions while you speak",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "mc",
    "prompt": "A presenter wants captions to appear on screen while they are still speaking during a live demo. Which Azure Speech approach fits, and how does the audio reach the service?",
    "options": [
      {
        "id": "a",
        "text": "Batch transcription: upload the recording after the demo with a SAS URI, then wait"
      },
      {
        "id": "b",
        "text": "Speech synthesis: send the slide notes to a neural voice that reads them aloud live"
      },
      {
        "id": "c",
        "text": "Key phrase extraction: analyse the slide notes so the main points show as captions"
      },
      {
        "id": "d",
        "text": "Real-time transcription: the app streams microphone audio and gets text back as it goes"
      }
    ],
    "answer": "d",
    "explanation": "Real-time speech to text suits presentations, demos, and any live speaker: the app listens to a microphone (or another audio input), streams the audio to Azure Speech, and receives transcribed text as it is recognised. For long input, the app uses continuous recognition with event handlers rather than a single request. Batch transcription is for stored recordings and runs asynchronously, and speech synthesis goes the other way, from text to audio.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-70",
    "title": "Speech settings inside the agent",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "mc",
    "prompt": "A team turns on Voice mode for an existing Foundry agent, instead of configuring speech in its own app code. What does it gain?",
    "options": [
      {
        "id": "a",
        "text": "The agent no longer needs a deployed model, because Voice mode answers from recorded phrases"
      },
      {
        "id": "b",
        "text": "The agent switches to batch transcription, so callers receive their answers by email later on"
      },
      {
        "id": "c",
        "text": "Voice Live settings live in the agent definition, so the client needs less code"
      },
      {
        "id": "d",
        "text": "The agent's instructions are deleted, because a voice agent takes its rules from the caller"
      }
    ],
    "answer": "c",
    "explanation": "Turning on Voice mode builds Azure Speech Voice Live into the agent definition. The speech settings then travel with the agent, so a client app needs much less speech code of its own. A custom Python client can still connect, using the azure-ai-voicelive package with helpers such as pyaudio, python-dotenv, and azure-identity.",
    "learn": {
      "title": "Creating a speech-capable agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/4-voice-live"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-71",
    "title": "Lighter and quicker brushes",
    "skill": "Create new visual outputs by using generative models",
    "type": "scenario",
    "prompt": "An app creates many quick draft thumbnails, and lower latency and cost matter more than the highest image fidelity. Which Foundry model is the best fit?",
    "options": [
      {
        "id": "a",
        "text": "Sora 2, which produces short clips that can be cut into still thumbnails"
      },
      {
        "id": "b",
        "text": "GPT-Image-1-Mini, a lighter, more cost-efficient version of GPT-Image-1"
      },
      {
        "id": "c",
        "text": "GPT-4.1-nano, which describes images in text and returns them as pictures"
      },
      {
        "id": "d",
        "text": "prebuilt-imageSearch, which generates images from Content Understanding"
      }
    ],
    "answer": "b",
    "explanation": "The GPT-Image-1 family is the usual starting point for image generation, with GPT-Image-1.5 for the best quality and editing. GPT-Image-1-Mini handles the same core tasks but is tuned for lower latency and cost, which suits high-volume drafts. Third-party image models, such as the FLUX family from Black Forest Labs, are also in Foundry.",
    "learn": {
      "title": "Image generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/3-image-generation"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-72",
    "title": "Pictures inside JSON",
    "skill": "Build a lightweight application that includes vision capabilities",
    "type": "mc",
    "prompt": "An app asks a Foundry model for an image through the Responses API's image_generation tool. Why does the image come back as base64 text that the app must decode before saving it?",
    "options": [
      {
        "id": "a",
        "text": "Base64 compresses the image, so the response downloads faster than a PNG file would"
      },
      {
        "id": "b",
        "text": "Base64 encrypts the image, so that only a client holding the project key can view it"
      },
      {
        "id": "c",
        "text": "Base64 is a vector format, so the picture can be resized later without losing detail"
      },
      {
        "id": "d",
        "text": "API replies are JSON text, so the binary image is encoded as ASCII to travel inside it"
      }
    ],
    "answer": "d",
    "explanation": "Images are binary data, but JSON and URLs carry only text. Base64 converts binary bytes into plain ASCII so the picture can be embedded in the API response; the app decodes it back to bytes and writes a PNG file. Base64 makes data larger rather than smaller, and it is an encoding, not encryption.",
    "learn": {
      "title": "Image generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/3-image-generation"
    },
    "flavor": "",
    "technical": true,
    "section": "foundry"
  },
  {
    "id": "fy-73",
    "title": "What Sora can start from",
    "skill": "Create new visual outputs by using generative models",
    "type": "multi",
    "prompt": "A team has a written brief, a product photo, and last month's launch video. Which of these could Sora 2 use as the starting point for a new clip? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The sales spreadsheet behind the launch"
      },
      {
        "id": "b",
        "text": "The written brief, used as a text prompt"
      },
      {
        "id": "c",
        "text": "A JSON schema from Content Understanding"
      },
      {
        "id": "d",
        "text": "The product photo, animated into a clip"
      },
      {
        "id": "e",
        "text": "Last month's launch video, to remix it"
      }
    ],
    "answer": [
      "b",
      "d",
      "e"
    ],
    "explanation": "Sora 2 can generate video from text, from an image, or from an existing video (a remix), and it can add generated audio. A spreadsheet or an extraction schema isn't a creative input for it. Video generation runs as an asynchronous job that typically takes a few minutes, so the app polls for completion before downloading the result.",
    "learn": {
      "title": "Video generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/4-video-generation"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-74",
    "title": "Same field, different labels",
    "skill": "Extract information from documents and forms by using Azure Content Understanding in Foundry Tools",
    "type": "scenario",
    "prompt": "Invoices from three suppliers label the same value 'Invoice No.', 'Invoice #', or nothing at all. The Content Understanding schema has one field, InvoiceNumber. What should the team expect?",
    "options": [
      {
        "id": "a",
        "text": "Map all three to InvoiceNumber, because schemas are applied by meaning, not just by matching labels"
      },
      {
        "id": "b",
        "text": "Extract only the supplier whose label matches exactly, and leave InvoiceNumber empty for the others"
      },
      {
        "id": "c",
        "text": "Create three separate fields automatically, one for each label, because a schema can't merge them"
      },
      {
        "id": "d",
        "text": "Reject the unlabelled invoice, because a field can only be found when a printed label sits beside it"
      }
    ],
    "answer": "a",
    "explanation": "A Content Understanding schema lists the fields you want and their structure, including nested fields. Schemas are applied by meaning, so 'Invoice No.', 'Invoice #', or an unlabelled number can all map to InvoiceNumber when the analyzer judges they are the same concept. Results come back as JSON with fields, values, and confidence scores.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-75",
    "title": "Counting the room",
    "skill": "Extract information from images by using Content Understanding",
    "type": "mc",
    "prompt": "A facilities team wants each conference-room camera image turned into data: the location, the in-person and remote attendee counts, and the total. What should it define for Content Understanding?",
    "options": [
      {
        "id": "a",
        "text": "A system prompt for an image model, so it draws a new picture of the meeting room"
      },
      {
        "id": "b",
        "text": "A knowledge base in Foundry IQ, so an agent can count attendees using a web search"
      },
      {
        "id": "c",
        "text": "A schema listing those fields, so the analyzer returns each one as structured data"
      },
      {
        "id": "d",
        "text": "A batch transcription job, so the camera image is converted into text with a SAS URI"
      }
    ],
    "answer": "c",
    "explanation": "Content Understanding extracts whatever the schema asks for. For a conference-room camera image, a schema of location, in-person attendees, remote attendees, and total attendees returns those values as structured data. For a video of the same meeting, the schema could add attendance over time, who spoke, a summary, and assigned actions.",
    "learn": {
      "title": "Extract information from audio and video",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/3-audio-video"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-76",
    "title": "The voicemail, without listening",
    "skill": "Extract information from audio and video by using Content Understanding",
    "type": "mc",
    "prompt": "A manager wants each voicemail turned into the caller's name, a short summary, requested actions, and a callback number, without listening to every message. Which approach fits?",
    "options": [
      {
        "id": "a",
        "text": "Send each file to speech synthesis, then read the returned audio back to the manager"
      },
      {
        "id": "b",
        "text": "Apply an audio analyzer with a schema of those fields, then use the JSON results"
      },
      {
        "id": "c",
        "text": "Run language detection on each recording, then use the ISO code as the message summary"
      },
      {
        "id": "d",
        "text": "Use an image-generation model to draw each call, then extract its text with OCR later"
      }
    ],
    "answer": "b",
    "explanation": "For audio, you define a schema of the insights you need, such as caller, summary, requested actions, callback number, and other contact details, and Content Understanding returns them from each recording as JSON for downstream processing. The prebuilt audio analyzer can also return a transcript. You can try it in the Foundry portal before automating it in code.",
    "learn": {
      "title": "Extract information from audio and video",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/3-audio-video"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-77",
    "title": "Where knowledge can come from",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "multi",
    "prompt": "A company keeps policies in SharePoint, manuals in Blob Storage, analytics data in OneLake, and support tickets in an existing Azure AI Search index. Its call centre also has calls in progress. Which could feed a Foundry IQ knowledge base? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The existing Azure AI Search index of tickets"
      },
      {
        "id": "b",
        "text": "The product manuals stored in Blob Storage"
      },
      {
        "id": "c",
        "text": "The calls happening live in the call centre"
      },
      {
        "id": "d",
        "text": "The policy documents held in SharePoint"
      },
      {
        "id": "e",
        "text": "The analytics data that sits in OneLake"
      }
    ],
    "answer": [
      "a",
      "b",
      "d",
      "e"
    ],
    "explanation": "Foundry IQ knowledge bases can draw on existing Azure AI Search indexes, documents in Azure Blob Storage, SharePoint content, data in OneLake, and public web content, and the supported list grows over time. A live phone call isn't stored content an agent can retrieve from. When choosing sources, ask where the trusted copy of the data lives, how fresh it must be, and which permissions apply.",
    "learn": {
      "title": "Foundry IQ knowledge bases",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/3-knowledge-bases"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-78",
    "title": "Letting the project read the index",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "scenario",
    "prompt": "A Foundry IQ resource is set up on Azure AI Search, but retrieval fails when the team tests the agent in the playground. Which access step is most likely missing?",
    "options": [
      {
        "id": "a",
        "text": "Give every user the Owner role on the subscription, so the agent can read any index in the tenant"
      },
      {
        "id": "b",
        "text": "Store the search admin key in the agent's instructions, so the model can send it with each query"
      },
      {
        "id": "c",
        "text": "Put a Delete lock on the Azure AI Search resource, so the index can't be removed during testing"
      },
      {
        "id": "d",
        "text": "Give the project's managed identity the Search Index Data Reader role on the search service"
      }
    ],
    "answer": "d",
    "explanation": "The Foundry project reaches the search service through its managed identity, so that identity needs the Search Index Data Reader role on the Azure AI Search resource before the agent can retrieve knowledge. Broad Owner rights are far more than it needs, a lock doesn't grant access, and keys or other secrets never belong in prompts or instructions.",
    "learn": {
      "title": "What is Foundry IQ?",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-79",
    "title": "Two checks, not one",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "An agent connected to a Foundry IQ knowledge base gave a wrong answer. What is the best way to find out what went wrong?",
    "options": [
      {
        "id": "a",
        "text": "Check retrieval and the response separately: the evidence first, then the answer and citations"
      },
      {
        "id": "b",
        "text": "Raise the temperature and ask again, because a more creative response usually corrects a wrong retrieval"
      },
      {
        "id": "c",
        "text": "Judge only the final wording, because whatever was retrieved never affects how grounded the answer is"
      },
      {
        "id": "d",
        "text": "Delete the knowledge base and rebuild it, because one wrong answer shows the index is entirely corrupt"
      }
    ],
    "answer": "a",
    "explanation": "Evaluate retrieval and the response separately. First ask whether Foundry IQ returned relevant, current, and authorised evidence. Then ask whether the agent's answer is grounded in that evidence, relevant, complete, and correctly cited. Good test sets also include questions the knowledge base can't answer and text that tries to override instructions.",
    "learn": {
      "title": "Connect an agent to Foundry IQ",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/4-connect-agents"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-80",
    "title": "No switching the mode later",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "tf",
    "prompt": "You can take an existing text-based Foundry agent and change its interaction mode to Voice later in its settings.",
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
    "explanation": "False. An agent created for text can't be switched to voice afterwards. A voice agent is created with its Interaction mode set to Voice from the start, along with a name and a goal. Whether voice agents are available also depends on your project, subscription, and region.",
    "learn": {
      "title": "Explore and create a voice agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/2-explore-create-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-81",
    "title": "Five parts of a voice agent's brief",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "match",
    "prompt": "Match each section of a Foundry voice agent's default instructions with what it covers.",
    "options": {
      "left": [
        {
          "id": "pers",
          "text": "Personality"
        },
        {
          "id": "env",
          "text": "Environment"
        },
        {
          "id": "tone",
          "text": "Tone"
        },
        {
          "id": "guard",
          "text": "Guardrails"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Speaking style and turn-taking, such as short replies and stopping when interrupted"
        },
        {
          "id": "r2",
          "text": "Limits on accuracy, safety, and actions, such as not inventing facts"
        },
        {
          "id": "r3",
          "text": "The assistant's identity and character"
        },
        {
          "id": "r4",
          "text": "The spoken setting, what is known about the caller, and details to confirm"
        }
      ]
    },
    "answer": {
      "pers": "r3",
      "env": "r4",
      "tone": "r1",
      "guard": "r2"
    },
    "explanation": "The default instructions have five sections: Personality (who the assistant is), Environment (the spoken setting, what is known about the caller, language preferences, and details to confirm), Tone (speaking style and turn-taking), Goal (the purpose and flow of the conversation), and Guardrails (limits on accuracy, safety, and actions, including handing callers to a person).",
    "learn": {
      "title": "Configure a voice agent for a scenario",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  },
  {
    "id": "fy-82",
    "title": "Change one dial at a time",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "mc",
    "prompt": "A team is tuning a voice agent and wants to know which change actually improved it. How should it run its tests?",
    "options": [
      {
        "id": "a",
        "text": "Change every setting at once, so the best combination shows up after a single round of calls"
      },
      {
        "id": "b",
        "text": "Test only in the transcript view, because a speech-to-speech model's audio adds nothing to review"
      },
      {
        "id": "c",
        "text": "Change one setting at a time, rerun the same tests, and note which agent version was tested"
      },
      {
        "id": "d",
        "text": "Avoid saving between tests, because each save deletes the earlier versions of the voice agent"
      }
    ],
    "answer": "c",
    "explanation": "Change one setting between comparisons and rerun the same test cases, so any difference has a single cause. Each save creates a new agent version and the playground uses the latest saved settings, so recording the version links each result to its change. With a native speech-to-speech model the transcript is a separate output, so it can't judge the spoken interaction on its own.",
    "learn": {
      "title": "Test and improve a voice agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/4-test-improve-voice-agent"
    },
    "flavor": "",
    "technical": false,
    "section": "foundry"
  }
];
