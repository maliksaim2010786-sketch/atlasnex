export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  listTitle: 'Services Include' | 'Solutions' | 'Capabilities' | 'Applications' | 'Integration Capabilities';
  items: string[];
  iconName: string;
  badge: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  keyUseCases: string[];
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface TechCategory {
  category: string;
  description: string;
  iconName: string;
  techs: string[];
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const COMPANY_INFO = {
  name: "ATLASNEX SDN. BHD.",
  tagline: "Enterprise AI Solutions That Transform Businesses",
  subTagline: "Innovate Smarter. Automate Faster. Grow Without Limits.",
  phone: "+60 17-381 4799",
  phoneFormatted: "+60173814799",
  email: "hello@atlasnex.my",
  location: "Kuala Lumpur & Selangor, Malaysia",
  aboutOverview: "ATLASNEX is a leading Artificial Intelligence solutions company helping businesses leverage the power of AI to automate operations, enhance decision-making, improve customer experiences, and accelerate digital transformation.",
  aboutDetailed: "We design, develop, and deploy intelligent AI solutions tailored to your business objectives—combining advanced technologies with practical implementation to deliver measurable business outcomes. Whether you're looking to streamline workflows, build intelligent applications, or integrate AI into your existing systems, ATLASNEX provides the expertise to turn your vision into reality.",
  aboutFutureText: "Artificial Intelligence is reshaping the way businesses operate, compete, and grow. At ATLASNEX, we help organizations unlock the full potential of AI through innovative, scalable, and enterprise-ready solutions.",
  aboutTeamText: "Our team combines expertise in Artificial Intelligence, Machine Learning, Large Language Models (LLMs), Computer Vision, Data Analytics, and Intelligent Automation to develop solutions that solve complex business challenges and drive long-term value. From strategy and development to deployment and continuous optimization, we partner with businesses throughout their AI transformation journey.",
  heroCheckmarks: [
    "AI Strategy & Consulting",
    "Custom AI Development",
    "Machine Learning Solutions",
    "Generative AI Applications",
    "Intelligent Automation",
    "AI Integration Services"
  ],
  stats: [
    { label: "PROJECTS DELIVERED", value: "150+" },
    { label: "CLIENT SATISFACTION", value: "99.8%" },
    { label: "YEARS AI EXCELLENCE", value: "8+" },
    { label: "AI ENGINEERS & EXPERTS", value: "45+" }
  ]
};

export const AI_SERVICES: ServiceItem[] = [
  {
    id: "ai-strategy",
    title: "AI Strategy & Consulting",
    subtitle: "Strategic Guidance & Transformation Roadmap",
    description: "Develop a clear roadmap for AI adoption with expert guidance tailored to your business objectives.",
    listTitle: "Services Include",
    items: [
      "AI Readiness Assessment",
      "AI Strategy Development",
      "Digital Transformation Consulting",
      "AI Opportunity Identification",
      "Technology Advisory",
      "AI Implementation Roadmap"
    ],
    iconName: "Compass",
    badge: "Strategic"
  },
  {
    id: "custom-ai",
    title: "Custom AI Development",
    subtitle: "Tailored Intelligent Applications",
    description: "Design and develop intelligent applications built specifically around your business processes.",
    listTitle: "Solutions",
    items: [
      "Enterprise AI Applications",
      "AI Software Development",
      "Custom AI Platforms",
      "AI-Powered Web Applications",
      "AI Mobile Solutions",
      "API Development & Integration"
    ],
    iconName: "Code2",
    badge: "Core Engineering"
  },
  {
    id: "machine-learning",
    title: "Machine Learning Solutions",
    subtitle: "Data to Predictive Intelligence",
    description: "Transform your data into intelligent business insights through advanced machine learning models.",
    listTitle: "Capabilities",
    items: [
      "Predictive Analytics",
      "Forecasting Models",
      "Recommendation Engines",
      "Customer Behavior Analysis",
      "Risk Prediction",
      "Intelligent Decision Support"
    ],
    iconName: "Cpu",
    badge: "Predictive AI"
  },
  {
    id: "generative-ai",
    title: "Generative AI Solutions",
    subtitle: "LLMs & Knowledge Automation",
    description: "Harness the power of Large Language Models (LLMs) to improve productivity and automate knowledge-intensive tasks.",
    listTitle: "Solutions",
    items: [
      "AI Chatbots",
      "AI Virtual Assistants",
      "Knowledge Management Systems",
      "AI Content Generation",
      "Intelligent Search",
      "Document Intelligence"
    ],
    iconName: "Sparkles",
    badge: "LLMs & GenAI"
  },
  {
    id: "intelligent-automation",
    title: "Intelligent Automation",
    subtitle: "Workflow & RPA Orchestration",
    description: "Automate repetitive tasks and improve operational efficiency using AI-powered workflows.",
    listTitle: "Services Include",
    items: [
      "Workflow Automation",
      "Business Process Automation",
      "Intelligent Document Processing",
      "Robotic Process Automation (RPA)",
      "Approval Workflow Automation",
      "Smart Task Orchestration"
    ],
    iconName: "Zap",
    badge: "Efficiency"
  },
  {
    id: "computer-vision",
    title: "Computer Vision Solutions",
    subtitle: "Visual Intelligence & Recognition",
    description: "Extract valuable insights from images and video using advanced computer vision technologies.",
    listTitle: "Applications",
    items: [
      "Image Recognition",
      "Object Detection",
      "Video Analytics",
      "Automated Inspection",
      "Quality Control",
      "Facial Recognition Solutions"
    ],
    iconName: "Eye",
    badge: "Visual AI"
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Business Intelligence",
    subtitle: "Actionable Insights & Executive Dashboards",
    description: "Turn data into actionable insights that support better business decisions.",
    listTitle: "Solutions",
    items: [
      "Executive Dashboards",
      "Business Intelligence Reporting",
      "Operational Analytics",
      "Performance Monitoring",
      "Data Visualization",
      "Predictive Business Insights"
    ],
    iconName: "BarChart3",
    badge: "Analytics"
  },
  {
    id: "ai-integration",
    title: "AI Integration Services",
    subtitle: "Seamless Enterprise Ecosystem Connectors",
    description: "Integrate AI seamlessly into your existing business ecosystem.",
    listTitle: "Integration Capabilities",
    items: [
      "ERP Systems",
      "CRM Platforms",
      "Enterprise Applications",
      "Cloud Infrastructure",
      "Third-Party APIs",
      "Legacy System Modernization"
    ],
    iconName: "Layers",
    badge: "Ecosystem"
  }
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: "gov",
    title: "Government & Public Sector",
    description: "Enhancing citizen services, optimizing public records processing, and driving automated compliance management.",
    iconName: "Building2",
    keyUseCases: ["Document Digitization & OCR", "Public Inquiry AI Chatbots", "Policy Analytics"]
  },
  {
    id: "finance",
    title: "Financial Services",
    description: "Automating fraud detection, risk scoring, credit assessment, and intelligent customer support.",
    iconName: "Landmark",
    keyUseCases: ["Risk Prediction Models", "KYC Automated Verification", "Algorithmic Insights"]
  },
  {
    id: "health",
    title: "Healthcare & Life Sciences",
    description: "Accelerating diagnostics support, clinical documentation summarization, and patient engagement workflows.",
    iconName: "Activity",
    keyUseCases: ["Medical Document Intelligence", "Patient Virtual Assistants", "Operational Forecasting"]
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Empowering smart factories with computer vision defect inspection, predictive maintenance, and yield optimization.",
    iconName: "Factory",
    keyUseCases: ["Automated Visual Quality Control", "Predictive Equipment Maintenance", "Supply Chain Analytics"]
  },
  {
    id: "retail",
    title: "Retail & E-Commerce",
    description: "Personalizing customer shopping journeys, optimizing pricing strategies, and dynamic inventory management.",
    iconName: "ShoppingBag",
    keyUseCases: ["AI Recommendation Engines", "Demand Forecasting", "Visual Product Search"]
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    description: "Streamlining route optimization, dispatch automation, warehouse tracking, and freight intelligence.",
    iconName: "Truck",
    keyUseCases: ["Fleet Analytics", "Automated Dispatching", "Inventory Level Optimization"]
  },
  {
    id: "construction",
    title: "Construction & Engineering",
    description: "Enhancing site safety monitoring with Computer Vision, BIM model analytics, and project timeline forecasting.",
    iconName: "HardHat",
    keyUseCases: ["Site Safety Inspection", "Resource Allocation Models", "Cost Estimation AI"]
  },
  {
    id: "realestate",
    title: "Real Estate",
    description: "Automating property valuation models, tenant inquiry bots, and smart lease document processing.",
    iconName: "Building",
    keyUseCases: ["Predictive Valuation", "Tenant AI Concierge", "Automated Lease Extraction"]
  },
  {
    id: "education",
    title: "Education",
    description: "Powering adaptive personalized learning platforms, administrative workflow automation, and student analytics.",
    iconName: "GraduationCap",
    keyUseCases: ["Personalized Tutor Bots", "Automated Grading Support", "Student Retention Prediction"]
  },
  {
    id: "telecom",
    title: "Telecommunications",
    description: "Predicting customer churn, network congestion modeling, and intelligent tier-1 customer support.",
    iconName: "Radio",
    keyUseCases: ["Churn Prevention Models", "Network Traffic Optimization", "Omnichannel AI Agents"]
  },
  {
    id: "proservices",
    title: "Professional Services",
    description: "Knowledge search across firm repositories, automated report creation, and contract risk analysis.",
    iconName: "Briefcase",
    keyUseCases: ["Contract Intelligence", "Internal Knowledge Search", "Client Advisory Tools"]
  },
  {
    id: "smartinfra",
    title: "Smart Infrastructure",
    description: "Optimizing energy consumption, smart traffic monitoring, and IoT device telemetry analysis.",
    iconName: "Cpu",
    keyUseCases: ["IoT Anomaly Detection", "Smart Grid Optimization", "Urban Traffic Analytics"]
  }
];

