import type { Language } from '../stores/preferences.svelte';

export interface TranslationContent {
	nav: {
		links: {
			about: string;
			experience: string;
			projects: string;
			skills: string;
			education: string;
			contact: string;
		};
		cv: string;
		themeAria: string;
		menuAria: string;
		langAria: string;
	};
	hero: {
		description: string;
		viewProjects: string;
		downloadCv: string;
		photoAlt: string;
		availableTitle: string;
		availableSubtitle: string;
		social: {
			github: string;
			linkedin: string;
			email: string;
		};
	};
	about: {
		badge: string;
		title: string;
		subtitle: string;
		description: string;
		metrics: {
			experience: string;
			projects: string;
			courses: string;
		};
		timeline: Array<{
			period: string;
			role: string;
			detail: string;
			current?: boolean;
		}>;
	};
}

export const translations: Record<Language, TranslationContent> = {
	es: {
		nav: {
			links: {
				about: 'Sobre mí',
				experience: 'Experiencia',
				projects: 'Proyectos',
				skills: 'Habilidades',
				education: 'Formación',
				contact: 'Contacto'
			},
			cv: 'HV',
			themeAria: 'Cambiar tema claro u oscuro',
			menuAria: 'Abrir o cerrar menú de navegación',
			langAria: 'Cambiar idioma'
		},
		hero: {
			description:
				'Desarrollador de Software enfocado en construir aplicaciones web rápidas, interfaces responsivas e integraciones sólidas de bases de datos con código limpio, eficiente y mantenible.',
			viewProjects: 'Ver proyectos',
			downloadCv: 'Descargar HV',
			photoAlt: 'Foto de perfil profesional de Cristian Uribe',
			availableTitle: 'Disponible',
			availableSubtitle: 'para oportunidades laborales',
			social: {
				github: 'Perfil de GitHub de Cristian Uribe',
				linkedin: 'Perfil de LinkedIn de Cristian Uribe',
				email: 'Enviar correo a Cristian Uribe'
			}
		},
		about: {
			badge: 'Sobre mí',
			title: 'Desarrollador de Software enfocado en soluciones web y backend',
			subtitle:
				'Desarrollador de Software con experiencia en desarrollo web, integración de bases de datos y soporte técnico.',
			description:
				'Me enfoco en crear soluciones funcionales, rápidas y mantenibles, combinando interfaces modernas en SvelteKit con persistencia de datos en Turso y SQLite, además de arquitecturas estructuradas en C# y ASP.NET Core.',
			metrics: {
				experience: 'meses de experiencia freelance',
				projects: 'proyectos destacados',
				courses: 'cursos realizados'
			},
			timeline: [
				{
					period: '2025 - Actualidad',
					role: 'Tecnología en Desarrollo de Software',
					detail: 'Institución Universitaria ITM',
					current: true
				},
				{
					period: '2025',
					role: 'Soporte Técnico TI (Freelance)',
					detail:
						'Diagnóstico de Windows, licenciamiento Office, conectividad de red y optimización de rendimiento.'
				},
				{
					period: '2024',
					role: 'Desarrollador Web (Freelance)',
					detail:
						'Administración de bases de datos en Turso con Drizzle ORM y optimización de interfaces web en Svelte, HTML y CSS.'
				},
				{
					period: '2023 - 2024',
					role: 'Técnico Auxiliar Laboral en Desarrollo de Software',
					detail: 'I.U. Pascual Bravo en convenio con I.E. Carlos Vieco Ortiz'
				}
			]
		}
	},
	en: {
		nav: {
			links: {
				about: 'About',
				experience: 'Experience',
				projects: 'Projects',
				skills: 'Skills',
				education: 'Education',
				contact: 'Contact'
			},
			cv: 'CV',
			themeAria: 'Toggle light or dark theme',
			menuAria: 'Toggle navigation menu',
			langAria: 'Switch language'
		},
		hero: {
			description:
				'Software Developer focused on building fast web applications, responsive interfaces, and solid database integrations with clean, efficient and maintainable code.',
			viewProjects: 'View projects',
			downloadCv: 'Download CV',
			photoAlt: 'Professional profile photo of Cristian Uribe',
			availableTitle: 'Available',
			availableSubtitle: 'for job opportunities',
			social: {
				github: 'Cristian Uribe GitHub profile',
				linkedin: 'Cristian Uribe LinkedIn profile',
				email: 'Send email to Cristian Uribe'
			}
		},
		about: {
			badge: 'About me',
			title: 'Software Developer focused on web and backend solutions',
			subtitle:
				'Software Developer with experience in web development, database integration, and technical support.',
			description:
				'I focus on building functional, fast, and maintainable solutions, combining modern SvelteKit interfaces with data persistence in Turso and SQLite, as well as structured architectures in C# and ASP.NET Core.',
			metrics: {
				experience: 'months of freelance experience',
				projects: 'featured projects',
				courses: 'completed courses'
			},
			timeline: [
				{
					period: '2025 - Present',
					role: 'Associate Degree in Software Development',
					detail: 'Institución Universitaria ITM',
					current: true
				},
				{
					period: '2025',
					role: 'IT Technical Support (Freelance)',
					detail:
						'Windows diagnostics, Office licensing, network connectivity, and performance optimization.'
				},
				{
					period: '2024',
					role: 'Web Developer (Freelance)',
					detail:
						'Database management in Turso with Drizzle ORM and web interface optimization in Svelte, HTML, and CSS.'
				},
				{
					period: '2023 - 2024',
					role: 'Junior Technical Assistant in Software Development',
					detail: 'I.U. Pascual Bravo in partnership with I.E. Carlos Vieco Ortiz'
				}
			]
		}
	}
};
