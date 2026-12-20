export const siteConfig = {
	name: "Krish Paul's Portfolio",
	description:
		'A professional portfolio website showcasing Krish Paul\'s skills, projects, and achievements.',
	mainNav: [
		{
			title: 'Home',
			href: '#hero',
		},
		{
			title: 'About',
			href: '#about',
		},
		{
			title: 'Skills',
			href: '#skills',
		},
		{
			title: 'Experience',
			href: '#experience',
		},
		{
			title: 'Education',
			href: '#education',
		},
		{
			title: 'Projects',
			href: '#projects',
		},
		{
			title: 'Certificates',
			href: '#certificates',
		},
		{
			title: 'Contact',
			href: '#contact',
		},
	],
	links: {
		github: 'https://github.com/yourusername',
		linkedin: 'https://www.linkedin.com/in/krish-paul-2b1b261b6',
		twitter: 'https://twitter.com/yourusername',
		facebook: 'https://facebook.com/yourusername',
		instagram: 'https://instagram.com/yourusername',
		whatsapp: 'https://wa.me/917290890556',
		email: 'mailto:krishpaul2005@gmail.com',
		phone: 'tel:+917290890556',
		cv: '/KRISH PAUL Resume (1).pdf',
	},
};

export type Experience = {
	title: string;
	company: string;
	location: string;
	startDate: string;
	endDate: string;
	description: string[];
	technologies: string[];
};

