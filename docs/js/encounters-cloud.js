/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["cloud"] = [
  {
    "id": "cloud-01",
    "title": "What the cloud actually is",
    "skill": "Define cloud computing",
    "type": "mc",
    "prompt": "Which statement best describes cloud computing?",
    "options": [
      {
        "id": "a",
        "text": "Buying servers once, installing them in your own building, and then running them yourself for their full lifetime"
      },
      {
        "id": "b",
        "text": "Delivering computing services such as servers, storage, networking, and software over the internet, on demand"
      },
      {
        "id": "c",
        "text": "A single company's private Wi-Fi network"
      },
      {
        "id": "d",
        "text": "Any website that stores a password"
      }
    ],
    "answer": "b",
    "explanation": "Cloud computing means you can request computing services over the internet and use them on demand, instead of buying and running all of the hardware yourself. You still need a network connection and an account with a provider, but you do not have to own the datacenter.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "A trader in the Commons asks for a plain definition, not a slogan.",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-02",
    "title": "Spending: CapEx or OpEx?",
    "skill": "Compare cloud pricing models",
    "type": "mc",
    "prompt": "A library buys its own servers and a new air conditioner for a back-room datacenter. A nearby workshop pays a monthly bill only for the virtual machines it actually runs. Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "The library is using operational expenditure (OpEx); the workshop is using capital expenditure (CapEx)"
      },
      {
        "id": "b",
        "text": "Both are capital expenditure (CapEx), because both involve computers"
      },
      {
        "id": "c",
        "text": "The library is using capital expenditure (CapEx); the workshop is using operational expenditure (OpEx)"
      },
      {
        "id": "d",
        "text": "Both are operational expenditure (OpEx), because both can be paid with a debit card"
      }
    ],
    "answer": "c",
    "explanation": "Capital expenditure (CapEx) is an upfront spend on assets you own, such as servers and cooling. Operational expenditure (OpEx) is an ongoing cost for services you use, such as a monthly cloud bill. Moving workloads to a public cloud often shifts spend from CapEx toward OpEx, though you can still have some of each.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-03",
    "title": "Pay for what you use",
    "skill": "Describe the consumption-based model",
    "type": "tf",
    "prompt": "In a consumption-based cloud model, you typically pay only for the resources you use, and you can stop paying for a resource after you delete or stop it (subject to the service's billing rules).",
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
    "explanation": "A consumption-based, or pay-as-you-go, model charges for usage rather than a large upfront purchase. If you de-allocate or delete a resource, you usually stop paying for that compute. Some costs can remain — for example, storage you did not delete, or a reserved reservation you already committed to — so it is still worth checking the bill.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-04",
    "title": "Three ways to host the cloud",
    "skill": "Define cloud models",
    "type": "match",
    "prompt": "Match each cloud deployment model with the description that fits it best.",
    "options": {
      "left": [
        {
          "id": "public",
          "text": "Public cloud"
        },
        {
          "id": "private",
          "text": "Private cloud"
        },
        {
          "id": "hybrid",
          "text": "Hybrid cloud"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A mix of public and private environments, connected so workloads can span both"
        },
        {
          "id": "r2",
          "text": "Computing services offered over the internet by a provider and shared across many customers"
        },
        {
          "id": "r3",
          "text": "Cloud-style services used by one organization, often in its own datacenter or a dedicated environment"
        }
      ]
    },
    "answer": {
      "public": "r2",
      "private": "r3",
      "hybrid": "r1"
    },
    "explanation": "A public cloud is operated by a provider and shared by many customers. A private cloud is dedicated to one organization. A hybrid cloud connects the two so you can keep some systems in one place and use the public cloud for others.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-05",
    "title": "When a private cloud is the better path",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A public-sector office must keep a set of records on infrastructure that only it controls, with no sharing of the underlying hosts. Which deployment model fits that requirement most directly?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud, because the provider then handles the security of every layer"
      },
      {
        "id": "b",
        "text": "Private cloud, because the environment is dedicated to that organization"
      },
      {
        "id": "c",
        "text": "Hybrid cloud, because sensitive data can never leave its own building"
      },
      {
        "id": "d",
        "text": "Multicloud, because each agency should spread data across providers"
      }
    ],
    "answer": "b",
    "explanation": "A private cloud is the usual fit when an organization needs exclusive control of the environment, often for regulation, policy, or strict isolation. Many offices still use a hybrid model for other, less restricted workloads — but the requirement in this scenario points to a private environment.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "A town records office has a legal duty to keep certain files off shared public infrastructure.",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-06",
    "title": "A hybrid case in town",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A clinic keeps its patient-record system on servers it already owns, but it wants to use a public cloud service for a public appointment-booking website and burst capacity during busy weeks. What model is this?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud only, because every workload can move to the cloud at once"
      },
      {
        "id": "b",
        "text": "Private cloud only, because medical records must never use public services"
      },
      {
        "id": "c",
        "text": "Hybrid cloud, because on-premises systems and public cloud services are used together"
      },
      {
        "id": "d",
        "text": "Multicloud, because the systems are spread across two or more public cloud providers"
      }
    ],
    "answer": "c",
    "explanation": "Hybrid cloud is the combination of a private or on-premises environment with a public cloud, with connections between them. It is a common pattern when some systems stay put and others are a better fit for a public provider.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-19",
    "title": "What 'serverless' really means",
    "skill": "Describe serverless",
    "type": "mc",
    "prompt": "What is the most accurate description of serverless computing?",
    "options": [
      {
        "id": "a",
        "text": "There are no servers at all: the code runs inside the user's browser, so the provider supplies no compute"
      },
      {
        "id": "b",
        "text": "It is another name for a VM that the provider resizes for you, while you still patch its operating system"
      },
      {
        "id": "c",
        "text": "Servers still exist, but the provider runs them; you publish code and are usually billed per execution"
      },
      {
        "id": "d",
        "text": "It means one small server is reserved for you all day, so you pay a flat hourly price even when idle"
      }
    ],
    "answer": "c",
    "explanation": "Serverless does not mean servers have vanished. It means you do not provision or patch those servers yourself. You provide the code or workflow, the platform runs it on demand, and billing is usually tied to use. Azure Functions is a common example. You still design for limits, permissions, and cost.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-20",
    "title": "Pricing models, side by side",
    "skill": "Compare cloud pricing models",
    "type": "mc",
    "prompt": "A project will run the same database at a steady size for a year. Another project spikes for two days around an event and is quiet otherwise. Which pricing approach is usually the more sensible starting point for each?",
    "options": [
      {
        "id": "a",
        "text": "Pay-as-you-go for the steady database; a long reservation for the two-day spike"
      },
      {
        "id": "b",
        "text": "A reserved or committed offer for the steady database; pay-as-you-go (consumption) for the short spike"
      },
      {
        "id": "c",
        "text": "A one-time capital purchase of extra servers, sized to cover the two-day spike"
      },
      {
        "id": "d",
        "text": "Spot pricing for the steady database, so it runs on spare capacity that the provider can reclaim at any time"
      }
    ],
    "answer": "b",
    "explanation": "Pay-as-you-go suits variable or short-lived work. If you know you will use a resource steadily, a reservation or similar committed discount can lower the unit price in exchange for a term commitment. Always check the current offer rules, because names and terms change — but the idea, 'commit for steady use, consume for spikes,' is stable.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-25",
    "title": "More than one landlord",
    "skill": "Define cloud models",
    "type": "mc",
    "prompt": "A company runs its website on one public cloud provider and its analytics on another. Which cloud model describes this?",
    "options": [
      {
        "id": "a",
        "text": "Private cloud"
      },
      {
        "id": "b",
        "text": "Hybrid cloud"
      },
      {
        "id": "c",
        "text": "Multicloud"
      },
      {
        "id": "d",
        "text": "On-premises"
      }
    ],
    "answer": "c",
    "explanation": "Multicloud means using more than one public cloud provider, for example to use different features or during a migration. Hybrid cloud combines private and public infrastructure. Tools such as Azure Arc can help manage public, private, hybrid, and multicloud environments together.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "Some caravans trade with two kingdoms at once. The bookkeeping is the hard part.",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-27",
    "title": "The price of a shared market",
    "skill": "Define cloud models",
    "type": "mc",
    "prompt": "Compared with a private cloud, what does an organisation usually give up when it uses a public cloud?",
    "options": [
      {
        "id": "a",
        "text": "The ability to add capacity quickly without buying more hardware"
      },
      {
        "id": "b",
        "text": "Paying only for what it uses, instead of buying equipment up front"
      },
      {
        "id": "c",
        "text": "Complete control over the underlying resources and their security"
      },
      {
        "id": "d",
        "text": "Access to services over the internet from almost any location"
      }
    ],
    "answer": "c",
    "explanation": "A third-party provider builds, runs, and maintains a public cloud, and any customer can buy from it. Scaling needs no up-front capital spend, resources can be created and released quickly, and you pay for what you consume. The trade-off is control: you can't fully control the underlying resources and their security, which a private cloud gives you at a higher cost.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-37",
    "title": "What wakes the function",
    "skill": "Describe serverless",
    "type": "multi",
    "prompt": "A team is moving small background jobs to Azure Functions. Which of these could start a function run? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A web app calling the function's HTTP endpoint"
      },
      {
        "id": "b",
        "text": "A schedule that fires at 02:00 every night"
      },
      {
        "id": "c",
        "text": "The subscription's monthly invoice being issued"
      },
      {
        "id": "d",
        "text": "A new message arriving on a storage queue"
      },
      {
        "id": "e",
        "text": "A resource group being given a new name"
      }
    ],
    "answer": [
      "a",
      "b",
      "d"
    ],
    "explanation": "Functions are event-driven: an HTTP (REST) call, a timer, or a message from another Azure service such as a queue wakes the function, it runs, and its resources are released when it finishes. An invoice isn't an event a function can bind to, and resource groups can't be renamed at all.",
    "learn": {
      "title": "Describe Azure Functions",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-40",
    "title": "Cheap, but it can be taken back",
    "skill": "Compare cloud pricing models",
    "type": "scenario",
    "prompt": "A nightly batch job can be stopped and restarted without harm, and the team wants the lowest compute price. Which pricing approach fits best?",
    "options": [
      {
        "id": "a",
        "text": "A three-year commitment, which reserves a fixed capacity for the job each night"
      },
      {
        "id": "b",
        "text": "On-premises hardware, which avoids any provider charges for the nightly batch job"
      },
      {
        "id": "c",
        "text": "Pay-as-you-go at the standard rate, which gives the lowest price for any workload"
      },
      {
        "id": "d",
        "text": "Spare-capacity pricing, such as Spot VMs, which the provider can reclaim"
      }
    ],
    "answer": "d",
    "explanation": "Spot VMs run on unused capacity at a discount, and the provider can take that capacity back when it needs it, so they suit interruptible, fault-tolerant work such as batch jobs. Commitments such as Reservations or a savings plan suit steady, predictable use, and pay-as-you-go suits short-term or unpredictable work.",
    "learn": {
      "title": "Describe cost optimization options in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options"
    },
    "flavor": "",
    "technical": false,
    "section": "basics"
  },
  {
    "id": "cloud-07",
    "title": "Who is responsible for what?",
    "skill": "Describe the shared responsibility model",
    "type": "mc",
    "prompt": "In the shared responsibility model, which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "The provider is responsible for everything in the cloud, including your passwords and the data you store"
      },
      {
        "id": "b",
        "text": "You stay responsible for the physical datacenter and its hosts, even when you use a public cloud"
      },
      {
        "id": "c",
        "text": "Responsibility is fixed: the split is exactly the same for IaaS, PaaS, and SaaS, so the service type you pick never matters"
      },
      {
        "id": "d",
        "text": "Responsibility is shared: the provider always handles some layers, and you keep others, such as your data and access"
      }
    ],
    "answer": "d",
    "explanation": "Public cloud does not mean the provider takes on every risk. The provider is responsible for the underlying cloud platform (and, always, the physical datacenter in a public cloud). You remain responsible for things such as your data, identities, and the way you configure services. The exact split shifts with the service type: you do more of the work on IaaS than on SaaS.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-08",
    "title": "The customer's share of the load",
    "skill": "Describe the shared responsibility model",
    "type": "rank",
    "prompt": "Rank these service types from the most customer responsibility to the least customer responsibility.",
    "options": [
      {
        "id": "iaas",
        "text": "Infrastructure as a service (IaaS)"
      },
      {
        "id": "paas",
        "text": "Platform as a service (PaaS)"
      },
      {
        "id": "saas",
        "text": "Software as a service (SaaS)"
      }
    ],
    "answer": [
      "iaas",
      "paas",
      "saas"
    ],
    "explanation": "With IaaS you typically manage the operating system, runtime, and applications, as well as your data and access. With PaaS the provider manages more of the platform, and you focus on your app and data. With SaaS the provider runs the application, and you mainly manage your data, identities, and how people use the service. In all three cases you still own your data and access decisions.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-09",
    "title": "The IaaS bargain",
    "skill": "Describe infrastructure as a service (IaaS)",
    "type": "mc",
    "prompt": "What is the most accurate description of infrastructure as a service (IaaS)?",
    "options": [
      {
        "id": "a",
        "text": "A finished application, such as a web mailbox, that you sign in to and configure"
      },
      {
        "id": "b",
        "text": "Virtualized compute, storage, and networking that you rent; you still manage the operating system and what you install on it"
      },
      {
        "id": "c",
        "text": "A managed platform where you deploy your code, and the provider runs and patches the operating system and runtime for you"
      },
      {
        "id": "d",
        "text": "Servers you buy and install in your own datacenter, then manage for their whole life"
      }
    ],
    "answer": "b",
    "explanation": "IaaS gives you building blocks such as virtual machines, storage, and networks. You decide the operating system, patches, and software. The provider supplies and runs the physical hosts and the virtualization layer. It is a good fit when you need control over the OS or you are lifting an existing server workload into the cloud.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-10",
    "title": "The PaaS bargain",
    "skill": "Describe platform as a service (PaaS)",
    "type": "scenario",
    "prompt": "A small team wants to deploy a web app without patching operating systems or managing web-server VMs. They will still write and ship the application code. Which service type is the best fit?",
    "options": [
      {
        "id": "a",
        "text": "IaaS, because every web app must run on a virtual machine that you patch yourself"
      },
      {
        "id": "b",
        "text": "PaaS, because the provider manages the platform and you focus on the application"
      },
      {
        "id": "c",
        "text": "SaaS, because writing your own code is the definition of SaaS"
      },
      {
        "id": "d",
        "text": "A private wire between two laptops, because that is a platform"
      }
    ],
    "answer": "b",
    "explanation": "PaaS provides a managed platform for building and running applications. You bring the code (and your data), while the provider handles things such as the operating system, runtime, and much of the infrastructure. Azure App Service is a typical example of this idea.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-11",
    "title": "The SaaS bargain",
    "skill": "Describe software as a service (SaaS)",
    "type": "mc",
    "prompt": "Which example is software as a service (SaaS)?",
    "options": [
      {
        "id": "a",
        "text": "An email or office app you use in the browser on a subscription, with the provider running the application"
      },
      {
        "id": "b",
        "text": "A virtual machine you create in the cloud, and then install, configure, and patch a database engine on yourself"
      },
      {
        "id": "c",
        "text": "A managed app platform where you deploy and run a custom API that your own team has written"
      },
      {
        "id": "d",
        "text": "A cloud storage account where you upload backups and manage the access keys and the redundancy"
      }
    ],
    "answer": "a",
    "explanation": "SaaS is a complete application delivered as a service. You sign in and use it; you do not install or patch the app yourself. Microsoft 365 is a well-known example. You still decide who in your organization may use it and how you handle the data you put in it.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-12",
    "title": "Pick the right service type",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "match",
    "prompt": "Match each need with the service type that usually fits it best.",
    "options": {
      "left": [
        {
          "id": "need1",
          "text": "You need to run a custom operating system image and install specialized drivers"
        },
        {
          "id": "need2",
          "text": "You want to deploy your own web app but not manage the servers underneath it"
        },
        {
          "id": "need3",
          "text": "You want a ready-made business application that staff can use immediately"
        }
      ],
      "right": [
        {
          "id": "iaas",
          "text": "IaaS"
        },
        {
          "id": "paas",
          "text": "PaaS"
        },
        {
          "id": "saas",
          "text": "SaaS"
        }
      ]
    },
    "answer": {
      "need1": "iaas",
      "need2": "paas",
      "need3": "saas"
    },
    "explanation": "Choose IaaS when you need OS-level control. Choose PaaS when you want to ship your own application without running the servers. Choose SaaS when a ready-made application already does the job.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-22",
    "title": "A workshop's first hosting choice",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "scenario",
    "prompt": "A volunteer group needs shared email, calendars, and document editing for 15 people, starting next week, with no staff to patch mail servers. What is the most appropriate starting point?",
    "options": [
      {
        "id": "a",
        "text": "Build a mail server on IaaS VMs and learn to patch and back it up as you go"
      },
      {
        "id": "b",
        "text": "Develop a custom email app on a PaaS platform, then deploy it for the group"
      },
      {
        "id": "c",
        "text": "Use a SaaS office and email suite, and focus on accounts and sharing habits"
      },
      {
        "id": "d",
        "text": "Buy a small on-premises server and install an office and email suite on it"
      }
    ],
    "answer": "c",
    "explanation": "When a ready-made application already covers the need and you do not want to run the servers, SaaS is the straightforward choice. IaaS would shift a lot of operations onto a small volunteer team. You still need to manage who has access and how files are shared.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "A community workshop needs a simple public site and a mailbox, not a private datacenter.",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-23",
    "title": "What the customer still owns on SaaS",
    "skill": "Describe the shared responsibility model",
    "type": "multi",
    "prompt": "Even when you use a SaaS application in a public cloud, which responsibilities typically remain yours? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The data you put into the application"
      },
      {
        "id": "b",
        "text": "Who in your organization is allowed to sign in, and how strongly they must authenticate"
      },
      {
        "id": "c",
        "text": "Physical security of the provider's datacenter cameras and doors"
      },
      {
        "id": "d",
        "text": "How you classify, share, and retain the information you store"
      }
    ],
    "answer": [
      "a",
      "b",
      "d"
    ],
    "explanation": "On SaaS, the provider runs the application and the datacenter. You still own your data, your accounts, and your rules for sharing and retention. Physical security of the provider's buildings is the provider's responsibility in a public cloud.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-28",
    "title": "Who patches the platform?",
    "skill": "Describe the shared responsibility model",
    "type": "tf",
    "prompt": "When you move an application from IaaS virtual machines to a PaaS service, you remain responsible for patching the operating system underneath it.",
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
    "explanation": "False. In IaaS the customer manages the operating system. In PaaS the provider takes over the operating system, along with the physical infrastructure and middleware. You remain responsible for your application, your data, the devices allowed to connect, and your accounts and identities.",
    "learn": {
      "title": "Describe the shared responsibility model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-29",
    "title": "Moving the old workshop as it stands",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "scenario",
    "prompt": "A company wants to move its existing servers to the cloud quickly, recreating a setup similar to its datacenter, before considering any redesign. Which service type fits this first step?",
    "options": [
      {
        "id": "a",
        "text": "IaaS, because a lift-and-shift migration recreates similar resources in the cloud"
      },
      {
        "id": "b",
        "text": "SaaS, because a finished application replaces every server that the company runs"
      },
      {
        "id": "c",
        "text": "PaaS, because the company's apps must be rewritten before they can be moved"
      },
      {
        "id": "d",
        "text": "Serverless, because each server becomes a function that runs only on demand"
      }
    ],
    "answer": "a",
    "explanation": "Lift-and-shift is a classic IaaS use: you build cloud infrastructure that mirrors what runs on-premises, then move the workloads across, and redesign later if needed. Test and development environments are another good fit, because IaaS lets you spin environments up or down quickly while keeping full control.",
    "learn": {
      "title": "Describe Infrastructure as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-30",
    "title": "A frame to build on",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "mc",
    "prompt": "A development team wants a cloud environment that already provides scalability, high availability, and multitenancy, so it can concentrate on building its own cloud-based applications. Which service type does this describe?",
    "options": [
      {
        "id": "a",
        "text": "Infrastructure as a service (IaaS), with VMs the team builds"
      },
      {
        "id": "b",
        "text": "Software as a service (SaaS), with an application it rents"
      },
      {
        "id": "c",
        "text": "A private cloud, with servers the team buys and operates"
      },
      {
        "id": "d",
        "text": "Platform as a service (PaaS), used as a development framework"
      }
    ],
    "answer": "d",
    "explanation": "PaaS works as a development framework: developers build or customise cloud apps on built-in components, and features such as scalability, high availability, and multitenancy come with the platform. Analytics and business intelligence delivered as a service is another common PaaS use.",
    "learn": {
      "title": "Describe Platform as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/3-describe-platform-service"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-31",
    "title": "Rented, ready-made tools",
    "skill": "Describe software as a service (SaaS)",
    "type": "multi",
    "prompt": "A small charity has no IT staff to patch servers. It wants staff mail, shared document editing, and a way to submit and approve expense claims, all working this month. Which of these needs could it meet by subscribing to SaaS products? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Running its own API on VMs that it configures and patches"
      },
      {
        "id": "b",
        "text": "Staff email and calendars, used through a browser"
      },
      {
        "id": "c",
        "text": "Editing shared documents in an online office suite"
      },
      {
        "id": "d",
        "text": "A custom language runtime for code it writes itself"
      },
      {
        "id": "e",
        "text": "Submitting and approving staff expense claims online"
      }
    ],
    "answer": [
      "b",
      "c",
      "e"
    ],
    "explanation": "With SaaS you rent a finished application and simply use it, so mail, office suites, and expense tools are typical fits for a team with no one to run servers. Running your own code on VMs you patch is IaaS, and building on a managed runtime is PaaS. Even with SaaS, the charity still owns its data, its users' access, and the devices that connect.",
    "learn": {
      "title": "Describe Software as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/4-describe-software-service"
    },
    "flavor": "",
    "technical": false,
    "section": "types"
  },
  {
    "id": "cloud-13",
    "title": "Staying up: high availability",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "What does high availability mean in a cloud context?",
    "options": [
      {
        "id": "a",
        "text": "The service can scale out automatically, so it always costs you less when more people are using it"
      },
      {
        "id": "b",
        "text": "The service keeps a backup copy of the data, so anything deleted can be restored for 30 days"
      },
      {
        "id": "c",
        "text": "The service is designed to stay up with little downtime, often backed by a service-level agreement"
      },
      {
        "id": "d",
        "text": "The service runs in a single datacenter that is close to its users, so responses arrive faster"
      }
    ],
    "answer": "c",
    "explanation": "High availability is about keeping a service running even when something fails. Cloud providers design for this with redundancy and published SLAs that describe a target uptime. High availability is not the same thing as scalability, which is about handling more (or less) load.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-14",
    "title": "Scale out, or scale up?",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "A booking site adds more web servers when traffic rises, then removes them when traffic falls. What is this an example of?",
    "options": [
      {
        "id": "a",
        "text": "Vertical scaling only (scale up), because the existing server was made biggeger and faster"
      },
      {
        "id": "b",
        "text": "Horizontal scaling (scale out and in), because the number of instances changed"
      },
      {
        "id": "c",
        "text": "Capital expenditure, because new physical boxes were purchased for the office"
      },
      {
        "id": "d",
        "text": "A private cloud, because the site is used by the public"
      }
    ],
    "answer": "b",
    "explanation": "Horizontal scaling adds or removes instances. Vertical scaling changes the size of an existing instance (more CPU or memory). Cloud services often support both, and some can scale automatically with demand — a related idea called elasticity.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-15",
    "title": "Elasticity is not a synonym for backup",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "tf",
    "prompt": "Elasticity means a service can automatically add or remove resources as demand changes, so you use (and pay for) closer to what you need at the time.",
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
    "explanation": "Elasticity is automatic scaling with demand. It is one reason cloud costs can follow usage more closely than a fixed stack of office servers. It is not the same as backup, disaster recovery, or high availability, even though a well-designed system may need all of these.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-16",
    "title": "Reliability and predictability",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "mc",
    "prompt": "Which pair best matches the cloud benefits of reliability and predictability?",
    "options": [
      {
        "id": "a",
        "text": "Reliability means the monthly price never changes; predictability means the workload never needs to scale out"
      },
      {
        "id": "b",
        "text": "Reliability means data is always encrypted; predictability means every region offers the same services"
      },
      {
        "id": "c",
        "text": "Reliability means a provider guarantees zero outages; predictability means usage is billed in advance"
      },
      {
        "id": "d",
        "text": "Reliability is recovering from failure and staying up; predictability is planning for performance and cost"
      }
    ],
    "answer": "d",
    "explanation": "Reliability includes designing for failure and being able to recover — for example with redundancy and backups. Predictability has two everyday sides: performance you can plan for, and costs you can estimate and monitor instead of being surprised at the end of the month.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-17",
    "title": "Security does not end at the provider",
    "skill": "Describe the benefits of security and governance",
    "type": "scenario",
    "prompt": "A team moves a public website to a well-known cloud provider and says, 'The provider is secure, so we do not need accounts, reviews, or access rules of our own.' What is the sound response?",
    "options": [
      {
        "id": "a",
        "text": "The provider secures parts of the platform, but the team still governs identities, configuration, and its data"
      },
      {
        "id": "b",
        "text": "They are right: under shared responsibility, every security task moves to the provider in a public cloud"
      },
      {
        "id": "c",
        "text": "They are partly right: the provider handles identities and access, so only the data is the team's concern"
      },
      {
        "id": "d",
        "text": "They are partly right: security is shared only for IaaS, so a public website needs no governance from their team"
      }
    ],
    "answer": "a",
    "explanation": "A benefit of cloud is that providers invest heavily in physical and platform security, and they offer tools for policy, identity, and monitoring. That does not remove your job. You still decide who has access, how resources are configured, and how data is classified and protected.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-18",
    "title": "Manageability in practice",
    "skill": "Describe the benefits of manageability",
    "type": "mc",
    "prompt": "Which example best illustrates the manageability benefit of cloud services?",
    "options": [
      {
        "id": "a",
        "text": "Resources run in more than one region, so a regional outage doesn't take the whole application down"
      },
      {
        "id": "b",
        "text": "Costs can be forecast from real-time usage data, so the team can plan its budget with more confidence"
      },
      {
        "id": "c",
        "text": "Templates and policies keep deployments compliant with the organisation's standards and regulations"
      },
      {
        "id": "d",
        "text": "Resources can be managed through a portal, command line, and APIs, and changes can be automated"
      }
    ],
    "answer": "d",
    "explanation": "Cloud platforms are built to be managed remotely: portals, shells, APIs, and templates. That makes routine work easier to standardise and audit. Manageability is about how you operate the environment, not about hiding it.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-21",
    "title": "Regions and distance, in general",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "Why do cloud providers offer more than one geographic region?",
    "options": [
      {
        "id": "a",
        "text": "So that each customer can be given a region of their own, which no other customer is allowed to use"
      },
      {
        "id": "b",
        "text": "Because each region offers exactly the same services, prices, and features as every other region"
      },
      {
        "id": "c",
        "text": "Because a workload must be deployed to every region at once before any of its VMs can start running"
      },
      {
        "id": "d",
        "text": "So services can be placed near users, meet data-residency needs, and recover if one location fails"
      }
    ],
    "answer": "d",
    "explanation": "Regions let you choose where resources live. That matters for latency, for laws and policies about where data is stored, and for resilience: a design that copies or fails over to another region can survive a large local failure. The exact options depend on the provider and the service.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-24",
    "title": "A claim you should check",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "scenario",
    "prompt": "A flyer says 'the cloud is always cheaper and never goes down.' What is the most accurate response?",
    "options": [
      {
        "id": "a",
        "text": "Cloud can cut waste and improve uptime if designed and run well, but costs depend on usage and outages still happen"
      },
      {
        "id": "b",
        "text": "The flyer is right for every workload, because the provider's SLA guarantees both the lowest cost and full uptime always"
      },
      {
        "id": "c",
        "text": "The flyer is reversed: the cloud is always more expensive than owning servers, but it does never go down"
      },
      {
        "id": "d",
        "text": "The flyer is right about uptime but wrong about cost, because every cloud service has a 100% uptime SLA"
      }
    ],
    "answer": "a",
    "explanation": "Cloud is a set of tools, not a guarantee. You can often improve availability and avoid buying spare hardware you rarely use, but a mis-sized or forgotten resource can cost more than you expect, and no provider is immune to incidents. Read the SLA, watch actual spend, and design for failure.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "In the Commons, every grand claim is tested against evidence.",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-26",
    "title": "Leave no lantern burning",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "scenario",
    "prompt": "A development environment is used only during business hours but runs all week. Which change best supports both sustainability and cost goals?",
    "options": [
      {
        "id": "a",
        "text": "Move it to larger VMs so jobs finish sooner"
      },
      {
        "id": "b",
        "text": "Automatically shut it down overnight and at weekends"
      },
      {
        "id": "c",
        "text": "Duplicate it in a second region for safety"
      },
      {
        "id": "d",
        "text": "Leave it running all weekend, so it starts faster on Monday"
      }
    ],
    "answer": "b",
    "explanation": "Cloud scale can improve utilisation, but only if teams match resources to demand. Shutting down unused resources, scaling down when demand drops, right-sizing, and monitoring usage reduce both waste and cost.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-32",
    "title": "Promises with numbers",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "When an architect designs for high availability, which document sets out the uptime a cloud service is guaranteed to deliver?",
    "options": [
      {
        "id": "a",
        "text": "The architect's own capacity-planning spreadsheet"
      },
      {
        "id": "b",
        "text": "The service-level agreement (SLA) for that service"
      },
      {
        "id": "c",
        "text": "The tags placed on the service's resource group"
      },
      {
        "id": "d",
        "text": "The diagram of the provider's datacenter network"
      }
    ],
    "answer": "b",
    "explanation": "High availability means keeping an application available despite disruptions. Each service's uptime guarantee is written into its service-level agreement (SLA), and those guarantees differ from service to service, so you design around them. Scalability is a separate benefit: adjusting resources to meet demand.",
    "learn": {
      "title": "High availability and scalability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-33",
    "title": "When one region falls dark",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "scenario",
    "prompt": "A disaster takes one cloud region offline, yet a well-designed application keeps serving its users. Which cloud characteristic makes that possible?",
    "options": [
      {
        "id": "a",
        "text": "Its consumption pricing, which pauses billing until the region comes back"
      },
      {
        "id": "b",
        "text": "Its use of tags, which move resources to another region automatically"
      },
      {
        "id": "c",
        "text": "Its SaaS model, which keeps a copy of every customer app on each device"
      },
      {
        "id": "d",
        "text": "Its decentralised design, with resources in regions around the world"
      }
    ],
    "answer": "d",
    "explanation": "Reliability is a system's ability to recover from failures and keep working, and it is one of the pillars of the Azure Well-Architected Framework. Because the cloud is decentralised, you can place resources in regions across the world, so a disaster in one region leaves copies running elsewhere.",
    "learn": {
      "title": "Reliability and predictability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-34",
    "title": "Two kinds of forecast",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "match",
    "prompt": "Match each practice with the kind of predictability it supports.",
    "options": {
      "left": [
        {
          "id": "auto",
          "text": "Autoscaling and load balancing"
        },
        {
          "id": "track",
          "text": "Tracking resource use in real time and analysing spending trends"
        }
      ],
      "right": [
        {
          "id": "cost",
          "text": "Cost predictability"
        },
        {
          "id": "perf",
          "text": "Performance predictability"
        }
      ]
    },
    "answer": {
      "auto": "perf",
      "track": "cost"
    },
    "explanation": "Predictability comes in two kinds. Performance predictability is about having the resources needed for a good customer experience, and autoscaling, load balancing, and high availability support it. Cost predictability is about forecasting cloud spend, helped by real-time tracking, monitoring, and spending analysis.",
    "learn": {
      "title": "Reliability and predictability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-35",
    "title": "Floods at the gate",
    "skill": "Describe the benefits of security and governance",
    "type": "mc",
    "prompt": "Which of these security threats is a large cloud provider usually better placed to absorb than a single customer, because of the sheer size of its network?",
    "options": [
      {
        "id": "a",
        "text": "Distributed denial of service (DDoS) attacks"
      },
      {
        "id": "b",
        "text": "Weak passwords chosen by customers' own staff"
      },
      {
        "id": "c",
        "text": "Data that customers share with the wrong people"
      },
      {
        "id": "d",
        "text": "Customers' own application code that is insecure"
      }
    ],
    "answer": "a",
    "explanation": "A provider's huge network capacity lets it soak up distributed denial of service (DDoS) floods that would overwhelm a single organisation, which makes the network more robust. Weak passwords, careless sharing, and insecure application code are still the customer's problem under the shared responsibility model.",
    "learn": {
      "title": "Security and governance in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-36",
    "title": "Of the cloud, or in it?",
    "skill": "Describe the benefits of manageability",
    "type": "mc",
    "prompt": "Cloud manageability covers management of the cloud (what happens to the resources) and management in the cloud (how you work with them). Which example is management in the cloud?",
    "options": [
      {
        "id": "a",
        "text": "Resources scaling automatically when demand rises, without anyone stepping in"
      },
      {
        "id": "b",
        "text": "Failing resources being detected and replaced automatically by the platform"
      },
      {
        "id": "c",
        "text": "Using the web portal, a command line, or APIs to work with resources"
      },
      {
        "id": "d",
        "text": "Deploying resources from a prebuilt template rather than configuring each one"
      }
    ],
    "answer": "c",
    "explanation": "Management of the cloud is about the resources themselves: automatic scaling, deploying from templates, health monitoring, automatic replacement of failing resources, and real-time alerts. Management in the cloud is about the tools you use to work with them: a web portal, a command-line interface, APIs, or PowerShell.",
    "learn": {
      "title": "Manageability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-38",
    "title": "Too big for the job",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "scenario",
    "prompt": "Monitoring shows a VM's CPU rarely goes above 10%, even at busy times. Which action best supports both sustainability and cost?",
    "options": [
      {
        "id": "a",
        "text": "Add a second VM of the same size, so that the load is spread out further"
      },
      {
        "id": "b",
        "text": "Right-size the VM to a smaller size that still meets the workload's needs"
      },
      {
        "id": "c",
        "text": "Move the VM to another region, so that it runs on newer hardware there"
      },
      {
        "id": "d",
        "text": "Stop monitoring the VM, so that the collected data uses less storage"
      }
    ],
    "answer": "b",
    "explanation": "Matching resources to real demand is the core sustainability habit: right-size, automate (scale down or shut down idle resources), monitor usage, and keep optimising. A VM that idles at 10% CPU wastes both money and energy, so a smaller size that still meets the workload is the better choice.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  },
  {
    "id": "cloud-39",
    "title": "Separate buildings in one city",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "Inside a single cloud region, what is an availability zone?",
    "options": [
      {
        "id": "a",
        "text": "One or more separate datacenters with their own power, cooling, and networking"
      },
      {
        "id": "b",
        "text": "A pricing tier that gives a discount to workloads which can be interrupted at any time"
      },
      {
        "id": "c",
        "text": "A folder that groups related resources so you can manage and delete them together"
      },
      {
        "id": "d",
        "text": "A second region at least 300 miles away that receives copies of data for disaster recovery"
      }
    ],
    "answer": "a",
    "explanation": "An availability zone is a physically separate location inside a region, made up of one or more datacenters with independent power, cooling, and networking. If one zone fails, the others keep running. Region pairs, which sit much further apart, are a different idea, and resource groups are only a management container.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "benefits"
  }
];
