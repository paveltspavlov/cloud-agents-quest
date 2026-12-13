/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["az900"] = [
  {
    "id": "az-41",
    "title": "Paying for what you run",
    "skill": "Describe the consumption-based model and serverless",
    "type": "scenario",
    "prompt": "A small team runs an Azure Functions app that processes uploads a few hundred times a day. What best describes how they pay for compute under the consumption-based model?",
    "options": [
      {
        "id": "a",
        "text": "They buy servers up front and depreciate them as a capital expense"
      },
      {
        "id": "b",
        "text": "They pay for execution as the code runs, with no charge for idle servers they never manage"
      },
      {
        "id": "c",
        "text": "They pay a fixed price per region, whatever the usage"
      },
      {
        "id": "d",
        "text": "They pay per tag attached to the function app"
      }
    ],
    "answer": "b",
    "explanation": "The consumption-based model is operational expenditure: no upfront infrastructure cost, pay for what you use, and stop paying when you stop. Serverless services such as Azure Functions go further by charging for execution while the platform manages the servers.",
    "learn": {
      "title": "Describe the consumption-based model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-42",
    "title": "IaaS, PaaS, and SaaS on Azure",
    "skill": "Identify appropriate use cases for each cloud service type (IaaS, PaaS, and SaaS)",
    "type": "match",
    "prompt": "Match each scenario with the cloud service type it most clearly represents.",
    "options": {
      "left": [
        {
          "id": "lift",
          "text": "Lift-and-shift an on-premises server to an Azure VM with minimal changes"
        },
        {
          "id": "dev",
          "text": "Developers deploy code to a managed platform that handles the OS and runtime"
        },
        {
          "id": "fin",
          "text": "Staff use a finished expense-tracking application through the browser"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "SaaS"
        },
        {
          "id": "r2",
          "text": "IaaS"
        },
        {
          "id": "r3",
          "text": "PaaS"
        }
      ]
    },
    "answer": {
      "lift": "r2",
      "dev": "r3",
      "fin": "r1"
    },
    "explanation": "IaaS gives the most control and the most customer responsibility, which suits lift-and-shift migrations and testing. PaaS suits development frameworks and analytics, where you focus on code and data. SaaS is a complete application, such as email, finance tools, or messaging.",
    "learn": {
      "title": "Describe Infrastructure as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-60",
    "title": "Half here, half there",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A clinic must keep its patient database in its own datacenter for regulatory reasons, but wants its public booking site to scale in Azure during busy seasons. Which cloud model describes this design?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud only"
      },
      {
        "id": "b",
        "text": "Private cloud only"
      },
      {
        "id": "c",
        "text": "Hybrid cloud"
      },
      {
        "id": "d",
        "text": "Sovereign region"
      }
    ],
    "answer": "c",
    "explanation": "A hybrid cloud combines private infrastructure with public cloud in one interconnected environment. It suits cases where some data must stay on-premises while other workloads benefit from public-cloud scale. Multicloud, by contrast, means using more than one public cloud provider.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-61",
    "title": "Up, or out?",
    "skill": "Describe the benefits of high availability and scalability in the cloud",
    "type": "mc",
    "prompt": "During a festival, an Azure web tier goes from two VM instances to eight, then back to two afterwards. What kind of scaling is this?",
    "options": [
      {
        "id": "a",
        "text": "Horizontal scaling (scaling out and in)"
      },
      {
        "id": "b",
        "text": "Vertical scaling (scaling up and down)"
      },
      {
        "id": "c",
        "text": "Geo-redundant scaling"
      },
      {
        "id": "d",
        "text": "Predictable pricing"
      }
    ],
    "answer": "a",
    "explanation": "Adding or removing instances is horizontal scaling. Changing the CPU or memory of an existing instance is vertical scaling. Elastic, automatic scaling lets you meet demand without paying for peak capacity all year.",
    "learn": {
      "title": "High availability and scalability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-62",
    "title": "Two kinds of predictable",
    "skill": "Describe the benefits of reliability and predictability in the cloud",
    "type": "match",
    "prompt": "Match each statement with the cloud benefit it illustrates.",
    "options": {
      "left": [
        {
          "id": "rel",
          "text": "A workload keeps running after a datacenter failure because it is deployed across regions"
        },
        {
          "id": "perf",
          "text": "Autoscaling and load balancing keep response times steady as users arrive"
        },
        {
          "id": "cost",
          "text": "Teams forecast spend using pricing tools and usage tracking"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Cost predictability"
        },
        {
          "id": "r2",
          "text": "Reliability"
        },
        {
          "id": "r3",
          "text": "Performance predictability"
        }
      ]
    },
    "answer": {
      "rel": "r2",
      "perf": "r3",
      "cost": "r1"
    },
    "explanation": "Reliability is the ability to recover from failures and keep working, helped by a decentralised design across regions. Predictability has two sides in Learn: performance (autoscaling, load balancing, high availability) and cost (tracking usage, analysing data, and forecasting).",
    "learn": {
      "title": "Reliability and predictability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-63",
    "title": "A lighter footprint",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "multi",
    "prompt": "Which practices support both sustainability and cost efficiency in Azure? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Automatically shut down dev VMs overnight and at weekends"
      },
      {
        "id": "b",
        "text": "Scale resources down when demand drops"
      },
      {
        "id": "c",
        "text": "Right-size over-provisioned resources and monitor usage trends"
      },
      {
        "id": "d",
        "text": "Run every workload at peak capacity all year to be safe"
      },
      {
        "id": "e",
        "text": "Keep idle resources allocated in case they are needed later"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "The sustainability unit (added to the AZ-900 Learn path in March 2026) ties sustainability to good operations: right-size, automate shutdown of unused resources, scale with demand, and keep monitoring and optimising. Always-on peak capacity and idle allocations waste energy and money. This unit is in the Learn path but is not a separate bullet in the July 2026 study guide.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-64",
    "title": "Managed from anywhere",
    "skill": "Describe the benefits of manageability and of security and governance in the cloud",
    "type": "match",
    "prompt": "Match each example with the cloud benefit it shows.",
    "options": {
      "left": [
        {
          "id": "of",
          "text": "Resources scale automatically and are monitored with alerts"
        },
        {
          "id": "in",
          "text": "Admins deploy through the portal, CLI, APIs, or PowerShell"
        },
        {
          "id": "gov",
          "text": "Templates and policies keep deployments in line with company standards"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Management of the cloud (managing the resources themselves)"
        },
        {
          "id": "r2",
          "text": "Governance"
        },
        {
          "id": "r3",
          "text": "Management in the cloud (the interfaces you use)"
        }
      ]
    },
    "answer": {
      "of": "r1",
      "in": "r3",
      "gov": "r2"
    },
    "explanation": "Learn splits manageability in two. Management of the cloud covers automatic scaling, templates, monitoring, and alerts. Management in the cloud covers the interfaces you use: portal, CLI, APIs, and PowerShell. Governance uses templates and policies to keep deployments compliant.",
    "learn": {
      "title": "Manageability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-65",
    "title": "Capacity on demand",
    "skill": "Define cloud computing",
    "type": "mc",
    "prompt": "A retailer expects much more traffic during a seasonal launch. Which approach best reflects what cloud computing changes about capacity planning?",
    "options": [
      {
        "id": "a",
        "text": "Order and rack extra physical servers months ahead, then keep them running for the rest of the year"
      },
      {
        "id": "b",
        "text": "Deploy extra compute in the cloud for the launch period, then scale it back down when demand falls"
      },
      {
        "id": "c",
        "text": "Delay the launch until the existing datacenter has been physically expanded with more racks"
      },
      {
        "id": "d",
        "text": "Buy one much larger server so that a single machine can absorb every future traffic peak"
      }
    ],
    "answer": "b",
    "explanation": "Cloud computing delivers compute, storage, networking, and more over the internet, so capacity can be added on demand instead of through long procurement cycles. A retailer can add compute for a seasonal launch and release it afterwards, so spending follows actual demand.",
    "learn": {
      "title": "What is cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/3-what-cloud-compute"
    },
    "flavor": "A merchant guild braces for its midwinter fair.",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-66",
    "title": "What never leaves your hands",
    "skill": "Describe the shared responsibility model",
    "type": "multi",
    "prompt": "Under the shared responsibility model, which responsibilities stay with the customer whatever the service type (IaaS, PaaS, or SaaS)? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The physical hosts that run the workloads"
      },
      {
        "id": "b",
        "text": "The information and data stored in the cloud"
      },
      {
        "id": "c",
        "text": "The devices that are allowed to connect to your cloud"
      },
      {
        "id": "d",
        "text": "The physical network inside the datacenter"
      },
      {
        "id": "e",
        "text": "The accounts and identities of people, services, and devices"
      }
    ],
    "answer": [
      "b",
      "c",
      "e"
    ],
    "explanation": "Three things never move to the provider: your information and data, the devices you allow to connect, and the accounts and identities in your environment. The provider always owns the physical datacenter, network, and hosts. The operating system, network controls, applications, and identity and access shift with the service type.",
    "learn": {
      "title": "Describe the shared responsibility model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-67",
    "title": "Who patches the database?",
    "skill": "Describe the shared responsibility model",
    "type": "scenario",
    "prompt": "Team A installs SQL Server on an Azure virtual machine. Team B uses a managed cloud SQL database. Which statement about database patching is correct?",
    "options": [
      {
        "id": "a",
        "text": "Both teams must patch the database engine themselves, because the data belongs to the customer"
      },
      {
        "id": "b",
        "text": "The provider patches both databases, because both of them run inside Microsoft's datacenters"
      },
      {
        "id": "c",
        "text": "Team A patches its own database software; Team B's provider maintains the database"
      },
      {
        "id": "d",
        "text": "Team B patches its database, while Team A relies on the provider because it chose a VM"
      }
    ],
    "answer": "c",
    "explanation": "With a managed cloud SQL database, the provider maintains the database engine, and you stay responsible for the data you put in it. If you build a VM and install SQL Server yourself, the patches and updates for the database software are yours as well as the data.",
    "learn": {
      "title": "Describe the shared responsibility model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-68",
    "title": "Sorting the responsibilities",
    "skill": "Describe the shared responsibility model",
    "type": "match",
    "prompt": "Match each item with how responsibility for it is assigned in the shared responsibility model.",
    "options": {
      "left": [
        {
          "id": "hosts",
          "text": "Physical hosts in the datacenter"
        },
        {
          "id": "data",
          "text": "Information and data you store"
        },
        {
          "id": "os",
          "text": "The operating system of a workload"
        },
        {
          "id": "iam",
          "text": "Identity and access in PaaS and SaaS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Customer in IaaS; provider in PaaS and SaaS"
        },
        {
          "id": "r2",
          "text": "Always the customer"
        },
        {
          "id": "r3",
          "text": "Shared: you manage users, roles, and policies; the provider runs the authentication platform"
        },
        {
          "id": "r4",
          "text": "Always the cloud provider"
        }
      ]
    },
    "answer": {
      "hosts": "r4",
      "data": "r2",
      "os": "r1",
      "iam": "r3"
    },
    "explanation": "The provider always owns physical hosts, network, and datacenter. You always own your data, devices, and accounts. The operating system moves to the provider once you go beyond IaaS. Identity and access are shared in PaaS and SaaS: you look after your own users, roles, and policies, while the provider runs the sign-in platform, such as Microsoft Entra ID.",
    "learn": {
      "title": "Describe the shared responsibility model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-69",
    "title": "A keep of one's own",
    "skill": "Define cloud models, including public, private, and hybrid",
    "type": "mc",
    "prompt": "Which statement about a private cloud is accurate?",
    "options": [
      {
        "id": "a",
        "text": "It must always sit in the organisation's own building, because a third party can never host it"
      },
      {
        "id": "b",
        "text": "Its resources are available to anyone who wants to buy services, which is what makes it private"
      },
      {
        "id": "c",
        "text": "It needs no hardware purchases, because all of its capacity is rented by the hour from a provider"
      },
      {
        "id": "d",
        "text": "It serves a single entity and can be on-site or offsite, even run by a third party"
      }
    ],
    "answer": "d",
    "explanation": "A private cloud is dedicated to one organisation and gives the IT team much greater control, at a higher cost and with fewer public cloud benefits. It can run in your own datacenter or in a dedicated offsite datacenter, and a third party can even operate it. Open availability to any buyer is what defines a public cloud.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-70",
    "title": "Two landlords at once",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A company is moving from one public cloud provider to another. For the next year, workloads run with both providers, and the team manages resources and security in both environments. Which cloud model describes this?",
    "options": [
      {
        "id": "a",
        "text": "Multicloud, because two or more public cloud providers are in use at the same time"
      },
      {
        "id": "b",
        "text": "Private cloud, because the company still controls how security is configured on each side"
      },
      {
        "id": "c",
        "text": "Hybrid cloud, because any setup that combines two environments is classed as hybrid"
      },
      {
        "id": "d",
        "text": "Public cloud only, because a migration period is not counted as a separate cloud model"
      }
    ],
    "answer": "a",
    "explanation": "Multicloud means using two or more public cloud providers at once, for example to use different features from each, or during a move from one provider to another. Hybrid cloud specifically joins public and private clouds into one interconnected environment.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-71",
    "title": "Bringing the old machinery along",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "mc",
    "prompt": "An organisation already runs VMware workloads in its private cloud. It wants to move them to a public or hybrid setup in Azure without abandoning VMware. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Virtual Desktop, which streams VMware desktops to users from inside an Azure region"
      },
      {
        "id": "b",
        "text": "Azure Migrate only, which converts every VMware VM into Azure Functions during the move"
      },
      {
        "id": "c",
        "text": "Azure VMware Solution, which runs existing VMware workloads in Azure at scale"
      },
      {
        "id": "d",
        "text": "Azure DNS, which redirects VMware hostnames so the private cloud appears to be in Azure"
      }
    ],
    "answer": "c",
    "explanation": "Azure VMware Solution runs existing VMware workloads in Azure, so a company invested in VMware can move to a public or hybrid setup without re-platforming. Azure Arc is the tool for managing resources across public, private, hybrid, and multicloud environments. Azure Migrate helps plan and run migrations, but it doesn't turn VMs into functions.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-72",
    "title": "No idle storerooms",
    "skill": "Describe the consumption-based model",
    "type": "mc",
    "prompt": "A start-up's usage swings sharply from month to month, and it has no budget for hardware. Which benefit of a consumption-based model helps it most?",
    "options": [
      {
        "id": "a",
        "text": "You pay one fixed monthly price, whatever amount you actually consume"
      },
      {
        "id": "b",
        "text": "You don't need to buy and manage capacity that might sit underused"
      },
      {
        "id": "c",
        "text": "Ownership of the hardware passes to you after a year of steady usage"
      },
      {
        "id": "d",
        "text": "Resources keep running at full size, so demand never needs watching"
      }
    ],
    "answer": "b",
    "explanation": "In a consumption-based model there is no upfront spend on hardware or datacenters, you don't have to buy and run capacity that might sit idle, and you add or release resources as demand rises and falls. You rent compute and storage and hand them back when you are done.",
    "learn": {
      "title": "Describe the consumption-based model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-73",
    "title": "Guessing wrong about demand",
    "skill": "Describe the consumption-based model",
    "type": "scenario",
    "prompt": "An on-premises team underestimated demand, and its application is now slow. How does fixing this differ between an on-premises datacenter and the cloud?",
    "options": [
      {
        "id": "a",
        "text": "On-premises you raise a ticket with the hardware vendor; in the cloud you still wait for the provider to build a new datacenter for you"
      },
      {
        "id": "b",
        "text": "Both need the same purchase cycle, because cloud resources are also bought months in advance and then kept for several years"
      },
      {
        "id": "c",
        "text": "On-premises scales in automatically; in the cloud you must overestimate demand up front so the application never slows again"
      },
      {
        "id": "d",
        "text": "On-premises means buying and installing more hardware, power, and cooling; in the cloud you add VMs and remove them later"
      }
    ],
    "answer": "d",
    "explanation": "With a traditional datacenter you estimate needs in advance. Overestimating wastes money on idle hardware, and underestimating degrades performance until you buy and install more. In a consumption-based cloud model you match resources to actual demand, scaling out at peaks and back in afterwards, and you pay for what you use.",
    "learn": {
      "title": "Describe the consumption-based model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-74",
    "title": "When a side job becomes critical",
    "skill": "Compare cloud pricing models",
    "type": "mc",
    "prompt": "A reporting job started on Spot Virtual Machines because it could restart if interrupted. It has now become business-critical and runs to a fixed schedule. What should the team do?",
    "options": [
      {
        "id": "a",
        "text": "Move it to a more predictable pricing model, because Spot capacity can be reclaimed"
      },
      {
        "id": "b",
        "text": "Keep it on Spot, because Spot capacity is guaranteed once a workload has run for several months"
      },
      {
        "id": "c",
        "text": "Move it to the pricing calculator, which runs workloads at estimated prices without interruption"
      },
      {
        "id": "d",
        "text": "Tag the VMs as critical, because Azure never evicts Spot VMs that carry a business-critical tag"
      }
    ],
    "answer": "a",
    "explanation": "Spot VMs use unused Azure capacity at lower prices, and Azure can reclaim that capacity when it needs it, so they only suit interruptible, fault-tolerant work. Pricing choices should be revisited as usage changes: a job that becomes business-critical belongs on a more predictable model, and one that becomes steady may be cheaper on a commitment such as Reservations.",
    "learn": {
      "title": "Describe cost optimization options in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-75",
    "title": "Asleep until called",
    "skill": "Describe serverless",
    "type": "mc",
    "prompt": "An Azure Functions app sits idle for most of the day and only runs when messages arrive in a queue. In the serverless model, what happens?",
    "options": [
      {
        "id": "a",
        "text": "A VM is kept running all day for the function, and you pay for each hour whether or not messages arrive"
      },
      {
        "id": "b",
        "text": "The function runs on a schedule you set by hand, and you pay a fixed monthly fee for each function app"
      },
      {
        "id": "c",
        "text": "An event starts the function, Azure releases resources when it finishes, and you pay for the CPU time used"
      },
      {
        "id": "d",
        "text": "You patch the operating system that hosts the function, and you pay for the disk it was installed on"
      }
    ],
    "answer": "c",
    "explanation": "Azure Functions is event-driven: an HTTP request, a timer, or a message from another Azure service wakes the function, and Azure deallocates resources automatically when it finishes. You don't manage VMs or containers, and you're charged only for the CPU time used while the function runs. Functions scale automatically with demand and can be stateless or stateful (Durable Functions).",
    "learn": {
      "title": "Describe Azure Functions",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-76",
    "title": "Not locked into serverless",
    "skill": "Describe serverless",
    "type": "tf",
    "prompt": "An Azure Functions project can only ever run in a serverless environment. If the app later needs virtual network integration or full isolation, it must be rewritten for another service.",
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
    "explanation": "False. Functions is also a general compute platform. If requirements change, the same project can move to a hosting option that isn't serverless, where you control scaling, connect to virtual networks, and can even run the functions fully isolated.",
    "learn": {
      "title": "Describe Azure Functions",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-77",
    "title": "Uptime in writing",
    "skill": "Describe the benefits of high availability and scalability in the cloud",
    "type": "mc",
    "prompt": "When you design for high availability on Azure, where are the uptime guarantees for each service defined?",
    "options": [
      {
        "id": "a",
        "text": "In the Azure Policy definitions assigned to it"
      },
      {
        "id": "b",
        "text": "In the tags applied to the service's resource group"
      },
      {
        "id": "c",
        "text": "In the estimate exported from the pricing calculator"
      },
      {
        "id": "d",
        "text": "In each service's service-level agreement (SLA)"
      }
    ],
    "answer": "d",
    "explanation": "High availability means keeping resources available despite disruptions. Azure's uptime guarantees vary by service and are set out in each service's service-level agreement (SLA), which you factor in when you architect a solution.",
    "learn": {
      "title": "High availability and scalability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-78",
    "title": "Up, down, out, and in",
    "skill": "Describe the benefits of high availability and scalability in the cloud",
    "type": "match",
    "prompt": "Match each change with the kind of scaling it describes.",
    "options": {
      "left": [
        {
          "id": "cpu",
          "text": "Add more CPUs and RAM to a VM that needs more power"
        },
        {
          "id": "vms",
          "text": "Add more VMs or containers when demand jumps"
        },
        {
          "id": "ram",
          "text": "Lower a VM's CPU and RAM after over-specifying it"
        },
        {
          "id": "fewer",
          "text": "Remove instances after a big drop in demand"
        }
      ],
      "right": [
        {
          "id": "in",
          "text": "Scale in (horizontal)"
        },
        {
          "id": "up",
          "text": "Scale up (vertical)"
        },
        {
          "id": "down",
          "text": "Scale down (vertical)"
        },
        {
          "id": "out",
          "text": "Scale out (horizontal)"
        }
      ]
    },
    "answer": {
      "cpu": "up",
      "vms": "out",
      "ram": "down",
      "fewer": "in"
    },
    "explanation": "Vertical scaling changes the capability of a resource (more or less CPU and RAM). Horizontal scaling changes the number of resources (more or fewer VMs or containers). Both can be done manually or automatically, and because the cloud is consumption-based, scaling down or in also reduces cost.",
    "learn": {
      "title": "High availability and scalability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-79",
    "title": "Standards that move with you",
    "skill": "Describe the benefits of security and governance in the cloud",
    "type": "mc",
    "prompt": "A company's compliance rules change every year, and it must keep hundreds of deployed resources in line with them. Which cloud capability helps most?",
    "options": [
      {
        "id": "a",
        "text": "Spot pricing, which removes resources automatically when they break a company standard"
      },
      {
        "id": "b",
        "text": "Templates, plus cloud auditing that flags drift from standards and suggests fixes"
      },
      {
        "id": "c",
        "text": "Vertical scaling, which resizes every resource until it matches the latest regulation"
      },
      {
        "id": "d",
        "text": "Region pairs, which copy each resource into a second region that has stricter rules"
      }
    ],
    "answer": "b",
    "explanation": "Templates deploy resources that already meet your standards and regulatory requirements, and you can update resources at scale when those standards change. Cloud-based auditing flags anything that drifts from your baseline and suggests fixes. Depending on the service model, patches can also be applied for you automatically.",
    "learn": {
      "title": "Security and governance in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-80",
    "title": "Patches without the toil",
    "skill": "Describe the benefits of security and governance in the cloud",
    "type": "scenario",
    "prompt": "A team wants operating-system patches and maintenance taken care of automatically, rather than managing them itself. Which cloud strategy fits best?",
    "options": [
      {
        "id": "a",
        "text": "A PaaS or SaaS deployment, where the provider patches"
      },
      {
        "id": "b",
        "text": "An infrastructure as a service (IaaS) deployment on unmanaged VMs"
      },
      {
        "id": "c",
        "text": "A private cloud built on servers in the team's own datacenter"
      },
      {
        "id": "d",
        "text": "A multicloud design that spreads every VM across two providers"
      }
    ],
    "answer": "a",
    "explanation": "IaaS gives the most control over security, but you then run the operating systems and installed software, patches included. If you want patching and maintenance handled for you, PaaS or SaaS is the better fit, because the provider manages that layer.",
    "learn": {
      "title": "Security and governance in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-81",
    "title": "Where PaaS earns its keep",
    "skill": "Identify appropriate use cases for each cloud service type (IaaS, PaaS, and SaaS)",
    "type": "mc",
    "prompt": "A team is sorting its projects by cloud service type. Which project is the best fit for platform as a service (PaaS)?",
    "options": [
      {
        "id": "a",
        "text": "A lift-and-shift migration that recreates on-premises servers in the cloud as they are"
      },
      {
        "id": "b",
        "text": "Staff email and messaging delivered as a finished application they simply sign in to"
      },
      {
        "id": "c",
        "text": "Test environments where the team fully controls each operating system configuration"
      },
      {
        "id": "d",
        "text": "Analytics or business intelligence tools delivered as a service to find insights"
      }
    ],
    "answer": "d",
    "explanation": "PaaS suits developers who want a ready-made framework with scalability, high availability, and multitenancy built in, and it also suits analytics or business intelligence tools delivered as a service. Lift-and-shift and test environments with full OS control are IaaS uses. Email and messaging delivered as finished apps are SaaS.",
    "learn": {
      "title": "Describe Platform as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/3-describe-platform-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-82",
    "title": "Renting the hall, not the play",
    "skill": "Describe infrastructure as a service (IaaS)",
    "type": "mc",
    "prompt": "A team moves a workload onto IaaS virtual machines. Which responsibilities does it keep?",
    "options": [
      {
        "id": "a",
        "text": "Only the data and user accounts, because the provider runs the operating system and runtimes"
      },
      {
        "id": "b",
        "text": "Installing and maintaining the OS, plus network, database, and storage configuration"
      },
      {
        "id": "c",
        "text": "Physical security, power, and the internet connectivity of the datacenter building itself"
      },
      {
        "id": "d",
        "text": "Nothing at all, because IaaS is a finished application that you use through a web browser"
      }
    ],
    "answer": "b",
    "explanation": "IaaS is the most flexible category and gives the most control. The provider maintains the hardware, internet connectivity, and physical security. You handle everything else, including OS installation, configuration, and maintenance, network configuration, and database and storage configuration. You are essentially renting hardware in a cloud datacenter.",
    "learn": {
      "title": "Describe Infrastructure as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-83",
    "title": "One less licence to track",
    "skill": "Describe platform as a service (PaaS)",
    "type": "mc",
    "prompt": "A team moves its web app from VMs to a PaaS service. Which concern does it no longer have to handle?",
    "options": [
      {
        "id": "a",
        "text": "Writing the application code and deciding who can access it"
      },
      {
        "id": "b",
        "text": "Owning and classifying the data that the application stores"
      },
      {
        "id": "c",
        "text": "Licensing and patching for the operating systems and databases"
      },
      {
        "id": "d",
        "text": "Choosing which users and devices can connect to the solution"
      }
    ],
    "answer": "c",
    "explanation": "In PaaS the provider maintains the physical infrastructure, operating systems, middleware, development tools, and analytics services, so you don't worry about OS or database licensing or patching. You still focus on your application code, your data, and access controls.",
    "learn": {
      "title": "Describe Platform as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/3-describe-platform-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-84",
    "title": "The quickest door to open",
    "skill": "Describe software as a service (SaaS)",
    "type": "mc",
    "prompt": "Which trade-off best describes software as a service (SaaS)?",
    "options": [
      {
        "id": "a",
        "text": "It is the least flexible model, but the easiest to start using with little expertise"
      },
      {
        "id": "b",
        "text": "It is the most flexible model, but it needs the deepest technical expertise to run"
      },
      {
        "id": "c",
        "text": "It sits in the middle and splits responsibility evenly between provider and customer"
      },
      {
        "id": "d",
        "text": "It gives full control of the operating system and network setup for each workload"
      }
    ],
    "answer": "a",
    "explanation": "SaaS is the most complete model from a product point of view: you rent a fully developed application, such as email or finance software. It is the least flexible model, but the quickest to get running and the one that needs the least technical knowledge. IaaS is the most flexible, and PaaS sits between them.",
    "learn": {
      "title": "Describe Software as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/4-describe-software-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-85",
    "title": "Scale as a green habit",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "mc",
    "prompt": "Why can running workloads in the cloud improve resource efficiency compared with many isolated on-premises environments?",
    "options": [
      {
        "id": "a",
        "text": "Cloud hardware uses no electricity once a workload has been moved onto a managed service"
      },
      {
        "id": "b",
        "text": "Every cloud resource is turned off automatically each night unless an administrator objects"
      },
      {
        "id": "c",
        "text": "Providers run at scale with better utilisation, and you match resources to demand"
      },
      {
        "id": "d",
        "text": "Moving to the cloud makes monitoring unnecessary, so all of the reporting overhead goes away"
      }
    ],
    "answer": "c",
    "explanation": "Large providers keep their hardware busier than many small, isolated datacenters can, and in Azure you can cut waste further by matching resources to actual demand. Efficiency still depends on habits: right-size, automate, monitor, and keep optimising.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-133",
    "title": "A sandbox you can rebuild",
    "skill": "Identify appropriate use cases for each cloud service type (IaaS, PaaS, and SaaS)",
    "type": "scenario",
    "prompt": "A team must repeatedly copy an established server configuration into short-lived development and test environments, keeping full control of each OS. Which service type fits best?",
    "options": [
      {
        "id": "a",
        "text": "Platform as a service (PaaS)"
      },
      {
        "id": "b",
        "text": "A private cloud on bought servers"
      },
      {
        "id": "c",
        "text": "Infrastructure as a service (IaaS)"
      },
      {
        "id": "d",
        "text": "Software as a service (SaaS)"
      }
    ],
    "answer": "c",
    "explanation": "Test and development is a natural IaaS fit: you can quickly copy an established configuration and start or stop environments as needed, while keeping complete control of each OS. Lift-and-shift migration is the other classic IaaS use.",
    "learn": {
      "title": "Describe Infrastructure as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-134",
    "title": "Open to anyone who pays",
    "skill": "Define cloud models, including public, private, and hybrid",
    "type": "mc",
    "prompt": "Two firms compare cloud models. Which statement captures the defining difference between a public cloud and a private cloud?",
    "options": [
      {
        "id": "a",
        "text": "General public availability: anyone who wants to buy services can use a public cloud"
      },
      {
        "id": "b",
        "text": "Physical location: a public cloud must always run in the same country as its customers"
      },
      {
        "id": "c",
        "text": "Billing model: a public cloud is always paid in advance with a single upfront contract"
      },
      {
        "id": "d",
        "text": "Internet access: a public cloud's resources can never be reached over the internet"
      }
    ],
    "answer": "a",
    "explanation": "A third-party provider builds, runs, and maintains a public cloud, and anyone who wants to buy its services can use it. That open availability is what sets it apart from a private cloud, which only one organisation uses.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-135",
    "title": "The most keys in your hand",
    "skill": "Describe the benefits of security and governance in the cloud",
    "type": "tf",
    "prompt": "If an organisation wants the maximum control over security for a workload, IaaS gives it that, because it manages the operating systems and installed software on the provider's physical resources.",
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
    "explanation": "True. For maximum control of security, IaaS gives you the physical resources and leaves the operating systems and installed software, with their patching and upkeep, to you. If you'd rather not handle that, PaaS and SaaS patch automatically.",
    "learn": {
      "title": "Security and governance in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-136",
    "title": "Still your job in SaaS",
    "skill": "Describe software as a service (SaaS)",
    "type": "mc",
    "prompt": "A team adopts a SaaS collaboration platform, and the provider now handles infrastructure patching, app updates, and availability. What should the team concentrate on?",
    "options": [
      {
        "id": "a",
        "text": "Patching the servers that run the collaboration app"
      },
      {
        "id": "b",
        "text": "Applying application updates and fixing product bugs"
      },
      {
        "id": "c",
        "text": "Keeping the provider's datacenter powered and cooled"
      },
      {
        "id": "d",
        "text": "User onboarding, access controls, and data governance"
      }
    ],
    "answer": "d",
    "explanation": "With SaaS you rent a finished application, so the provider runs the infrastructure, applies app updates, and keeps the service available. What's left for the team is people and data: onboarding users, controlling access, and governing the data they store. Data, devices, and accounts always stay the customer's responsibility.",
    "learn": {
      "title": "Describe Software as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/4-describe-software-service"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-137",
    "title": "All of it, on your own ground",
    "skill": "Describe the shared responsibility model",
    "type": "mc",
    "prompt": "In a traditional on-premises datacenter, who is responsible for physical security, power, cooling, servers, and network connectivity?",
    "options": [
      {
        "id": "a",
        "text": "A cloud provider is responsible for it, even on the customer's own premises"
      },
      {
        "id": "b",
        "text": "The organisation that owns the datacenter is responsible for all of it"
      },
      {
        "id": "c",
        "text": "Responsibility is split by the shared responsibility model's service types"
      },
      {
        "id": "d",
        "text": "No one is responsible for it until a workload is moved into the cloud"
      }
    ],
    "answer": "b",
    "explanation": "In your own datacenter, your team looks after the building, physical security, servers, and all the infrastructure, so everything is your responsibility. In the cloud, responsibilities shift: the provider takes physical security, power, cooling, and connectivity, and the split for the rest depends on IaaS, PaaS, or SaaS.",
    "learn": {
      "title": "Describe the shared responsibility model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model"
    },
    "flavor": "",
    "technical": false,
    "section": "concepts"
  },
  {
    "id": "az-01",
    "title": "A region on the map",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "Which description best fits an Azure region?",
    "options": [
      {
        "id": "a",
        "text": "A single datacenter building that hosts one customer's subscriptions"
      },
      {
        "id": "b",
        "text": "A geographical area containing at least one, and often several, datacenters that are close together and linked by a low-latency network"
      },
      {
        "id": "c",
        "text": "A physically separate group of datacenters inside one area, each with its own power, cooling, and networking"
      },
      {
        "id": "d",
        "text": "A logical folder that groups subscriptions so policies can be applied to them together"
      }
    ],
    "answer": "b",
    "explanation": "A region is a geographical area with one or more nearby datacenters on a low-latency network. When you deploy most resources you pick a region. Option c describes an availability zone, which sits inside a region. Option d describes a management group.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "The Citadel is built in many lands. You need the right names for them.",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-02",
    "title": "Paired for recovery",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "An architect wants to know what Azure region pairs offer. Which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Most regions are paired with another region in the same geography, usually at least 300 miles away. During a wide outage, recovery of one region in each pair is prioritised, and planned updates roll out to one region of the pair at a time"
      },
      {
        "id": "b",
        "text": "Each region is paired with a region on a different continent so that data always leaves the geography"
      },
      {
        "id": "c",
        "text": "A region pair is two availability zones in the same region that share one power supply, so they fail over together during maintenance"
      },
      {
        "id": "d",
        "text": "Region pairs are created by the customer when they deploy the same resource group to two regions, and Azure then replicates every resource automatically"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft pairs most regions with another region in the same geography, at least 300 miles apart. Pairs get sequential platform updates and prioritised recovery. Data stays in the same geography for residency reasons, with Brazil South as a documented exception. Pairs are defined by Azure, not by customers.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-03",
    "title": "Sovereign regions",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "A US government agency must use Azure in a cloud instance that is isolated from the main public Azure for compliance reasons. What does it need?",
    "options": [
      {
        "id": "a",
        "text": "A zone-redundant region in the public cloud with geo-redundant storage enabled"
      },
      {
        "id": "b",
        "text": "A management group with a ReadOnly resource lock"
      },
      {
        "id": "c",
        "text": "A sovereign region, such as the US DoD Central, US Gov Virginia, or US Gov Iowa regions"
      },
      {
        "id": "d",
        "text": "A region pair in which both regions are in the same city"
      }
    ],
    "answer": "c",
    "explanation": "Sovereign regions are Azure instances isolated from the main instance of Azure, used for compliance or legal reasons. Examples are the US government regions and the China regions operated through a partnership with 21Vianet, where Microsoft does not maintain the datacenters directly.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-04",
    "title": "Availability zones",
    "skill": "Describe availability zones",
    "type": "mc",
    "prompt": "Which statement about availability zones is correct?",
    "options": [
      {
        "id": "a",
        "text": "Every Azure region supports availability zones, and each zone is in a different country"
      },
      {
        "id": "b",
        "text": "Availability zone-enabled regions have at least three zones. Each zone is one or more datacenters with independent power, cooling, and networking"
      },
      {
        "id": "c",
        "text": "An availability zone is a billing boundary inside a subscription, used to separate departmental costs"
      },
      {
        "id": "d",
        "text": "Zones are replicas of a region in its paired region, at least 300 miles away"
      }
    ],
    "answer": "b",
    "explanation": "Zones are physically separate locations inside one region, and zone-enabled regions have at least three. Not every region supports zones. You can pin a zonal resource (such as a VM) to one zone, or use zone-redundant services (such as zone-redundant storage) that replicate across zones for you.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-05",
    "title": "From building to estate",
    "skill": "Describe Azure datacenters",
    "type": "match",
    "prompt": "Match each Azure building block with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "dc",
          "text": "Datacenter"
        },
        {
          "id": "az",
          "text": "Availability zone"
        },
        {
          "id": "reg",
          "text": "Region"
        },
        {
          "id": "geo",
          "text": "Geography"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A geographical area with one or more datacenters linked by a low-latency network"
        },
        {
          "id": "r2",
          "text": "A facility with racks of servers, storage, and networking equipment"
        },
        {
          "id": "r3",
          "text": "One or more datacenters inside a region, isolated from other zones by independent power, cooling, and networking"
        },
        {
          "id": "r4",
          "text": "A larger market area, often a country, that contains one or more regions and preserves data-residency boundaries"
        }
      ]
    },
    "answer": {
      "dc": "r2",
      "az": "r3",
      "reg": "r1",
      "geo": "r4"
    },
    "explanation": "Datacenters hold the hardware. Zones group datacenters so one failure is less likely to take out everything. A region contains datacenters, and zones where supported. Geographies group regions, which matters for data residency.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-06",
    "title": "Resources and resource groups",
    "skill": "Describe Azure resources and resource groups",
    "type": "mc",
    "prompt": "A developer moves a storage account into a resource group named rg-quest. Which statement is true?",
    "options": [
      {
        "id": "a",
        "text": "The storage account can also stay in its old resource group at the same time"
      },
      {
        "id": "b",
        "text": "Resource groups can be nested, so rg-quest could sit inside another resource group"
      },
      {
        "id": "c",
        "text": "Deleting rg-quest leaves the storage account in place, because resources are independent of their group"
      },
      {
        "id": "d",
        "text": "The storage account can belong to only one resource group, and deleting rg-quest deletes everything in it"
      }
    ],
    "answer": "d",
    "explanation": "A resource belongs to exactly one resource group at a time, though it can be moved. Resource groups cannot be nested. Deleting a resource group deletes the resources inside it, which is why grouping by lifecycle, such as a temporary dev environment, is common.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-07",
    "title": "What a subscription is for",
    "skill": "Describe subscriptions",
    "type": "mc",
    "prompt": "A company wants separate invoices for its Research and Sales departments and different access rules for each. Which Azure construct is designed to be both a billing boundary and an access-control boundary?",
    "options": [
      {
        "id": "a",
        "text": "A subscription"
      },
      {
        "id": "b",
        "text": "A resource tag"
      },
      {
        "id": "c",
        "text": "An availability set"
      },
      {
        "id": "d",
        "text": "A virtual network"
      }
    ],
    "answer": "a",
    "explanation": "A subscription is a unit of management, billing, and scale. Each subscription gets its own billing reports and invoices, and access policies can be applied per subscription. Tags help analyse costs, but they do not create a separate billing or access boundary.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-08",
    "title": "Management groups",
    "skill": "Describe management groups",
    "type": "scenario",
    "prompt": "An organisation has 40 subscriptions. It wants every production subscription, now and in the future, to allow VMs only in two approved regions. What is the most efficient approach?",
    "options": [
      {
        "id": "a",
        "text": "Create a resource lock on each production resource group"
      },
      {
        "id": "b",
        "text": "Put the production subscriptions under a management group and assign the Azure Policy at that management group"
      },
      {
        "id": "c",
        "text": "Tag every VM with an approved-region tag and review the tags each month"
      },
      {
        "id": "d",
        "text": "Merge all 40 subscriptions into one subscription and use resource locks to block other regions"
      }
    ],
    "answer": "b",
    "explanation": "Management groups sit above subscriptions. A policy or RBAC assignment made on a management group is inherited by every subscription, resource group, and resource below it, including subscriptions added later. One directory can hold up to 10,000 management groups.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-09",
    "title": "The Azure hierarchy",
    "skill": "Describe the hierarchy of resource groups, subscriptions, and management groups",
    "type": "rank",
    "prompt": "Rank these Azure scopes from the broadest to the narrowest.",
    "options": [
      {
        "id": "mg",
        "text": "Management groups"
      },
      {
        "id": "sub",
        "text": "Subscriptions"
      },
      {
        "id": "rg",
        "text": "Resource groups"
      },
      {
        "id": "res",
        "text": "Resources"
      }
    ],
    "answer": [
      "mg",
      "sub",
      "rg",
      "res"
    ],
    "explanation": "Management groups contain subscriptions, subscriptions contain resource groups, and resource groups contain resources. Policy and RBAC assignments flow down this tree, so an assignment at a higher scope is inherited by everything beneath it.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-43",
    "title": "A rule on the whole hall",
    "skill": "Describe Azure resources and resource groups",
    "type": "mc",
    "prompt": "You apply an access setting at the resource-group level. What happens to the resources in that group?",
    "options": [
      {
        "id": "a",
        "text": "Only resources that already exist inherit it"
      },
      {
        "id": "b",
        "text": "Only resources created after the change inherit it"
      },
      {
        "id": "c",
        "text": "Existing resources and resources added later both inherit it"
      },
      {
        "id": "d",
        "text": "No resources inherit it until each one is updated by hand"
      }
    ],
    "answer": "c",
    "explanation": "Settings applied at a resource-group scope, such as role assignments or policies, apply to the resources already there and to resources added later. This is why a resource group is a convenient unit for managing related resources together.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-10",
    "title": "Three compute shapes",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "match",
    "prompt": "Match each workload with the Azure compute type that fits it most naturally.",
    "options": {
      "left": [
        {
          "id": "vm",
          "text": "A legacy app needs a custom OS configuration and full control of installed software"
        },
        {
          "id": "ctr",
          "text": "A packaged microservice should start in seconds and run the same way on any host"
        },
        {
          "id": "fn",
          "text": "A short piece of code should run only when a file lands in storage, with no servers to manage"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure Functions"
        },
        {
          "id": "r2",
          "text": "Azure Virtual Machines"
        },
        {
          "id": "r3",
          "text": "Containers (for example, Azure Container Instances)"
        }
      ]
    },
    "answer": {
      "vm": "r2",
      "ctr": "r3",
      "fn": "r1"
    },
    "explanation": "VMs are IaaS: you control the OS and everything on it. Containers package an app and its dependencies, are lightweight, and start quickly. Functions are serverless and event-driven: code runs when triggered and you pay for execution time.",
    "learn": {
      "title": "Describe Azure containers",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/5-containers"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-11",
    "title": "Scale sets and availability sets",
    "skill": "Describe virtual machine options, including Azure Virtual Machine Scale Sets and availability sets",
    "type": "mc",
    "prompt": "Which feature spreads a group of VMs across update domains and fault domains, so planned maintenance or one rack failure does not take every VM down at once?",
    "options": [
      {
        "id": "a",
        "text": "Azure Virtual Machine Scale Sets"
      },
      {
        "id": "b",
        "text": "Azure Virtual Desktop"
      },
      {
        "id": "c",
        "text": "An availability set"
      },
      {
        "id": "d",
        "text": "A management group"
      }
    ],
    "answer": "c",
    "explanation": "An availability set staggers updates across update domains and separates VMs across fault domains (power and network). Scale sets manage a group of identical, load-balanced VMs that can scale automatically with demand. Both improve resilience, but only availability sets are defined by update and fault domains.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-12",
    "title": "Desktops from the cloud",
    "skill": "Describe virtual machine options, including Azure Virtual Desktop",
    "type": "scenario",
    "prompt": "A school wants students to reach a managed Windows desktop from personal laptops, with several users sharing one VM to save cost. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Virtual Desktop"
      },
      {
        "id": "b",
        "text": "Azure App Service"
      },
      {
        "id": "c",
        "text": "Azure Container Instances"
      },
      {
        "id": "d",
        "text": "Azure Functions"
      }
    ],
    "answer": "a",
    "explanation": "Azure Virtual Desktop delivers desktops and apps from the cloud to any device. It supports multi-session Windows 10 and Windows 11, so several users can share one VM. Data and apps stay off the student's device, and access can be protected with Microsoft Entra ID and multifactor authentication.",
    "learn": {
      "title": "Describe Azure Virtual Desktop",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/4-virtual-desktop"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-13",
    "title": "What a virtual machine needs",
    "skill": "Describe the resources required for virtual machines",
    "type": "multi",
    "prompt": "Which resources are part of provisioning an Azure virtual machine? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A size (the vCPU and memory combination)"
      },
      {
        "id": "b",
        "text": "Storage disks for the OS and data"
      },
      {
        "id": "c",
        "text": "Networking, such as a virtual network and network interface"
      },
      {
        "id": "d",
        "text": "An ExpressRoute circuit to the on-premises network"
      },
      {
        "id": "e",
        "text": "A Microsoft Purview data map"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "When you create a VM you choose a size, its disks, and networking (a virtual network, plus a public IP and port settings if you need them). ExpressRoute is an optional private connection to on-premises, and Purview is a data-governance service. Neither is needed to run a VM.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-14",
    "title": "Where should this app live?",
    "skill": "Describe application hosting options, including web apps, containers, and virtual machines",
    "type": "scenario",
    "prompt": "A team has a web API written in Python. They want built-in scaling and do not want to patch an operating system. Which hosting option is the best fit?",
    "options": [
      {
        "id": "a",
        "text": "An Azure virtual machine with a web server they install themselves"
      },
      {
        "id": "b",
        "text": "Azure Kubernetes Service, which they configure and operate as a cluster"
      },
      {
        "id": "c",
        "text": "Azure App Service"
      },
      {
        "id": "d",
        "text": "Azure Virtual Desktop"
      }
    ],
    "answer": "c",
    "explanation": "Azure App Service is a PaaS host for web apps, APIs, WebJobs, and mobile back ends. It supports languages such as .NET, Java, Node.js, Python, and PHP, and handles infrastructure, scaling, and patching. VMs give more control but more work. AKS is powerful but adds cluster operations the team does not need.",
    "learn": {
      "title": "Describe application hosting options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/7-describe-application-hosting-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-44",
    "title": "Containers at three sizes",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "match",
    "prompt": "Match each Azure container service with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "aci",
          "text": "Azure Container Instances"
        },
        {
          "id": "aca",
          "text": "Azure Container Apps"
        },
        {
          "id": "aks",
          "text": "Azure Kubernetes Service"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An orchestration service that manages the lifecycle of a large fleet of containers"
        },
        {
          "id": "r2",
          "text": "The fastest, simplest way to run a single container without managing VMs"
        },
        {
          "id": "r3",
          "text": "A PaaS container service that adds built-in load balancing and scaling"
        }
      ]
    },
    "answer": {
      "aci": "r2",
      "aca": "r3",
      "aks": "r1"
    },
    "explanation": "All three avoid managing VMs directly. Container Instances runs a container quickly with minimal setup. Container Apps adds load balancing and scaling for container-based apps. AKS orchestrates many containers, which suits complex microservice estates.",
    "learn": {
      "title": "Describe Azure containers",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/5-containers"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-45",
    "title": "Functions that remember",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "mc",
    "prompt": "An order workflow built on Azure Functions must keep track of its progress across several steps. What should the team know?",
    "options": [
      {
        "id": "a",
        "text": "Functions are stateless by default, but Durable Functions can pass context between steps to track state"
      },
      {
        "id": "b",
        "text": "Functions are always stateful, so no extra design is needed"
      },
      {
        "id": "c",
        "text": "Functions cannot be used for workflows. Only virtual machines can track state"
      },
      {
        "id": "d",
        "text": "State is kept automatically in a resource lock attached to the function"
      }
    ],
    "answer": "a",
    "explanation": "By default a function acts as if it restarts for each event. Durable Functions is the stateful option, where the runtime passes context through the function to track earlier activity. Either way it is serverless: you are billed for execution, not for idle servers.",
    "learn": {
      "title": "Describe Azure Functions",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-46",
    "title": "Prebuilt, custom, or connected",
    "skill": "Describe AI, machine learning, and IoT/Edge services in Azure",
    "type": "match",
    "prompt": "Match each need with the Azure service category that the Learn module recommends for it.",
    "options": {
      "left": [
        {
          "id": "ai",
          "text": "Add speech or vision features to an app through an API, without training a model"
        },
        {
          "id": "ml",
          "text": "Build, train, and manage a custom machine learning model through its lifecycle"
        },
        {
          "id": "hub",
          "text": "Secure two-way messaging between the cloud and thousands of devices"
        },
        {
          "id": "edge",
          "text": "Run some analytics on devices close to where the data is produced"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure IoT Edge"
        },
        {
          "id": "r2",
          "text": "Azure AI services"
        },
        {
          "id": "r3",
          "text": "Azure IoT Hub"
        },
        {
          "id": "r4",
          "text": "Azure Machine Learning"
        }
      ]
    },
    "answer": {
      "ai": "r2",
      "ml": "r4",
      "hub": "r3",
      "edge": "r1"
    },
    "explanation": "The AZ-900 compute module (unit added March 2026) gives a simple pattern. Use prebuilt AI services for API-based features, Azure Machine Learning for custom model development, and IoT services for connected devices. IoT Hub handles device messaging, and IoT Edge moves workloads closer to devices. Azure IoT Central is a simpler SaaS option.",
    "learn": {
      "title": "Describe AI, machine learning, and IoT/Edge services in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/12a-describe-ai-ml-iot-edge-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-15",
    "title": "The purpose of a virtual network",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks and subnets",
    "type": "multi",
    "prompt": "Which capabilities do Azure virtual networks provide? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Isolation and segmentation of resources, including subnets"
      },
      {
        "id": "b",
        "text": "Communication between Azure resources and with on-premises networks"
      },
      {
        "id": "c",
        "text": "Routing and filtering of network traffic"
      },
      {
        "id": "d",
        "text": "Automatic multifactor authentication for every user"
      },
      {
        "id": "e",
        "text": "Automatic cost budgets for each subnet"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Virtual networks let Azure resources talk to each other, the internet, and on-premises networks. They provide isolation and segmentation, routing, and traffic filtering (for example with network security groups). Sign-in controls belong to Microsoft Entra ID, and budgets belong to Cost Management.",
    "learn": {
      "title": "Describe Azure virtual networking",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-16",
    "title": "Subnets, peering, and DNS",
    "skill": "Describe virtual networking, including subnets, peering, and Azure DNS",
    "type": "match",
    "prompt": "Match each networking feature with its purpose.",
    "options": {
      "left": [
        {
          "id": "subnet",
          "text": "Subnet"
        },
        {
          "id": "peer",
          "text": "Virtual network peering"
        },
        {
          "id": "dns",
          "text": "Azure DNS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Hosts DNS domains so you manage records with the same credentials, billing, and tools as other Azure resources"
        },
        {
          "id": "r2",
          "text": "Divides a virtual network into smaller segments for grouping and isolation"
        },
        {
          "id": "r3",
          "text": "Connects two virtual networks so traffic between them stays on the Microsoft backbone"
        }
      ]
    },
    "answer": {
      "subnet": "r2",
      "peer": "r3",
      "dns": "r1"
    },
    "explanation": "Subnets segment a VNet. Peering links VNets, including across regions, and keeps traffic private on Microsoft's network. Azure DNS hosts your DNS zones on Azure infrastructure. It is not a domain registrar, so you buy the domain name elsewhere.",
    "learn": {
      "title": "Describe Azure DNS",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/5-domain-name-system"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-17",
    "title": "VPN Gateway or ExpressRoute?",
    "skill": "Describe virtual networking, including Azure VPN Gateway and ExpressRoute",
    "type": "scenario",
    "prompt": "A bank needs connectivity from its datacenter to Azure that is private, does not cross the public internet, and offers predictable performance. Which service should it choose?",
    "options": [
      {
        "id": "a",
        "text": "A site-to-site VPN through Azure VPN Gateway"
      },
      {
        "id": "b",
        "text": "Azure ExpressRoute"
      },
      {
        "id": "c",
        "text": "Virtual network peering"
      },
      {
        "id": "d",
        "text": "Azure DNS private zones"
      }
    ],
    "answer": "b",
    "explanation": "ExpressRoute provides a private connection through a connectivity provider, so traffic does not travel over the public internet, with more reliability and predictable latency. A VPN Gateway sends encrypted traffic over the public internet. That is secure, but it does not meet the 'not over the internet' requirement.",
    "learn": {
      "title": "Describe Azure ExpressRoute",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/4-expressroute"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-47",
    "title": "The shape of a gateway",
    "skill": "Describe virtual networking, including Azure VPN Gateway",
    "type": "mc",
    "prompt": "You need a VPN gateway that supports connections between virtual networks, point-to-site access, and several on-premises sites. Which gateway type is recommended?",
    "options": [
      {
        "id": "a",
        "text": "Policy-based"
      },
      {
        "id": "b",
        "text": "Zone-pinned"
      },
      {
        "id": "c",
        "text": "Route-based"
      },
      {
        "id": "d",
        "text": "Peering-based"
      }
    ],
    "answer": "c",
    "explanation": "Route-based VPN gateways use IP routing to decide which tunnel carries traffic. They are recommended for VNet-to-VNet, point-to-site, multisite, and coexistence with ExpressRoute. Policy-based gateways use static address-pair rules and suit simpler, older configurations.",
    "learn": {
      "title": "Describe Azure virtual private networks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/3-virtual-private-networks"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-18",
    "title": "Public and private endpoints",
    "skill": "Define public and private endpoints",
    "type": "mc",
    "prompt": "A storage account must be reachable only from inside a company's virtual network, using an address from that network. What should be configured?",
    "options": [
      {
        "id": "a",
        "text": "A private endpoint, which gives the service a private IP address from the virtual network"
      },
      {
        "id": "b",
        "text": "A public endpoint restricted with a longer, harder-to-guess DNS name"
      },
      {
        "id": "c",
        "text": "A resource tag named private=true, which Azure uses to hide the service from the internet"
      },
      {
        "id": "d",
        "text": "An availability set for the storage account"
      }
    ],
    "answer": "a",
    "explanation": "A public endpoint is reached through a public IP address. A private endpoint is a network interface with a private IP from your VNet, so traffic to the service stays on the private network and public access can be turned off.",
    "learn": {
      "title": "Describe Azure virtual networking",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-19",
    "title": "Five storage services",
    "skill": "Compare Azure Storage services",
    "type": "match",
    "prompt": "Match each need with the Azure Storage service that fits it.",
    "options": {
      "left": [
        {
          "id": "blob",
          "text": "Store images, video, and backups, and support big data analytics"
        },
        {
          "id": "file",
          "text": "A managed SMB or NFS share that on-premises and cloud servers can mount"
        },
        {
          "id": "queue",
          "text": "Hold messages so one part of an app can hand work to another"
        },
        {
          "id": "disk",
          "text": "Block-level volumes attached to Azure VMs"
        },
        {
          "id": "table",
          "text": "A NoSQL store for structured, non-relational data"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure Disks"
        },
        {
          "id": "r2",
          "text": "Azure Tables"
        },
        {
          "id": "r3",
          "text": "Azure Blobs"
        },
        {
          "id": "r4",
          "text": "Azure Queues"
        },
        {
          "id": "r5",
          "text": "Azure Files"
        }
      ]
    },
    "answer": {
      "blob": "r3",
      "file": "r5",
      "queue": "r4",
      "disk": "r1",
      "table": "r2"
    },
    "explanation": "Blobs are massively scalable object storage for text and binary data, including analytics. Files provides managed shares over SMB or NFS. Queues pass messages between components. Disks are block storage for VMs. Tables store structured NoSQL data.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-20",
    "title": "Hot, cool, cold, archive",
    "skill": "Describe storage tiers",
    "type": "rank",
    "prompt": "Rank these blob access tiers from the most frequently accessed data to the least frequently accessed data.",
    "options": [
      {
        "id": "hot",
        "text": "Hot"
      },
      {
        "id": "cool",
        "text": "Cool (stored for at least 30 days)"
      },
      {
        "id": "cold",
        "text": "Cold (stored for at least 90 days)"
      },
      {
        "id": "archive",
        "text": "Archive (stored for at least 180 days)"
      }
    ],
    "answer": [
      "hot",
      "cool",
      "cold",
      "archive"
    ],
    "explanation": "Hot is for frequent access. Cool, cold, and archive cost less to store but more to access, with minimum storage periods of 30, 90, and 180 days. Archive is offline and needs rehydration, which can take hours, before you read the data.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-48",
    "title": "Where a tier can be set",
    "skill": "Describe storage tiers",
    "type": "mc",
    "prompt": "An administrator wants every new blob in a storage account to land in the archive tier by default. What will they find?",
    "options": [
      {
        "id": "a",
        "text": "This works, because all four tiers can be set as the account default"
      },
      {
        "id": "b",
        "text": "Archive cannot be the account-level default. Hot, cool, and cold can be set at account level, and archive is set per blob"
      },
      {
        "id": "c",
        "text": "Tiers can only be set at account level, never on a single blob"
      },
      {
        "id": "d",
        "text": "Archive is only available for Azure Files shares, so blob storage accounts cannot use it at all"
      }
    ],
    "answer": "b",
    "explanation": "Hot, cool, and cold can be set as the account default. All four tiers, including archive, can be set on individual blobs during or after upload. Lifecycle policies are a common way to move ageing blobs to cheaper tiers automatically.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-21",
    "title": "Copies of your data",
    "skill": "Describe redundancy options",
    "type": "match",
    "prompt": "Match each redundancy option with how it stores copies.",
    "options": {
      "left": [
        {
          "id": "lrs",
          "text": "LRS"
        },
        {
          "id": "zrs",
          "text": "ZRS"
        },
        {
          "id": "grs",
          "text": "GRS"
        },
        {
          "id": "gzrs",
          "text": "GZRS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Three copies across availability zones in the primary region, plus LRS copies in a secondary region"
        },
        {
          "id": "r2",
          "text": "Three copies within a single datacenter in the primary region"
        },
        {
          "id": "r3",
          "text": "Three copies across three availability zones in the primary region"
        },
        {
          "id": "r4",
          "text": "Three copies in one primary datacenter (LRS), copied asynchronously to a secondary region"
        }
      ]
    },
    "answer": {
      "lrs": "r2",
      "zrs": "r3",
      "grs": "r4",
      "gzrs": "r1"
    },
    "explanation": "LRS (at least 11 nines of durability) protects against drive and rack failure. ZRS (at least 12 nines) survives a zone outage. GRS and GZRS (at least 16 nines) add a secondary region. The RA- variants let you read from the secondary region before a failover.",
    "learn": {
      "title": "Describe Azure storage redundancy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/3-redundancy"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-49",
    "title": "Surviving the worst day",
    "skill": "Describe redundancy options",
    "type": "scenario",
    "prompt": "A records system must survive a zone outage in the primary region, survive a full regional outage, and let staff read data from the secondary region without waiting for a failover. Which option meets all three?",
    "options": [
      {
        "id": "a",
        "text": "LRS"
      },
      {
        "id": "b",
        "text": "ZRS"
      },
      {
        "id": "c",
        "text": "GRS"
      },
      {
        "id": "d",
        "text": "RA-GZRS"
      }
    ],
    "answer": "d",
    "explanation": "GZRS combines zone redundancy in the primary region with replication to a secondary region. The read-access variant (RA-GZRS) also lets you read from the secondary region at any time. ZRS alone does not cover a regional outage, and GRS keeps its primary copies in a single datacenter.",
    "learn": {
      "title": "Describe Azure storage redundancy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/3-redundancy"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-22",
    "title": "Accounts and types",
    "skill": "Describe storage account options and storage types",
    "type": "scenario",
    "prompt": "A team needs blobs, file shares, queues, and tables in one storage account for a typical workload. Which account type does Microsoft recommend for most scenarios?",
    "options": [
      {
        "id": "a",
        "text": "Premium page blobs"
      },
      {
        "id": "b",
        "text": "Standard general-purpose v2"
      },
      {
        "id": "c",
        "text": "Premium file shares"
      },
      {
        "id": "d",
        "text": "Premium block blobs"
      }
    ],
    "answer": "b",
    "explanation": "Standard general-purpose v2 supports blobs (including Data Lake Storage), files, queues, and tables, and is recommended for most scenarios. Premium types target specific high-performance needs, such as premium file shares when you need NFS in Azure Files. Every account name must be globally unique, because it forms part of the endpoint address.",
    "learn": {
      "title": "Describe Azure storage accounts",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/2-accounts"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-23",
    "title": "Moving files into Azure",
    "skill": "Identify options for moving files, including AzCopy, Azure Storage Explorer, and Azure File Sync",
    "type": "match",
    "prompt": "Match each file-movement tool with the scenario it suits best.",
    "options": {
      "left": [
        {
          "id": "azcopy",
          "text": "Script a one-off bulk copy of blobs from the command line"
        },
        {
          "id": "explorer",
          "text": "Browse and upload files with a graphical app on Windows, macOS, or Linux"
        },
        {
          "id": "sync",
          "text": "Keep a Windows file server and an Azure file share in step, with local caching"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure File Sync"
        },
        {
          "id": "r2",
          "text": "AzCopy"
        },
        {
          "id": "r3",
          "text": "Azure Storage Explorer"
        }
      ]
    },
    "answer": {
      "azcopy": "r2",
      "explorer": "r3",
      "sync": "r1"
    },
    "explanation": "AzCopy is a command-line copy utility. It can sync in one direction only. Storage Explorer is a standalone GUI that uses AzCopy behind the scenes. Azure File Sync turns a Windows Server into a cache of an Azure file share and keeps the two synchronised in both directions.",
    "learn": {
      "title": "Identify Azure file movement options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/7-identify-azure-file-movement-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-24",
    "title": "Migrate, or ship a box?",
    "skill": "Describe migration options, including Azure Migrate and Azure Data Box",
    "type": "scenario",
    "prompt": "A film studio must move 60 TB of footage to Azure from a site with a slow, expensive internet link. Separately, IT wants to assess its servers before moving them. Which pairing is right?",
    "options": [
      {
        "id": "a",
        "text": "Azure File Sync for the footage, and Azure Advisor for the assessment"
      },
      {
        "id": "b",
        "text": "AzCopy over the existing link for the footage, and Microsoft Purview for the assessment"
      },
      {
        "id": "c",
        "text": "Azure Data Box for the footage, and Azure Migrate for discovering and assessing servers"
      },
      {
        "id": "d",
        "text": "Azure Migrate for the footage, and Azure Data Box for the server assessment"
      }
    ],
    "answer": "c",
    "explanation": "Data Box is a physical, ruggedised device that Microsoft ships to you for large offline transfers, which helps when bandwidth is limited. Azure Migrate is a hub with tools to discover, assess, and migrate on-premises servers, databases, and web apps.",
    "learn": {
      "title": "Identify Azure data migration options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/6-identify-azure-data-migration-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-25",
    "title": "Entra ID and Domain Services",
    "skill": "Describe directory services in Azure, including Microsoft Entra ID and Microsoft Entra Domain Services",
    "type": "scenario",
    "prompt": "A legacy app needs LDAP, Kerberos, and domain join to run in Azure, but the team does not want to deploy and patch domain controllers. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Entra Domain Services"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Conditional Access"
      },
      {
        "id": "c",
        "text": "Azure Key Vault"
      },
      {
        "id": "d",
        "text": "Microsoft Entra External ID"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication, without you running domain controllers. Microsoft Entra ID is the cloud identity service for sign-in to cloud apps. Domain Services adds classic domain features for older applications.",
    "learn": {
      "title": "Describe Azure directory services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/2-directory-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-26",
    "title": "How people sign in",
    "skill": "Describe authentication methods in Azure, including SSO, MFA, and passwordless",
    "type": "match",
    "prompt": "Match each sign-in approach with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "sso",
          "text": "Single sign-on"
        },
        {
          "id": "mfa",
          "text": "Multifactor authentication"
        },
        {
          "id": "pwless",
          "text": "Passwordless (for example, FIDO2 security keys)"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Prompting for an extra form of identification, such as a code on a phone, during sign-in"
        },
        {
          "id": "r2",
          "text": "Removing the password and using a device-bound credential such as a hardware key, Windows Hello for Business, or the Authenticator app"
        },
        {
          "id": "r3",
          "text": "Signing in once with one identity to reach many apps and resources"
        }
      ]
    },
    "answer": {
      "sso": "r3",
      "mfa": "r1",
      "pwless": "r2"
    },
    "explanation": "SSO reduces the number of credentials people manage, but it is only as strong as the first sign-in. MFA adds a second factor (something you have or are). Passwordless options such as Windows Hello for Business, the Microsoft Authenticator app, and FIDO2 keys remove the password altogether.",
    "learn": {
      "title": "Describe Azure authentication methods",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/3-authentication-methods"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-27",
    "title": "People outside the directory",
    "skill": "Describe external identities in Azure",
    "type": "mc",
    "prompt": "A charity wants partner staff to sign in to its internal apps with their own work accounts, while the charity controls what they can reach. Which capability is designed for this?",
    "options": [
      {
        "id": "a",
        "text": "Azure Arc"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Domain Services"
      },
      {
        "id": "c",
        "text": "Resource locks"
      },
      {
        "id": "d",
        "text": "Microsoft Entra External ID (B2B collaboration)"
      }
    ],
    "answer": "d",
    "explanation": "External identities let people outside your tenant, such as partners, vendors, or customers, use their own work, social, or other identities. B2B collaboration represents them as guest users in your directory. External ID for customers (formerly Azure AD B2C) covers consumer-facing apps.",
    "learn": {
      "title": "Describe Azure external identities",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/4-external-identities"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-28",
    "title": "If this, then that at sign-in",
    "skill": "Describe Microsoft Entra Conditional Access",
    "type": "scenario",
    "prompt": "Staff should be able to reach a finance app from the office with a normal sign-in, but must complete MFA when signing in from an unfamiliar location. Which feature evaluates those signals?",
    "options": [
      {
        "id": "a",
        "text": "Azure role-based access control"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Conditional Access"
      },
      {
        "id": "c",
        "text": "Azure Policy"
      },
      {
        "id": "d",
        "text": "Microsoft Defender for Cloud"
      }
    ],
    "answer": "b",
    "explanation": "Conditional Access uses signals such as user, location, device, and application to decide whether to allow access, require MFA, or block. RBAC decides what someone can do after access is granted, and Azure Policy evaluates resource configuration, not sign-ins.",
    "learn": {
      "title": "Describe Azure Conditional Access",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/5-conditional-access"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-29",
    "title": "Who is allowed to do what",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "mc",
    "prompt": "An engineer is given the Reader role on a subscription. Which statement about Azure RBAC is accurate?",
    "options": [
      {
        "id": "a",
        "text": "The Reader role applies only to the subscription object itself, not to resource groups inside it"
      },
      {
        "id": "b",
        "text": "RBAC roles are assigned to resources, and users inherit them only after signing out and in"
      },
      {
        "id": "c",
        "text": "The role applies at the subscription scope and is inherited by every resource group and resource beneath it"
      },
      {
        "id": "d",
        "text": "RBAC blocks the engineer even from reading resources until a resource lock is added"
      }
    ],
    "answer": "c",
    "explanation": "RBAC assigns a role to a security principal at a scope: management group, subscription, resource group, or resource. Child scopes inherit it. RBAC is enforced through Azure Resource Manager and uses an allow model, so permissions come from the roles you grant.",
    "learn": {
      "title": "Describe Azure role-based access control",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-50",
    "title": "Two roles at once",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "mc",
    "prompt": "A user holds one RBAC role that allows reading a resource group and another role, on the same scope, that allows writing to it. What can the user do?",
    "options": [
      {
        "id": "a",
        "text": "Only read, because the most restrictive role wins"
      },
      {
        "id": "b",
        "text": "Read and write, because RBAC permissions from allow assignments add together"
      },
      {
        "id": "c",
        "text": "Only write, because the newest assignment replaces the older one"
      },
      {
        "id": "d",
        "text": "Nothing, because two roles on one scope cancel each other out"
      }
    ],
    "answer": "b",
    "explanation": "RBAC uses an allow model. If one assignment allows read and another allows write, the effective permissions are the union: read and write. That is why least privilege means reviewing every role a person holds, not just the most recent one.",
    "learn": {
      "title": "Describe Azure role-based access control",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-30",
    "title": "Assume breach",
    "skill": "Describe the concept of Zero Trust",
    "type": "mc",
    "prompt": "Which set of ideas describes the Zero Trust model?",
    "options": [
      {
        "id": "a",
        "text": "Trust devices on the corporate network and inspect only traffic from outside"
      },
      {
        "id": "b",
        "text": "Verify explicitly, use least-privilege access, and assume breach"
      },
      {
        "id": "c",
        "text": "Use one strong perimeter firewall so internal checks are unnecessary"
      },
      {
        "id": "d",
        "text": "Grant administrators permanent full access so they can respond quickly"
      }
    ],
    "answer": "b",
    "explanation": "Zero Trust assumes the worst. Authenticate and authorise using all available signals, limit access with just-in-time and just-enough access, and minimise blast radius by segmenting access and using end-to-end encryption. It replaces the older idea that anything inside the network perimeter is safe.",
    "learn": {
      "title": "Describe the Zero Trust model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/7-describe-zero-trust-model"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-51",
    "title": "Walls within walls",
    "skill": "Describe the purpose of the defense-in-depth model",
    "type": "rank",
    "prompt": "Rank these defense-in-depth layers from the outermost (physical) layer to the innermost layer that protects the data itself.",
    "options": [
      {
        "id": "phys",
        "text": "Physical security"
      },
      {
        "id": "id",
        "text": "Identity and access"
      },
      {
        "id": "per",
        "text": "Perimeter"
      },
      {
        "id": "net",
        "text": "Network"
      },
      {
        "id": "comp",
        "text": "Compute"
      },
      {
        "id": "app",
        "text": "Application"
      },
      {
        "id": "data",
        "text": "Data"
      }
    ],
    "answer": [
      "phys",
      "id",
      "per",
      "net",
      "comp",
      "app",
      "data"
    ],
    "explanation": "Defense in depth stacks protection so a breach at one layer is slowed by the next. The order runs physical security, identity and access, perimeter (for example DDoS protection), network (segmentation), compute (securing VMs), application, and finally data at the centre.",
    "learn": {
      "title": "Describe defense-in-depth",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/8-describe-defense-depth"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-31",
    "title": "Defender for Cloud",
    "skill": "Describe the purpose of Microsoft Defender for Cloud",
    "type": "mc",
    "prompt": "A security team wants one service that assesses the security posture of Azure, on-premises, and AWS resources, gives a secure score, and raises threat alerts. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Defender for Cloud"
      },
      {
        "id": "b",
        "text": "Azure Advisor"
      },
      {
        "id": "c",
        "text": "Microsoft Purview"
      },
      {
        "id": "d",
        "text": "Azure Service Health"
      }
    ],
    "answer": "a",
    "explanation": "Defender for Cloud provides security posture management and threat protection across Azure, hybrid, and multicloud resources, including AWS and GCP. It groups recommendations into controls and calculates a secure score. Advisor also offers security recommendations, but it is a broader best-practice advisor, not a threat-protection service.",
    "learn": {
      "title": "Describe Microsoft Defender for Cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9-describe-microsoft-defender-for-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-52",
    "title": "A secret in the scroll",
    "skill": "Describe encryption and key management in Azure",
    "type": "scenario",
    "prompt": "A web app's database connection string is stored in its source code. What is the recommended Azure approach?",
    "options": [
      {
        "id": "a",
        "text": "Move the string into a resource tag on the web app so it is no longer stored in the code repository"
      },
      {
        "id": "b",
        "text": "Encrypt the source file with a password shared over email"
      },
      {
        "id": "c",
        "text": "Store the string in Azure Key Vault and have the app retrieve it at runtime using a managed identity"
      },
      {
        "id": "d",
        "text": "Put the string in an Azure Policy definition assigned to the web app's resource group"
      }
    ],
    "answer": "c",
    "explanation": "Azure Key Vault centrally stores secrets, encryption keys, and certificates, controls who can access them, and supports rotation and auditing. Retrieving secrets with a managed identity removes hard-coded credentials. This unit was added to the Learn identity module in March 2026.",
    "learn": {
      "title": "Describe encryption and key management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9a-describe-encryption-key-management"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-53",
    "title": "At rest and on the road",
    "skill": "Describe encryption and key management in Azure",
    "type": "tf",
    "prompt": "A strong security posture usually includes encryption at rest (data stored in disks, databases, and storage accounts) and encryption in transit (data moving between services and users), rather than only one of them.",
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
    "explanation": "Encryption at rest protects stored data. Encryption in transit protects data as it moves between tiers, APIs, and devices. Learn recommends both, with keys and secrets managed centrally, for example in Key Vault with rotation policies and alerts before keys expire.",
    "learn": {
      "title": "Describe encryption and key management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9a-describe-encryption-key-management"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-86",
    "title": "One gateway, many roads",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks, subnets, peering, Azure DNS, Azure VPN Gateway, and ExpressRoute",
    "type": "mc",
    "prompt": "A virtual network needs VPN connections to two branch offices and to another virtual network. Which statement about Azure VPN Gateway is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Each connection needs its own VPN gateway, so this virtual network needs three separate gateways"
      },
      {
        "id": "b",
        "text": "One VPN gateway per virtual network, and that gateway can connect to several locations"
      },
      {
        "id": "c",
        "text": "VPN gateways can only connect on-premises sites, so virtual-network links must use ExpressRoute"
      },
      {
        "id": "d",
        "text": "A VPN gateway sends traffic unencrypted, so a separate firewall must add encryption to each tunnel"
      }
    ],
    "answer": "b",
    "explanation": "A VPN gateway is deployed in a dedicated subnet of the virtual network. You can deploy only one per virtual network, but one gateway can connect to multiple locations, including on-premises datacenters and other virtual networks. Traffic is encrypted inside a private tunnel as it crosses the internet.",
    "learn": {
      "title": "Describe Azure virtual private networks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/3-virtual-private-networks"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-87",
    "title": "Pinned, spread, or everywhere",
    "skill": "Describe availability zones",
    "type": "match",
    "prompt": "Match each example with the kind of availability-zone support it has.",
    "options": {
      "left": [
        {
          "id": "vm",
          "text": "A VM pinned to one specific zone"
        },
        {
          "id": "zrs",
          "text": "Zone-redundant storage replicated by the platform"
        },
        {
          "id": "geo",
          "text": "A service always available from Azure geographies"
        }
      ],
      "right": [
        {
          "id": "nr",
          "text": "Non-regional service"
        },
        {
          "id": "z",
          "text": "Zonal service"
        },
        {
          "id": "zr",
          "text": "Zone-redundant service"
        }
      ]
    },
    "answer": {
      "vm": "z",
      "zrs": "zr",
      "geo": "nr"
    },
    "explanation": "Zonal services are pinned to one zone, for example VMs, managed disks, and IP addresses. Zone-redundant services are copied across zones by the platform, such as zone-redundant storage and SQL Database. Non-regional services are served from Azure geographies as a whole, so they keep working through a zone or even a region outage.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-88",
    "title": "Pairs are not a promise for everything",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "An architect assumes every Azure service in a region pair copies its data and fails over by itself. Is that a safe assumption?",
    "options": [
      {
        "id": "a",
        "text": "That is correct: every service in a paired region replicates and fails over without configuration"
      },
      {
        "id": "b",
        "text": "Only resources tagged for disaster recovery are copied, and they are always copied to another continent"
      },
      {
        "id": "c",
        "text": "Region pairs exist only for billing, so no service uses the pair for recovery or for planned updates"
      },
      {
        "id": "d",
        "text": "Not all services replicate or fail over automatically; for some, the customer must configure recovery"
      }
    ],
    "answer": "d",
    "explanation": "Region pairs are at least 300 miles apart within a geography, planned updates roll out to one region of a pair at a time, and one region in each pair is prioritised for recovery. Even so, not every service replicates data or fails over automatically; for some, the customer must set up replication and recovery. Some newer regions have no traditional pair and rely on availability zones instead.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-89",
    "title": "Rules for the whole realm",
    "skill": "Describe management groups",
    "type": "mc",
    "prompt": "Which statement about Azure management groups is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Each management group and each subscription can have only one parent"
      },
      {
        "id": "b",
        "text": "Management groups can be nested to any depth, with no limit on levels"
      },
      {
        "id": "c",
        "text": "A subscription can sit under two groups and inherit both sets of policies"
      },
      {
        "id": "d",
        "text": "Each Microsoft Entra tenant can hold one management group besides its root"
      }
    ],
    "answer": "a",
    "explanation": "Management groups sit above subscriptions, and policies or RBAC assignments on a group are inherited by everything beneath it. The limits are up to 10,000 management groups per directory, nesting up to six levels deep (not counting the root or subscription level), and only one parent for each management group and subscription. Every tenant has a single Tenant Root Group.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-90",
    "title": "Reading the VM's name",
    "skill": "Describe the resources required for virtual machines",
    "type": "mc",
    "prompt": "In the Azure VM size name D2s_v5, what does the letter 's' indicate?",
    "options": [
      {
        "id": "a",
        "text": "The VM is a small, burstable size"
      },
      {
        "id": "b",
        "text": "The size is reserved for Spot pricing"
      },
      {
        "id": "c",
        "text": "The size supports Premium SSD storage"
      },
      {
        "id": "d",
        "text": "The VM has two sockets for its CPUs"
      }
    ],
    "answer": "c",
    "explanation": "Reading the name from left to right: D is the family (general purpose), 2 is the number of vCPUs, s means the size supports Premium SSD storage, and v5 is the hardware generation. Burstable sizes are the B-series. Pick a family that matches the workload, then a size that meets its performance needs.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-91",
    "title": "Families of machines",
    "skill": "Describe the resources required for virtual machines",
    "type": "match",
    "prompt": "Match each Azure VM family with the workload it suits best.",
    "options": {
      "left": [
        {
          "id": "b",
          "text": "B-series"
        },
        {
          "id": "e",
          "text": "E-series"
        },
        {
          "id": "f",
          "text": "F-series"
        },
        {
          "id": "n",
          "text": "N-series"
        }
      ],
      "right": [
        {
          "id": "gpu",
          "text": "AI training and inference, or graphics work"
        },
        {
          "id": "burst",
          "text": "Dev/test work with occasional CPU spikes"
        },
        {
          "id": "cpu",
          "text": "CPU-intensive application tiers"
        },
        {
          "id": "mem",
          "text": "In-memory databases and analytics"
        }
      ]
    },
    "answer": {
      "b": "burst",
      "e": "mem",
      "f": "cpu",
      "n": "gpu"
    },
    "explanation": "B-series is burstable and cost-efficient, D-series is general purpose, E-series is memory optimised, F-series is compute optimised, M-series has a large memory footprint, L-series is storage optimised, and N-series is GPU enabled. When you provision a VM you also choose disks and networking, such as a virtual network, public IP address, and ports.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-92",
    "title": "Work behind the counter",
    "skill": "Describe application hosting options, including web apps, containers, and virtual machines",
    "type": "mc",
    "prompt": "An App Service web app needs a script that runs on a schedule in the same context as the app, to clean up old files. Which App Service feature fits?",
    "options": [
      {
        "id": "a",
        "text": "API apps, which publish REST endpoints to Azure Marketplace for other clients"
      },
      {
        "id": "b",
        "text": "WebJobs, which run programs or scripts alongside a web, API, or mobile app"
      },
      {
        "id": "c",
        "text": "Mobile apps, which send push notifications to the app's iOS and Android users"
      },
      {
        "id": "d",
        "text": "Azure DNS alias records, which call the script when the app's address changes"
      }
    ],
    "answer": "b",
    "explanation": "App Service hosts web apps, API apps, WebJobs, and mobile app back ends on the same managed infrastructure. WebJobs run a program (for example .exe, Java, PHP, Python, or Node.js) or a script (.cmd, .bat, PowerShell, or Bash) in the same context as the app, either scheduled or triggered. They are often used for background tasks.",
    "learn": {
      "title": "Describe application hosting options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/7-describe-application-hosting-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-93",
    "title": "Guards on the subnet gates",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks, subnets, peering, Azure DNS, Azure VPN Gateway, and ExpressRoute",
    "type": "match",
    "prompt": "Match each virtual network feature with what it does.",
    "options": {
      "left": [
        {
          "id": "nsg",
          "text": "Network security group"
        },
        {
          "id": "nva",
          "text": "Network virtual appliance"
        },
        {
          "id": "udr",
          "text": "User-defined routes"
        },
        {
          "id": "bgp",
          "text": "Border Gateway Protocol (BGP)"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Propagates on-premises routes to Azure virtual networks through VPN gateways or ExpressRoute"
        },
        {
          "id": "r2",
          "text": "A specialised VM that performs a network function, such as a firewall or WAN optimisation"
        },
        {
          "id": "r3",
          "text": "Inbound and outbound rules that allow or block traffic by IP address, port, and protocol"
        },
        {
          "id": "r4",
          "text": "Custom routing tables that control traffic flow between subnets or virtual networks"
        }
      ]
    },
    "answer": {
      "nsg": "r3",
      "nva": "r2",
      "udr": "r4",
      "bgp": "r1"
    },
    "explanation": "Virtual networks let you filter traffic between subnets with network security groups (rule-based allow or deny) and network virtual appliances (hardened VMs performing functions such as firewalls). You can route traffic with route tables and user-defined routes, and use BGP with VPN gateways, Azure Route Server, or ExpressRoute to propagate on-premises routes.",
    "learn": {
      "title": "Describe Azure virtual networking",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-94",
    "title": "What still crosses the open road",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks, subnets, peering, Azure DNS, Azure VPN Gateway, and ExpressRoute",
    "type": "mc",
    "prompt": "A company connects to Azure over ExpressRoute. Which of its traffic still goes over the public internet?",
    "options": [
      {
        "id": "a",
        "text": "DNS queries, certificate revocation list checks, and Azure Content Delivery Network requests"
      },
      {
        "id": "b",
        "text": "All traffic to Azure Storage and Azure Cosmos DB, because ExpressRoute only carries VM traffic"
      },
      {
        "id": "c",
        "text": "Every connection to Microsoft 365, because an ExpressRoute circuit can reach Azure services only"
      },
      {
        "id": "d",
        "text": "Nothing at all: once a circuit exists, every request between the sites travels on that circuit"
      }
    ],
    "answer": "a",
    "explanation": "ExpressRoute is a private connection through a connectivity provider that bypasses the public internet, giving more reliability, consistent latency, and higher security. It can reach Azure services as well as Microsoft 365 and Dynamics 365. A few things still use the public internet: DNS queries, certificate revocation list checks, and Azure CDN requests.",
    "learn": {
      "title": "Describe Azure ExpressRoute",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/4-expressroute"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-95",
    "title": "A name you cannot buy here",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks, subnets, peering, Azure DNS, Azure VPN Gateway, and ExpressRoute",
    "type": "mc",
    "prompt": "A team wants a new domain name for its site and wants to manage its DNS records in Azure. Which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Azure DNS sells domain names directly, and the yearly fee appears on the Azure invoice"
      },
      {
        "id": "b",
        "text": "Azure DNS can host only private domains, so public records must stay with the registrar"
      },
      {
        "id": "c",
        "text": "Azure DNS answers queries from one fixed server per region, so pick that region carefully"
      },
      {
        "id": "d",
        "text": "Buy the domain through App Service domains or another registrar, then host it in Azure DNS"
      }
    ],
    "answer": "d",
    "explanation": "Azure DNS hosts DNS domains on Azure's global network using anycast, so the closest server answers each query. It supports private DNS domains and alias records that follow an Azure resource's changing IP address. It doesn't sell domain names: you buy the name through App Service domains or a third-party registrar, then host its records in Azure DNS.",
    "learn": {
      "title": "Describe Azure DNS",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/5-domain-name-system"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-96",
    "title": "Naming the vault",
    "skill": "Describe storage account options and storage types",
    "type": "mc",
    "prompt": "Which of these is a valid Azure storage account name?",
    "options": [
      {
        "id": "a",
        "text": "Quest-Archive-01"
      },
      {
        "id": "b",
        "text": "questarchive01"
      },
      {
        "id": "c",
        "text": "qa"
      },
      {
        "id": "d",
        "text": "questarchiveprimarystorage2026"
      }
    ],
    "answer": "b",
    "explanation": "Storage account names must be 3 to 24 characters long, use only numbers and lowercase letters, and be unique across Azure. The name forms part of each service endpoint, such as https://<name>.blob.core.windows.net. Uppercase letters and hyphens are not allowed, 'qa' is too short, and the last option has 30 characters.",
    "learn": {
      "title": "Describe Azure storage accounts",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/2-accounts"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-97",
    "title": "Four kinds of strongroom",
    "skill": "Describe storage account options and storage types",
    "type": "match",
    "prompt": "Match each storage account type with the workload it suits best.",
    "options": {
      "left": [
        {
          "id": "gpv2",
          "text": "Standard general-purpose v2"
        },
        {
          "id": "pbb",
          "text": "Premium block blobs"
        },
        {
          "id": "pfs",
          "text": "Premium file shares"
        },
        {
          "id": "ppb",
          "text": "Premium page blobs"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Page blobs only"
        },
        {
          "id": "r2",
          "text": "High-performance file shares that can use both SMB and NFS"
        },
        {
          "id": "r3",
          "text": "Most scenarios: blobs, file shares, queues, and tables"
        },
        {
          "id": "r4",
          "text": "High transaction rates, small objects, or consistently low latency for blobs"
        }
      ]
    },
    "answer": {
      "gpv2": "r3",
      "pbb": "r4",
      "pfs": "r2",
      "ppb": "r1"
    },
    "explanation": "Standard general-purpose v2 covers blobs (Data Lake Storage included), queues, tables, and Azure Files with every redundancy option, and is the default for most cases. Premium block blobs are for blob workloads that need many transactions or low latency. Premium file shares serve both SMB and NFS shares. Premium page blobs hold page blobs only, with LRS.",
    "learn": {
      "title": "Describe Azure storage accounts",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/2-accounts"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-98",
    "title": "One-way copying",
    "skill": "Identify options for moving files, including AzCopy, Azure Storage Explorer, and Azure File Sync",
    "type": "tf",
    "prompt": "AzCopy can synchronise files, but only in one direction, from the source you choose to the destination. Keeping both sides in step is a job for Azure File Sync.",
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
    "explanation": "True. AzCopy synchronisation is one-way: you choose a source and a destination, and it copies in that direction. Azure File Sync is the tool that keeps a Windows file server and an Azure file share synchronised in both directions. Azure Storage Explorer is a graphical app that uses AzCopy behind the scenes.",
    "learn": {
      "title": "Identify Azure file movement options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/7-identify-azure-file-movement-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-99",
    "title": "One hub for the move",
    "skill": "Describe migration options, including Azure Migrate and Azure Data Box",
    "type": "mc",
    "prompt": "A company wants one place to discover and assess its on-premises servers, then migrate servers, databases, and web apps to Azure. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Data Box, which ships an 80 TB device for each server you move"
      },
      {
        "id": "b",
        "text": "Azure File Sync, which copies whole servers into an Azure file share"
      },
      {
        "id": "c",
        "text": "Azure Migrate, which acts as a hub for assessment and migration tools"
      },
      {
        "id": "d",
        "text": "Azure Arc, which converts on-premises servers into native Azure VMs"
      }
    ],
    "answer": "c",
    "explanation": "Azure Migrate is a unified migration platform with tools such as Discovery and assessment and Server Migration, plus integrated options for database and web app migration and ISV tools. Azure Data Box is a physical device (up to 80 TB usable) for moving large data sets when network bandwidth is limited. Azure Arc manages non-Azure resources; it does not migrate them.",
    "learn": {
      "title": "Identify Azure data migration options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/6-identify-azure-data-migration-options"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-100",
    "title": "Bridging the old directory",
    "skill": "Describe directory services in Azure, including Microsoft Entra ID and Microsoft Entra Domain Services",
    "type": "mc",
    "prompt": "A company has on-premises Active Directory and wants users to have one set of identities for on-premises and cloud resources, with SSO and MFA. What synchronises the identities?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Entra Connect"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Domain Services"
      },
      {
        "id": "c",
        "text": "Azure Resource Manager"
      },
      {
        "id": "d",
        "text": "Microsoft Entra Conditional Access"
      }
    ],
    "answer": "a",
    "explanation": "Without a connection you maintain two separate identity sets. Microsoft Entra Connect synchronises user identities between on-premises Active Directory and Microsoft Entra ID. Microsoft Entra Domain Services is different: it provides managed domain join, group policy, LDAP, and Kerberos/NTLM for legacy apps, with one-way sync from Entra ID into the managed domain.",
    "learn": {
      "title": "Describe Azure directory services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/2-directory-services"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-101",
    "title": "Three keys without a password",
    "skill": "Describe authentication methods in Azure, including single sign-on (SSO), multifactor authentication (MFA), and passwordless",
    "type": "match",
    "prompt": "Match each passwordless option in Microsoft Entra ID with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "whfb",
          "text": "Windows Hello for Business"
        },
        {
          "id": "auth",
          "text": "Microsoft Authenticator app"
        },
        {
          "id": "fido",
          "text": "FIDO2 security key"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A phone notification where the user matches a number, then confirms with biometrics or a PIN"
        },
        {
          "id": "r2",
          "text": "A hardware device, often USB, built on WebAuthn, that resists phishing"
        },
        {
          "id": "r3",
          "text": "Biometric and PIN credentials tied to a worker's own designated Windows PC"
        }
      ]
    },
    "answer": {
      "whfb": "r3",
      "auth": "r1",
      "fido": "r2"
    },
    "explanation": "Passwordless methods replace the password with a trusted device plus a biometric or PIN. Windows Hello for Business ties credentials to the user's own Windows PC. The Microsoft Authenticator app turns an iOS or Android phone into a sign-in factor with number matching. FIDO2 security keys are unphishable hardware keys (USB, Bluetooth, or NFC) based on the WebAuthn standard.",
    "learn": {
      "title": "Describe Azure authentication methods",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/3-authentication-methods"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-102",
    "title": "Customers at the gate",
    "skill": "Describe external identities in Azure",
    "type": "mc",
    "prompt": "A company is publishing a consumer app and wants customers to sign up and sign in, including with social identities such as Google or Facebook. Which capability fits?",
    "options": [
      {
        "id": "a",
        "text": "B2B direct connect, which links two Entra tenants for Teams channels"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Domain Services, which adds LDAP to legacy apps"
      },
      {
        "id": "c",
        "text": "Azure RBAC, which assigns roles at the management group scope"
      },
      {
        "id": "d",
        "text": "Microsoft Entra External ID for customers (formerly Azure AD B2C)"
      }
    ],
    "answer": "d",
    "explanation": "External ID covers users outside your tenant. B2B collaboration brings partners in as guest users, and B2B direct connect sets up two-way trust with another Entra tenant (currently for Teams shared channels). Entra External ID for customers, formerly Azure AD B2C, publishes apps to consumers, who can use social identities while you manage access.",
    "learn": {
      "title": "Describe Azure external identities",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/4-external-identities"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-103",
    "title": "Signals, decision, enforcement",
    "skill": "Describe Microsoft Entra Conditional Access",
    "type": "rank",
    "prompt": "Put the stages of a Conditional Access evaluation in order, from first to last.",
    "options": [
      {
        "id": "enforce",
        "text": "Enforce the decision, for example by requiring an MFA response"
      },
      {
        "id": "signal",
        "text": "Collect signals such as the user, their location, their device, and the app"
      },
      {
        "id": "decide",
        "text": "Decide, based on those signals, whether to allow, block, or challenge"
      }
    ],
    "answer": [
      "signal",
      "decide",
      "enforce"
    ],
    "explanation": "During sign-in, Conditional Access collects signals (who the user is, where they are, which device and app), makes a decision based on them, and then enforces it by allowing access, denying it, or challenging for multifactor authentication. Common uses include requiring MFA for admins and blocking risky sign-ins from unexpected locations.",
    "learn": {
      "title": "Describe Azure Conditional Access",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/5-conditional-access"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-104",
    "title": "Permissions at the door, not in the ledger",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "tf",
    "prompt": "Azure RBAC enforces permissions inside an application's own data, so an app needs no access checks of its own once roles are assigned.",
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
    "explanation": "False. Azure RBAC applies to actions that go through Azure Resource Manager, whether from the portal, Cloud Shell, PowerShell, or the CLI. It doesn't control what users can do inside an application or with the data itself, so the application still has to enforce its own security.",
    "learn": {
      "title": "Describe Azure role-based access control",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-105",
    "title": "Just enough, just in time",
    "skill": "Describe the concept of Zero Trust",
    "type": "mc",
    "prompt": "Granting access only when it's needed and only as much as is needed (just-in-time and just-enough access), backed by risk-based adaptive policies, belongs to which Zero Trust principle?",
    "options": [
      {
        "id": "a",
        "text": "Verify explicitly"
      },
      {
        "id": "b",
        "text": "Use least privilege access"
      },
      {
        "id": "c",
        "text": "Assume breach"
      },
      {
        "id": "d",
        "text": "Trust the internal network"
      }
    ],
    "answer": "b",
    "explanation": "Zero Trust has three guiding principles. Verify explicitly means authenticating and authorising on all available data points. Use least privilege access means limiting access with JIT/JEA, risk-based adaptive policies, and data protection. Assume breach means limiting impact, segmenting access, verifying end-to-end encryption, and using analytics. Trusting a network because of its location is the old perimeter model that Zero Trust replaces.",
    "learn": {
      "title": "Describe the Zero Trust model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/7-describe-zero-trust-model"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-106",
    "title": "Holding the outer wall",
    "skill": "Describe the purpose of the defense-in-depth model",
    "type": "mc",
    "prompt": "In the defense-in-depth model, which layer uses DDoS protection to filter large-scale attacks before they cause a denial of service?",
    "options": [
      {
        "id": "a",
        "text": "The application layer"
      },
      {
        "id": "b",
        "text": "The data layer"
      },
      {
        "id": "c",
        "text": "The perimeter layer"
      },
      {
        "id": "d",
        "text": "The compute layer"
      }
    ],
    "answer": "c",
    "explanation": "Defense-in-depth places data at the centre, surrounded by layers: physical security, identity and access, perimeter, network, compute, application, and data. The perimeter layer uses DDoS protection to filter large-scale attacks. The network layer limits communication through segmentation, and the compute layer secures access to VMs.",
    "learn": {
      "title": "Describe defense-in-depth",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/8-describe-defense-depth"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-107",
    "title": "Keeping score of the defences",
    "skill": "Describe the purpose of Microsoft Defender for Cloud",
    "type": "mc",
    "prompt": "A security lead wants one number that shows overall security posture, with recommendations grouped into security controls. What does Defender for Cloud provide?",
    "options": [
      {
        "id": "a",
        "text": "A secure score, built from recommendations based on the cloud security benchmark"
      },
      {
        "id": "b",
        "text": "A compliance score from Microsoft Purview, calculated from data lineage across the estate"
      },
      {
        "id": "c",
        "text": "An Advisor cost score, calculated from how many Reservations each subscription has bought"
      },
      {
        "id": "d",
        "text": "A Service Health score, calculated from outages that affected the regions you deployed to"
      }
    ],
    "answer": "a",
    "explanation": "Defender for Cloud continuously assesses, secures, and defends. It evaluates resources against best practices, surfaces prioritised recommendations aligned with the Microsoft cloud security benchmark (MCSB), groups them into security controls, and calculates a secure score. It builds on Azure Policy and raises security alerts when it detects threats.",
    "learn": {
      "title": "Describe Microsoft Defender for Cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9-describe-microsoft-defender-for-cloud"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-108",
    "title": "What the vault holds",
    "skill": "Describe encryption and key management in Azure",
    "type": "multi",
    "prompt": "Which items is Azure Key Vault designed to store securely and control access to? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Secrets, such as connection strings and passwords"
      },
      {
        "id": "b",
        "text": "Virtual machine disk images for new deployments"
      },
      {
        "id": "c",
        "text": "Encryption keys"
      },
      {
        "id": "d",
        "text": "Certificates"
      },
      {
        "id": "e",
        "text": "Resource tags used for cost reporting"
      }
    ],
    "answer": [
      "a",
      "c",
      "d"
    ],
    "explanation": "Key Vault stores and controls access to secrets, encryption keys, and certificates. It centralises key management instead of leaving sensitive values in code or configuration, and supports controlled access, rotation, and auditing. Apps can fetch secrets at runtime with managed identities, so no credentials are hard-coded.",
    "learn": {
      "title": "Describe encryption and key management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9a-describe-encryption-key-management"
    },
    "flavor": "",
    "technical": false,
    "section": "architecture"
  },
  {
    "id": "az-32",
    "title": "What drives an Azure bill",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "multi",
    "prompt": "Which factors can change what you pay for Azure resources? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The resource type and its settings, such as size and tier"
      },
      {
        "id": "b",
        "text": "The region where the resource is deployed"
      },
      {
        "id": "c",
        "text": "Outbound network traffic between billing zones"
      },
      {
        "id": "d",
        "text": "The number of tags attached to a resource"
      },
      {
        "id": "e",
        "text": "Whether you have committed to reserved capacity"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Cost depends on the resource type and configuration, consumption (including reservations), region, network bandwidth between billing zones, subscription type, and Azure Marketplace purchases. Forgotten resources also keep billing. Tags are free metadata. They help you analyse costs but do not change prices.",
    "learn": {
      "title": "Describe factors that can affect costs in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-33",
    "title": "Estimate first",
    "skill": "Explore the pricing calculator",
    "type": "mc",
    "prompt": "Before deploying anything, a startup wants to estimate the monthly cost of two VMs, a storage account, and outbound bandwidth in a chosen region. Which tool should it use?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Cost Management cost analysis"
      },
      {
        "id": "b",
        "text": "Azure Advisor"
      },
      {
        "id": "c",
        "text": "The Total Cost of Ownership (TCO) calculator"
      },
      {
        "id": "d",
        "text": "The Azure pricing calculator"
      }
    ],
    "answer": "d",
    "explanation": "The pricing calculator estimates the cost of resources you plan to provision, with options such as region, tier, and support. Cost Management analyses spending that has already happened. Learn notes that the TCO calculator has been retired, so it is no longer the answer for this kind of estimate.",
    "learn": {
      "title": "Explore the pricing calculator",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/3-compare-pricing-total-cost-of-ownership-calculators"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-54",
    "title": "Watch the treasury",
    "skill": "Describe cost management capabilities in Azure",
    "type": "scenario",
    "prompt": "A project lead wants an email when the team's resource-group spending reaches 80% of a monthly limit. What should be configured?",
    "options": [
      {
        "id": "a",
        "text": "A budget with a budget alert in Microsoft Cost Management"
      },
      {
        "id": "b",
        "text": "A Delete resource lock on the resource group"
      },
      {
        "id": "c",
        "text": "An Azure Monitor Application Insights instance"
      },
      {
        "id": "d",
        "text": "A credit alert, which every subscription type receives"
      }
    ],
    "answer": "a",
    "explanation": "In Cost Management you can create budgets by subscription, resource group, service type, and other criteria, and set alert thresholds. Budgets can also trigger automation. Credit alerts and department spending quota alerts are specific to Enterprise Agreement customers.",
    "learn": {
      "title": "Describe the Microsoft Cost Management tool",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-34",
    "title": "Labels, not locks",
    "skill": "Describe the purpose of tags",
    "type": "tf",
    "prompt": "Resources automatically inherit the tags of their resource group or subscription, so you never need Azure Policy to apply tags consistently.",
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
    "explanation": "Tags are name-value pairs for organising resources, for example by cost centre, environment, or owner. Resources do not inherit tags from their resource group or subscription. Azure Policy can require tags on new resources and reapply tags that were removed.",
    "learn": {
      "title": "Describe the purpose of tags",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7-describe-purpose-of-tags"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-55",
    "title": "Commit, flex, or gamble",
    "skill": "Describe cost management capabilities in Azure",
    "type": "match",
    "prompt": "Match each workload with the cost-optimisation option that the Learn module suggests for it.",
    "options": {
      "left": [
        {
          "id": "res",
          "text": "A production database server that runs 24/7 on the same VM size for years"
        },
        {
          "id": "sp",
          "text": "Steady compute spend that moves between VM families and other compute services"
        },
        {
          "id": "spot",
          "text": "Batch rendering jobs that can restart if interrupted"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Spot Virtual Machines"
        },
        {
          "id": "r2",
          "text": "Reservations"
        },
        {
          "id": "r3",
          "text": "Azure savings plan for compute"
        }
      ]
    },
    "answer": {
      "res": "r2",
      "sp": "r3",
      "spot": "r1"
    },
    "explanation": "Reservations commit to specific capacity for one or three years and suit stable workloads. A savings plan commits to an hourly spend for one or three years, with flexibility across eligible compute. Spot VMs use spare capacity cheaply, but Azure can reclaim it, so they suit interruptible work.",
    "learn": {
      "title": "Describe cost optimization options in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-35",
    "title": "Purview, Policy, locks, and trust",
    "skill": "Describe features and tools in Azure for governance and compliance",
    "type": "match",
    "prompt": "Match each governance need with the tool built for it.",
    "options": {
      "left": [
        {
          "id": "pv",
          "text": "Map data across on-premises, multicloud, and SaaS, classify sensitive data, and show lineage"
        },
        {
          "id": "pol",
          "text": "Prevent creation of resources that break a rule, and flag existing ones that do"
        },
        {
          "id": "lock",
          "text": "Stop anyone, even an Owner, from accidentally deleting a production resource"
        },
        {
          "id": "stp",
          "text": "Download Microsoft's audit reports and compliance documents for its cloud services"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Resource locks"
        },
        {
          "id": "r2",
          "text": "Microsoft Service Trust Portal"
        },
        {
          "id": "r3",
          "text": "Microsoft Purview"
        },
        {
          "id": "r4",
          "text": "Azure Policy"
        }
      ]
    },
    "answer": {
      "pv": "r3",
      "pol": "r4",
      "lock": "r1",
      "stp": "r2"
    },
    "explanation": "Purview covers data governance, risk, and compliance. Azure Policy enforces and audits resource rules and can remediate some issues. Locks guard against accidental deletion or change. The Service Trust Portal publishes Microsoft's security, privacy, and compliance documentation. It appears in the Learn module, although the current study guide lists only Purview, Policy, and locks.",
    "learn": {
      "title": "Describe the purpose of Microsoft Purview",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/2-describe-purpose-microsoft-purview"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-56",
    "title": "Grouping the edicts",
    "skill": "Describe the purpose of Azure Policy",
    "type": "mc",
    "prompt": "A compliance team wants to track several related policy definitions as one goal, such as 'monitor security baselines', and assign them together. What should it use?",
    "options": [
      {
        "id": "a",
        "text": "A resource lock"
      },
      {
        "id": "b",
        "text": "A Policy initiative"
      },
      {
        "id": "c",
        "text": "A management group tag"
      },
      {
        "id": "d",
        "text": "An ARM template output"
      }
    ],
    "answer": "b",
    "explanation": "An initiative groups related policy definitions so you can assign and track compliance for a larger goal. Policies and initiatives can be assigned at any scope and are inherited. Some policies can also remediate non-compliant resources automatically, such as adding a missing tag.",
    "learn": {
      "title": "Describe the purpose of Azure Policy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-57",
    "title": "The two kinds of lock",
    "skill": "Describe the purpose of resource locks",
    "type": "scenario",
    "prompt": "Admins must still be able to change settings on a key vault, but nobody should be able to delete it by accident. Which lock fits, and what does an Owner do to delete it later?",
    "options": [
      {
        "id": "a",
        "text": "ReadOnly lock. An Owner can delete the vault anyway, because locks do not apply to Owners"
      },
      {
        "id": "b",
        "text": "Delete lock. An Owner can delete the vault anyway, because locks do not apply to Owners"
      },
      {
        "id": "c",
        "text": "ReadOnly lock. The Owner must first remove the lock, then delete the vault"
      },
      {
        "id": "d",
        "text": "Delete lock. The Owner must first remove the lock, then delete the vault"
      }
    ],
    "answer": "d",
    "explanation": "A Delete lock allows reading and modifying but blocks deletion. A ReadOnly lock blocks both changes and deletion, much like restricting everyone to the Reader role. Locks apply regardless of RBAC, so even an Owner must remove the lock before deleting.",
    "learn": {
      "title": "Describe the purpose of resource locks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/4-describe-purpose-resource-locks"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-36",
    "title": "The portal and the shells",
    "skill": "Describe the Azure portal, Azure Cloud Shell, Azure CLI, and Azure PowerShell",
    "type": "mc",
    "prompt": "Which statement about Azure management tools is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Azure Cloud Shell runs in the browser with nothing to install, and supports both Azure PowerShell and the Azure CLI (Bash)"
      },
      {
        "id": "b",
        "text": "The Azure CLI can only be used inside the Azure portal"
      },
      {
        "id": "c",
        "text": "Azure PowerShell and the Azure CLI manage different sets of resources, so most teams need both"
      },
      {
        "id": "d",
        "text": "The Azure portal is the only tool that can create resources. Scripts can only read them"
      }
    ],
    "answer": "a",
    "explanation": "The portal is a web UI for building, managing, and monitoring resources. Cloud Shell is a browser-based shell with your choice of PowerShell or Bash. The Azure CLI and Azure PowerShell are functionally equivalent and differ mainly in command syntax, and both can be installed locally or used in Cloud Shell.",
    "learn": {
      "title": "Describe tools for interacting with Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/2-describe-interacting-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-37",
    "title": "One pane over many lands",
    "skill": "Describe the purpose of Azure Arc",
    "type": "scenario",
    "prompt": "A company runs servers on-premises and Kubernetes clusters in another cloud. It wants to manage and govern them with Azure Policy and Azure tools, as if they ran in Azure. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Migrate"
      },
      {
        "id": "b",
        "text": "Azure Arc"
      },
      {
        "id": "c",
        "text": "Azure ExpressRoute"
      },
      {
        "id": "d",
        "text": "Microsoft Entra Domain Services"
      }
    ],
    "answer": "b",
    "explanation": "Azure Arc projects non-Azure resources (servers, Kubernetes clusters, and databases) into Azure Resource Manager, so you can manage, govern, and monitor them consistently. Azure Migrate moves workloads into Azure. Arc manages them where they already are.",
    "learn": {
      "title": "Describe the purpose of Azure Arc",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/3-describe-purpose-of-azure-arc"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-38",
    "title": "Resource Manager and templates",
    "skill": "Describe Azure Resource Manager (ARM) and ARM templates",
    "type": "mc",
    "prompt": "Which statement about Azure Resource Manager and ARM templates is accurate?",
    "options": [
      {
        "id": "a",
        "text": "ARM is used only by the portal. The CLI, PowerShell, and SDKs call each resource provider directly and bypass it"
      },
      {
        "id": "b",
        "text": "ARM templates are imperative scripts that must list every API call in order"
      },
      {
        "id": "c",
        "text": "ARM templates must be written in Bicep, and JSON templates are no longer accepted"
      },
      {
        "id": "d",
        "text": "Every request from the portal, CLI, PowerShell, or SDKs goes through ARM, and ARM templates declare the desired end state in JSON"
      }
    ],
    "answer": "d",
    "explanation": "ARM is the deployment and management service for Azure. All tools go through the same API, so results and capabilities are consistent. ARM templates are declarative JSON: you describe what you want and ARM handles the order and dependencies. Bicep is a simpler declarative language that deploys through ARM.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-58",
    "title": "Infrastructure written down",
    "skill": "Describe infrastructure as code (IaC)",
    "type": "mc",
    "prompt": "A team wants to create identical test and production environments repeatedly from files kept in source control. Which pair of tools implements this infrastructure-as-code approach in Azure?",
    "options": [
      {
        "id": "a",
        "text": "Azure Policy and Azure Arc"
      },
      {
        "id": "b",
        "text": "Azure Monitor and Log Analytics"
      },
      {
        "id": "c",
        "text": "Bicep files and ARM templates"
      },
      {
        "id": "d",
        "text": "Resource locks and tags"
      }
    ],
    "answer": "c",
    "explanation": "Infrastructure as code manages infrastructure through code and templates instead of manual clicks. ARM templates (JSON) and Bicep (a simpler syntax) are declarative and idempotent, so you can deploy them repeatedly with the same result. Bicep also supports reusable modules.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-39",
    "title": "The advisor's five scrolls",
    "skill": "Describe the purpose of Azure Advisor",
    "type": "mc",
    "prompt": "Azure Advisor groups its recommendations into five categories. Which of these is NOT one of them?",
    "options": [
      {
        "id": "a",
        "text": "Reliability"
      },
      {
        "id": "b",
        "text": "Operational excellence"
      },
      {
        "id": "c",
        "text": "Data lineage"
      },
      {
        "id": "d",
        "text": "Cost"
      }
    ],
    "answer": "c",
    "explanation": "Advisor's categories are reliability, security, performance, operational excellence, and cost. Each recommendation suggests an action you can take, postpone, or dismiss. Data lineage belongs to Microsoft Purview.",
    "learn": {
      "title": "Describe the purpose of Azure Advisor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/2-describe-purpose-of-azure-advisor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-59",
    "title": "Three views of health",
    "skill": "Describe Azure Service Health",
    "type": "match",
    "prompt": "Match each part of Azure Service Health with what it shows.",
    "options": {
      "left": [
        {
          "id": "status",
          "text": "Azure status"
        },
        {
          "id": "sh",
          "text": "Service health"
        },
        {
          "id": "rh",
          "text": "Resource health"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "The health of one specific resource, such as a single VM, and whether a problem is on Azure's side"
        },
        {
          "id": "r2",
          "text": "A global view of Azure health across all services and regions"
        },
        {
          "id": "r3",
          "text": "A personalised view of the services and regions you use, including incidents and planned maintenance"
        }
      ]
    },
    "answer": {
      "status": "r2",
      "sh": "r3",
      "rh": "r1"
    },
    "explanation": "Azure status is the broad, public view. Service health narrows it to the services and regions you use and can send alerts. Resource health zooms in on individual resources. Together they help you tell a platform incident from a problem in your own configuration.",
    "learn": {
      "title": "Describe Azure Service Health",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/3-describe-azure-service-health"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-40",
    "title": "Azure Monitor's toolkit",
    "skill": "Describe Azure Monitor, including Log Analytics, alerts, and Application Insights",
    "type": "match",
    "prompt": "Match each Azure Monitor feature with its purpose.",
    "options": {
      "left": [
        {
          "id": "la",
          "text": "Log Analytics"
        },
        {
          "id": "alerts",
          "text": "Azure Monitor alerts"
        },
        {
          "id": "ai",
          "text": "Application Insights"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Watches web application performance and usage, such as request rates, response times, and failures"
        },
        {
          "id": "r2",
          "text": "Lets you write and run queries against the data Azure Monitor collects"
        },
        {
          "id": "r3",
          "text": "Notifies you, or triggers an automated action, when a metric or log condition is met"
        }
      ]
    },
    "answer": {
      "la": "r2",
      "alerts": "r3",
      "ai": "r1"
    },
    "explanation": "Azure Monitor collects metrics and logs from Azure, on-premises, and other clouds. Log Analytics is where you query that data. Alerts act when conditions are met, through action groups. Application Insights monitors apps wherever they run, through an SDK or an agent.",
    "learn": {
      "title": "Describe Azure Monitor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-109",
    "title": "The forgotten storeroom",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "scenario",
    "prompt": "A project ends and its VMs are deleted, but the bill keeps showing storage and networking charges. Which cost factor explains this?",
    "options": [
      {
        "id": "a",
        "text": "Geography: deleting a VM moves its charges to the paired region for another full month"
      },
      {
        "id": "b",
        "text": "Subscription type: a free account always bills storage for a year after its VMs are deleted"
      },
      {
        "id": "c",
        "text": "Bandwidth: deleted VMs keep sending data out of Azure until the billing period has closed"
      },
      {
        "id": "d",
        "text": "Maintenance: disks and network resources created with the VMs were left behind"
      }
    ],
    "answer": "d",
    "explanation": "Creating a VM also provisions supporting resources such as disks and networking. Deleting the VM doesn't always remove them, so they keep costing money until someone cleans them up. Good maintenance helps, for example keeping a project's resources in one resource group and deleting them together.",
    "learn": {
      "title": "Describe factors that can affect costs in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-110",
    "title": "Tolls on the outbound road",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "mc",
    "prompt": "A video firm uploads large files into Azure every day and lets customers download finished videos. How will data transfer show up on its bill?",
    "options": [
      {
        "id": "a",
        "text": "Most uploads are free; downloads out of Azure are charged by billing zone"
      },
      {
        "id": "b",
        "text": "Every byte moving in or out of Azure is charged at one flat global monthly rate"
      },
      {
        "id": "c",
        "text": "Downloads out of Azure are free, while every gigabyte uploaded in is charged"
      },
      {
        "id": "d",
        "text": "Transfer is included in the VM prices, so it never appears on the bill at all"
      }
    ],
    "answer": "a",
    "explanation": "Bandwidth is data moving in and out of Azure datacenters. Many inbound transfers are free, while outbound transfers are priced by billing zone, a geographical grouping of regions used for billing. Data moving between regions or availability zones can also be charged.",
    "learn": {
      "title": "Describe factors that can affect costs in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-111",
    "title": "Bought at the market stall",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "mc",
    "prompt": "A team deploys a third-party solution from Azure Marketplace. Which charges can it expect?",
    "options": [
      {
        "id": "a",
        "text": "Only the vendor's fee, because Marketplace solutions run on free Azure infrastructure"
      },
      {
        "id": "b",
        "text": "Only the Azure services used, because Marketplace vendors are never allowed to charge"
      },
      {
        "id": "c",
        "text": "The Azure services the solution uses, plus any fees from the third-party vendor"
      },
      {
        "id": "d",
        "text": "A single Microsoft licence fee that replaces every Azure and vendor charge involved"
      }
    ],
    "answer": "c",
    "explanation": "Azure Marketplace offers Microsoft-certified solutions from vendors. Running one can mean paying for the Azure services it consumes as well as the vendor's own charges, for example for licensing or support.",
    "learn": {
      "title": "Describe factors that can affect costs in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-112",
    "title": "Estimates only",
    "skill": "Explore the pricing calculator",
    "type": "tf",
    "prompt": "When you add services to the Azure pricing calculator and save the estimate, Azure provisions those resources in your subscription so you can test them.",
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
    "explanation": "False. The pricing calculator only estimates what resources would cost, based on options such as region, tier, and redundancy. Nothing is provisioned and nothing is charged; you can share or export the estimate. Use it to compare prices before you deploy.",
    "learn": {
      "title": "Explore the pricing calculator",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/3-compare-pricing-total-cost-of-ownership-calculators"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-113",
    "title": "Three kinds of warning bell",
    "skill": "Describe cost management capabilities in Azure",
    "type": "match",
    "prompt": "Match each type of Cost Management alert with what triggers it.",
    "options": {
      "left": [
        {
          "id": "budget",
          "text": "Budget alert"
        },
        {
          "id": "credit",
          "text": "Credit alert"
        },
        {
          "id": "dept",
          "text": "Department spending quota alert"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A department's spending reaches a fixed share of its quota"
        },
        {
          "id": "r2",
          "text": "Spending reaches a threshold set on a budget"
        },
        {
          "id": "r3",
          "text": "Azure credit monetary commitments are consumed"
        }
      ]
    },
    "answer": {
      "budget": "r2",
      "credit": "r3",
      "dept": "r1"
    },
    "explanation": "Budget alerts fire when usage or cost reaches a budget threshold. Credit alerts are generated automatically at 90% and 100% of Azure credit balance for Enterprise Agreements. Department spending quota alerts notify when a department reaches a fixed threshold of its quota, also configured for EA.",
    "learn": {
      "title": "Describe the Microsoft Cost Management tool",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-114",
    "title": "Where did the gold go?",
    "skill": "Describe cost management capabilities in Azure",
    "type": "mc",
    "prompt": "A finance lead wants to see month-to-date Azure spending, broken down by service and region, and compare it with earlier months. Which tool fits?",
    "options": [
      {
        "id": "a",
        "text": "The Azure pricing calculator, using the exported estimates"
      },
      {
        "id": "b",
        "text": "Cost analysis, a view inside Microsoft Cost Management"
      },
      {
        "id": "c",
        "text": "Azure Service Health, using the view of each affected region"
      },
      {
        "id": "d",
        "text": "Azure Resource Manager templates, using the deployment history"
      }
    ],
    "answer": "b",
    "explanation": "Cost analysis in Cost Management shows current and accumulated costs. You can group and filter them by service, region, resource group, and other dimensions, and view trends over time. Budgets in Cost Management can also trigger automation, such as stopping or resizing resources, when a threshold is reached.",
    "learn": {
      "title": "Describe the Microsoft Cost Management tool",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-115",
    "title": "Why bother with labels?",
    "skill": "Describe the purpose of tags",
    "type": "multi",
    "prompt": "A company tags every resource with name-value pairs such as dept=finance, data=confidential, and shutdown=19:00. Which jobs can tags like these help with? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Blocking a resource from being deleted by its Owner"
      },
      {
        "id": "b",
        "text": "Grouping costs by department or project for reporting"
      },
      {
        "id": "c",
        "text": "Encrypting the data held by a storage account"
      },
      {
        "id": "d",
        "text": "Flagging data with security or compliance needs"
      },
      {
        "id": "e",
        "text": "Marking workloads for automation, such as shutdown"
      }
    ],
    "answer": [
      "b",
      "d",
      "e"
    ],
    "explanation": "Tags are name-value metadata, so they help you organise resources, report costs by department or project, mark security classification or compliance needs, and drive automation such as scheduled shutdowns. They aren't inherited by default, and Azure Policy can require or add them. Tags don't protect anything: locks prevent deletion, and Key Vault or service-side encryption handles encryption.",
    "learn": {
      "title": "Describe the purpose of tags",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7-describe-purpose-of-tags"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-116",
    "title": "Adding what was forgotten",
    "skill": "Describe the purpose of Azure Policy",
    "type": "scenario",
    "prompt": "Every resource should carry an AppName tag, but some existing ones don't. The team wants Azure to add the tag with a default value. What can do this?",
    "options": [
      {
        "id": "a",
        "text": "A resource lock on the resource group that forces tags onto resources"
      },
      {
        "id": "b",
        "text": "An RBAC role assignment that grants Contributor to the tagging team"
      },
      {
        "id": "c",
        "text": "An Azure Advisor recommendation that tags resources once a week"
      },
      {
        "id": "d",
        "text": "An Azure Policy with a remediation task that adds the missing tag"
      }
    ],
    "answer": "d",
    "explanation": "Azure Policy evaluates resources against rules and reports anything non-compliant. A policy can also remediate, for example by adding a missing tag such as AppName with a default value to existing resources. Policies can be grouped into initiatives and assigned at scopes from management groups down to single resources.",
    "learn": {
      "title": "Describe the purpose of Azure Policy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-117",
    "title": "Two halves of the archive",
    "skill": "Describe the purpose of Microsoft Purview in Azure",
    "type": "mc",
    "prompt": "A compliance officer wants one product family to protect sensitive data in Microsoft 365, track regulatory compliance, and map data held on-premises, in other clouds, and in SaaS apps. Which two Microsoft Purview areas cover this?",
    "options": [
      {
        "id": "a",
        "text": "Risk and compliance solutions, plus unified data governance"
      },
      {
        "id": "b",
        "text": "Cost management solutions, plus budget alerting for each subscription"
      },
      {
        "id": "c",
        "text": "Identity protection solutions, plus Conditional Access for sign-ins"
      },
      {
        "id": "d",
        "text": "Network security solutions, plus DDoS filtering at the perimeter"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft Purview combines data governance with risk and compliance. Its risk and compliance tools, built around Microsoft 365 services such as Teams, OneDrive, and Exchange, help you protect sensitive data wherever it sits, spot data risks, and meet regulatory requirements. Its unified data governance tools help you map and govern data across on-premises, multicloud, and SaaS sources.",
    "learn": {
      "title": "Describe the purpose of Microsoft Purview",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/2-describe-purpose-microsoft-purview"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-118",
    "title": "Look, but do not touch",
    "skill": "Describe the purpose of resource locks",
    "type": "scenario",
    "prompt": "A storage account has a ReadOnly lock. An admin with the Contributor role tries to change one of its settings. What happens?",
    "options": [
      {
        "id": "a",
        "text": "The change succeeds, because a ReadOnly lock only blocks deletion and allows other updates"
      },
      {
        "id": "b",
        "text": "The change is blocked, because ReadOnly works like limiting everyone to Reader permissions"
      },
      {
        "id": "c",
        "text": "The change succeeds, because Contributor is a higher-level permission than any resource lock"
      },
      {
        "id": "d",
        "text": "The change is queued, and it is applied automatically as soon as the lock is next removed"
      }
    ],
    "answer": "b",
    "explanation": "Resource locks protect against accidental changes even when RBAC allows them. A Delete lock lets authorised users read and modify a resource but not delete it. A ReadOnly lock lets them read it but not update or delete it, which is similar to restricting everyone to the Reader role. Locks apply whatever role a user has, so the lock must be removed first.",
    "learn": {
      "title": "Describe the purpose of resource locks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/4-describe-purpose-resource-locks"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-119",
    "title": "An assistant, not an autopilot",
    "skill": "Describe the Azure portal",
    "type": "mc",
    "prompt": "An admin uses Copilot in Azure to draft a script that changes production networking. How should the admin treat that script?",
    "options": [
      {
        "id": "a",
        "text": "As an approved change: Copilot output skips RBAC checks, so it can be run straight away in production"
      },
      {
        "id": "b",
        "text": "As a replacement for Azure Policy: anything Copilot creates is exempt from the organisation's policies"
      },
      {
        "id": "c",
        "text": "As an assistant: validate its advice, confirm permissions, and review changes first"
      },
      {
        "id": "d",
        "text": "As read-only help: Copilot can only explain portal pages and can never draft commands or scripts"
      }
    ],
    "answer": "c",
    "explanation": "Copilot in Azure is an AI assistant that can explore services, explain configuration options, and draft commands or scripts, and some of its workflows are agent-like. Its output still needs checking: validate the advice, confirm you have the right permissions, and review changes before they reach production. Azure Policy keeps enforcing standards however a resource is created.",
    "learn": {
      "title": "Describe tools for interacting with Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/2-describe-interacting-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-120",
    "title": "Cast the same spell twice",
    "skill": "Describe infrastructure as code (IaC)",
    "type": "mc",
    "prompt": "A team deploys the same Bicep file to an environment a second time, with no changes to the file. What should it expect?",
    "options": [
      {
        "id": "a",
        "text": "The environment ends up in the same state, because Bicep deployments are idempotent"
      },
      {
        "id": "b",
        "text": "A second copy of every resource is created, because each deployment always adds new resources"
      },
      {
        "id": "c",
        "text": "The deployment fails, because a Bicep file can only be deployed once to each resource group"
      },
      {
        "id": "d",
        "text": "All existing resources are deleted first, and then the whole environment is built again from zero"
      }
    ],
    "answer": "a",
    "explanation": "Bicep is a declarative language for deploying Azure resources through Azure Resource Manager, and it is simpler to read than JSON ARM templates. Deployments are idempotent, so deploying the same file again leaves the environment in the same state instead of creating duplicates. Resource Manager works out dependencies and deploys in parallel where it can.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-121",
    "title": "Beyond the realm's borders",
    "skill": "Describe the purpose of Azure Arc",
    "type": "multi",
    "prompt": "An IT team is planning an Azure Arc rollout and lists what it would like to see and govern in the Azure portal. Which of these can Arc onboard as Arc-enabled resources? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The Microsoft Entra tenant that holds its users"
      },
      {
        "id": "b",
        "text": "Linux servers running in its own datacenter"
      },
      {
        "id": "c",
        "text": "A Kubernetes cluster running in another cloud"
      },
      {
        "id": "d",
        "text": "The Azure billing account that pays its invoices"
      },
      {
        "id": "e",
        "text": "SQL Server instances hosted on-premises"
      }
    ],
    "answer": [
      "b",
      "c",
      "e"
    ],
    "explanation": "Azure Arc extends Azure Resource Manager to resources outside Azure, so the same management, policy, and RBAC apply across hybrid and multicloud estates. It can project servers, Kubernetes clusters, Azure data services, SQL Server, and (in preview) virtual machines into Azure. A tenant and a billing account aren't resources that Arc onboards.",
    "learn": {
      "title": "Describe the purpose of Azure Arc",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/3-describe-purpose-of-azure-arc"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-122",
    "title": "Knocking on the gate every minute",
    "skill": "Describe Azure Monitor, including Log Analytics, Azure Monitor alerts, and Azure Monitor Application Insights",
    "type": "mc",
    "prompt": "A team wants Azure to send synthetic requests to its web app at regular intervals, to check that it is up and responding even when no real users are active. Which feature fits?",
    "options": [
      {
        "id": "a",
        "text": "Application Insights availability tests"
      },
      {
        "id": "b",
        "text": "Azure Resource Health event history"
      },
      {
        "id": "c",
        "text": "Log Analytics workspace retention"
      },
      {
        "id": "d",
        "text": "Azure Advisor reliability scoring"
      }
    ],
    "answer": "a",
    "explanation": "Application Insights is the Azure Monitor feature for watching web app performance and behaviour. Its availability tests send synthetic requests at set intervals, so you know the app is up even when nobody is using it, and it also collects request rates, response times, failure rates, and dependency calls.",
    "learn": {
      "title": "Describe Azure Monitor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-123",
    "title": "One call list for many alarms",
    "skill": "Describe Azure Monitor, including Log Analytics, Azure Monitor alerts, and Azure Monitor Application Insights",
    "type": "mc",
    "prompt": "Several Azure Monitor alert rules should all email the on-call team and call the same webhook. What lets you define these responses once and reuse them?",
    "options": [
      {
        "id": "a",
        "text": "A management group"
      },
      {
        "id": "b",
        "text": "A resource group"
      },
      {
        "id": "c",
        "text": "An action group"
      },
      {
        "id": "d",
        "text": "A policy initiative"
      }
    ],
    "answer": "c",
    "explanation": "Azure Monitor alerts fire when a condition on metrics or log queries is met. The response is defined in an action group, a reusable set of notification preferences and actions such as email, SMS, webhooks, or automation, so many alert rules can share it.",
    "learn": {
      "title": "Describe Azure Monitor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-124",
    "title": "Advice on idle machines",
    "skill": "Describe the purpose of Azure Advisor",
    "type": "scenario",
    "prompt": "A team wants personalised recommendations, based on its own usage, for cutting spend on underused VMs, without writing any queries. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Service Health, whose Resource Health view lists idle VMs"
      },
      {
        "id": "b",
        "text": "Azure Policy, whose initiatives resize every VM that is underused"
      },
      {
        "id": "c",
        "text": "Microsoft Defender for Cloud, whose secure score reports VM costs"
      },
      {
        "id": "d",
        "text": "Azure Advisor, whose Cost category suggests ways to reduce spending"
      }
    ],
    "answer": "d",
    "explanation": "Azure Advisor evaluates your resources and makes personalised recommendations in five categories: Reliability, Security, Performance, Operational Excellence, and Cost. The Cost category looks for savings such as resizing or shutting down underused VMs. Think of it as a best-practices guide built into the portal.",
    "learn": {
      "title": "Describe the purpose of Azure Advisor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/2-describe-purpose-of-azure-advisor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-125",
    "title": "Is it Azure, or is it us?",
    "skill": "Describe Azure Service Health",
    "type": "scenario",
    "prompt": "One specific VM stops responding. The admin wants to know whether that VM has a problem, and whether the cause is on Azure's side or their own. Which view gives the narrowest answer?",
    "options": [
      {
        "id": "a",
        "text": "Resource Health"
      },
      {
        "id": "b",
        "text": "Azure Status"
      },
      {
        "id": "c",
        "text": "Azure Advisor"
      },
      {
        "id": "d",
        "text": "Cost analysis"
      }
    ],
    "answer": "a",
    "explanation": "Azure Service Health combines three views, from broad to narrow. Azure Status shows global health across all services and regions. Service Health focuses on the services and regions you use, with alerts and historical events. Resource Health zooms in on an individual resource, showing whether it is running normally and whether an issue comes from Azure's side or yours.",
    "learn": {
      "title": "Describe Azure Service Health",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/3-describe-azure-service-health"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-126",
    "title": "Who owns this spend?",
    "skill": "Describe the purpose of tags",
    "type": "mc",
    "prompt": "Finance can't tell which department owns half of last month's Azure bill, and operations can't find out who to call when a VM fails. Which change addresses both problems?",
    "options": [
      {
        "id": "a",
        "text": "Move all resources into a single resource group named after the finance team"
      },
      {
        "id": "b",
        "text": "Label each resource with values such as CostCenter and Owner, and require them"
      },
      {
        "id": "c",
        "text": "Put a ReadOnly lock on every subscription, so only owners can change resources"
      },
      {
        "id": "d",
        "text": "Give the finance team the Contributor role on every subscription in the tenant"
      }
    ],
    "answer": "b",
    "explanation": "Tags are name-value pairs, so labels such as CostCenter, Owner, Environment, and Workload let you filter costs by department, find a service's owner, and scope automation. Azure Policy can require tags on new resources and reapply ones that were removed. Locks and role assignments control changes, not reporting, and one big resource group hides who owns what.",
    "learn": {
      "title": "Describe the purpose of tags",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7-describe-purpose-of-tags"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-127",
    "title": "Rules that flow downhill",
    "skill": "Describe the purpose of Azure Policy",
    "type": "tf",
    "prompt": "An Azure Policy assigned at a high scope, such as a management group, is inherited by the subscriptions, resource groups, and resources beneath it.",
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
    "explanation": "True. Azure Policy can be set at each level, from a specific resource up through resource groups, subscriptions, and management groups, and policies are inherited. A policy set high in the hierarchy applies to everything below it, which makes it practical to enforce standards across a whole organisation.",
    "learn": {
      "title": "Describe the purpose of Azure Policy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-128",
    "title": "Only approved sizes",
    "skill": "Describe the purpose of Azure Policy",
    "type": "scenario",
    "prompt": "A company wants to stop anyone creating VMs outside a short list of approved sizes, whether they use the portal, a script, or AI-assisted automation. Which control fits?",
    "options": [
      {
        "id": "a",
        "text": "A Delete lock on each resource group, so that oversized VMs can't be removed once created"
      },
      {
        "id": "b",
        "text": "A tag named ApprovedSize on each subscription, which Azure reads before it creates any VM"
      },
      {
        "id": "c",
        "text": "An Azure Policy that allows only those sizes, which is evaluated whenever a VM is created"
      },
      {
        "id": "d",
        "text": "An Advisor alert, which deletes any VM above the approved sizes within a day of its creation"
      }
    ],
    "answer": "c",
    "explanation": "Azure Policy has built-in definitions for areas such as compute, storage, and networking. A policy that allows only certain VM sizes is evaluated whenever a VM is created or resized, and it can block non-compliant resources from being created. It applies however the request arrives, including from Copilot recommendations or agent-like automation.",
    "learn": {
      "title": "Describe the purpose of Azure Policy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-129",
    "title": "Built in the right order",
    "skill": "Describe Azure Resource Manager (ARM) and ARM templates",
    "type": "mc",
    "prompt": "An ARM template deploys a virtual network, a subnet, and a VM that needs that subnet. How does Resource Manager handle the order?",
    "options": [
      {
        "id": "a",
        "text": "It deploys everything at the same moment, and retries any resource that fails afterwards"
      },
      {
        "id": "b",
        "text": "It deploys in the order the resources appear in the file, and stops at the first failure"
      },
      {
        "id": "c",
        "text": "It asks the admin to confirm each resource in turn before it continues with the next one"
      },
      {
        "id": "d",
        "text": "It uses the dependencies defined in the template, and deploys in parallel where it can"
      }
    ],
    "answer": "d",
    "explanation": "ARM templates are declarative JSON files that define what to deploy. You can define dependencies between resources so they are deployed in the correct order. Azure validates the template first, then orchestrates creation in dependency order, in parallel where possible. Templates can also call PowerShell or Bash scripts for setup steps.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-130",
    "title": "Sensitive data across the estate",
    "skill": "Describe the purpose of Microsoft Purview in Azure",
    "type": "scenario",
    "prompt": "A compliance team needs to find where sensitive data is stored across on-premises, multicloud, and SaaS sources, and to protect it. Which Microsoft solution family is built for this?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Purview, a family of data governance, risk, and compliance solutions"
      },
      {
        "id": "b",
        "text": "Azure Advisor, a service that recommends ways to improve resource best practice"
      },
      {
        "id": "c",
        "text": "Azure Arc, a set of tools that projects non-Azure servers into Resource Manager"
      },
      {
        "id": "d",
        "text": "Azure Monitor, a platform that collects metrics and logs from running resources"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft Purview brings data governance, risk management, and compliance tools together, giving one view of your data across on-premises, multicloud, and SaaS sources. It helps classify sensitive data, find where it lives, protect it across clouds, apps, and devices, and manage regulatory compliance.",
    "learn": {
      "title": "Describe the purpose of Microsoft Purview",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/2-describe-purpose-microsoft-purview"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-131",
    "title": "Watching apps outside the realm",
    "skill": "Describe Azure Monitor, including Log Analytics, Azure Monitor alerts, and Azure Monitor Application Insights",
    "type": "tf",
    "prompt": "Application Insights can monitor web applications only while they are hosted in Azure.",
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
    "explanation": "False. Application Insights can monitor web apps hosted in Azure, on-premises, or with another cloud provider. It gathers data such as request rates and response times, failure rates, dependency calls, and server performance counters.",
    "learn": {
      "title": "Describe Azure Monitor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  },
  {
    "id": "az-132",
    "title": "Two shells, one job",
    "skill": "Describe Azure Cloud Shell, Azure CLI, and Azure PowerShell",
    "type": "mc",
    "prompt": "A new admin asks whether to learn Azure PowerShell or the Azure CLI. What mainly separates them?",
    "options": [
      {
        "id": "a",
        "text": "The scope: PowerShell manages Azure, while the CLI only manages Linux VMs"
      },
      {
        "id": "b",
        "text": "The command syntax: PowerShell cmdlets versus Bash-style CLI commands"
      },
      {
        "id": "c",
        "text": "The cost: PowerShell is free, while each CLI command is billed separately"
      },
      {
        "id": "d",
        "text": "The access: the CLI needs Cloud Shell, while PowerShell only runs locally"
      }
    ],
    "answer": "b",
    "explanation": "The Azure CLI and Azure PowerShell are functionally equivalent: both call the Azure REST API to manage resources. The main difference is syntax, cmdlets in PowerShell versus Bash-style commands in the CLI, so the choice mostly comes down to which one you already know. Both run locally or in Azure Cloud Shell.",
    "learn": {
      "title": "Describe tools for interacting with Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/2-describe-interacting-azure"
    },
    "flavor": "",
    "technical": false,
    "section": "management"
  }
];