export const experiences: Experience[] = [
	{
		title: 'Summer Intern',
		company: 'India Space Lab',
		location: 'India',
		startDate: 'May 2026',
		endDate: 'Jun 2026',
		description: [
			'Completed structured training and hands-on learning across Advanced Drone Technology, CanSat & CubeSat (Satellite Systems), Remote Sensing and Geographic Information Systems (GIS), Rocketry Training, and Disaster Management.',
			'Completed and submitted project reports on PID Controller Tuning and Autonomous Navigation Projects, Heat Wave Response, Recovery, Future Challenges and Technology Support, and Structural and Aerodynamic Evaluation of a Rocket Fin using SimScale.',
			'Demonstrated strong analytical, technical, and problem-solving skills through structured learning activities and project-based work.',
		],
		technologies: [
			'Advanced Drone Technology',
			'CanSat & CubeSat',
			'Remote Sensing & GIS',
			'Rocketry',
			'PID Controller Tuning',
			'Autonomous Navigation',
			'SimScale Aerodynamics',
			'Disaster Management',
		],
	},
	{
		title: 'IEEE Sensors Council',
		company: 'Manipal University Jaipur',
		location: 'Jaipur, India',
		startDate: 'Jul 2024',
		endDate: 'Mar 2025',
		description: [
			'Develop and create engaging content such as text posts, images, videos, infographics, and other media tailored to the platform and audience.',
			'Oversee the overall strategy, plan and schedule posts, manage content calendars, and ensure that all activities align with the brand\'s objectives and goals.',
			'Engage with the audience by responding to comments, messages, and inquiries, fostering community interaction, and managing online relationships.',
			'Track, analyze, and report on the performance of social media campaigns and posts, using metrics to assess effectiveness and inform future strategies.',
			'Create visually appealing graphics and visual content for posts, banners, and advertisements, ensuring they align with the brand\'s aesthetics.',
			'Handle customer queries and complaints received through social media channels, ensuring prompt and effective resolution.',
			'Ensure that social media activities comply with legal and regulatory requirements, including data protection and advertising standards.',
		],
		technologies: ['Social Media Management', 'Content Creation', 'Analytics', 'Community Management', 'Graphic Design'],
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
		title: 'QUANTAI',
		description:
			'Autonomous AI agents for financial markets featuring an end-to-end deep learning + reinforcement learning trading architecture. Integrates a Bidirectional LSTM with attention for market direction prediction, a PPO RL agent generating +9.35% alpha in Gymnasium across 100k timesteps, 22 technical/macro indicators, and an 8-page FastAPI + React analytics dashboard.',
		image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
		tags: [
			'Python',
			'PyTorch',
			'Stable-Baselines3',
			'Gymnasium',
			'FastAPI',
			'React',
			'Reinforcement Learning',
			'Bi-LSTM',
			'pandas',
			'scikit-learn',
			'yfinance',
		],
		link: 'https://github.com/Krish1paul/QUANTAI',
		repo: 'https://github.com/Krish1paul/QUANTAI',
	},
	{
		title: 'Predictify',
		description:
			'Full-stack AI-powered placement prediction and career readiness platform. Features a Random Forest ML pipeline achieving 88% accuracy and 0.91 ROC-AUC, a 30-question adaptive assessment engine, a rule-based recommendation engine across 6 skill dimensions, and a React frontend with radar charts, PlacementAI chatbot, and admin Recharts visualizations.',
		image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
		tags: [
			'Python',
			'Flask',
			'scikit-learn',
			'Random Forest',
			'React',
			'Framer Motion',
			'Recharts',
			'SQLite',
			'Tailwind CSS',
			'joblib',
		],
		link: 'https://github.com/Krish1paul/Predictify',
		repo: 'https://github.com/Krish1paul/Predictify',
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
		degree: 'B.Tech Engineering',
		field: 'Computer Science (Data Science)',
		institution: 'Manipal University Jaipur',
		location: 'Jaipur, India',
		startDate: 'Aug 2023',
		endDate: 'Present',
		gpa: '7.43',
		achievements: [
			'OOPS',
			'DSA',
			'ML',
			'Statistics & Probability',
			'Problem Solving Using C',
			'Computer Networks',
			'Computer Structure and Architecture',
			'Relational Database & Management System',
			'Cloud Computing',
			'MATLAB for Engineers',
			'Computational Mathematics',
			'Engineering Graphics',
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
		title: 'Data Science Methodology',
		issuer: 'IBM',
		date: 'Jul 2025',
	},
	{
		title: 'Database and SQL for Data Science with Python',
		issuer: 'IBM',
		date: 'Jul 2025',
	},
	{
		title: 'Tools for Data Science',
		issuer: 'IBM',
		date: 'Jun 2025',
	},
	{
		title: 'Programming in Java',
		issuer: 'NPTEL',
		date: 'Oct 2024',
	},
];

export type Skill = {
	name: string;
	level: number; // 1-10
	category: 'technical' | 'software' | 'soft' | 'language';
};

export const skills: Skill[] = [
	// Technical Skills (AI & Data Science)
	{ name: 'Machine Learning', level: 8, category: 'technical' },
	{ name: 'Data Analysis', level: 9, category: 'technical' },
	{ name: 'Statistics & Probability', level: 8, category: 'technical' },
	{ name: 'Linear Regression', level: 8, category: 'technical' },
	{ name: 'Principal Component Analysis', level: 7, category: 'technical' },
	{ name: 'Cloud Computing', level: 7, category: 'technical' },
	{ name: 'Computer Networks', level: 7, category: 'technical' },
	{ name: 'Relational Database Management', level: 8, category: 'technical' },

	// Software Skills (Programming Languages)
	{ name: 'Python', level: 9, category: 'software' },
	{ name: 'C', level: 8, category: 'software' },
	{ name: 'C++', level: 8, category: 'software' },
	{ name: 'JavaScript', level: 7, category: 'software' },
	{ name: 'SQL', level: 8, category: 'software' },
	{ name: 'Java', level: 7, category: 'software' },

	// Frameworks & Libraries
	{ name: 'Pandas', level: 9, category: 'software' },
	{ name: 'NumPy', level: 9, category: 'software' },
	{ name: 'Scikit-Learn', level: 8, category: 'software' },
	{ name: 'Matplotlib', level: 8, category: 'software' },

	// Platforms & Tools
	{ name: 'Jupyter Notebook', level: 9, category: 'software' },
	{ name: 'Visual Studio Code', level: 9, category: 'software' },
	{ name: 'MATLAB', level: 7, category: 'software' },
	{ name: 'MySQL', level: 8, category: 'software' },
	{ name: 'MS Excel', level: 8, category: 'software' },
	{ name: 'PowerPoint', level: 8, category: 'software' },

	// Operating Systems
	{ name: 'Windows', level: 9, category: 'software' },
	{ name: 'Ubuntu/Linux', level: 8, category: 'software' },

	// Soft Skills
	{ name: 'Problem Solving', level: 9, category: 'soft' },
	{ name: 'Data Science', level: 9, category: 'soft' },
	{ name: 'AI Development', level: 8, category: 'soft' },

	// Languages
	{ name: 'English', level: 10, category: 'language' },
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
		author: 'Krish Paul',
		image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg',
		slug: 'advances-in-renewable-energy',
	},
	{
		title: 'The Future of Robotics in Manufacturing',
		excerpt: 'How robotics and automation are revolutionizing the manufacturing industry and creating new opportunities.',
		date: 'Feb 22, 2024',
		author: 'Krish Paul',
		image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
		slug: 'future-of-robotics-manufacturing',
	},
	{
		title: 'Sustainable Building Materials in Modern Construction',
		excerpt: 'An analysis of eco-friendly building materials and their applications in contemporary architecture.',
		date: 'Jan 10, 2024',
		author: 'Krish Paul',
		image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
		slug: 'sustainable-building-materials',
	},
];

