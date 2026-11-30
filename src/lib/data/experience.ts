import type { Language } from '../stores/preferences.svelte';

export interface ExperienceTool {
	name: string;
	icon: string;
	color?: string;
}

export interface ExperienceItem {
	id: string;
	tabRole: string;
	tabPeriod: string;
	role: string;
	company: string;
	period: string;
	location: string;
	highlights: string[];
	tools: ExperienceTool[];
}

export interface ExperienceSectionData {
	badge: string;
	title: string;
	items: ExperienceItem[];
}

export const experienceData: Record<Language, ExperienceSectionData> = {
	es: {
		badge: 'Experiencia',
		title: 'Dónde he trabajado',
		items: [
			{
				id: 'it-support',
				tabRole: 'Soporte Técnico TI',
				tabPeriod: '2025',
				role: 'Soporte Técnico TI (Freelance)',
				company: 'Servicios Autónomos',
				period: 'Abr 2025 - Oct 2025',
				location: 'Medellín, Colombia',
				highlights: [
					'Diagnóstico y mantenimiento preventivo/correctivo de sistemas operativos Windows.',
					'Licenciamiento, instalación y configuración de suites de Microsoft Office.',
					'Resolución de incidencias de conectividad de red local y optimización de rendimiento en equipos de escritorio.',
					'Automatización de tareas de diagnóstico y limpieza mediante scripts en PowerShell y terminal CMD.'
				],
				tools: [
					{ name: 'Office', icon: 'mdi:microsoft-office', color: '#EA3E23' },
					{ name: 'PowerShell', icon: 'simple-icons:powershell', color: '#5391FE' },
					{ name: 'Excel', icon: 'vscode-icons:file-type-excel' },
					{ name: 'Word', icon: 'vscode-icons:file-type-word' },
					{ name: 'Terminal de Windows (CMD)', icon: 'codicon:terminal-cmd', color: '#E2E8F0' }
				]
			},
			{
				id: 'web-dev',
				tabRole: 'Desarrollador Web',
				tabPeriod: '2024',
				role: 'Desarrollador Web (Freelance)',
				company: 'Servicios Autónomos',
				period: 'May 2024 - Nov 2024',
				location: 'Medellín, Colombia',
				highlights: [
					'Implementación y administración de bases de datos relacionales en Turso y SQLite mediante LibSQLStudio.',
					'Integración de Drizzle ORM con TypeScript para la persistencia de datos segura y tipada en aplicaciones web.',
					'Desarrollo y optimización de interfaces web responsivas en Svelte, HTML y CSS.',
					'Reducción de tiempos de carga y ejecución en procesos de autenticación y gestión de usuarios usando Bun.js.'
				],
				tools: [
					{ name: 'Svelte', icon: 'logos:svelte-icon' },
					{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
					{ name: 'SQLite', icon: 'logos:sqlite' },
					{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' },
					{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
					{ name: 'TypeScript', icon: 'logos:typescript-icon' },
					{ name: 'HTML', icon: 'logos:html-5' },
					{ name: 'CSS', icon: 'logos:css-3' },
					{ name: 'Bun.js', icon: 'logos:bun' }
				]
			}
		]
	},
	en: {
		badge: 'Experience',
		title: "Where I've worked",
		items: [
			{
				id: 'it-support',
				tabRole: 'IT Technical Support',
				tabPeriod: '2025',
				role: 'IT Technical Support (Freelance)',
				company: 'Freelance Services',
				period: 'Apr 2025 - Oct 2025',
				location: 'Medellín, Colombia',
				highlights: [
					'Diagnostics and preventive/corrective maintenance of Windows operating systems.',
					'Licensing, installation, and configuration of Microsoft Office suites.',
					'Resolution of local network connectivity issues and desktop performance optimization.',
					'Automation of diagnostic and cleanup tasks using PowerShell scripts and Windows CMD.'
				],
				tools: [
					{ name: 'Office', icon: 'mdi:microsoft-office', color: '#EA3E23' },
					{ name: 'PowerShell', icon: 'simple-icons:powershell', color: '#5391FE' },
					{ name: 'Excel', icon: 'vscode-icons:file-type-excel' },
					{ name: 'Word', icon: 'vscode-icons:file-type-word' },
					{ name: 'Windows Terminal (CMD)', icon: 'codicon:terminal-cmd', color: '#E2E8F0' }
				]
			},
			{
				id: 'web-dev',
				tabRole: 'Web Developer',
				tabPeriod: '2024',
				role: 'Web Developer (Freelance)',
				company: 'Freelance Services',
				period: 'May 2024 - Nov 2024',
				location: 'Medellín, Colombia',
				highlights: [
					'Implementation and management of relational databases in Turso and SQLite using LibSQLStudio.',
					'Integration of Drizzle ORM with TypeScript for safe, typed data persistence in web applications.',
					'Development and optimization of responsive web interfaces in Svelte, HTML, and CSS.',
					'Reduction of load and execution times in authentication and user management flows using Bun.js.'
				],
				tools: [
					{ name: 'Svelte', icon: 'logos:svelte-icon' },
					{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
					{ name: 'SQLite', icon: 'logos:sqlite' },
					{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' },
					{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
					{ name: 'TypeScript', icon: 'logos:typescript-icon' },
					{ name: 'HTML', icon: 'logos:html-5' },
					{ name: 'CSS', icon: 'logos:css-3' },
					{ name: 'Bun.js', icon: 'logos:bun' }
				]
			}
		]
	}
};
