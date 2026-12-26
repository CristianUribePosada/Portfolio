export interface TechItem {
	name: string;
	icon: string;
	color?: string;
}

export const techStack: TechItem[] = [
	{ name: 'JavaScript', icon: 'logos:javascript' },
	{ name: 'Svelte', icon: 'logos:svelte-icon' },
	{ name: 'Java', icon: 'logos:java' },
	{ name: 'ASP.NET', icon: 'devicon:dotnetcore' },
	{ name: 'HTML5', icon: 'logos:html-5' },
	{ name: 'CSS3', icon: 'logos:css-3' },
	{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
	{ name: 'SQLite', icon: 'logos:sqlite' },
	{ name: 'SQL Server', icon: 'devicon:microsoftsqlserver' },
	{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' },
	{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
	{ name: 'Bun.js', icon: 'logos:bun' },
	{ name: 'JSON', icon: 'vscode-icons:file-type-json' },
	{ name: 'Git', icon: 'logos:git-icon' },
	{ name: 'GitHub', icon: 'mdi:github', color: 'currentColor' },
	{ name: 'Vercel', icon: 'simple-icons:vercel', color: 'currentColor' },
	{ name: 'Visual Studio', icon: 'logos:visual-studio' },
	{ name: 'VS Code', icon: 'logos:visual-studio-code' },
	{ name: 'NetBeans', icon: 'devicon:netbeans', color: '#1B6AC6' },
	{ name: 'Antigravity IDE', icon: 'devicon:antigravity', color: '#1F5EED' },
	{ name: 'C#', icon: 'logos:c-sharp' }
];