export type Achievement = {
	title: string;
	category: string;
	metric: string;
	description: string;
	iconName: string;
};

export const achievements: Achievement[] = [
	{
		title: 'Quantitative Trading RL Alpha (+9.35%)',
		category: 'Machine Learning',
		metric: '+9.35% Alpha',
		description: 'PPO reinforcement learning agent trained over 100,000 timesteps in Gymnasium, outperforming buy-and-hold across 353-day testing on AAPL.',
		iconName: 'TrendingUp',
	},
	{
		title: 'Placement Prediction ML Model (88.0% Accuracy)',
		category: 'Data Science',
		metric: '0.91 ROC-AUC',
		description: 'End-to-end Random Forest pipeline achieving 88% accuracy across 215 student profiles with 20 engineered features in Predictify.',
		iconName: 'ShieldCheck',
	},
	{
		title: 'Aerospace & Satellite Systems Certification',
		category: 'Engineering',
		metric: 'India Space Lab',
		description: 'Completed structured learning and project reports in Rocketry, CanSat/CubeSat, Drone PID tuning, and SimScale Aerodynamics.',
		iconName: 'Compass',
	},
	{
		title: 'Academic Standing (7.43 CGPA)',
		category: 'Academics',
		metric: '7.43 / 10.0',
		description: 'B.Tech Computer Science Engineering with Data Science specialization at Manipal University Jaipur.',
		iconName: 'GraduationCap',
	},
	{
		title: 'IEEE Sensors Council Leadership',
		category: 'Leadership',
		metric: 'Strategic Media Lead',
		description: 'Directed digital outreach, data-driven content analytics, and community engagement for IEEE Sensors Council MUJ.',
		iconName: 'Award',
	},
];

export type FutureGoal = {
	title: string;
	focus: string;
	description: string;
	tags: string[];
};

export const futureGoals: FutureGoal[] = [
	{
		title: 'Autonomous Quantitative Intelligence',
		focus: 'Reinforcement Learning & Financial AI',
		description: 'Designing multi-agent reinforcement learning architectures capable of continuous risk-aware portfolio optimization and real-time market adaptation.',
		tags: ['PPO', 'Multi-Agent RL', 'Low-Latency Systems', 'Market Microstructure'],
	},
	{
		title: 'Neural Forecasting & State-Space Models',
		focus: 'Deep Predictive Architectures',
		description: 'Researching hybrid architectures combining attention mechanisms with state-space models (Mamba/S4) for long-horizon scientific and financial time-series.',
		tags: ['Bi-LSTM', 'Transformers', 'State-Space Models', 'Probabilistic Forecasting'],
	},
	{
		title: 'Scalable Distributed ML Infrastructure',
		focus: 'Full-Stack MLOps & High-Throughput Inference',
		description: 'Building resilient cloud-native pipelines capable of serving deep models with sub-10ms latency using FastAPI, Docker, and streaming architectures.',
		tags: ['FastAPI', 'WebSockets', 'Docker', 'Distributed Inference', 'PyTorch'],
	},
	{
		title: 'Applied Aerospace Autonomous Navigation',
		focus: 'Robotics & Remote Sensing Telemetry',
		description: 'Translating computer vision and control algorithms into embedded autonomous systems for drones, CubeSats, and planetary exploration data.',
		tags: ['PID Controllers', 'GIS', 'Computer Vision', 'Autonomous Navigation'],
	},
];