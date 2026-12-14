import type { Language } from '../stores/preferences.svelte';

export interface EducationItem {
	id: string;
	kind: 'degree' | 'certification';
	eyebrow: string;
	title: string;
	institution: string;
	statusType: 'in-progress' | 'completed' | 'certification';
	statusLabel: string;
	linkLabel?: string;
	linkUrl?: string;
}

export interface EducationSectionData {
	badge: string;
	title: string;
	showMore: string;
	showLess: string;
	items: EducationItem[];
}

export const educationData: Record<Language, EducationSectionData> = {
	es: {
		badge: 'Formación',
		title: 'Estudios y certificaciones',
		showMore: 'Ver más certificaciones',
		showLess: 'Ver menos certificaciones',
		items: [
			{
				id: 'itm',
				kind: 'degree',
				eyebrow: '2025 - Presente',
				title: 'Tecnología en Desarrollo de Software',
				institution: 'Institución Universitaria ITM',
				statusType: 'in-progress',
				statusLabel: 'En curso'
			},
			{
				id: 'pascual',
				kind: 'degree',
				eyebrow: '2023 - 2024',
				title: 'Técnico Auxiliar Laboral en Desarrollo de Software',
				institution: 'I.U. Pascual Bravo en convenio con I.E. Carlos Vieco Ortiz',
				statusType: 'completed',
				statusLabel: 'Completado'
			},
			{
				id: 'sql',
				kind: 'certification',
				eyebrow: 'midudev',
				title: 'Aprende SQL',
				institution: 'Nov 2026 · 29 lecciones y 112 ejercicios',
				statusType: 'certification',
				statusLabel: 'Certificación',
				linkLabel: 'Ver certificado',
				linkUrl: 'https://www.aprendesql.dev/certificado/8dfff278-7a56-4974-86f0-e6f8532149ae'
			},
			{
				id: 'python',
				kind: 'certification',
				eyebrow: 'Cisco Networking Academy',
				title: 'Python Essentials 1',
				institution: 'Oct 2025 · OpenEDG Python Institute',
				statusType: 'certification',
				statusLabel: 'Certificación',
				linkLabel: 'Ver insignia',
				linkUrl: 'https://www.credly.com/badges/7335c06c-606e-489f-9174-ff64029233d6/public_url'
			},
			{
				id: 'crea-tu-propia-ia',
				kind: 'certification',
				eyebrow: 'Ciudadela Arroba Medellín',
				title: 'Crea tu propia IA',
				institution: 'Dic 2026 · Fundamentos de IA y aprendizaje automático',
				statusType: 'certification',
				statusLabel: 'Certificación',
				linkLabel: 'Ver certificado',
				linkUrl: 'https://drive.google.com/file/d/1qyfXjaGsFGMWExDsL4MwftCm_Kw6WBAY/view'
			},
			{
				id: 'domina-ia-gemini',
				kind: 'certification',
				eyebrow: 'Santander Open Academy',
				title: 'Domina la IA con Gemini',
				institution: 'Dic 2026 · Prompting práctico y flujos de IA',
				statusType: 'certification',
				statusLabel: 'Certificación',
				linkLabel: 'Ver certificado',
				linkUrl: 'https://drive.google.com/file/d/18sQwiCoEwTmq6EBerfvnkAfeZX3iViNB/view?usp=sharing'
			}
		]
	},
	en: {
		badge: 'Education',
		title: 'Education & certifications',
		showMore: 'View more certifications',
		showLess: 'Show fewer certifications',
		items: [
			{
				id: 'itm',
				kind: 'degree',
				eyebrow: '2025 - Present',
				title: 'Associate Degree in Software Development',
				institution: 'Institución Universitaria ITM',
				statusType: 'in-progress',
				statusLabel: 'In progress'
			},
			{
				id: 'pascual',
				kind: 'degree',
				eyebrow: '2023 - 2024',
				title: 'Junior Technical Assistant in Software Development',
				institution: 'I.U. Pascual Bravo in partnership with I.E. Carlos Vieco Ortiz',
				statusType: 'completed',
				statusLabel: 'Completed'
			},
			{
				id: 'sql',
				kind: 'certification',
				eyebrow: 'midudev',
				title: 'Aprende SQL',
				institution: 'Nov 2026 · 29 lessons & 112 exercises',
				statusType: 'certification',
				statusLabel: 'Certification',
				linkLabel: 'View credential',
				linkUrl: 'https://www.aprendesql.dev/certificado/8dfff278-7a56-4974-86f0-e6f8532149ae'
			},
			{
				id: 'python',
				kind: 'certification',
				eyebrow: 'Cisco Networking Academy',
				title: 'Python Essentials 1',
				institution: 'Oct 2025 · OpenEDG Python Institute',
				statusType: 'certification',
				statusLabel: 'Certification',
				linkLabel: 'View badge',
				linkUrl: 'https://www.credly.com/badges/7335c06c-606e-489f-9174-ff64029233d6/public_url'
			},
			{
				id: 'crea-tu-propia-ia',
				kind: 'certification',
				eyebrow: 'Ciudadela Arroba Medellín',
				title: 'Build Your Own AI',
				institution: 'Dec 2026 · AI fundamentals & machine learning',
				statusType: 'certification',
				statusLabel: 'Certification',
				linkLabel: 'View certificate',
				linkUrl: 'https://drive.google.com/file/d/1qyfXjaGsFGMWExDsL4MwftCm_Kw6WBAY/view'
			},
			{
				id: 'domina-ia-gemini',
				kind: 'certification',
				eyebrow: 'Santander Open Academy',
				title: 'Master AI with Gemini',
				institution: 'Dec 2026 · Practical prompting & AI workflows',
				statusType: 'certification',
				statusLabel: 'Certification',
				linkLabel: 'View certificate',
				linkUrl: 'https://drive.google.com/file/d/18sQwiCoEwTmq6EBerfvnkAfeZX3iViNB/view?usp=sharing'
			}
		]
	}
};
