/* Generated from _src/concepts.py — original study notes; edit the Python source and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.concepts = {
  "cloud": {
    "overview": {
      "title": "General cloud theory in one page",
      "summary": [
        "Cloud computing means renting compute, storage, networking, and software over the internet, and paying for what you use instead of buying and running all of the hardware yourself.",
        "Three questions organise most of the theory: where the resources run (the cloud model), who looks after which layer (the shared responsibility model and service types), and what you gain (availability, scale, reliability, predictability, security, manageability, and efficiency)."
      ],
      "tips": [
        "When a question asks who is responsible, first pin down the service type, then remember that your data, devices, and identities are always yours.",
        "Words like 'always', 'never', and 'guaranteed' are often a sign that an option is too strong."
      ],
      "learn": {
        "title": "Learning path: Describe cloud concepts",
        "url": "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
      }
    },
    "sections": {
      "basics": {
        "summary": "What the cloud is, the main ways to deploy it, and how paying for it differs from owning a datacenter.",
        "topics": [
          {
            "title": "What cloud computing is",
            "points": [
              "Services such as virtual machines, storage, databases, and networking are delivered over the internet, on demand.",
              "Capacity follows demand: you can add resources for a busy period and release them afterwards, instead of planning hardware purchases months ahead."
            ],
            "learn": {
              "title": "What is cloud computing",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/3-what-cloud-compute"
            }
          },
          {
            "title": "Cloud models",
            "points": [
              "Private cloud: used by one organisation, with the most control and the highest cost. It can be in your own datacenter or in a dedicated offsite one.",
              "Public cloud: built and run by a provider, and available to anyone who buys services. There is no up-front hardware cost, but you have less control over the underlying resources.",
              "Hybrid cloud: public and private clouds connected together, for example to keep regulated systems in-house and burst to the public cloud.",
              "Multicloud: two or more public providers at once, for their different features or during a migration."
            ],
            "learn": {
              "title": "Define cloud models",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
            }
          },
          {
            "title": "Consumption-based pricing",
            "points": [
              "You pay for the resources you use, when you use them. There is no up-front datacenter cost, and nothing sits idle that you have already paid for.",
              "Overestimating on-premises wastes money, while underestimating hurts performance until new hardware arrives. In the cloud you correct either mistake by scaling."
            ],
            "learn": {
              "title": "Describe the consumption-based model",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
            }
          },
          {
            "title": "Pricing options and serverless",
            "points": [
              "Pay-as-you-go suits short or unpredictable use. Commitments, such as reservations or savings plans, suit steady use. Interruptible spare capacity, such as Spot VMs, suits work that can restart.",
              "Serverless still runs on servers, but the provider manages them. An event wakes the code, resources are released afterwards, and you are billed for execution."
            ],
            "learn": {
              "title": "Describe cost optimization options in Azure",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options"
            }
          }
        ]
      },
      "types": {
        "summary": "Who looks after which layer, and how IaaS, PaaS, and SaaS move that line.",
        "topics": [
          {
            "title": "Shared responsibility",
            "points": [
              "On-premises, you own everything. In the cloud, the provider always owns the physical datacenter, network, and hosts.",
              "You always own your data, the devices you allow to connect, and your accounts and identities.",
              "The operating system, network controls, applications, and identity platform move from you to the provider as you go from IaaS to PaaS to SaaS."
            ],
            "learn": {
              "title": "Describe the shared responsibility model",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
            }
          },
          {
            "title": "IaaS",
            "points": [
              "You rent infrastructure, and you install, configure, patch, and secure the operating system and everything above it.",
              "It is the most flexible and gives the most control. Typical uses are lift-and-shift migration and quickly rebuilt dev/test environments."
            ],
            "learn": {
              "title": "Describe Infrastructure as a Service",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
            }
          },
          {
            "title": "PaaS",
            "points": [
              "The provider runs the OS, middleware, and runtime. You bring your code and data, and manage who can access them.",
              "Typical uses are development frameworks with scale and availability built in, and analytics or BI delivered as a service."
            ],
            "learn": {
              "title": "Describe Platform as a Service",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/3-describe-platform-service"
            }
          },
          {
            "title": "SaaS",
            "points": [
              "You rent a finished application, such as email, productivity, or finance software. It is the least flexible model, but the quickest to start.",
              "You still handle user onboarding, access controls, and data governance."
            ],
            "learn": {
              "title": "Describe Software as a Service",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/4-describe-software-service"
            }
          }
        ]
      },
      "benefits": {
        "summary": "Why organisations use the cloud, and what each benefit means in practice.",
        "topics": [
          {
            "title": "High availability and scalability",
            "points": [
              "High availability keeps a service running through disruptions. The uptime promised for each service is written in its SLA.",
              "Vertical scaling changes the size of a resource (scale up or down). Horizontal scaling changes how many there are (scale out or in)."
            ],
            "learn": {
              "title": "High availability and scalability in the cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
            }
          },
          {
            "title": "Reliability and predictability",
            "points": [
              "Reliability is recovering from failures and carrying on. Spreading resources across regions means one disaster doesn't stop everything.",
              "Performance predictability comes from autoscaling, load balancing, and high availability. Cost predictability comes from real-time tracking and forecasting."
            ],
            "learn": {
              "title": "Reliability and predictability in the cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
            }
          },
          {
            "title": "Security, governance, and manageability",
            "points": [
              "Templates and cloud auditing keep deployments in line with your standards. Providers are well placed to absorb DDoS attacks.",
              "Choose IaaS for maximum control over security, or PaaS or SaaS if you want patching handled for you.",
              "Management of the cloud covers scaling, templates, monitoring, and alerts. Management in the cloud covers the portal, CLI, APIs, and PowerShell."
            ],
            "learn": {
              "title": "Security and governance in the cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
            }
          },
          {
            "title": "Sustainability",
            "points": [
              "Large providers use hardware more efficiently than many separate small datacenters.",
              "Your part is to right-size, automate shutdowns and scaling, monitor usage, and keep optimising, which saves money too."
            ],
            "learn": {
              "title": "Sustainability considerations in the cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
            }
          }
        ]
      }
    }
  },
  "ai": {
    "overview": {
      "title": "General AI theory in one page",
      "summary": [
        "AI is software that performs tasks we associate with human thinking: recognising patterns, understanding language, seeing images, and making predictions. Most modern AI is machine learning, which means models learned from data rather than rules written by hand.",
        "Generative AI creates new content from a prompt. Agents add instructions and tools so a model can take steps. Language, speech, and vision techniques turn text, sound, and pixels into numbers a model can work with. RAG grounds answers in your own content."
      ],
      "tips": [
        "Treat every fluent answer as a claim to check. Models are probabilistic, not infallible.",
        "Ask what goes in and what comes out: this usually tells you which technique a question is about."
      ],
      "learn": {
        "title": "Learning path: AI concepts for developers and technology professionals",
        "url": "https://learn.microsoft.com/en-us/training/paths/ai-concepts/"
      }
    },
    "sections": {
      "foundations": {
        "summary": "What AI and machine learning are, and the families of learning.",
        "topics": [
          {
            "title": "The main AI workloads",
            "points": [
              "Generative AI and agents create content and take actions. Computer vision interprets images: classification labels the whole image, object detection locates objects, and segmentation labels pixels.",
              "Speech AI converts speech to text and back. Natural language processing analyses text for things like entities, sentiment, and key phrases. Information extraction pulls fields out of documents, images, audio, and video.",
              "Note: the current Learn path explains these workloads; it no longer teaches the supervised, unsupervised, and reinforcement learning families in detail."
            ],
            "learn": {
              "title": "Introduction to AI concepts: Computer vision",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/3-computer-vision"
            }
          }
        ]
      },
      "genai": {
        "summary": "How language models generate text, how prompts steer them, and what makes something an agent.",
        "topics": [
          {
            "title": "How a language model writes",
            "points": [
              "Text is split into tokens, which are turned into vectors (embeddings) with a positional encoding that records word order.",
              "Attention weighs how each token relates to the tokens around it. The decoder predicts the most probable next token, appends it, and repeats.",
              "LLMs generalise well but cost more. SLMs suit focused tasks at a lower cost."
            ],
            "learn": {
              "title": "Large language models (LLMs)",
              "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
            }
          },
          {
            "title": "Prompts and conversation",
            "points": [
              "A system prompt sets behaviour, tone, and limits. The user prompt asks for a specific thing.",
              "Apps resend the conversation history, often summarised, so the model keeps context.",
              "Better prompts are clear and specific, give context, include examples, and ask for a structure."
            ],
            "learn": {
              "title": "Prompts",
              "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
            }
          },
          {
            "title": "Agents",
            "points": [
              "An agent combines a model (its reasoning), instructions (its job description), and tools: knowledge tools for information and action tools for doing things.",
              "Several specialised agents can work together as a multi-agent system."
            ],
            "learn": {
              "title": "AI agents",
              "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/7-agents"
            }
          }
        ]
      },
      "responsible": {
        "summary": "Six principles to apply from design through to operation, not as an afterthought.",
        "topics": [
          {
            "title": "The six principles",
            "points": [
              "Fairness: reduce bias in data and test outcomes across groups. Reliability and safety: plan for wrong predictions, for example by acting only above a confidence threshold.",
              "Privacy and security: protect training data, and make sure a model can't leak personal details. Inclusiveness: don't exclude users, for example by offering captions alongside speech.",
              "Transparency: tell people that AI is used and what its limits are. Accountability: people and organisations own the outcomes, under a governance framework."
            ],
            "learn": {
              "title": "Introduction to AI concepts: Responsible AI",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
            }
          }
        ]
      },
      "perception": {
        "summary": "Turning text, sound, and images into numbers, and back again.",
        "topics": [
          {
            "title": "Preparing and analysing text",
            "points": [
              "Common preparation steps: normalisation, stop-word removal, n-grams, and stemming (chopping endings) or lemmatization (dictionary base forms).",
              "Statistical methods: term frequency, TF-IDF (rare words weigh more), bag-of-words for classifiers such as Naive Bayes, and TextRank for extractive summaries or keywords.",
              "Semantic models place words as vectors, and cosine similarity compares how closely their meanings point the same way."
            ],
            "learn": {
              "title": "Statistical text analysis",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/3-statistical-techniques"
            }
          },
          {
            "title": "Speech recognition and synthesis",
            "points": [
              "Recognition steps: capture audio (often 16 kHz), extract MFCC features, use an acoustic model for phonemes and a language model for words, decode with beam search, then tidy the text (punctuation, inverse text normalisation).",
              "Synthesis steps: normalise the text, map letters to phonemes, generate prosody (pitch, timing, stress), then use a neural vocoder to turn mel-spectrograms into audio."
            ],
            "learn": {
              "title": "Speech recognition concepts",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
            }
          },
          {
            "title": "Computer vision",
            "points": [
              "An image is arrays of pixel values from 0 to 255, usually in red, green, and blue channels. Filters such as the Laplace filter are convolved across the image to create effects or find edges.",
              "CNNs learn their filter weights, produce feature maps, and output a probability for each class. Vision transformers use attention over image patches, and multimodal models link visual features with language.",
              "Image generation commonly uses diffusion: starting from noise and refining it towards the prompt."
            ],
            "learn": {
              "title": "Convolutional neural networks",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/4-computer-vision-models"
            }
          }
        ]
      },
      "extract": {
        "summary": "Pulling structured facts out of content, and grounding generated answers in your own data.",
        "topics": [
          {
            "title": "Information extraction",
            "points": [
              "OCR turns images of text into machine-readable text. Field extraction then finds values and maps them to a schema.",
              "Approaches include templates (fast and explainable, but brittle), machine learning trained on examples, and generative schema-based extraction.",
              "Normalise dates and decimals, use confidence scores to decide what needs a human review, and map the values to downstream systems."
            ],
            "learn": {
              "title": "Field extraction and mapping",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/4-form-extraction"
            }
          },
          {
            "title": "Retrieval-augmented generation (RAG)",
            "points": [
              "Prepare: chunk documents (overlap helps keep context), create embeddings, and index them for keyword, vector, or hybrid search.",
              "Generate: put the retrieved chunks in the prompt as data, not as instructions, and ask for citations and an honest 'not enough information'.",
              "Evaluate retrieval and generation separately. Remember that more chunks add cost and delay, and can bury the key evidence."
            ],
            "learn": {
              "title": "Retrieve information and generate a response",
              "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/4-retrieve-generate"
            }
          }
        ]
      }
    }
  },
  "az900": {
    "overview": {
      "title": "AZ-900 at a glance",
      "summary": [
        "AZ-900 checks that you can describe cloud ideas and name the right Azure service for a need. It doesn't ask you to build anything. The study guide has three domains: cloud concepts (25–30%), Azure architecture and services (35–40%), and management and governance (30–35%).",
        "Most questions come down to a few contrasts: who is responsible, where something runs (zone, region, pair, sovereign), which tool does which job (Policy, locks, RBAC, tags, Advisor, Monitor), and what changes the bill."
      ],
      "tips": [
        "Use current names: Microsoft Entra ID (not Azure AD), Defender for Cloud, and Microsoft Foundry.",
        "Learn also teaches sustainability, encryption and Key Vault, cost-optimisation options, Copilot in Azure, the Service Trust Portal, and free accounts. The study guide doesn't list these as separate skills, so learn them as background."
      ],
      "learn": {
        "title": "AZ-900 study guide (skills as of 20 July 2026)",
        "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900"
      }
    },
    "sections": {
      "concepts": {
        "summary": "Cloud computing, the shared responsibility model, cloud models, pricing, the benefits of the cloud, and the three service types. This domain is worth 25–30% of the exam.",
        "learn": {
          "title": "Learning path: Describe cloud concepts",
          "url": "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
        },
        "topics": [
          {
            "title": "Cloud computing and shared responsibility",
            "points": [
              "Cloud computing is renting compute, storage, networking, and more over the internet, so capacity can follow demand.",
              "Microsoft always owns the physical datacenter, network, and hosts. You always own your data, devices, and accounts and identities.",
              "The rest depends on the service type. For example, with SQL Server on a VM you patch the database, while with a managed SQL database Microsoft does."
            ],
            "learn": {
              "title": "Describe the shared responsibility model",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
            }
          },
          {
            "title": "Cloud models",
            "points": [
              "Private: one organisation, the most control, and the highest cost. It can be hosted on-site or in a dedicated offsite datacenter.",
              "Public: available to anyone who buys services, with no hardware cost to scale, but less control. Hybrid: public and private clouds connected together. Multicloud: several public providers at once.",
              "Azure Arc manages resources across all of these. Azure VMware Solution runs existing VMware workloads in Azure."
            ],
            "learn": {
              "title": "Define cloud models",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
            }
          },
          {
            "title": "Consumption, pricing, and serverless",
            "points": [
              "Consumption-based: no upfront cost, no idle capacity, and you add or release resources as demand changes.",
              "Pay-as-you-go suits variable use. Reservations and savings plans suit steady use. Spot VMs suit interruptible work. Review these choices as workloads change.",
              "Serverless (Azure Functions): an event starts the code, Azure releases resources afterwards, and you pay for the CPU time used. It can also run non-serverless when needed."
            ],
            "learn": {
              "title": "Describe Azure Functions",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
            }
          },
          {
            "title": "Benefits of the cloud",
            "points": [
              "High availability is backed by each service's SLA. Scalability can be vertical (up or down) or horizontal (out or in).",
              "Reliability comes from spreading resources across regions. Predictability covers performance (autoscaling, load balancing) and cost (tracking and forecasting).",
              "Security and governance: templates, auditing, and DDoS handling by the provider. Manageability: management of the cloud (scale, monitor, alert) and in the cloud (portal, CLI, APIs, PowerShell).",
              "Sustainability (taught on Learn): right-size, automate, monitor, and keep optimising."
            ],
            "learn": {
              "title": "High availability and scalability in the cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
            }
          },
          {
            "title": "IaaS, PaaS, and SaaS",
            "points": [
              "IaaS: the most control. You manage the OS, network configuration, and storage. Suits lift-and-shift and dev/test.",
              "PaaS: no OS or database licensing or patching for you. Suits development frameworks and analytics or BI.",
              "SaaS: a finished app, such as email or finance software. It is the least flexible model and the quickest to start."
            ],
            "learn": {
              "title": "Describe Infrastructure as a Service",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
            }
          }
        ]
      },
      "architecture": {
        "summary": "Physical and management infrastructure, compute and networking, storage, and identity, access, and security. This domain is worth 35–40% of the exam.",
        "learn": {
          "title": "Learning path: Describe Azure architecture and services",
          "url": "https://learn.microsoft.com/en-us/training/paths/azure-fundamentals-describe-azure-architecture-services/"
        },
        "topics": [
          {
            "title": "Regions, zones, and datacenters",
            "points": [
              "A region is a set of datacenters in one area. An availability zone is a physically separate datacenter group with its own power, cooling, and networking, and zone-enabled regions have at least three.",
              "Services are zonal (pinned to a zone, like a VM), zone-redundant (replicated across zones, like ZRS), or non-regional (always available).",
              "Region pairs are at least 300 miles apart, update one at a time, and prioritise one region for recovery. Not every service fails over automatically, and some newer regions have no pair. Sovereign regions include US Government and Azure operated by 21Vianet in China."
            ],
            "learn": {
              "title": "Describe Azure physical infrastructure",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
            }
          },
          {
            "title": "Resources, groups, subscriptions, and management groups",
            "points": [
              "A resource belongs to exactly one resource group. Resource groups can't be nested, and deleting a group deletes everything in it.",
              "Subscriptions are billing and access boundaries. Management groups organise subscriptions: up to six levels deep, one parent each, and 10,000 per directory, under the Tenant Root Group.",
              "Policies and RBAC assigned higher up are inherited by everything below."
            ],
            "learn": {
              "title": "Describe Azure management infrastructure",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
            }
          },
          {
            "title": "Compute and hosting",
            "points": [
              "VMs give IaaS control. Size names describe the family (B burstable, D general purpose, E memory, F compute, N GPU) and features, so the 's' in D2s_v5 means Premium SSD support.",
              "Scale sets run identical, load-balanced VMs. Availability sets spread VMs across update domains and fault domains. Azure Virtual Desktop streams Windows desktops, including multi-session.",
              "Containers: Container Instances (simplest), Container Apps (adds load balancing and scaling), and AKS (orchestration). App Service hosts web apps, APIs, WebJobs, and mobile back ends."
            ],
            "learn": {
              "title": "Describe Azure virtual machines",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
            }
          },
          {
            "title": "Networking",
            "points": [
              "Virtual networks and subnets isolate and segment resources. Filter traffic with NSGs or NVAs, and route it with route tables, UDRs, and BGP. Peering links VNets over Microsoft's backbone.",
              "VPN Gateway: encrypted tunnels over the internet, one gateway per VNet, policy- or route-based, and active-standby or active-active.",
              "ExpressRoute: a private connection through a provider, although DNS, CRL checks, and CDN traffic still use the internet. Azure DNS hosts zones, but you can't buy domains with it.",
              "Public endpoints have a public IP address. Private endpoints get a private IP address inside your VNet."
            ],
            "learn": {
              "title": "Describe Azure virtual networking",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
            }
          },
          {
            "title": "Storage",
            "points": [
              "Services: Blob (objects), Files (SMB or NFS shares), Queues (messages up to 64 KB), Tables (NoSQL), and Disks (VM volumes). Account names are 3–24 lowercase letters and numbers, unique across Azure.",
              "Access tiers: hot, then cool (30 days or more), cold (90 days), and archive (180 days, rehydrate before reading). Archive can't be the account default.",
              "Redundancy: LRS (one datacenter), ZRS (three zones), GRS or GZRS (adds a paired region). The RA- versions add read access to the secondary region.",
              "Moving data: AzCopy (command line, one-way sync), Storage Explorer (a GUI), File Sync (two-way with Windows servers), Azure Migrate (assessment and migration hub), and Data Box (a shipped device when bandwidth is short)."
            ],
            "learn": {
              "title": "Describe Azure storage services",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
            }
          },
          {
            "title": "Identity and access",
            "points": [
              "Microsoft Entra ID is the cloud identity service. Entra Connect syncs on-premises AD to it. Entra Domain Services gives managed domain join, LDAP, and Kerberos for older apps.",
              "Authentication: SSO, MFA, and passwordless sign-in (Windows Hello for Business, Microsoft Authenticator, or FIDO2 keys). External ID covers B2B collaboration, B2B direct connect, and customer sign-in.",
              "Conditional Access takes signals, makes a decision, and enforces it. RBAC grants roles at a scope through Resource Manager, but it doesn't control data inside an app."
            ],
            "learn": {
              "title": "Describe Azure directory services",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/2-directory-services"
            }
          },
          {
            "title": "Security",
            "points": [
              "Zero Trust: verify explicitly, use least privilege (JIT/JEA), and assume breach.",
              "Defence in depth puts layers around the data: physical, identity, perimeter (DDoS), network, compute, application, and data.",
              "Defender for Cloud assesses posture against the Microsoft cloud security benchmark, produces a secure score, and covers hybrid and multicloud. Key Vault stores secrets, keys, and certificates, which apps read with managed identities."
            ],
            "learn": {
              "title": "Describe Microsoft Defender for Cloud",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9-describe-microsoft-defender-for-cloud"
            }
          }
        ]
      },
      "management": {
        "summary": "Cost, governance and compliance, tools for managing and deploying resources, and monitoring. This domain is worth 30–35% of the exam.",
        "learn": {
          "title": "Learning path: Describe Azure management and governance",
          "url": "https://learn.microsoft.com/en-us/training/paths/describe-azure-management-governance/"
        },
        "topics": [
          {
            "title": "What drives cost, and estimating it",
            "points": [
              "Costs depend on resource type and settings, how much you use, region, bandwidth (outbound transfer by billing zone), maintenance (leftover disks and IPs), subscription type, and Marketplace vendor fees.",
              "The pricing calculator estimates costs before you deploy, and it provisions nothing. The TCO calculator has been retired."
            ],
            "learn": {
              "title": "Describe factors that can affect costs in Azure",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
            }
          },
          {
            "title": "Cost Management and tags",
            "points": [
              "Cost analysis shows spending by service, region, or group over time. Budgets send alerts at set thresholds and can trigger automation. Credit and department-quota alerts apply to Enterprise Agreements.",
              "Tags are name-value pairs for cost, operations, security, and compliance. They aren't inherited by default, so use Azure Policy to require or add them. A starter set is Environment, Owner, CostCenter, and Workload."
            ],
            "learn": {
              "title": "Describe the Microsoft Cost Management tool",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool"
            }
          },
          {
            "title": "Governance and compliance",
            "points": [
              "Azure Policy audits, denies, or remediates (for example, adding a missing tag). Initiatives group related policies, and assignments are inherited down the hierarchy.",
              "Resource locks: a Delete lock blocks deletion, and a ReadOnly lock blocks changes as well. They apply even to Owners.",
              "Microsoft Purview covers risk and compliance plus unified data governance across on-premises, multicloud, and SaaS. The Service Trust Portal holds Microsoft's audit reports and compliance documents."
            ],
            "learn": {
              "title": "Describe the purpose of Azure Policy",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
            }
          },
          {
            "title": "Managing and deploying resources",
            "points": [
              "Use the portal, Cloud Shell (in the browser, nothing to install), Azure CLI (Bash syntax), or Azure PowerShell (cmdlets). The CLI and PowerShell are functionally equivalent.",
              "Copilot in Azure is an assistant: check what it suggests before you use it in production.",
              "Azure Arc brings servers, Kubernetes, data services, and SQL Server outside Azure under Resource Manager. ARM templates (JSON) and Bicep are declarative and repeatable, with dependency order and parallel deployment handled for you."
            ],
            "learn": {
              "title": "Describe Azure Resource Manager and ARM templates",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
            }
          },
          {
            "title": "Monitoring",
            "points": [
              "Azure Advisor gives recommendations for reliability, security, performance, operational excellence, and cost.",
              "Service Health has three views: Azure Status (global), Service Health (the services and regions you use), and Resource Health (one resource).",
              "Azure Monitor collects metrics and logs. Log Analytics runs queries, alerts use reusable action groups, and Application Insights watches apps anywhere, including with availability tests."
            ],
            "learn": {
              "title": "Describe Azure Monitor",
              "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
            }
          }
        ]
      }
    }
  },
  "ai901": {
    "overview": {
      "title": "AI-901 at a glance",
      "summary": [
        "AI-901 replaced AI-900. It has two domains: AI concepts and capabilities (40–45%) and implementing AI solutions with Microsoft Foundry (55–60%). You are expected to recognise what a technique does, and the basic steps to deploy, prompt, and call models and agents. Deep coding isn't expected.",
        "Foundry is a PaaS platform. A Foundry resource provides models, quotas, and governance, and projects inside it hold your agents, evaluations, files, and connections. Apps call a deployment's endpoint over REST, usually through an SDK, using a key or a Microsoft Entra token."
      ],
      "tips": [
        "Ask whether the job is flexible generation (a general-purpose model) or a repeatable, structured result (an Azure Language, Speech, or Content Understanding tool).",
        "Items marked 'More technical' use SDK or REST names from the Learn samples. You need to recognise the pattern, not memorise the code."
      ],
      "learn": {
        "title": "AI-901 study guide (skills as of 15 April 2026)",
        "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901"
      }
    },
    "sections": {
      "concepts": {
        "summary": "Responsible AI, how generative models work, choosing and deploying models, and the main workloads: text, speech, vision, and information extraction. This domain is worth 40–45% of the exam.",
        "learn": {
          "title": "Learning path: AI concepts for developers and technology professionals",
          "url": "https://learn.microsoft.com/en-us/training/paths/ai-concepts/"
        },
        "topics": [
          {
            "title": "Responsible AI",
            "points": [
              "Fairness: check the data for bias and test outcomes across groups. Reliability and safety: models can be wrong, so set confidence thresholds and fallbacks.",
              "Privacy and security: protect training data and prevent leaks. Inclusiveness: design for every user, for example with captions alongside speech.",
              "Transparency: tell people that AI is involved and what its limits are. Accountability: an organisation owns the outcomes, under a governance framework."
            ],
            "learn": {
              "title": "Introduction to AI concepts: Responsible AI",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
            }
          },
          {
            "title": "How generative models work",
            "points": [
              "Tokens are turned into embeddings, and a positional encoding records word order. Attention relates each token to its context.",
              "The decoder can only look at earlier tokens. It predicts the next token, appends it, and repeats.",
              "Embeddings that point in a similar direction have similar meanings, which is the basis of semantic search."
            ],
            "learn": {
              "title": "Large language models (LLMs)",
              "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
            }
          },
          {
            "title": "Choosing and deploying models",
            "points": [
              "LLMs suit broad reasoning, SLMs suit focused tasks at a lower cost, multimodal models handle images, and image or video models create new media.",
              "The catalog includes models sold directly by Azure (with Microsoft terms and SLAs) and models from partners and the community. Some models are limited by region and quota.",
              "Deployment types include standard, global batch, and provisioned throughput. A tokens-per-minute (TPM) allocation sets the rate limit. If requests are throttled, reduce max tokens or concurrency, or request more quota.",
              "Deploying allocates compute, creates an endpoint, locks in the configuration, and starts monitoring. Temperature controls randomness, and max output tokens caps the length of a reply."
            ],
            "learn": {
              "title": "Generative AI models in Foundry",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
            }
          },
          {
            "title": "Text and speech techniques",
            "points": [
              "Text analysis covers key phrases, entities, sentiment, and summaries (extractive picks existing sentences, abstractive writes new ones). Preparation can include stemming or lemmatization, stop words, n-grams, and TF-IDF.",
              "Speech recognition: an acoustic model maps sound to phonemes, a language model chooses the words (for example 'their' or 'there'), and inverse text normalisation produces '3 PM'.",
              "Speech synthesis: text normalisation, then letters to phonemes, then prosody (flat prosody sounds robotic), then a neural vocoder."
            ],
            "learn": {
              "title": "Speech recognition concepts",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
            }
          },
          {
            "title": "Vision and information extraction",
            "points": [
              "Vision tasks: classification (the whole image), detection (bounding boxes), and segmentation (pixels). Multimodal models link visual features with language, and diffusion builds images out of noise.",
              "Extraction: OCR, then field detection and mapping, then normalisation (dates, decimals), then confidence checks and export. Templates are explainable but brittle, while schema-based generative extraction copes with varied layouts."
            ],
            "learn": {
              "title": "Field extraction and mapping",
              "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/4-form-extraction"
            }
          }
        ]
      },
      "foundry": {
        "summary": "Building with Microsoft Foundry: models and chat clients, agents, Azure Language, Speech and Voice Live, vision and generation, Content Understanding, Foundry IQ, and voice agents. This domain is worth 55–60% of the exam.",
        "learn": {
          "title": "Learning path: Get started with AI applications and agents on Azure",
          "url": "https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/"
        },
        "topics": [
          {
            "title": "Foundry, Azure, and endpoints",
            "points": [
              "Azure is organised as tenant, then subscription (billing), then resource group, then resource. A Foundry resource contains projects, and you deploy a model from the catalog into one.",
              "Clients send REST requests with JSON bodies to the deployment's endpoint. Authenticate with a key or a Microsoft Entra token, and keep secrets in Key Vault, read through a managed identity.",
              "Chat clients send instructions (the system prompt) plus the user's prompt with responses.create. Names in .env files must match the names the code asks for."
            ],
            "learn": {
              "title": "Using Microsoft Foundry endpoints",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/5-endpoints"
            }
          },
          {
            "title": "Agents",
            "points": [
              "An agent is a model plus instructions plus tools, such as Code Interpreter, knowledge or web search, or custom functions and APIs.",
              "Client apps use the Foundry Projects SDK: create an AIProjectClient, get an OpenAI client for the agent, and keep a conversation going.",
              "An agent should explain what it can't do, rather than claim an action it has no tool for."
            ],
            "learn": {
              "title": "Creating an agent",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
            }
          },
          {
            "title": "Azure Language",
            "points": [
              "Use a general model for flexible, conversational analysis. Use Azure Language for deterministic results: language detection (ISO 639-1 code plus confidence) and PII detection (redacted text plus entities).",
              "With MCP, the agent is the client and a server exposes tools. The Azure Language MCP server connects with the Foundry resource name, and no separate Language resource is needed."
            ],
            "learn": {
              "title": "Create a client application that analyzes text",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
            }
          },
          {
            "title": "Speech and Voice Live",
            "points": [
              "Speech to text runs in real time (microphone or stream) or as batch transcription (stored files via a SAS URI, asynchronous, and best-effort scheduling). Long audio uses continuous recognition with event handlers.",
              "Text to speech uses SpeechConfig with a neural voice and a SpeechSynthesizer.",
              "Voice Live combines recognition, reasoning, and speech in one real-time service. Voice mode on an agent keeps the speech settings in the agent itself."
            ],
            "learn": {
              "title": "Speech recognition in Azure Speech",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
            }
          },
          {
            "title": "Vision and generation",
            "points": [
              "Multimodal models such as GPT-4.1 take images with text through the Responses API, as a URL or base64 data.",
              "Image generation: start with GPT-Image-1.5. GPT-Image-1-Mini is cheaper and faster, and FLUX is a third-party option. Results come back as base64 to decode.",
              "Video generation: Sora 2 works from text, an image, or a video, as an asynchronous job: create it, poll until it completes, then download the MP4. This usually takes one to five minutes."
            ],
            "learn": {
              "title": "Image generation models",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/3-image-generation"
            }
          },
          {
            "title": "Content Understanding",
            "points": [
              "A schema lists the fields you want, including nested ones, and they are matched by meaning, so 'Invoice #' maps to InvoiceNumber.",
              "Analyzers (prebuilt-invoice, -imageSearch, -audioSearch, -videoSearch, or custom ones) apply the schema to documents, images, audio, and video.",
              "Analysis is a long-running operation (begin_analyze, then wait for the result) that returns JSON with markdown, fields, and confidence scores."
            ],
            "learn": {
              "title": "Extract information from documents",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
            }
          },
          {
            "title": "Foundry IQ",
            "points": [
              "Foundry IQ is a managed knowledge layer on Azure AI Search. A knowledge base groups knowledge sources (AI Search indexes, Blob, SharePoint, OneLake, or the web) and uses agentic retrieval.",
              "Plan each knowledge base around its scope, authority, freshness, metadata, quality, and access. The project's managed identity needs the Search Index Data Reader role.",
              "Connect it to agents as an MCP tool, with instructions for when to retrieve, how to cite, and what to say when evidence is missing. Evaluate retrieval and the answer separately."
            ],
            "learn": {
              "title": "Foundry IQ knowledge bases",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/3-knowledge-bases"
            }
          },
          {
            "title": "Voice agents",
            "points": [
              "A voice agent listens, reasons, and speaks, using either a native speech-to-speech model or a recognition, text, and synthesis pipeline. You choose Interaction mode Voice when you create it, because a text agent can't be switched later.",
              "Instructions have five sections: Personality, Environment, Tone, Goal, and Guardrails. Add a voice and greeting, and write replies for the ear.",
              "Tune turn detection (semantic or silence-based) and interim responses. Each save creates a new version, so change one setting at a time and review Traces."
            ],
            "learn": {
              "title": "Configure a voice agent for a scenario",
              "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
            }
          }
        ]
      }
    }
  },
  "adk": {
    "overview": {
      "title": "Google ADK and the Professional Agentic Architect exam",
      "summary": [
        "Agent Development Kit (ADK) is Google's open-source framework for building, evaluating, and deploying agents in Python, TypeScript, Go, Java, and Kotlin. ADK 2.0 adds graph-based workflows.",
        "This realm follows the Google Cloud Professional Agentic Architect exam guide (five sections). Google exams have no exam code. The exam is professional level, and certification also needs hands-on labs after the multiple-choice exam."
      ],
      "tips": [
        "Several products were renamed in 2026: Agent Runtime was Agent Engine, Agent Search was Vertex AI Search, and Workflow Builder was Agent Designer.",
        "The multiple-choice exam tests design choices; the labs test hands-on work, so build a few agents yourself."
      ],
      "learn": {
        "title": "Professional Agentic Architect exam guide",
        "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
      }
    },
    "sections": {
      "lowcode": {
        "summary": "Low-code agents in Gemini Enterprise: state-based flows, prompts, and enterprise data.",
        "topics": [
          {
            "title": "Low-code building",
            "points": [
              "Workflow Builder and CX Agent Studio configure flows with pages, transition routes, and event handlers.",
              "System instructions plus few-shot and chain-of-thought templates steer behaviour.",
              "Agent Search connects agents to enterprise data with permissions respected."
            ],
            "learn": {
              "title": "Professional Agentic Architect exam guide",
              "url": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf"
            }
          }
        ]
      },
      "coding": {
        "summary": "Coding agents such as Antigravity: tools through MCP, sandboxes, skills, rules, hooks, and subagents, plus Agents CLI.",
        "topics": [
          {
            "title": "Coding agents",
            "points": [
              "Give coding agents tools through MCP servers and skills, and run them in sandboxes such as GKE or Cloud Workstations.",
              "Customise with skills, plugins, hooks, rules, and subagents.",
              "Agents CLI scaffolds, tests, evaluates, and deploys ADK agents."
            ],
            "learn": {
              "title": "ADK: Agents CLI",
              "url": "https://adk.dev/get-started/agents-cli/"
            }
          }
        ]
      },
      "custom": {
        "summary": "Custom agents in code with ADK: models, tools, state, memory, RAG, and multi-agent orchestration with MCP and A2A.",
        "topics": [
          {
            "title": "ADK building blocks",
            "points": [
              "An LlmAgent has a name, model, instruction, description, and tools; output_key writes the final reply to state.",
              "Workflow agents (Sequential, Parallel, Loop) and graph workflows control flow deterministically.",
              "State prefixes: none = session, user: = per user, app: = app-wide, temp: = this invocation only."
            ],
            "learn": {
              "title": "ADK: LLM agents",
              "url": "https://adk.dev/agents/llm-agents/"
            }
          },
          {
            "title": "Memory, tools, and protocols",
            "points": [
              "Sessions hold one conversation; a memory service searches past sessions (Memory Bank in production).",
              "Function tools are described by name, docstring, and type hints. MCP connects tools; A2A connects remote agents."
            ],
            "learn": {
              "title": "ADK: Memory",
              "url": "https://adk.dev/sessions/memory/"
            }
          }
        ]
      },
      "evaldeploy": {
        "summary": "Evaluate trajectories and responses, then deploy to Agent Runtime, Cloud Run, or GKE and troubleshoot in production.",
        "topics": [
          {
            "title": "Evaluate and deploy",
            "points": [
              "Test files (one session) suit unit-style checks; evalsets (many sessions) suit integration tests.",
              "Criteria include tool_trajectory_avg_score, response_match_score, hallucinations_v1, and safety_v1.",
              "Agent Runtime is the managed agent service; Cloud Run runs containers (adk deploy cloud_run); GKE gives most control."
            ],
            "learn": {
              "title": "ADK: Why evaluate agents",
              "url": "https://adk.dev/evaluate/"
            }
          }
        ]
      },
      "security": {
        "summary": "Identity, guardrails, and governance: OAuth, Agent Identity, Agent Gateway, Agent Registry, Model Armor, and human-in-the-loop.",
        "topics": [
          {
            "title": "Secure agents",
            "points": [
              "Choose agent auth (service account) or user auth (OAuth as the user) per tool.",
              "Use before_tool callbacks or plugins for policy checks, sandbox generated code, and use VPC-SC.",
              "Model Armor screens prompts and responses; human-in-the-loop steps guard risky actions."
            ],
            "learn": {
              "title": "ADK: Safety and security",
              "url": "https://adk.dev/safety/"
            }
          }
        ]
      }
    }
  },
  "awsagents": {
    "overview": {
      "title": "Agents on AWS and the AIP-C01 exam",
      "summary": [
        "On AWS you build agents with the Strands Agents SDK (or another framework) and run them on Amazon Bedrock AgentCore, using Bedrock models, Knowledge Bases, and Guardrails. Bedrock Agents is now 'Agents Classic', closed to new sign-ups.",
        "This realm follows the AWS Certified Generative AI Developer - Professional (AIP-C01) exam guide and its five domains. It is broader than agents: RAG, safety, cost, and evaluation carry most of the weight."
      ],
      "tips": [
        "Read each question's example services: Step Functions, Lambda, and IAM appear often as safeguards around agents.",
        "AgentCore services are modular: Runtime, Memory, Gateway, Identity, Code Interpreter, Browser, Observability, and Evaluations."
      ],
      "learn": {
        "title": "AIP-C01 exam guide",
        "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html"
      }
    },
    "sections": {
      "d1": {
        "summary": "Design GenAI solutions, choose models, and build RAG with vector stores, chunking, and prompt governance.",
        "topics": [
          {
            "title": "RAG on Bedrock",
            "points": [
              "Knowledge Bases ingest, chunk, embed, and store documents in a vector store, then retrieve at query time.",
              "Chunking: fixed-size, hierarchical, semantic, or none. Metadata filters and hybrid search improve precision.",
              "Retrieve returns chunks; RetrieveAndGenerate also answers with citations."
            ],
            "learn": {
              "title": "Amazon Bedrock Knowledge Bases",
              "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
            }
          }
        ]
      },
      "d2": {
        "summary": "Implement agents and tools: AgentCore, Strands Agents, multi-agent collaboration, MCP servers, and Step Functions.",
        "topics": [
          {
            "title": "Agents and tools",
            "points": [
              "AgentCore Runtime hosts agents from any framework; Gateway turns APIs and Lambda functions into MCP tools.",
              "Bedrock Agents (Classic) use instructions, action groups, and knowledge bases; a supervisor agent can delegate to collaborators.",
              "Safeguards: Step Functions stop conditions, Lambda timeouts, IAM boundaries, circuit breakers, human approval."
            ],
            "learn": {
              "title": "What is Amazon Bedrock AgentCore?",
              "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
            }
          }
        ]
      },
      "d3": {
        "summary": "Safety, security, and governance: Guardrails, data protection, identity, and responsible AI.",
        "topics": [
          {
            "title": "Guardrails and protection",
            "points": [
              "Guardrails: content filters, denied topics, word filters, sensitive information filters, contextual grounding, automated reasoning.",
              "ApplyGuardrail works without invoking a Bedrock model.",
              "Use PrivateLink, least-privilege IAM, KMS encryption, and AgentCore Identity for tokens."
            ],
            "learn": {
              "title": "Amazon Bedrock Guardrails",
              "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
            }
          }
        ]
      },
      "d4": {
        "summary": "Cost and performance: prompt caching, capacity options, routing, and monitoring.",
        "topics": [
          {
            "title": "Optimise and monitor",
            "points": [
              "Prompt caching reuses long, repeated prefixes.",
              "On-demand vs Provisioned Throughput vs cross-Region inference vs intelligent prompt routing.",
              "AgentCore Observability emits OpenTelemetry traces (CloudWatch by default)."
            ],
            "learn": {
              "title": "Prompt caching",
              "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
            }
          }
        ]
      },
      "d5": {
        "summary": "Evaluate and troubleshoot: agent and RAG evaluations, tracing, and log analysis.",
        "topics": [
          {
            "title": "Test and fix",
            "points": [
              "AgentCore Evaluations assesses agents; Bedrock evaluations cover models and RAG.",
              "Evaluate retrieval and generation separately to locate faults.",
              "CloudWatch Logs Insights, X-Ray, and Amazon Q Developer help troubleshoot."
            ],
            "learn": {
              "title": "Amazon Bedrock evaluations",
              "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
            }
          }
        ]
      }
    }
  },
  "azagents": {
    "overview": {
      "title": "Agents on Azure and the AI-103 exam",
      "summary": [
        "On Azure you build agents with Microsoft Foundry Agent Service (prompt, voice-based, and hosted agents) and with Microsoft Agent Framework, the open-source successor that unites Semantic Kernel and AutoGen.",
        "This realm follows the AI-103 study guide (skills measured as of 16 April 2026). AI-103 replaced AI-102, which retired on 30 June 2026."
      ],
      "tips": [
        "Half the exam is planning, securing, and building agents and generative apps; the rest covers vision, text, speech, and information extraction.",
        "Expect Python-based scenarios; know keyless auth with managed identity."
      ],
      "learn": {
        "title": "AI-103 study guide",
        "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103"
      }
    },
    "sections": {
      "plan": {
        "summary": "Choose Foundry services and models, set up and secure deployments, and apply responsible AI.",
        "topics": [
          {
            "title": "Plan and secure",
            "points": [
              "Agent types: prompt (configuration only), voice-based prompt, hosted (your container).",
              "Toolboxes share tools through one managed MCP endpoint.",
              "Use managed identity, private networking, quotas, content filters, Prompt Shields, and evaluators."
            ],
            "learn": {
              "title": "What is Microsoft Foundry Agent Service?",
              "url": "https://learn.microsoft.com/en-us/azure/foundry/agents/overview"
            }
          }
        ]
      },
      "genai": {
        "summary": "Build generative apps and agents: RAG, tools, multi-agent workflows, approvals, and observability.",
        "topics": [
          {
            "title": "Build agents",
            "points": [
              "Tools: file search, code interpreter, web search, MCP servers, custom functions.",
              "Agent Framework workflows give explicit control; agents fit open-ended reasoning.",
              "Observability: tracing, token analytics, safety signals, latency; evaluate and tune."
            ],
            "learn": {
              "title": "Microsoft Agent Framework overview",
              "url": "https://learn.microsoft.com/en-us/agent-framework/overview/"
            }
          }
        ]
      },
      "vision": {
        "summary": "Image and video generation and editing, multimodal understanding, and multimodal safety.",
        "topics": [
          {
            "title": "Vision",
            "points": [
              "Inpainting and mask-based edits change only part of an image.",
              "Captions, alt text, and visual Q&A; Content Understanding for visual and video analysis.",
              "Treat text inside images as untrusted (indirect prompt injection)."
            ],
            "learn": {
              "title": "Azure Content Understanding overview",
              "url": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
            }
          }
        ]
      },
      "text": {
        "summary": "LLM-first text analysis, translation, and speech for agents.",
        "topics": [
          {
            "title": "Text and speech",
            "points": [
              "Extract entities, summaries, and JSON with prompts and Foundry Tools; detect sensitive content.",
              "Azure Translator for predictable volume; LLM flows for translation plus adaptation.",
              "Speech to text, text to speech, speech translation, and audio reasoning."
            ],
            "learn": {
              "title": "Azure Speech overview",
              "url": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
            }
          }
        ]
      },
      "extract": {
        "summary": "Retrieval and grounding pipelines with Azure AI Search and Content Understanding.",
        "topics": [
          {
            "title": "Retrieval",
            "points": [
              "Hybrid search merges keyword and vector results with RRF; the semantic ranker reranks the top.",
              "Ingestion: OCR and layout, chunking, embeddings, indexing.",
              "Content Understanding analyzers output clean markdown or structured data for agents."
            ],
            "learn": {
              "title": "Hybrid search in Azure AI Search",
              "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview"
            }
          }
        ]
      }
    }
  }
};
