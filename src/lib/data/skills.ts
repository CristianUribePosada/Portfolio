import type { Language } from '../stores/preferences.svelte';

export interface SkillTech {
	name: string;
	icon: string;
	color?: string;
}

export interface SkillLayer {
	code: string;
	category: string;
	items: SkillTech[];
}

export interface SkillsSectionData {
	badge: string;
	title: string;
	note: string;
	layers: SkillLayer[];
}

const sharedLayers: Record<'es' | 'en', SkillLayer[]> = {
	es: [
		{
			code: 'FE',
			category: 'Frontend',
			items: [
				{ name: 'Svelte', icon: 'logos:svelte-icon' },
				{ name: 'TypeScript', icon: 'logos:typescript-icon' },
				{ name: 'JavaScript', icon: 'logos:javascript' },
				{ name: 'HTML5', icon: 'logos:html-5' },
				{ name: 'CSS3', icon: 'logos:css-3' }
			]
		},
		{
			code: 'BE',
			category: 'Backend',
			items: [
				{ name: 'C#', icon: 'logos:c-sharp' },
				{ name: 'ASP.NET', icon: 'devicon:dotnetcore' },
				{ name: 'Java', icon: 'logos:java' },
				{ name: 'Bun.js', icon: 'logos:bun' }
			]
		},
		{
			code: 'DB',
			category: 'Datos & ORM',
			items: [
				{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
				{ name: 'SQLite', icon: 'logos:sqlite' },
				{ name: 'SQL Server', icon: 'devicon:microsoftsqlserver' },
				{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
				{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' },
				{ name: 'JSON', icon: 'vscode-icons:file-type-json' }
			]
		},
		{
			code: 'OPS',
			category: 'Herramientas',
			items: [
				{ name: 'Git', icon: 'logos:git-icon' },
				{ name: 'GitHub', icon: 'mdi:github', color: 'currentColor' },
				{ name: 'Vercel', icon: 'simple-icons:vercel', color: 'currentColor' },
				{ name: 'VS Code', icon: 'logos:visual-studio-code' },
				{ name: 'Visual Studio', icon: 'logos:visual-studio' },
				{ name: 'Antigravity IDE', icon: 'devicon:antigravity', color: '#1F5EED' },
				{ name: 'Google Search Console', icon: 'thesvg-color:google-search-console' }
			]
		},
		{
			code: 'IT',
			category: 'Soporte & Office',
			items: [
				{ name: 'Office 365', icon: 'mdi:microsoft-office', color: '#EA3E23' },
				{ name: 'PowerShell', icon: 'simple-icons:powershell', color: '#5391FE' },
				{ name: 'Terminal CMD', icon: 'codicon:terminal-cmd', color: '#E2E8F0' },
				{ name: 'Excel', icon: 'vscode-icons:file-type-excel' },
				{ name: 'Word', icon: 'vscode-icons:file-type-word' }
			]
		},
		{
			code: 'AI',
			category: 'Inteligencia Artificial',
			items: [
				{ name: 'Gemini', icon: 'simple-icons:googlegemini', color: '#8E75B2' },
				{ name: 'Claude', icon: 'simple-icons:anthropic', color: 'currentColor' },
				{ name: 'ChatGPT', icon: 'simple-icons:openai', color: 'currentColor' },
				{ name: 'Roo Code', icon: 'lucide:bot', color: '#60A5FA' },
				{ name: 'OpenRouter', icon: 'lucide:network', color: '#38BDF8' },
				{ name: 'Google AI Studio', icon: 'material-symbols:auto-awesome', color: '#60A5FA' },
				{ name: 'GitHub Copilot', icon: 'simple-icons:githubcopilot', color: 'currentColor' }
			]
		}
	],
	en: [
		{
			code: 'FE',
			category: 'Frontend',
			items: [
				{ name: 'Svelte', icon: 'logos:svelte-icon' },
				{ name: 'TypeScript', icon: 'logos:typescript-icon' },
				{ name: 'JavaScript', icon: 'logos:javascript' },
				{ name: 'HTML5', icon: 'logos:html-5' },
				{ name: 'CSS3', icon: 'logos:css-3' }
			]
		},
		{
			code: 'BE',
			category: 'Backend',
			items: [
				{ name: 'C#', icon: 'logos:c-sharp' },
				{ name: 'ASP.NET', icon: 'devicon:dotnetcore' },
				{ name: 'Java', icon: 'logos:java' },
				{ name: 'Bun.js', icon: 'logos:bun' }
			]
		},
		{
			code: 'DB',
			category: 'Data & ORM',
			items: [
				{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
				{ name: 'SQLite', icon: 'logos:sqlite' },
				{ name: 'SQL Server', icon: 'devicon:microsoftsqlserver' },
				{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
				{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' },
				{ name: 'JSON', icon: 'vscode-icons:file-type-json' }
			]
		},
		{
			code: 'OPS',
			category: 'Tooling',
			items: [
				{ name: 'Git', icon: 'logos:git-icon' },
				{ name: 'GitHub', icon: 'mdi:github', color: 'currentColor' },
				{ name: 'Vercel', icon: 'simple-icons:vercel', color: 'currentColor' },
				{ name: 'VS Code', icon: 'logos:visual-studio-code' },
				{ name: 'Visual Studio', icon: 'logos:visual-studio' },
				{ name: 'Antigravity IDE', icon: 'devicon:antigravity', color: '#1F5EED' },
				{ name: 'Google Search Console', icon: 'thesvg-color:google-search-console' }
			]
		},
		{
			code: 'IT',
			category: 'Support & Office',
			items: [
				{ name: 'Office 365', icon: 'mdi:microsoft-office', color: '#EA3E23' },
				{ name: 'PowerShell', icon: 'simple-icons:powershell', color: '#5391FE' },
				{ name: 'Terminal CMD', icon: 'codicon:terminal-cmd', color: '#E2E8F0' },
				{ name: 'Excel', icon: 'vscode-icons:file-type-excel' },
				{ name: 'Word', icon: 'vscode-icons:file-type-word' }
			]
		},
		{
			code: 'AI',
			category: 'Artificial Intelligence',
			items: [
				{ name: 'Gemini', icon: 'simple-icons:googlegemini', color: '#8E75B2' },
				{ name: 'Claude', icon: 'simple-icons:anthropic', color: 'currentColor' },
				{ name: 'ChatGPT', icon: 'simple-icons:openai', color: 'currentColor' },
				{ name: 'Roo Code', icon: 'lucide:bot', color: '#60A5FA' },
				{ name: 'OpenRouter', icon: 'lucide:network', color: '#38BDF8' },
				{ name: 'Google AI Studio', icon: 'material-symbols:auto-awesome', color: '#60A5FA' },
				{ name: 'GitHub Copilot', icon: 'simple-icons:githubcopilot', color: 'currentColor' }
			]
		}
	]
};

export const skillsData: Record<Language, SkillsSectionData> = {
	es: {
		badge: 'Habilidades',
		title: 'Tecnologías que uso',
		note: 'Organizado por capas de desarrollo, desde la interfaz hasta los datos y herramientas.',
		layers: sharedLayers.es
	},
	en: {
		badge: 'Skills',
		title: 'Technologies I use',
		note: 'Organized by development layers, from user interface to data and tooling.',
		layers: sharedLayers.en
	}
};
