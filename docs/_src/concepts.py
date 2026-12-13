"""Concept notes (the Codex): original, short study summaries for each realm and section.

Written 1 December 2026 from the current Microsoft Learn units, paraphrased in our own words.
Each topic links to the Learn unit that teaches it. Unofficial study aid, not exam content.
"""
from learn import *  # noqa: F401,F403  (U_* unit links, module links, study guides)
from learn import path

P_CLOUD = path("microsoft-azure-fundamentals-describe-cloud-concepts", "Learning path: Describe cloud concepts")
P_ARCH = path("azure-fundamentals-describe-azure-architecture-services", "Learning path: Describe Azure architecture and services")
P_MGMT = path("describe-azure-management-governance", "Learning path: Describe Azure management and governance")
P_AICON = path("ai-concepts", "Learning path: AI concepts for developers and technology professionals")
P_AIAPPS = path("get-started-ai-apps-agents", "Learning path: Get started with AI applications and agents on Azure")


def T(title, points, learn):
    return {"title": title, "points": list(points), "learn": learn}


CONCEPTS = {}

# ---------------------------------------------------------------- Cloud Commons
CONCEPTS["cloud"] = {
    "overview": {
        "title": "General cloud theory in one page",
        "summary": [
            "Cloud computing means renting compute, storage, networking, and software over the internet, and paying for what you use instead of buying and running all of the hardware yourself.",
            "Three questions organise most of the theory: where the resources run (the cloud model), who looks after which layer (the shared responsibility model and service types), and what you gain (availability, scale, reliability, predictability, security, manageability, and efficiency).",
        ],
        "tips": [
            "When a question asks who is responsible, first pin down the service type, then remember that your data, devices, and identities are always yours.",
            "Words like 'always', 'never', and 'guaranteed' are often a sign that an option is too strong.",
        ],
        "learn": P_CLOUD,
    },
    "sections": {
        "basics": {
            "summary": "What the cloud is, the main ways to deploy it, and how paying for it differs from owning a datacenter.",
            "topics": [
                T("What cloud computing is", [
                    "Services such as virtual machines, storage, databases, and networking are delivered over the internet, on demand.",
                    "Capacity follows demand: you can add resources for a busy period and release them afterwards, instead of planning hardware purchases months ahead.",
                ], U_WHATCLOUD),
                T("Cloud models", [
                    "Private cloud: used by one organisation, with the most control and the highest cost. It can be in your own datacenter or in a dedicated offsite one.",
                    "Public cloud: built and run by a provider, and available to anyone who buys services. There is no up-front hardware cost, but you have less control over the underlying resources.",
                    "Hybrid cloud: public and private clouds connected together, for example to keep regulated systems in-house and burst to the public cloud.",
                    "Multicloud: two or more public providers at once, for their different features or during a migration.",
                ], U_MODELS),
                T("Consumption-based pricing", [
                    "You pay for the resources you use, when you use them. There is no up-front datacenter cost, and nothing sits idle that you have already paid for.",
                    "Overestimating on-premises wastes money, while underestimating hurts performance until new hardware arrives. In the cloud you correct either mistake by scaling.",
                ], U_CONSUMPTION),
                T("Pricing options and serverless", [
                    "Pay-as-you-go suits short or unpredictable use. Commitments, such as reservations or savings plans, suit steady use. Interruptible spare capacity, such as Spot VMs, suits work that can restart.",
                    "Serverless still runs on servers, but the provider manages them. An event wakes the code, resources are released afterwards, and you are billed for execution.",
                ], U_COSTOPT),
            ],
        },
        "types": {
            "summary": "Who looks after which layer, and how IaaS, PaaS, and SaaS move that line.",
            "topics": [
                T("Shared responsibility", [
                    "On-premises, you own everything. In the cloud, the provider always owns the physical datacenter, network, and hosts.",
                    "You always own your data, the devices you allow to connect, and your accounts and identities.",
                    "The operating system, network controls, applications, and identity platform move from you to the provider as you go from IaaS to PaaS to SaaS.",
                ], U_SHARED),
                T("IaaS", [
                    "You rent infrastructure, and you install, configure, patch, and secure the operating system and everything above it.",
                    "It is the most flexible and gives the most control. Typical uses are lift-and-shift migration and quickly rebuilt dev/test environments.",
                ], U_IAAS),
                T("PaaS", [
                    "The provider runs the OS, middleware, and runtime. You bring your code and data, and manage who can access them.",
                    "Typical uses are development frameworks with scale and availability built in, and analytics or BI delivered as a service.",
                ], U_PAAS),
                T("SaaS", [
                    "You rent a finished application, such as email, productivity, or finance software. It is the least flexible model, but the quickest to start.",
                    "You still handle user onboarding, access controls, and data governance.",
                ], U_SAAS),
            ],
        },
        "benefits": {
            "summary": "Why organisations use the cloud, and what each benefit means in practice.",
            "topics": [
                T("High availability and scalability", [
                    "High availability keeps a service running through disruptions. The uptime promised for each service is written in its SLA.",
                    "Vertical scaling changes the size of a resource (scale up or down). Horizontal scaling changes how many there are (scale out or in).",
                ], U_HA),
                T("Reliability and predictability", [
                    "Reliability is recovering from failures and carrying on. Spreading resources across regions means one disaster doesn't stop everything.",
                    "Performance predictability comes from autoscaling, load balancing, and high availability. Cost predictability comes from real-time tracking and forecasting.",
                ], U_RELIABLE),
                T("Security, governance, and manageability", [
                    "Templates and cloud auditing keep deployments in line with your standards. Providers are well placed to absorb DDoS attacks.",
                    "Choose IaaS for maximum control over security, or PaaS or SaaS if you want patching handled for you.",
                    "Management of the cloud covers scaling, templates, monitoring, and alerts. Management in the cloud covers the portal, CLI, APIs, and PowerShell.",
                ], U_SECGOV),
                T("Sustainability", [
                    "Large providers use hardware more efficiently than many separate small datacenters.",
                    "Your part is to right-size, automate shutdowns and scaling, monitor usage, and keep optimising, which saves money too.",
                ], U_SUSTAIN),
            ],
        },
    },
}

