export const siteConfig = {
	name: 'Engineering Portfolio',
	description:
		'A professional portfolio website template for engineering students.',
	mainNav: [
		{
			title: 'Home',
			href: '/',
		},
		{
			title: 'About',
			href: '/about',
		},
		{
			title: 'Education',
			href: '/education',
		},
		{
			title: 'Skills',
			href: '/skills',
		},
		{
			title: 'Experience',
			href: '/experience',
		},
		{
			title: 'Projects',
			href: '/projects',
		},
		{
			title: 'Certificates',
			href: '/certificates',
		},
		// {
		// 	title: 'Blog',
		// 	href: '/blog',
		// },
		{
			title: 'Contact',
			href: '/contact',
		},
	],
	links: {
		github: 'https://github.com/usamaahme/usamaahme',
		linkedin: 'https://www.linkedin.com/in/usamaahmed302/',
		// twitter: 'https://twitter.com/yourusername',
		// facebook: 'https://facebook.com/yourusername',
		// instagram: 'https://instagram.com/yourusername',
		whatsapp: 'https://wa.me/+923125739341',
		email: 'mailto:usamaahmed302@gmail.com',
		phone: 'tel:+923125739341',
	},
};

export type Experience = {
	title: string;
	company: string;
	location: string;
	startDate: string;
	endDate: string;
	description: string[];
};

export const experiences: Experience[] = [
	{
		title: 'Team lead AI/ML Engineer',
		company: 'Aiobc',
		location: 'Islamabad, Pakistan',
		startDate: 'Jul 2024',
		endDate: 'Present',
		description: [
			"Designed and led scalable AI/ML solutions; integrated models into product pipelines",
			"Developed, trained, and optimized ML/DL models with production readiness",
			"Drove MLOps practices: CI/CD for ML, deployment, monitoring, and lifecycle",
			"Mentored engineers and aligned deliverables with product and stakeholder needs",
		],
	},
	{
		title: 'Ai/ML Engineer',
		company: 'smartdocument.ai',
		location: 'Islamabad, Pakistan',
		startDate: 'Jan 2023',
		endDate: 'Apr 2024',
		description: [
			'Assist in developing generative AI chatbots and voice agents, implementing conversation flows and integrating with APIs.',
			'Support training and fine-tuning of language models, ensuring smooth deployment and performance in real-world applications.',
			
		],
	},
	{
		title: 'jr Ai/ML Engineer',
		company: 'Endpointclient ',
		location: 'Islamabad, Pakistan',
		startDate: 'june 2022',
		endDate: 'Dec 2022',
		description: [
			'Assist in developing and deploying deep learning and computer vision models, working on tasks such as image classification, detection, and segmentation.',
			'Support training, fine-tuning, and optimization of ML models, ensuring accuracy, efficiency, and smooth integration into production pipelines.',
			
		],
	},
	
];

export type Project = {
	title: string;
	description: string;
	image: string;
	tags: string[];
	link?: string;
	repo?: string;
};

