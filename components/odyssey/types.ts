export interface OdysseyMilestone {
	id: number;
	key: string;
	title: string;
	subtitle: string;
	category: string;
	position: [number, number, number];
	summary: string;
}

export const ODYSSEY_MILESTONES: OdysseyMilestone[] = [
	{
		id: 1,
		key: 'education',
		title: 'EDUCATION',
		subtitle: 'Academic Foundations',
		category: 'ACADEMIA',
		position: [0, 0, -28],
		summary: 'B.Tech CSE (Data Science) @ Manipal Univ Jaipur · 7.43 CGPA',
	},
	{
		id: 2,
		key: 'skills',
		title: 'SKILLS',
		subtitle: 'Capability Constellation',
		category: 'CAPABILITIES',
		position: [12, 3, -64],
		summary: 'Machine Learning, Python, PyTorch, SQL, Statistics & Systems',
	},
	{
		id: 3,
		key: 'projects',
		title: 'PROJECTS',
		subtitle: 'Digital Engineering Portals',
		category: 'SYSTEMS',
		position: [-10, 4, -104],
		summary: 'QUANTAI (RL Trading Engine) & Predictify (Career AI Platform)',
	},
	{
		id: 4,
		key: 'experience',
		title: 'EXPERIENCE',
		subtitle: 'Professional Trajectory',
		category: 'EXPERIENCE',
		position: [12, -1, -144],
		summary: 'Summer Intern @ India Space Lab & IEEE Sensors Council Lead',
	},
	{
		id: 5,
		key: 'achievements',
		title: 'ACHIEVEMENTS',
		subtitle: 'Milestone Benchmarks',
		category: 'RECOGNITION',
		position: [-12, 3, -184],
		summary: '+9.35% Trading Alpha, 88% Placement Accuracy, Academic Standing',
	},
	{
		id: 6,
		key: 'future',
		title: 'FUTURE',
		subtitle: 'Expansive Horizon',
		category: 'VISION',
		position: [0, 6, -228],
		summary: 'Autonomous AI architectures, neural forecasting & continuous building',
	},
];