# ---------------------------------------------------------------- Arcane Grove
CONCEPTS["ai"] = {
    "overview": {
        "title": "General AI theory in one page",
        "summary": [
            "AI is software that performs tasks we associate with human thinking: recognising patterns, understanding language, seeing images, and making predictions. Most modern AI is machine learning, which means models learned from data rather than rules written by hand.",
            "Generative AI creates new content from a prompt. Agents add instructions and tools so a model can take steps. Language, speech, and vision techniques turn text, sound, and pixels into numbers a model can work with. RAG grounds answers in your own content.",
        ],
        "tips": [
            "Treat every fluent answer as a claim to check. Models are probabilistic, not infallible.",
            "Ask what goes in and what comes out: this usually tells you which technique a question is about.",
        ],
        "learn": P_AICON,
    },
    "sections": {
        "foundations": {
            "summary": "What AI and machine learning are, and the families of learning.",
            "topics": [
                T("The main AI workloads", [
                    "Generative AI and agents create content and take actions. Computer vision interprets images: classification labels the whole image, object detection locates objects, and segmentation labels pixels.",
                    "Speech AI converts speech to text and back. Natural language processing analyses text for things like entities, sentiment, and key phrases. Information extraction pulls fields out of documents, images, audio, and video.",
                    "Note: the current Learn path explains these workloads; it no longer teaches the supervised, unsupervised, and reinforcement learning families in detail.",
                ], U_AI_CV_W),
            ],
        },
        "genai": {
            "summary": "How language models generate text, how prompts steer them, and what makes something an agent.",
            "topics": [
                T("How a language model writes", [
                    "Text is split into tokens, which are turned into vectors (embeddings) with a positional encoding that records word order.",
                    "Attention weighs how each token relates to the tokens around it. The decoder predicts the most probable next token, appends it, and repeats.",
                    "LLMs generalise well but cost more. SLMs suit focused tasks at a lower cost.",
                ], U_LLM),
                T("Prompts and conversation", [
                    "A system prompt sets behaviour, tone, and limits. The user prompt asks for a specific thing.",
                    "Apps resend the conversation history, often summarised, so the model keeps context.",
                    "Better prompts are clear and specific, give context, include examples, and ask for a structure.",
                ], U_PROMPTS),
                T("Agents", [
                    "An agent combines a model (its reasoning), instructions (its job description), and tools: knowledge tools for information and action tools for doing things.",
                    "Several specialised agents can work together as a multi-agent system.",
                ], U_AGENTS),
            ],
        },
        "responsible": {
            "summary": "Six principles to apply from design through to operation, not as an afterthought.",
            "topics": [
                T("The six principles", [
                    "Fairness: reduce bias in data and test outcomes across groups. Reliability and safety: plan for wrong predictions, for example by acting only above a confidence threshold.",
                    "Privacy and security: protect training data, and make sure a model can't leak personal details. Inclusiveness: don't exclude users, for example by offering captions alongside speech.",
                    "Transparency: tell people that AI is used and what its limits are. Accountability: people and organisations own the outcomes, under a governance framework.",
                ], U_RAI),
            ],
        },
        "perception": {
            "summary": "Turning text, sound, and images into numbers, and back again.",
            "topics": [
                T("Preparing and analysing text", [
                    "Common preparation steps: normalisation, stop-word removal, n-grams, and stemming (chopping endings) or lemmatization (dictionary base forms).",
                    "Statistical methods: term frequency, TF-IDF (rare words weigh more), bag-of-words for classifiers such as Naive Bayes, and TextRank for extractive summaries or keywords.",
                    "Semantic models place words as vectors, and cosine similarity compares how closely their meanings point the same way.",
                ], U_STATTEXT),
                T("Speech recognition and synthesis", [
                    "Recognition steps: capture audio (often 16 kHz), extract MFCC features, use an acoustic model for phonemes and a language model for words, decode with beam search, then tidy the text (punctuation, inverse text normalisation).",
                    "Synthesis steps: normalise the text, map letters to phonemes, generate prosody (pitch, timing, stress), then use a neural vocoder to turn mel-spectrograms into audio.",
                ], U_SPEECH_REC),
                T("Computer vision", [
                    "An image is arrays of pixel values from 0 to 255, usually in red, green, and blue channels. Filters such as the Laplace filter are convolved across the image to create effects or find edges.",
                    "CNNs learn their filter weights, produce feature maps, and output a probability for each class. Vision transformers use attention over image patches, and multimodal models link visual features with language.",
                    "Image generation commonly uses diffusion: starting from noise and refining it towards the prompt.",
                ], U_CNN),
            ],
        },
        "extract": {
            "summary": "Pulling structured facts out of content, and grounding generated answers in your own data.",
            "topics": [
                T("Information extraction", [
                    "OCR turns images of text into machine-readable text. Field extraction then finds values and maps them to a schema.",
                    "Approaches include templates (fast and explainable, but brittle), machine learning trained on examples, and generative schema-based extraction.",
                    "Normalise dates and decimals, use confidence scores to decide what needs a human review, and map the values to downstream systems.",
                ], U_FIELDS),
                T("Retrieval-augmented generation (RAG)", [
                    "Prepare: chunk documents (overlap helps keep context), create embeddings, and index them for keyword, vector, or hybrid search.",
                    "Generate: put the retrieved chunks in the prompt as data, not as instructions, and ask for citations and an honest 'not enough information'.",
                    "Evaluate retrieval and generation separately. Remember that more chunks add cost and delay, and can bury the key evidence.",
                ], U_RAG_GEN),
            ],
        },
    },
}