export const projects: Project[] = [
	{
		title: 'Chatley.ai',
		description:
			'AI-powered voice call automation platform: 24/7 AI agents, real-time transcription, CRM integrations, scheduling, analytics, and Stripe billing.',
		image: '/images/chatley.png',
		tags: ['React', 'Node.js', 'Express', 'Python', 'FastAPI', 'MongoDB', 'VAPI', 'Stripe', 'TailwindCSS', 'Firebase', 'Zapier'],
		link: 'https://www.chatley.ai/',
	},
	{
		title: 'Kadastra.ai',
		description:
			'AI-powered site assessment for instant CDC compliance with GIS mapping, Stripe subscriptions, S3 storage, and multi-role dashboards.',
		image: '/images/Kadastra.png',
		tags: ['AWS S3', 'Stripe', 'Python', 'FastAPI', 'Next.js', 'React', 'TailwindCSS', 'Radix UI', 'TypeScript', 'MongoDB'],
		link: 'https://kadastra.ai/',
	},
	{
		title: 'Brain Tumor Segmentation',
		description:
			'3D medical imaging pipeline using Swin UNETR for precise tumor segmentation with FastAPI UI, visualization, and volumetric analysis.',
		image: '/images/Brain-tumor.jpg',
		tags: ['Python', 'PyTorch', 'Swin UNETR', 'FastAPI', 'NIfTI', 'DICOM'],
		link: 'https://www.loom.com/share/7d3594aaba9b4bffb8bae31e0e788208?sid=ca0d34ac-656d-40b7-8bf3-1796ff28c386',
	},
	{
		title: '914AI E-commerce Fraud Detection',
		description:
			'Real-time fraud detection for Shopify using AWS Lambda, DynamoDB, Neo4j, rule engine, and data visualization.',
		image: '/images/914Ai-Fraud-detection.png',
		tags: ['Python', 'AWS Lambda', 'DynamoDB', 'Neo4j', 'Shopify', 'Data Viz'],
	},
	{
		title: 'AI Short Video Generation',
		description:
			'Pipeline that converts long-form videos into viral shorts: yt-dlp download, Deepgram transcription, LLM virality score, FFmpeg subtitles.',
		image: '/images/video-generation.png',
		tags: ['Python', 'yt-dlp', 'RapidAPI', 'Deepgram', 'LLM', 'FFmpeg', 'Frontend'],
	},
	{
		title: 'AI Voice Agent',
		description:
			'Cost-optimized enterprise telephony: STT/TTS integration, intelligent caching, and VAPI orchestration for scalable voice workflows.',
		image: '/images/voice-agent.png',
		tags: ['Python', 'STT/TTS', 'VAPI', 'Caching', 'Voice'],
	},
	{
		title: 'RAG Chatbot ',
		description:
			'Built a scalable RAG chatbot using LangChain and Pinecone to deliver factually accurate, context-aware answers by retrieving data from PDFs, databases, and web sources, reducing hallucinations for domains like healthcare, finance, and SaaS.',
			image: '/images/chatbot.png',
			tags: ['Python', 'Pinecone', 'Langchain', 'RAG'],
	},
	{
		title: 'AI Image Generation Platform',
		description:
			'Multi-model image generation with custom diffusion models, DALL-E 3, ImageFX, and specialized human model training.',
			image: 'https://images.pexels.com/photos/110854/pexels-photo-110854.jpeg',
		tags: ['Diffusion', 'DALL-E 3', 'ImageFX', 'Python', 'Prompt Engineering'],
	},
	{
		title: 'Agentic AI Project',
		description:
			'Autonomous multi-agent system with tool integration, planning, workflow automation, and performance monitoring.',
			image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
			tags: ['Python', 'LangChain', 'AutoGen', 'Multi-agent', 'Tool Use'],
	},
	{
		title: 'AI Automation Project',
		description:
			'Document-to-knowledge-base automation with embeddings, MongoDB indexing, WhatsApp interface, and RAG over GPT-4o-mini.',
			image: 'https://images.pexels.com/photos/3862370/pexels-photo-3862370.jpeg',
			tags: ['n8n', 'OpenAI', 'MongoDB', 'WhatsApp API', 'RAG'],
	},
	{
		title: 'Marketing Automation with Make.com & n8n',
		description:
			'End-to-end marketing automation: cold emails, Instagram ads, landing page integration, and multi-channel orchestration.',
			image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
			tags: ['Make.com', 'n8n', 'Lead Gen', 'Email', 'Automation'],
	},
	{
		title: 'Simswap',
		description:
			'Decision tree experimentation using public APIs; interactive analytics dashboard.',
		image: '/images/simswap.png',
		tags: ['Python', 'Plotly', 'Dash', 'scikit-learn'],
	},
	// Additional automation projects
	{
		title: 'AI-Powered WhatsApp Chatbot',
		description:
			'Multi-modal RAG chatbot built on n8n with WhatsApp integration. Processes text, audio, images, and documents; uses GPT-4o-mini and MongoDB for context-aware answers.',
		// image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg',
		image: '/images/AI-powered-whatsapp-bot.png',
		tags: ['n8n', 'OpenAI o1-mini', 'GPT-4o-mini', 'MongoDB', 'WhatsApp API', 'RAG', 'Chatbot'],
	},
	{
		title: 'AI-Powered SaaS Automated Cold Email & Ads Campaigns',
		description:
			'Full-stack outreach SaaS automating cold emails, ad campaigns, and lead tracking using n8n and Make.com with GPT-4, Apollo, and Meta Ads integrations.',
		// image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
		image: '/images/Ai-Powered-Saas-Automated.jpg',
		tags: ['Make.com', 'n8n', 'OpenAI', 'Apollo.io', 'Meta Ads', 'Lead Tracking'],
	},
	{
		title: 'Cold Email Outreach / Email Marketing',
		description:
			'Automates lead fetch via Apollo/Apify → Sheets → JSON → GPT personalization → send via Lemlist; daily cap for deliverability and quality.',
			image: '/images/cold-email.png',
		tags: ['Make.com', 'Email Marketing', 'Apollo.io', 'OpenAI API', 'Google Sheets', 'Lemlist'],
	},
	{
		title: 'Outreach System Automation (Leads to Sheets)',
		description:
			'End-to-end outreach: read from Sheets, parse/validate, GPT-crafted emails with delays, and update statuses back in Sheets.',
		// image: 'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg',
		image: '/images/Outreach-system-automation.png',
		tags: ['Make.com', 'Google Sheets', 'OpenAI API', 'Email Automation', 'Email Marketing'],
	},
];