export const WHY_CHOOSE_US: ValuePillar[] = [
  {
    id: "ai-first",
    title: "AI-First Approach",
    description: "Artificial Intelligence is at the core of every solution we design.",
    iconName: "BrainCircuit",
    highlight: "Deep Technical Mastery"
  },
  {
    id: "tailor-made",
    title: "Tailor-Made Solutions",
    description: "Every AI solution is customized to meet your unique business requirements.",
    iconName: "Sliders",
    highlight: "100% Bespoke Engineering"
  },
  {
    id: "enterprise-ready",
    title: "Enterprise-Ready Technology",
    description: "Secure, scalable, and cloud-native solutions designed for long-term growth.",
    iconName: "ShieldCheck",
    highlight: "Bank-Grade Security & Scalability"
  },
  {
    id: "end-to-end",
    title: "End-To-End Delivery",
    description: "From consulting and solution design to implementation, integration, training, and ongoing support.",
    iconName: "CheckCircle2",
    highlight: "Full Lifecycle Partnership"
  },
  {
    id: "business-focused",
    title: "Business-Focused Innovation",
    description: "We develop AI solutions that deliver measurable business value, operational efficiency, and sustainable growth.",
    iconName: "TrendingUp",
    highlight: "Measurable ROI & Growth"
  }
];

