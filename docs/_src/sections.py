"""Section map for each realm: which part of the study guide (or topic area) a skill belongs to.

Used by build_data.py to tag every encounter with a section id, order the realm list by
section, and group the concept notes (the Codex). Order inside a section is the authoring order.
"""

SECTIONS = {
    "cloud": [
        {"id": "basics", "name": "Cloud basics, models, and cost"},
        {"id": "types", "name": "Shared responsibility and service types"},
        {"id": "benefits", "name": "Benefits of the cloud"},
    ],
    "ai": [
        {"id": "foundations", "name": "AI and machine learning foundations"},
        {"id": "genai", "name": "Generative AI, prompts, and agents"},
        {"id": "responsible", "name": "Responsible AI"},
        {"id": "perception", "name": "Language, speech, and vision"},
        {"id": "extract", "name": "Information extraction and RAG"},
    ],
    "az900": [
        {"id": "concepts", "name": "Describe cloud concepts", "weight": "25–30%"},
        {"id": "architecture", "name": "Describe Azure architecture and services", "weight": "35–40%"},
        {"id": "management", "name": "Describe Azure management and governance", "weight": "30–35%"},
    ],
    "ai901": [
        {"id": "concepts", "name": "Identify AI concepts and capabilities", "weight": "40–45%"},
        {"id": "foundry", "name": "Implement AI solutions by using Microsoft Foundry", "weight": "55–60%"},
    ],
    # Agent-building realms (12 December 2026). Encounters carry their section id directly.
    "adk": [
        {"id": "lowcode", "name": "Building agents using low-code tools", "weight": "~13%"},
        {"id": "coding", "name": "Using coding agents for application development", "weight": "~17%"},
        {"id": "custom", "name": "Developing custom agents", "weight": "~33%"},
        {"id": "evaldeploy", "name": "Evaluating and deploying agentic workflows", "weight": "~22%"},
        {"id": "security", "name": "Securing and governing agentic workflows", "weight": "~15%"},
    ],
    "awsagents": [
        {"id": "d1", "name": "Foundation model integration, data management, and compliance", "weight": "31%"},
        {"id": "d2", "name": "Implementation and integration", "weight": "26%"},
        {"id": "d3", "name": "AI safety, security, and governance", "weight": "20%"},
        {"id": "d4", "name": "Operational efficiency and optimization", "weight": "12%"},
        {"id": "d5", "name": "Testing, validation, and troubleshooting", "weight": "11%"},
    ],
    "azagents": [
        {"id": "plan", "name": "Plan and manage an Azure AI solution", "weight": "25–30%"},
        {"id": "genai", "name": "Implement generative AI and agentic solutions", "weight": "30–35%"},
        {"id": "vision", "name": "Implement computer vision solutions", "weight": "10–15%"},
        {"id": "text", "name": "Implement text analysis solutions", "weight": "10–15%"},
        {"id": "extract", "name": "Implement information extraction solutions", "weight": "10–15%"},
    ],
}

_CLOUD = {
    "basics": ["Define cloud computing", "Define cloud models", "Identify appropriate use cases for each cloud model",
               "Describe the consumption-based model", "Compare cloud pricing models", "Describe serverless"],
    "types": ["Describe the shared responsibility model", "Describe infrastructure as a service (IaaS)",
              "Describe platform as a service (PaaS)", "Describe software as a service (SaaS)",
              "Identify appropriate use cases for each cloud service type"],
    "benefits": ["Describe the benefits of high availability and scalability", "Describe the benefits of reliability and predictability",
                 "Describe the benefits of security and governance", "Describe the benefits of manageability",
                 "Describe sustainability considerations in the cloud"],
}

_AI = {
    "foundations": ["What is artificial intelligence?", "Machine learning versus classical software",
                    "Supervised, unsupervised, and reinforcement learning", "Models"],
    "genai": ["Generative AI", "Agentic AI", "ML versus generative versus agentic AI", "Tokens", "Prompts and context windows",
              "System and user prompts", "Hallucinations", "Evaluating AI output", "Model configuration"],
    "responsible": ["Responsible AI principles", "Fairness", "Reliability and safety", "Privacy and security",
                    "Inclusiveness", "Transparency", "Accountability"],
    "perception": ["Text analysis techniques", "Speech recognition", "Speech recognition and synthesis", "Computer vision workloads",
                   "Convolutional neural networks", "Vision transformers and multimodal models", "Multimodal models"],
    "extract": ["Information extraction", "Retrieval-augmented generation (RAG)", "Choosing how to customise a model"],
}

# AZ-900: skills are matched by prefix so that older items with shortened skill text still map.
_AZ_CONCEPTS = ("Define cloud", "Describe the shared responsibility", "Identify appropriate use cases",
                "Describe the consumption-based", "Compare cloud pricing", "Describe serverless",
                "Describe the benefits of", "Describe sustainability", "Describe infrastructure as a service",
                "Describe platform as a service", "Describe software as a service")
_AZ_MANAGEMENT = ("Describe factors that can affect costs", "Explore the pricing calculator", "Describe the pricing calculator",
                  "Describe cost management", "Describe the purpose of tags", "Describe the purpose of Microsoft Purview",
                  "Describe the purpose of Azure Policy", "Describe the purpose of resource locks",
                  "Describe features and tools in Azure for governance", "Describe the Azure portal",
                  "Describe Azure Cloud Shell", "Describe the purpose of Azure Arc", "Describe infrastructure as code",
                  "Describe Azure Resource Manager", "Describe the purpose of Azure Advisor", "Describe Azure Service Health",
                  "Describe Azure Monitor", "Describe the purpose of the Service Trust")

_FY_CONCEPTS = ("Describe considerations for", "Describe principles of responsible AI", "Describe how generative AI models work",
                "Identify an appropriate AI model", "Identify appropriate model deployment", "Identify scenarios for common AI workloads",
                "Describe common text analysis", "Identify features and capabilities", "Identify techniques to extract",
                "Identify AI workloads", "Exam focus and audience")


def _lookup(table, skill):
    for sid, skills in table.items():
        if skill in skills:
            return sid
    return None


def section_of(realm, skill):
    if realm == "cloud":
        return _lookup(_CLOUD, skill)
    if realm == "ai":
        return _lookup(_AI, skill)
    if realm == "az900":
        if skill.startswith(_AZ_CONCEPTS):
            return "concepts"
        if skill.startswith(_AZ_MANAGEMENT):
            return "management"
        return "architecture"
    if realm == "ai901":
        return "concepts" if skill.startswith(_FY_CONCEPTS) else "foundry"
    return None