export type Education = {
	degree: string;
	field: string;
	institution: string;
	location: string;
	startDate: string;
	endDate: string;
	gpa?: string;
	achievements: string[];
};

export const education: Education[] = [
	{
		degree: 'Bachelors in Computer Science',
		field: 'BS_CS',
		institution: 'University Of Haripur',
		location: 'Haripur, Pakistan',
		startDate: 'Sep 2020',
		endDate: '2024',
		gpa: '3.02/4',
		achievements: [
			'Python Coding Hackathon Winner',
		],
	},
];

export type Certificate = {
	title: string;
	issuer: string;
	date: string;
	id?: string;
	url?: string;
	pdf?: string;
};

export const certificates: Certificate[] = [
	{
		title: 'AWS Bedrock',
		issuer: 'Deeplearning.ai',
		date: 'Nov 2024',
		id: 'CERT-12345',
		// url: '#',
		// pdf: '/certificates/sample.pdf',
	},
	{
		title: 'Advanced Python Programming',
		issuer: 'Coursera',
		date: 'Jun 2023',
		id: 'CERT-67890',
		
	},
	{
		title: 'Machine Learning',
		issuer: 'Coursera',
		date: 'Mar 2023',
		id: 'CERT-24680',
		// url: '#',
		// pdf: '/certificates/sample.pdf',
	},
	{
		title: 'Deep learning',
		issuer: 'Coursera',
		date: 'Nov 2023',
		id: 'CERT-12345',
		// url: '#',
		// pdf: '/certificates/sample.pdf',
	},
	{
		title: 'Ai Agents',
		issuer: 'Deeplearning.ai',
		date: 'July 2025',
		id: 'CERT-12345',
		// url: '#',
		// pdf: '/certificates/sample.pdf',
	},
	{
		title: 'Google Clouds Vertex AI',
		issuer: 'Anthropic',
		date: 'Aug 2025',
		id: 'CERT-12345',
		// url: '#',
		// pdf: '/certificates/sample.pdf',
	},

];

export type Skill = {
	name: string;
	level: number; // 1-10
	category:
		| 'Machine Learning'
		| 'Deep Learning'
		| 'Databases'
		| 'Tools & Platforms'
		| 'API Development'
		| 'Cloud & DevOps'
		| 'Generative AI';
};

