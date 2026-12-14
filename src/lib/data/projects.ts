import type { Language } from '../stores/preferences.svelte';
// @ts-expect-error vite-imagetools query
import drawImg from '#lib/assets/draw.png?w=640&format=webp&quality=78';
// @ts-expect-error vite-imagetools query
import udeaImg from '#lib/assets/proyectoUdeA.png?w=640&format=webp&quality=78';
// @ts-expect-error vite-imagetools query
import athletaImg from '#lib/assets/Athleta.png?w=640&format=webp&quality=78';
// @ts-expect-error vite-imagetools query
import morsenapImg from '#lib/assets/MorseNap.png?w=640&format=webp&quality=78';

export interface ProjectTech {
	name: string;
	icon: string;
	color?: string;
}

export interface ProjectMeta {
	type: string;
	year: string;
	duration: string;
	team: string;
	status: string;
}

export interface ProjectItem {
	slug: string;
	image: string;
	imageAlt: string;
	badge: string;
	title: string;
	shortDescription: string;
	subtitle: string;
	extendedDescription: string[];
	features: string[];
	results: string[];
	challenges: string[];
	repoUrl: string;
	demoUrl?: string;
	meta: ProjectMeta;
	stack: ProjectTech[];
}

export interface ProjectsSectionData {
	badge: string;
	title: string;
	viewProject: string;
	viewDemo: string;
	backToProjects: string;
	liveDemoBtn: string;
	githubBtn: string;
	sections: {
		description: string;
		features: string;
		results: string;
		challenges: string;
		metaTitle: string;
		stackTitle: string;
		otherProjects: string;
		notFoundTitle: string;
		notFoundText: string;
	};
	metaLabels: {
		type: string;
		year: string;
		duration: string;
		team: string;
		status: string;
	};
	cta: {
		title: string;
		description: string;
		button: string;
	};
	items: ProjectItem[];
}

const drawStack: ProjectTech[] = [
	{ name: 'TypeScript', icon: 'logos:typescript-icon' },
	{ name: 'Svelte', icon: 'logos:svelte-icon' },
	{ name: 'Bun', icon: 'logos:bun' },
	{ name: 'HTML', icon: 'logos:html-5' },
	{ name: 'CSS', icon: 'logos:css-3' },
	{ name: 'SQLite', icon: 'logos:sqlite' },
	{ name: 'Turso', icon: 'simple-icons:turso', color: '#4FF8D2' },
	{ name: 'Drizzle ORM', icon: 'simple-icons:drizzle', color: '#C5F74F' },
	{ name: 'LibSQLStudio', icon: 'lucide:database', color: '#38BDF8' }
];

const udeaStack: ProjectTech[] = [
	{ name: 'TypeScript', icon: 'logos:typescript-icon' },
	{ name: 'Svelte', icon: 'logos:svelte-icon' },
	{ name: 'Bun', icon: 'logos:bun' },
	{ name: 'HTML', icon: 'logos:html-5' },
	{ name: 'CSS', icon: 'logos:css-3' }
];

const athletaStack: ProjectTech[] = [
	{ name: 'ASP.NET', icon: 'devicon:dotnetcore' },
	{ name: 'C#', icon: 'logos:c-sharp' },
	{ name: 'HTML', icon: 'logos:html-5' },
	{ name: 'CSS', icon: 'logos:css-3' },
	{ name: 'JSON', icon: 'vscode-icons:file-type-json' }
];

const morsenapStack: ProjectTech[] = [
	{ name: 'ASP.NET', icon: 'devicon:dotnetcore' },
	{ name: 'C#', icon: 'logos:c-sharp' },
	{ name: 'HTML', icon: 'logos:html-5' },
	{ name: 'CSS', icon: 'logos:css-3' }
];