export const TECH_STACK: TechCategory[] = [
  {
    category: "Artificial Intelligence",
    description: "Advanced machine learning architectures and language intelligence.",
    iconName: "Brain",
    techs: ["Machine Learning", "Deep Learning", "Predictive Analytics", "Natural Language Processing (NLP)", "Large Language Models (LLMs)"]
  },
  {
    category: "Automation",
    description: "Orchestration, robotic tools, and custom autonomous agents.",
    iconName: "Bot",
    techs: ["Intelligent Automation", "Robotic Process Automation (RPA)", "AI Agents", "Workflow Automation"]
  },
  {
    category: "Data & Analytics",
    description: "Data pipelines, predictive modeling, and executive intelligence.",
    iconName: "Database",
    techs: ["Business Intelligence", "Data Engineering", "Predictive Modeling", "Dashboard Development"]
  },
  {
    category: "Computer Vision",
    description: "Visual processing, real-time video analytics, and spatial AI.",
    iconName: "Camera",
    techs: ["Image Recognition", "Object Detection", "Video Analytics", "Visual Intelligence"]
  },
  {
    category: "Cloud & Enterprise Technologies",
    description: "High-throughput cloud hosting, enterprise APIs, and MLOps.",
    iconName: "Cloud",
    techs: ["Cloud Computing", "API Integration", "Enterprise Software", "MLOps", "Scalable AI Infrastructure"]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    number: "01",
    title: "Discover",
    description: "Understand your business goals, operational challenges, and opportunities for AI adoption.",
    deliverables: ["AI Readiness Review", "Process Audit", "Feasibility Mapping"]
  },
  {
    step: "02",
    number: "02",
    title: "Strategy",
    description: "Develop a comprehensive AI roadmap aligned with your organizational objectives.",
    deliverables: ["Custom Architecture Plan", "ROI Projection", "Tech Selection"]
  },
  {
    step: "03",
    number: "03",
    title: "Design & Development",
    description: "Build intelligent, secure, and scalable AI solutions tailored to your business.",
    deliverables: ["Custom Model Training", "UI/UX Prototype", "Secure Codebase"]
  },
  {
    step: "04",
    number: "04",
    title: "Deployment",
    description: "Integrate AI seamlessly into your existing systems and workflows.",
    deliverables: ["Ecosystem Integration", "Staff Training", "Go-Live Testing"]
  },
  {
    step: "05",
    number: "05",
    title: "Support & Optimization",
    description: "Provide continuous monitoring, maintenance, performance optimization, and ongoing technical support.",
    deliverables: ["24/7 SLA Support", "Model Retraining", "Continuous Optimization"]
  }
];
