// Keep these records in display order. Repository names also form their GitHub URLs.
export const projects = [
	{
		repo: 'study-sesh',
		title: 'Study Sesh',
		description: "Upload lecture slides and turn them into flashcards and quizzes. Edit the generated questions, organize them into decks, and review them between classes.",
		stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'RunPod']
	},
	{
		repo: 'FlashcardModel',
		title: 'Flashcard Model',
		description: "Fine-tuned Qwen3-VL-8B on educational slides to generate study questions from text and images. A GPU inference service supplies the questions for Study Sesh.",
		stack: ['Python', 'PyTorch', 'QLoRA', 'Hugging Face PEFT']
	},
	{
		repo: 'draft-picks',
		title: 'Draft Picks',
		description: "Reconstructs fantasy football drafts from Sleeper pick histories. Models how roster needs and the players still on the board relate to a team’s eventual starter performance.",
		stack: ['Python', 'pandas', 'scikit-learn', 'Sleeper API']
	},
	{
		repo: 'adp-estimate',
		title: 'ADP Estimate',
		description: "Uses historical NFL receiving stats to find wide receivers who could outperform their average draft position. Tests predictions against a held-out season.",
		stack: ['Python', 'NumPy', 'pandas', 'scikit-learn']
	},
	{
		repo: 'switch-smith',
		title: 'Switch Smith',
		description: "Gives the Right Option key two jobs on macOS. Tap it for Escape, or hold it with another key to send Command, Control, Option, and Shift together.",
		stack: ['C++', 'Core Graphics', 'macOS']
	},
	{
		repo: 'music-marker',
		title: 'Music Marker',
		description: "Tags local M4A files with track and album details from Apple’s music catalog. Handles individual songs and matches an album folder’s files to its track list.",
		stack: ['Rust', 'Clap', 'Serde', 'mp4ameta']
	},
];

export const work = [
	{ company: 'General Dynamics', role: 'Data Scientist/Machine Learning Engineer', dates: 'Sep 2025 – Present' },
	{ company: 'Los Alamos National Laboratory', role: 'Post-Bacc Software Engineer', dates: 'May 2025 – Sep 2025' },
	{ company: 'Los Alamos National Laboratory', role: 'Summer Software Engineering Intern', dates: 'May 2022 – Aug 2024' },
	{ company: 'Arizona State University', role: 'CSE 310 Data Structures and Algorithms Teaching Assistant', dates: 'Jan 2024 – May 2024' },
];

// Add your public contact email here when ready.
export const email = 'jobs@adrianwill.com';