# ---------------------------------------------------------------- Azure Citadel (AZ-900)
CONCEPTS["az900"] = {
    "overview": {
        "title": "AZ-900 at a glance",
        "summary": [
            "AZ-900 checks that you can describe cloud ideas and name the right Azure service for a need. It doesn't ask you to build anything. The study guide has three domains: cloud concepts (25–30%), Azure architecture and services (35–40%), and management and governance (30–35%).",
            "Most questions come down to a few contrasts: who is responsible, where something runs (zone, region, pair, sovereign), which tool does which job (Policy, locks, RBAC, tags, Advisor, Monitor), and what changes the bill.",
        ],
        "tips": [
            "Use current names: Microsoft Entra ID (not Azure AD), Defender for Cloud, and Microsoft Foundry.",
            "Learn also teaches sustainability, encryption and Key Vault, cost-optimisation options, Copilot in Azure, the Service Trust Portal, and free accounts. The study guide doesn't list these as separate skills, so learn them as background.",
        ],
        "learn": AZ900_GUIDE,
    },
    "sections": {
        "concepts": {
            "summary": "Cloud computing, the shared responsibility model, cloud models, pricing, the benefits of the cloud, and the three service types. This domain is worth 25–30% of the exam.",
            "learn": P_CLOUD,
            "topics": [
                T("Cloud computing and shared responsibility", [
                    "Cloud computing is renting compute, storage, networking, and more over the internet, so capacity can follow demand.",
                    "Microsoft always owns the physical datacenter, network, and hosts. You always own your data, devices, and accounts and identities.",
                    "The rest depends on the service type. For example, with SQL Server on a VM you patch the database, while with a managed SQL database Microsoft does.",
                ], U_SHARED),
                T("Cloud models", [
                    "Private: one organisation, the most control, and the highest cost. It can be hosted on-site or in a dedicated offsite datacenter.",
                    "Public: available to anyone who buys services, with no hardware cost to scale, but less control. Hybrid: public and private clouds connected together. Multicloud: several public providers at once.",
                    "Azure Arc manages resources across all of these. Azure VMware Solution runs existing VMware workloads in Azure.",
                ], U_MODELS),
                T("Consumption, pricing, and serverless", [
                    "Consumption-based: no upfront cost, no idle capacity, and you add or release resources as demand changes.",
                    "Pay-as-you-go suits variable use. Reservations and savings plans suit steady use. Spot VMs suit interruptible work. Review these choices as workloads change.",
                    "Serverless (Azure Functions): an event starts the code, Azure releases resources afterwards, and you pay for the CPU time used. It can also run non-serverless when needed.",
                ], U_FUNCTIONS),
                T("Benefits of the cloud", [
                    "High availability is backed by each service's SLA. Scalability can be vertical (up or down) or horizontal (out or in).",
                    "Reliability comes from spreading resources across regions. Predictability covers performance (autoscaling, load balancing) and cost (tracking and forecasting).",
                    "Security and governance: templates, auditing, and DDoS handling by the provider. Manageability: management of the cloud (scale, monitor, alert) and in the cloud (portal, CLI, APIs, PowerShell).",
                    "Sustainability (taught on Learn): right-size, automate, monitor, and keep optimising.",
                ], U_HA),
                T("IaaS, PaaS, and SaaS", [
                    "IaaS: the most control. You manage the OS, network configuration, and storage. Suits lift-and-shift and dev/test.",
                    "PaaS: no OS or database licensing or patching for you. Suits development frameworks and analytics or BI.",
                    "SaaS: a finished app, such as email or finance software. It is the least flexible model and the quickest to start.",
                ], U_IAAS),
            ],
        },
        "architecture": {
            "summary": "Physical and management infrastructure, compute and networking, storage, and identity, access, and security. This domain is worth 35–40% of the exam.",
            "learn": P_ARCH,
            "topics": [
                T("Regions, zones, and datacenters", [
                    "A region is a set of datacenters in one area. An availability zone is a physically separate datacenter group with its own power, cooling, and networking, and zone-enabled regions have at least three.",
                    "Services are zonal (pinned to a zone, like a VM), zone-redundant (replicated across zones, like ZRS), or non-regional (always available).",
                    "Region pairs are at least 300 miles apart, update one at a time, and prioritise one region for recovery. Not every service fails over automatically, and some newer regions have no pair. Sovereign regions include US Government and Azure operated by 21Vianet in China.",
                ], U_PHYS),
                T("Resources, groups, subscriptions, and management groups", [
                    "A resource belongs to exactly one resource group. Resource groups can't be nested, and deleting a group deletes everything in it.",
                    "Subscriptions are billing and access boundaries. Management groups organise subscriptions: up to six levels deep, one parent each, and 10,000 per directory, under the Tenant Root Group.",
                    "Policies and RBAC assigned higher up are inherited by everything below.",
                ], U_MGMT),
                T("Compute and hosting", [
                    "VMs give IaaS control. Size names describe the family (B burstable, D general purpose, E memory, F compute, N GPU) and features, so the 's' in D2s_v5 means Premium SSD support.",
                    "Scale sets run identical, load-balanced VMs. Availability sets spread VMs across update domains and fault domains. Azure Virtual Desktop streams Windows desktops, including multi-session.",
                    "Containers: Container Instances (simplest), Container Apps (adds load balancing and scaling), and AKS (orchestration). App Service hosts web apps, APIs, WebJobs, and mobile back ends.",
                ], U_VM),
                T("Networking", [
                    "Virtual networks and subnets isolate and segment resources. Filter traffic with NSGs or NVAs, and route it with route tables, UDRs, and BGP. Peering links VNets over Microsoft's backbone.",
                    "VPN Gateway: encrypted tunnels over the internet, one gateway per VNet, policy- or route-based, and active-standby or active-active.",
                    "ExpressRoute: a private connection through a provider, although DNS, CRL checks, and CDN traffic still use the internet. Azure DNS hosts zones, but you can't buy domains with it.",
                    "Public endpoints have a public IP address. Private endpoints get a private IP address inside your VNet.",
                ], U_VNET),
                T("Storage", [
                    "Services: Blob (objects), Files (SMB or NFS shares), Queues (messages up to 64 KB), Tables (NoSQL), and Disks (VM volumes). Account names are 3–24 lowercase letters and numbers, unique across Azure.",
                    "Access tiers: hot, then cool (30 days or more), cold (90 days), and archive (180 days, rehydrate before reading). Archive can't be the account default.",
                    "Redundancy: LRS (one datacenter), ZRS (three zones), GRS or GZRS (adds a paired region). The RA- versions add read access to the secondary region.",
                    "Moving data: AzCopy (command line, one-way sync), Storage Explorer (a GUI), File Sync (two-way with Windows servers), Azure Migrate (assessment and migration hub), and Data Box (a shipped device when bandwidth is short).",
                ], U_STORSVC),
                T("Identity and access", [
                    "Microsoft Entra ID is the cloud identity service. Entra Connect syncs on-premises AD to it. Entra Domain Services gives managed domain join, LDAP, and Kerberos for older apps.",
                    "Authentication: SSO, MFA, and passwordless sign-in (Windows Hello for Business, Microsoft Authenticator, or FIDO2 keys). External ID covers B2B collaboration, B2B direct connect, and customer sign-in.",
                    "Conditional Access takes signals, makes a decision, and enforces it. RBAC grants roles at a scope through Resource Manager, but it doesn't control data inside an app.",
                ], U_ENTRA),
                T("Security", [
                    "Zero Trust: verify explicitly, use least privilege (JIT/JEA), and assume breach.",
                    "Defence in depth puts layers around the data: physical, identity, perimeter (DDoS), network, compute, application, and data.",
                    "Defender for Cloud assesses posture against the Microsoft cloud security benchmark, produces a secure score, and covers hybrid and multicloud. Key Vault stores secrets, keys, and certificates, which apps read with managed identities.",
                ], U_DEFENDER),
            ],
        },
        "management": {
            "summary": "Cost, governance and compliance, tools for managing and deploying resources, and monitoring. This domain is worth 30–35% of the exam.",
            "learn": P_MGMT,
            "topics": [
                T("What drives cost, and estimating it", [
                    "Costs depend on resource type and settings, how much you use, region, bandwidth (outbound transfer by billing zone), maintenance (leftover disks and IPs), subscription type, and Marketplace vendor fees.",
                    "The pricing calculator estimates costs before you deploy, and it provisions nothing. The TCO calculator has been retired.",
                ], U_COSTFACT),
                T("Cost Management and tags", [
                    "Cost analysis shows spending by service, region, or group over time. Budgets send alerts at set thresholds and can trigger automation. Credit and department-quota alerts apply to Enterprise Agreements.",
                    "Tags are name-value pairs for cost, operations, security, and compliance. They aren't inherited by default, so use Azure Policy to require or add them. A starter set is Environment, Owner, CostCenter, and Workload.",
                ], U_COSTMGMT),
                T("Governance and compliance", [
                    "Azure Policy audits, denies, or remediates (for example, adding a missing tag). Initiatives group related policies, and assignments are inherited down the hierarchy.",
                    "Resource locks: a Delete lock blocks deletion, and a ReadOnly lock blocks changes as well. They apply even to Owners.",
                    "Microsoft Purview covers risk and compliance plus unified data governance across on-premises, multicloud, and SaaS. The Service Trust Portal holds Microsoft's audit reports and compliance documents.",
                ], U_POLICY),
                T("Managing and deploying resources", [
                    "Use the portal, Cloud Shell (in the browser, nothing to install), Azure CLI (Bash syntax), or Azure PowerShell (cmdlets). The CLI and PowerShell are functionally equivalent.",
                    "Copilot in Azure is an assistant: check what it suggests before you use it in production.",
                    "Azure Arc brings servers, Kubernetes, data services, and SQL Server outside Azure under Resource Manager. ARM templates (JSON) and Bicep are declarative and repeatable, with dependency order and parallel deployment handled for you.",
                ], U_ARM),
                T("Monitoring", [
                    "Azure Advisor gives recommendations for reliability, security, performance, operational excellence, and cost.",
                    "Service Health has three views: Azure Status (global), Service Health (the services and regions you use), and Resource Health (one resource).",
                    "Azure Monitor collects metrics and logs. Log Analytics runs queries, alerts use reusable action groups, and Application Insights watches apps anywhere, including with availability tests.",
                ], U_MONITOR),
            ],
        },
    },
}

