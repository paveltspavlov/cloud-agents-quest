"""AZ-900 Learn lessons: reuse Cloud Commons concept lessons, then add Azure domains."""
from copy import deepcopy
from lessons_cloud import LESSONS as CLOUD
from lessons_az900_arch import LESSONS as ARCH
from lessons_az900_mgmt import LESSONS as MGMT
from outlines import OUTLINES

# Cloud Commons lesson ids that match AZ-900 cloud-concept objectives.
_CONCEPT_IDS = {o["id"] for o in OUTLINES["az900"]["objectives"] if o["domainId"] == "concepts"}
_AZ_OBJ = {o["id"]: o for o in OUTLINES["az900"]["objectives"]}

LESSONS = []
for lesson in CLOUD:
    if lesson["id"] not in _CONCEPT_IDS:
        continue
    item = deepcopy(lesson)
    obj = _AZ_OBJ[item["id"]]
    item["domainId"] = "concepts"
    item["objective"] = obj["title"]
    item["skills"] = list(obj["skills"])
    item["aliases"] = list(obj.get("aliases") or [])
    LESSONS.append(item)

LESSONS.extend(ARCH)
LESSONS.extend(MGMT)

# Background Learn topics that still have practice encounters, but are not separate
# bullets on the AZ-900 study guide as of 20 July 2026.
for lesson in CLOUD:
    if lesson["id"] == "sustainability":
        item = deepcopy(lesson)
        item["domainId"] = "concepts"
        item["skills"] = ["Describe sustainability considerations in the cloud"]
        LESSONS.append(item)

from lesson_lib import L
from learn import U_KV, U_AIIOT, AZ_IDENTITY, AZ_COMPUTE

LESSONS.append(L(
    "encryption-keys", "Describe encryption and key management in Azure",
    "Encryption and Azure Key Vault", "architecture",
    explain=[
        "Azure encrypts data at rest for platform services, and you can add customer-managed keys when a design needs you to control the key lifecycle. Encryption in transit protects data as it moves, typically with TLS.",
        "Azure Key Vault stores secrets, keys, and certificates. Applications should read secrets from Key Vault rather than from source code. Access is granted with Azure RBAC or Key Vault access policies, depending on the vault configuration.",
        "This topic is taught on the current Microsoft Learn identity and security path. It is not a separate bullet on the AZ-900 study guide as of 20 July 2026, so treat it as background that still appears in some practice encounters.",
        "Encryption does not replace identity. A stolen key or an over-broad vault permission is still a security failure.",
    ],
    why="Learners meet Key Vault in Learn even when the study guide does not list it as its own skill. Knowing the purpose stops you from confusing it with RBAC or Policy.",
    terms=[
        ("Encryption at rest", "Protecting stored data with encryption."),
        ("Encryption in transit", "Protecting data as it moves, usually with TLS."),
        ("Azure Key Vault", "A service for secrets, keys, and certificates."),
        ("Customer-managed key", "A key you control, used to encrypt data."),
    ],
    relate=[
        "RBAC decides who may use a vault.",
        "Defense-in-depth treats encryption as the data layer.",
    ],
    example="An app reads a database connection string from Key Vault with a managed identity. The string is not stored in the repository.",
    traps=[
        "Key Vault is not a replacement for Entra ID.",
        "Platform encryption does not mean you can ignore secret handling.",
    ],
    remember=[
        "Encrypt at rest and in transit.",
        "Keep secrets in Key Vault, not in code.",
        "This is Learn background for AZ-900, not a separate 20 July 2026 study-guide bullet.",
    ],
    sources=[U_KV, AZ_IDENTITY],
    skills=["Describe encryption and key management in Azure"],
))

LESSONS.append(L(
    "ai-iot-edge", "Describe AI, machine learning, and IoT/Edge services in Azure",
    "AI, machine learning, and IoT on Azure", "architecture",
    explain=[
        "Azure includes services for AI, machine learning, and Internet of Things workloads. At fundamentals level you only need to recognise that these families exist and what they are for.",
        "AI services provide prebuilt capabilities such as language, speech, vision, and generative models through Microsoft Foundry. Azure Machine Learning is the platform for training and managing custom models. IoT services connect devices and can process data at the edge, closer to the device, when latency or connectivity requires it.",
        "This topic is taught on the current Learn compute path. It is not a separate bullet on the AZ-900 study guide as of 20 July 2026.",
        "Do not invent service limits. If a design depends on a specific IoT or AI SKU, check the current docs.",
    ],
    why="Some practice encounters still mention these services because Learn teaches them beside compute.",
    terms=[
        ("Microsoft Foundry", "Azure's studio and services for AI apps and agents."),
        ("Azure Machine Learning", "A platform for training and managing custom models."),
        ("IoT", "Internet of Things: connected devices."),
        ("Edge", "Processing close to the device rather than only in a distant region."),
    ],
    relate=[
        "AI-901 and AI-103 go deeper on Foundry.",
        "Compute choices still apply: some edge workloads run on local devices.",
    ],
    example="A factory sends sensor readings from machines to Azure IoT services and uses an AI service to flag unusual vibration. The model does not have to run on every sensor.",
    traps=[
        "An AI service is not the same as Azure Machine Learning.",
        "Edge processing does not replace cloud management.",
    ],
    remember=[
        "Azure has AI services, machine learning, and IoT/edge families.",
        "Recognise the purpose; do not memorise every SKU.",
    ],
    sources=[U_AIIOT, AZ_COMPUTE],
    skills=["Describe AI, machine learning, and IoT/Edge services in Azure"],
))