export const projectsData: Record<Language, ProjectsSectionData> = {
	es: {
		badge: 'Proyectos',
		title: 'Trabajo destacado',
		viewProject: 'Ver proyecto',
		viewDemo: 'Ir a la Web',
		backToProjects: 'Volver a proyectos',
		liveDemoBtn: 'Ir a la Web',
		githubBtn: 'Ver código en GitHub',
		sections: {
			description: 'Descripción',
			features: 'Qué hace',
			results: 'Resultados',
			challenges: 'Retos y soluciones',
			metaTitle: 'Ficha',
			stackTitle: 'Stack',
			otherProjects: 'Otros proyectos',
			notFoundTitle: 'Proyecto no encontrado',
			notFoundText: 'El proyecto que buscas no existe o fue movido.'
		},
		metaLabels: {
			type: 'Tipo',
			year: 'Año',
			duration: 'Duración',
			team: 'Equipo',
			status: 'Estado'
		},
		cta: {
			title: '¿Hablamos?',
			description:
				'Si buscas un desarrollador web o de software para tu equipo o proyecto, escríbeme.',
			button: 'Contactar'
		},
		items: [
			{
				slug: 'draw-this',
				image: drawImg,
				imageAlt: 'Captura de la plataforma educativa Draw This',
				badge: 'Proyecto de Grado · Premiado',
				title: 'Draw This — Plataforma Educativa de Artística',
				shortDescription:
					'Plataforma web educativa galardonada como Mejor Proyecto de Grado con más de 23,000 líneas de código, 10 cursos interactivos de dibujo y persistencia en la nube.',
				subtitle: 'Aprendizaje artístico interactivo con lienzo digital y progreso en la nube',
				extendedDescription: [
					'Draw This nació como proyecto de grado y evolucionó hasta convertirse en una plataforma educativa completa para enseñar dibujo paso a paso. Construida con SvelteKit y TypeScript, integra 10 cursos estructurados, un lienzo digital interactivo y gestión de usuarios con generación automática de certificados.',
					'Posteriormente se realizó un rediseño integral enfocado en responsividad real para escritorio, tablet y móvil, optimizando la persistencia en la nube mediante Turso, SQLite y Drizzle ORM.'
				],
				features: [
					'10 cursos interactivos de dibujo paso a paso',
					'Lienzo digital con soporte táctil y herramientas de trazo',
					'Sistema de autenticación y progreso por niveles',
					'Generación dinámica de certificados por curso',
					'Base de datos distribuida en Turso con Drizzle ORM',
					'Interfaz 100% responsiva para PC, tablet y móvil'
				],
				results: [
					'Reconocimiento como "Mejor Desarrollo de Software / Mejor Proyecto de Grado"',
					'Arquitectura escalable de +23k líneas de código mantenibles',
					'Despliegue continuo en producción sobre Vercel',
					'Tiempos de carga optimizados en consultas y autenticación'
				],
				challenges: [
					'Compatibilidad táctil en niveles de dibujo -> implementada con PointerEvent y touch-action: none',
					'Persistencia rápida sin latencia -> resuelta con SQLite/Turso y Drizzle ORM',
					'Adaptación de múltiples vistas de cursos -> refactorizadas con CSS modular responsivo'
				],
				repoUrl: 'https://github.com/DrawThis/draw-this-project',
				demoUrl: 'https://drawthis.vercel.app/',
				meta: {
					type: 'Desarrollo Full-Stack',
					year: '2024 - 2026',
					duration: 'Proyecto de grado + rediseño',
					team: 'En equipo',
					status: 'Completado'
				},
				stack: drawStack
			},
			{
				slug: 'proyecto-udea',
				image: udeaImg,
				imageAlt: 'Captura del portal institucional renovado Proyecto UdeA',
				badge: 'Proyecto en Equipo · Frontend',
				title: 'Proyecto UdeA — Portal Institucional Renovado',
				shortDescription:
					'Rediseño moderno y accesible del portal informativo de la Universidad de Antioquia enfocado en navegación intuitiva, buscador rápido y alto rendimiento web.',
				subtitle: 'Rediseño frontend de alto rendimiento y accesibilidad institucional',
				extendedDescription: [
					'Proyecto colaborativo orientado a modernizar la experiencia de navegación del portal informativo de la Universidad de Antioquia. Se priorizó una arquitectura clara de contenidos, buscador rápido de programas y trámites, y una interfaz limpia adaptable a cualquier dispositivo.',
					'Durante el desarrollo iterativo se aplicaron técnicas de optimización de carga y renderizado que permitieron alcanzar 98/100 en Lighthouse Desktop y 80/100 en Mobile.'
				],
				features: [
					'Navegación intuitiva por facultades, programas y trámites',
					'Buscador rápido con filtrado instantáneo en cliente',
					'Diseño accesible con contraste verificado y jerarquía clara',
					'Imágenes optimizadas en formato WebP con carga eficiente',
					'Arquitectura modular en SvelteKit y TypeScript',
					'Puntuación de 98/100 en Lighthouse Desktop'
				],
				results: [
					'98/100 en rendimiento Lighthouse Desktop y 80/100 en Mobile',
					'Reducción significativa de CLS y tiempos de primer pintado',
					'Experiencia de usuario unificada en escritorio y móvil',
					'Código modular y reutilizable para futuras secciones'
				],
				challenges: [
					'CSS bloqueante en la carga inicial -> resuelto dividiendo estilos por ruta y componente',
					'Peso elevado de recursos gráficos -> mitigado con compresión WebP y dimensiones explícitas',
					'Saltos de diseño (CLS) al cargar fuentes e imágenes -> eliminados con reservas de espacio'
				],
				repoUrl: 'https://github.com/CristianUribePosada/proyecto-UdeA',
				demoUrl: 'https://proyecto-udea.vercel.app/',
				meta: {
					type: 'Frontend & Optimización Web',
					year: '2026',
					duration: 'Desarrollo iterativo',
					team: 'Equipo Resign Up',
					status: 'Completado'
				},
				stack: udeaStack
			},
			{
				slug: 'athletanet',
				image: athletaImg,
				imageAlt: 'Captura de la aplicación web AthletaNet',
				badge: 'Aplicación Web · Estructuras de Datos',
				title: 'AthletaNet — Gestión Inteligente de Gimnasios',
				shortDescription:
					'Sistema web en ASP.NET Core para la administración de gimnasios con roles diferenciados, agendamiento en tiempo real mediante estructuras de datos propias y persistencia JSON.',
				subtitle: 'Administración de gimnasios con ListaEnlazada y Cola FIFO desde cero',
				extendedDescription: [
					'AthletaNet es una aplicación web desarrollada en ASP.NET Core y C# para gestionar socios, rutinas y turnos en gimnasios. Implementa control de acceso por roles (Cliente y Administrador) con vistas dedicadas para cada perfil.',
					'Como núcleo técnico, el sistema reemplaza colecciones genéricas por estructuras de datos lineales implementadas desde cero (ListaEnlazada y Cola FIFO) respaldadas por persistencia ligera en archivos JSON.'
				],
				features: [
					'Control de acceso con roles Cliente y Administrador',
					'Agendamiento de turnos en tiempo real con Cola FIFO',
					'Gestión de socios y registros mediante ListaEnlazada propia',
					'Persistencia ligera y portable en archivos JSON',
					'Interfaz web limpia en HTML y CSS',
					'Validaciones de negocio en el servidor con C#'
				],
				results: [
					'Implementación funcional de estructuras lineales sin librerías externas',
					'Flujo completo de reservas y administración en tiempo real',
					'Arquitectura clara separando modelos, estructuras y vistas',
					'Persistencia confiable en JSON sin dependencias de motor SQL'
				],
				challenges: [
					'Sincronización de turnos concurrentes -> resuelta encapsulando operaciones sobre la Cola FIFO',
					'Serialización de nodos enlazados a JSON -> solucionada mapeando DTOs planos en la capa de datos',
					'Separación de permisos por rol -> implementada mediante filtros y sesiones en ASP.NET Core'
				],
				repoUrl: 'https://github.com/CristianUribePosada/AthletaNet',
				demoUrl: 'https://athletanet.up.railway.app/',
				meta: {
					type: 'Desarrollo Full-Stack .NET',
					year: '2026',
					duration: 'Proyecto académico',
					team: 'Individual',
					status: 'Completado'
				},
				stack: athletaStack
			},
			{
				slug: 'morsenap',
				image: morsenapImg,
				imageAlt: 'Captura de la aplicación web MorseNap',
				badge: 'Aplicación Web · Algoritmos y Árboles',
				title: 'MorseNap — Estación de Telegrafía Digital',
				shortDescription:
					'Traductor bidireccional entre texto plano y código Morse en ASP.NET Core usando un Árbol Binario de Búsqueda en memoria, audio con Web Audio API y exportación de archivos.',
				subtitle: 'Decodificación Morse con Árbol Binario de Búsqueda y Web Audio API',
				extendedDescription: [
					'MorseNap es una estación de telegrafía digital construida en ASP.NET Core y C# que traduce de forma bidireccional entre texto plano y código Morse. Su motor de decodificación recorre un Árbol Binario de Búsqueda en memoria sin depender de arreglos estáticos.',
					'Además, incorpora reproducción sonora fiel de puntos y rayas mediante Web Audio API e importación/exportación directa de archivos de texto plano.'
				],
				features: [
					'Traducción bidireccional instantánea Texto ↔ Código Morse',
					'Árbol Binario de Búsqueda en memoria para decodificación',
					'Reproducción sonora de señales mediante Web Audio API',
					'Importación y exportación de mensajes en archivos .txt',
					'Interfaz responsiva con controles de velocidad y tono',
					'Backend estructurado en C# y ASP.NET Core'
				],
				results: [
					'Decodificación eficiente O(log n) mediante recorridos de árbol',
					'Audio limpio y sincronizado directamente en el navegador',
					'Manejo completo de archivos de texto plano',
					'Código claro orientado a algoritmos y estructuras de datos'
				],
				challenges: [
					'Decodificación sin tablas hash ni arreglos estáticos -> resuelta construyendo un Árbol Binario de Búsqueda',
					'Sincronización de pitidos cortos y largos en audio -> implementada con Web Audio API y osciladores programados',
					'Validación de caracteres no soportados -> manejada con normalización previa en C#'
				],
				repoUrl: 'https://github.com/CristianUribePosada/MorseNap',
				demoUrl: 'https://morsenap.up.railway.app/',
				meta: {
					type: 'Desarrollo Full-Stack .NET',
					year: '2026',
					duration: 'Proyecto académico',
					team: 'Individual',
					status: 'Completado'
				},
				stack: morsenapStack
			}
		]
	},
	en: {
		badge: 'Projects',
		title: 'Featured work',
		viewProject: 'View project',
		viewDemo: 'Visit Website',
		backToProjects: 'Back to projects',
		liveDemoBtn: 'Visit Website',
		githubBtn: 'View code on GitHub',
		sections: {
			description: 'Description',
			features: 'What it does',
			results: 'Results',
			challenges: 'Challenges & solutions',
			metaTitle: 'Details',
			stackTitle: 'Stack',
			otherProjects: 'Other projects',
			notFoundTitle: 'Project not found',
			notFoundText: 'The project you are looking for does not exist or has been moved.'
		},
		metaLabels: {
			type: 'Type',
			year: 'Year',
			duration: 'Duration',
			team: 'Team',
			status: 'Status'
		},
		cta: {
			title: "Let's talk?",
			description:
				'If you are looking for a web or software developer for your team or project, reach out.',
			button: 'Contact'
		},
		items: [
			{
				slug: 'draw-this',
				image: drawImg,
				imageAlt: 'Screenshot of Draw This educational platform',
				badge: 'Graduation Project · Award-Winning',
				title: 'Draw This — Art Education Platform',
				shortDescription:
					'Award-winning educational web platform recognized as Best Graduation Project with over 23,000 lines of code, 10 interactive drawing courses, and cloud persistence.',
				subtitle: 'Interactive art learning with a digital canvas and cloud progress tracking',
				extendedDescription: [
					'Draw This started as a graduation project and evolved into a complete educational platform for teaching drawing step by step. Built with SvelteKit and TypeScript, it integrates 10 structured courses, an interactive digital canvas, and user management with dynamic certificate generation.',
					'It later underwent a full responsive redesign for desktop, tablet, and mobile, optimizing cloud persistence with Turso, SQLite, and Drizzle ORM.'
				],
				features: [
					'10 interactive step-by-step drawing courses',
					'Digital canvas with touch support and drawing tools',
					'Authentication system and level-based progress tracking',
					'Dynamic certificate generation per completed course',
					'Distributed database on Turso with Drizzle ORM',
					'100% responsive interface for PC, tablet, and mobile'
				],
				results: [
					'Awarded "Best Software Development / Best Graduation Project"',
					'Scalable architecture with 23k+ maintainable lines of code',
					'Continuous production deployment on Vercel',
					'Optimized load times for database queries and authentication'
				],
				challenges: [
					'Touch compatibility on drawing levels -> implemented with PointerEvent and touch-action: none',
					'Fast low-latency persistence -> solved with SQLite/Turso and Drizzle ORM',
					'Adapting multiple course views -> refactored with modular responsive CSS'
				],
				repoUrl: 'https://github.com/DrawThis/draw-this-project',
				demoUrl: 'https://drawthis.vercel.app/',
				meta: {
					type: 'Full-Stack Development',
					year: '2024 - 2026',
					duration: 'Graduation project + redesign',
					team: 'Team project',
					status: 'Completed'
				},
				stack: drawStack
			},
			{
				slug: 'proyecto-udea',
				image: udeaImg,
				imageAlt: 'Screenshot of Proyecto UdeA institutional portal redesign',
				badge: 'Team Project · Frontend',
				title: 'Proyecto UdeA — Institutional Portal Redesign',
				shortDescription:
					'Modern, accessible redesign of the Universidad de Antioquia information portal focused on intuitive navigation, fast search, and high web performance.',
				subtitle: 'High-performance frontend redesign and institutional accessibility',
				extendedDescription: [
					'Collaborative project aimed at modernizing the browsing experience of the Universidad de Antioquia information portal. It prioritized a clear content architecture, fast program and procedure search, and a clean interface adaptable to any device.',
					'During iterative development, loading and rendering optimizations achieved 98/100 on Lighthouse Desktop and 80/100 on Mobile.'
				],
				features: [
					'Intuitive navigation across faculties, programs, and procedures',
					'Fast client-side search with instant filtering',
					'Accessible design with verified contrast and clear hierarchy',
					'Optimized WebP images with efficient loading',
					'Modular architecture in SvelteKit and TypeScript',
					'98/100 Lighthouse Desktop performance score'
				],
				results: [
					'98/100 Lighthouse Desktop score and 80/100 on Mobile',
					'Significant reduction in CLS and first paint times',
					'Unified user experience across desktop and mobile',
					'Modular, reusable code for future sections'
				],
				challenges: [
					'Render-blocking CSS on initial load -> solved by splitting styles per route and component',
					'Heavy graphic assets -> mitigated with WebP compression and explicit dimensions',
					'Layout shifts (CLS) on font and image load -> eliminated with reserved space'
				],
				repoUrl: 'https://github.com/CristianUribePosada/proyecto-UdeA',
				demoUrl: 'https://proyecto-udea.vercel.app/',
				meta: {
					type: 'Frontend & Web Optimization',
					year: '2026',
					duration: 'Iterative development',
					team: 'Resign Up Team',
					status: 'Completed'
				},
				stack: udeaStack
			},
			{
				slug: 'athletanet',
				image: athletaImg,
				imageAlt: 'Screenshot of AthletaNet web application',
				badge: 'Web App · Data Structures',
				title: 'AthletaNet — Smart Gym Management',
				shortDescription:
					'ASP.NET Core web system for gym administration with role-based access, real-time scheduling using custom linear data structures, and JSON persistence.',
				subtitle: 'Gym management powered by custom LinkedList and FIFO Queue',
				extendedDescription: [
					'AthletaNet is a web application built with ASP.NET Core and C# to manage gym members, routines, and schedules. It implements role-based access control (Client and Administrator) with dedicated views for each profile.',
					'At its technical core, the system replaces generic collections with linear data structures built from scratch (LinkedList and FIFO Queue) backed by lightweight JSON file persistence.'
				],
				features: [
					'Role-based access control for Client and Administrator',
					'Real-time shift scheduling with a custom FIFO Queue',
					'Member and record management via custom LinkedList',
					'Lightweight, portable persistence in JSON files',
					'Clean web interface in HTML and CSS',
					'Server-side business validations in C#'
				],
				results: [
					'Functional implementation of linear structures without external libraries',
					'Complete real-time booking and administration flow',
					'Clear architecture separating models, structures, and views',
					'Reliable JSON persistence without SQL engine dependencies'
				],
				challenges: [
					'Concurrent schedule synchronization -> solved by encapsulating operations on the FIFO Queue',
					'Serializing linked nodes to JSON -> solved by mapping flat DTOs in the data layer',
					'Role-based permission separation -> implemented with ASP.NET Core filters and sessions'
				],
				repoUrl: 'https://github.com/CristianUribePosada/AthletaNet',
				demoUrl: 'https://athletanet.up.railway.app/',
				meta: {
					type: 'Full-Stack .NET Development',
					year: '2026',
					duration: 'Academic project',
					team: 'Individual',
					status: 'Completed'
				},
				stack: athletaStack
			},
			{
				slug: 'morsenap',
				image: morsenapImg,
				imageAlt: 'Screenshot of MorseNap web application',
				badge: 'Web App · Algorithms & Trees',
				title: 'MorseNap — Digital Telegraphy Station',
				shortDescription:
					'Bidirectional plain-text and Morse code translator built in ASP.NET Core using an in-memory Binary Search Tree, Web Audio API playback, and file export.',
				subtitle: 'Morse decoding with Binary Search Tree and Web Audio API',
				extendedDescription: [
					'MorseNap is a digital telegraphy station built with ASP.NET Core and C# that translates bidirectionally between plain text and Morse code. Its decoding engine traverses an in-memory Binary Search Tree without relying on static arrays.',
					'It also includes accurate dot-and-dash audio playback via the Web Audio API and direct import/export of plain text files.'
				],
				features: [
					'Instant bidirectional Text ↔ Morse Code translation',
					'In-memory Binary Search Tree for decoding',
					'Signal audio playback using the Web Audio API',
					'Import and export of messages in .txt files',
					'Responsive interface with speed and tone controls',
					'Structured backend in C# and ASP.NET Core'
				],
				results: [
					'Efficient O(log n) decoding through tree traversals',
					'Clean, synchronized audio directly in the browser',
					'Full plain-text file handling',
					'Clear code focused on algorithms and data structures'
				],
				challenges: [
					'Decoding without hash tables or static arrays -> solved by building a Binary Search Tree',
					'Synchronizing short and long audio beeps -> implemented with Web Audio API scheduled oscillators',
					'Unsupported character validation -> handled with pre-normalization in C#'
				],
				repoUrl: 'https://github.com/CristianUribePosada/MorseNap',
				demoUrl: 'https://morsenap.up.railway.app/',
				meta: {
					type: 'Full-Stack .NET Development',
					year: '2026',
					duration: 'Academic project',
					team: 'Individual',
					status: 'Completed'
				},
				stack: morsenapStack
			}
		]
	}
};