# ---------------------------------------------------------------- Foundry of Minds (AI-901)
CONCEPTS["ai901"] = {
    "overview": {
        "title": "AI-901 at a glance",
        "summary": [
            "AI-901 replaced AI-900. It has two domains: AI concepts and capabilities (40–45%) and implementing AI solutions with Microsoft Foundry (55–60%). You are expected to recognise what a technique does, and the basic steps to deploy, prompt, and call models and agents. Deep coding isn't expected.",
            "Foundry is a PaaS platform. A Foundry resource provides models, quotas, and governance, and projects inside it hold your agents, evaluations, files, and connections. Apps call a deployment's endpoint over REST, usually through an SDK, using a key or a Microsoft Entra token.",
        ],
        "tips": [
            "Ask whether the job is flexible generation (a general-purpose model) or a repeatable, structured result (an Azure Language, Speech, or Content Understanding tool).",
            "Items marked 'More technical' use SDK or REST names from the Learn samples. You need to recognise the pattern, not memorise the code.",
        ],
        "learn": AI901_GUIDE,
    },
    "sections": {
        "concepts": {
            "summary": "Responsible AI, how generative models work, choosing and deploying models, and the main workloads: text, speech, vision, and information extraction. This domain is worth 40–45% of the exam.",
            "learn": P_AICON,
            "topics": [
                T("Responsible AI", [
                    "Fairness: check the data for bias and test outcomes across groups. Reliability and safety: models can be wrong, so set confidence thresholds and fallbacks.",
                    "Privacy and security: protect training data and prevent leaks. Inclusiveness: design for every user, for example with captions alongside speech.",
                    "Transparency: tell people that AI is involved and what its limits are. Accountability: an organisation owns the outcomes, under a governance framework.",
                ], U_RAI),
                T("How generative models work", [
                    "Tokens are turned into embeddings, and a positional encoding records word order. Attention relates each token to its context.",
                    "The decoder can only look at earlier tokens. It predicts the next token, appends it, and repeats.",
                    "Embeddings that point in a similar direction have similar meanings, which is the basis of semantic search.",
                ], U_LLM),
                T("Choosing and deploying models", [
                    "LLMs suit broad reasoning, SLMs suit focused tasks at a lower cost, multimodal models handle images, and image or video models create new media.",
                    "The catalog includes models sold directly by Azure (with Microsoft terms and SLAs) and models from partners and the community. Some models are limited by region and quota.",
                    "Deployment types include standard, global batch, and provisioned throughput. A tokens-per-minute (TPM) allocation sets the rate limit. If requests are throttled, reduce max tokens or concurrency, or request more quota.",
                    "Deploying allocates compute, creates an endpoint, locks in the configuration, and starts monitoring. Temperature controls randomness, and max output tokens caps the length of a reply.",
                ], U_FY_MODELS),
                T("Text and speech techniques", [
                    "Text analysis covers key phrases, entities, sentiment, and summaries (extractive picks existing sentences, abstractive writes new ones). Preparation can include stemming or lemmatization, stop words, n-grams, and TF-IDF.",
                    "Speech recognition: an acoustic model maps sound to phonemes, a language model chooses the words (for example 'their' or 'there'), and inverse text normalisation produces '3 PM'.",
                    "Speech synthesis: text normalisation, then letters to phonemes, then prosody (flat prosody sounds robotic), then a neural vocoder.",
                ], U_SPEECH_REC),
                T("Vision and information extraction", [
                    "Vision tasks: classification (the whole image), detection (bounding boxes), and segmentation (pixels). Multimodal models link visual features with language, and diffusion builds images out of noise.",
                    "Extraction: OCR, then field detection and mapping, then normalisation (dates, decimals), then confidence checks and export. Templates are explainable but brittle, while schema-based generative extraction copes with varied layouts.",
                ], U_FIELDS),
            ],
        },
        "foundry": {
            "summary": "Building with Microsoft Foundry: models and chat clients, agents, Azure Language, Speech and Voice Live, vision and generation, Content Understanding, Foundry IQ, and voice agents. This domain is worth 55–60% of the exam.",
            "learn": P_AIAPPS,
            "topics": [
                T("Foundry, Azure, and endpoints", [
                    "Azure is organised as tenant, then subscription (billing), then resource group, then resource. A Foundry resource contains projects, and you deploy a model from the catalog into one.",
                    "Clients send REST requests with JSON bodies to the deployment's endpoint. Authenticate with a key or a Microsoft Entra token, and keep secrets in Key Vault, read through a managed identity.",
                    "Chat clients send instructions (the system prompt) plus the user's prompt with responses.create. Names in .env files must match the names the code asks for.",
                ], U_FY_ENDPOINTS),
                T("Agents", [
                    "An agent is a model plus instructions plus tools, such as Code Interpreter, knowledge or web search, or custom functions and APIs.",
                    "Client apps use the Foundry Projects SDK: create an AIProjectClient, get an OpenAI client for the agent, and keep a conversation going.",
                    "An agent should explain what it can't do, rather than claim an action it has no tool for.",
                ], U_FY_AGENT),
                T("Azure Language", [
                    "Use a general model for flexible, conversational analysis. Use Azure Language for deterministic results: language detection (ISO 639-1 code plus confidence) and PII detection (redacted text plus entities).",
                    "With MCP, the agent is the client and a server exposes tools. The Azure Language MCP server connects with the Foundry resource name, and no separate Language resource is needed.",
                ], U_FY_LANGSDK),
                T("Speech and Voice Live", [
                    "Speech to text runs in real time (microphone or stream) or as batch transcription (stored files via a SAS URI, asynchronous, and best-effort scheduling). Long audio uses continuous recognition with event handlers.",
                    "Text to speech uses SpeechConfig with a neural voice and a SpeechSynthesizer.",
                    "Voice Live combines recognition, reasoning, and speech in one real-time service. Voice mode on an agent keeps the speech settings in the agent itself.",
                ], U_FY_STT),
                T("Vision and generation", [
                    "Multimodal models such as GPT-4.1 take images with text through the Responses API, as a URL or base64 data.",
                    "Image generation: start with GPT-Image-1.5. GPT-Image-1-Mini is cheaper and faster, and FLUX is a third-party option. Results come back as base64 to decode.",
                    "Video generation: Sora 2 works from text, an image, or a video, as an asynchronous job: create it, poll until it completes, then download the MP4. This usually takes one to five minutes.",
                ], U_FY_IMGGEN),
                T("Content Understanding", [
                    "A schema lists the fields you want, including nested ones, and they are matched by meaning, so 'Invoice #' maps to InvoiceNumber.",
                    "Analyzers (prebuilt-invoice, -imageSearch, -audioSearch, -videoSearch, or custom ones) apply the schema to documents, images, audio, and video.",
                    "Analysis is a long-running operation (begin_analyze, then wait for the result) that returns JSON with markdown, fields, and confidence scores.",
                ], U_FY_CUDOCS),
                T("Foundry IQ", [
                    "Foundry IQ is a managed knowledge layer on Azure AI Search. A knowledge base groups knowledge sources (AI Search indexes, Blob, SharePoint, OneLake, or the web) and uses agentic retrieval.",
                    "Plan each knowledge base around its scope, authority, freshness, metadata, quality, and access. The project's managed identity needs the Search Index Data Reader role.",
                    "Connect it to agents as an MCP tool, with instructions for when to retrieve, how to cite, and what to say when evidence is missing. Evaluate retrieval and the answer separately.",
                ], U_FY_IQKB),
                T("Voice agents", [
                    "A voice agent listens, reasons, and speaks, using either a native speech-to-speech model or a recognition, text, and synthesis pipeline. You choose Interaction mode Voice when you create it, because a text agent can't be switched later.",
                    "Instructions have five sections: Personality, Environment, Tone, Goal, and Guardrails. Add a voice and greeting, and write replies for the ear.",
                    "Tune turn detection (semantic or silence-based) and interim responses. Each save creates a new version, so change one setting at a time and review Traces.",
                ], U_FY_VOICE_CONFIG),
            ],
        },
    },
}