export const skills: Skill[] = [
	// 🧠 Machine Learning
	{ name: 'Scikit-learn', level: 10, category: 'Machine Learning' },
	{ name: 'XGBoost', level: 10, category: 'Machine Learning' },
	{ name: 'LightGBM', level: 10, category: 'Machine Learning' },
	{ name: 'CatBoost', level: 10, category: 'Machine Learning' },
	{ name: 'Pandas', level: 10, category: 'Machine Learning' },
	{ name: 'NumPy', level: 10, category: 'Machine Learning' },
	{ name: 'Matplotlib / Seaborn', level: 8, category: 'Machine Learning' },

	// 🤖 Deep Learning
	{ name: 'TensorFlow', level: 10, category: 'Deep Learning' },
	{ name: 'PyTorch', level: 10, category: 'Deep Learning' },
	{ name: 'Keras', level: 8, category: 'Deep Learning' },
	{ name: 'Hugging Face Transformers', level: 9, category: 'Deep Learning' },
	{ name: 'Swin UNETR', level: 7, category: 'Deep Learning' },
	{ name: 'ONNX', level: 7, category: 'Deep Learning' },

	// 🗄️ Databases
	{ name: 'PostgreSQL', level: 10, category: 'Databases' },
	{ name: 'MySQL', level: 8, category: 'Databases' },
	{ name: 'MongoDB', level: 9, category: 'Databases' },
	{ name: 'Neo4j', level: 7, category: 'Databases' },
	{ name: 'Redis', level: 7, category: 'Databases' },
	{ name: 'Elasticsearch', level: 7, category: 'Databases' },

	// ⚒️ Tools & Platforms
	{ name: 'Jira', level: 8, category: 'Tools & Platforms' },
	{ name: 'Zapier', level: 8, category: 'Tools & Platforms' },
	{ name: 'Make.com', level: 10, category: 'Tools & Platforms' },
	{ name: 'n8n', level: 10, category: 'Tools & Platforms' },
	{ name: 'Twilio', level: 8, category: 'Tools & Platforms' },
	{ name: 'Gohighlevel', level: 8, category: 'Tools & Platforms' },
	{ name: 'Vapi', level: 7, category: 'Tools & Platforms' },

	// ⚙️ API Development
	{ name: 'Flask', level: 8, category: 'API Development' },
	{ name: 'FastAPI', level: 10, category: 'API Development' },
	{ name: 'Django REST Framework', level: 8, category: 'API Development' },
	{ name: 'Streamlit', level: 9, category: 'API Development' },
	{ name: 'GraphQL', level: 7, category: 'API Development' },

	// ☁️ Cloud & DevOps
	{ name: 'Git', level: 9, category: 'Cloud & DevOps' },
	{ name: 'Docker', level: 9, category: 'Cloud & DevOps' },
	{ name: 'AWS', level: 8, category: 'Cloud & DevOps' },
	{ name: 'GCP', level: 7, category: 'Cloud & DevOps' },
	{ name: 'Kubernetes', level: 7, category: 'Cloud & DevOps' },

	// 🤯 Generative AI
	{ name: 'RAG (Retrieval-Augmented Generation)', level: 8, category: 'Generative AI' },
	{ name: 'LangChain', level: 9, category: 'Generative AI' },
	{ name: 'Chatbots (LLMs)', level: 9, category: 'Generative AI' },
	{ name: 'Voice Agents', level: 8, category: 'Generative AI' },
	{ name: 'Vector Databases (Pinecone, Weaviate, FAISS)', level: 8, category: 'Generative AI' },
	{ name: 'Prompt Engineering', level: 9, category: 'Generative AI' },
	{ name: 'Fine-tuning LLMs', level: 8, category: 'Generative AI' },
	{ name: 'ASR (Automatic Speech Recognition)', level: 8, category: 'Generative AI' },
	{ name: 'TTS (Text-to-Speech)', level: 8, category: 'Generative AI' }
];

export type BlogPost = {
	title: string;
	excerpt: string;
	date: string;
	author: string;
	image: string;
	slug: string;
};

export const blogPosts: BlogPost[] = [
	{
		title: 'Advances in Renewable Energy Technologies',
		excerpt: 'Exploring the latest innovations in renewable energy and their impact on sustainable development.',
		date: 'Mar 15, 2024',
		author: 'Your Name',
		image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg',
		slug: 'advances-in-renewable-energy',
	},
	{
		title: 'The Future of Robotics in Manufacturing',
		excerpt: 'How robotics and automation are revolutionizing the manufacturing industry and creating new opportunities.',
		date: 'Feb 22, 2024',
		author: 'Your Name',
		image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
		slug: 'future-of-robotics-manufacturing',
	},
	{
		title: 'Sustainable Building Materials in Modern Construction',
		excerpt: 'An analysis of eco-friendly building materials and their applications in contemporary architecture.',
		date: 'Jan 10, 2024',
		author: 'Your Name',
		image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
		slug: 'sustainable-building-materials',
	},
];