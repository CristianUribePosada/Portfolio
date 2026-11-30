<script lang="ts">
	import '../css/footer.css';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';

	const t = $derived(
		preferences.lang === 'es'
			? {
					description:
						'Desarrollador de Software en Medellín. SvelteKit, TypeScript, C# y bases de datos.',
					colSections: 'Secciones',
					colMore: 'Más',
					colProjects: 'Proyectos',
					links: {
						about: 'Sobre mí',
						experience: 'Experiencia',
						projects: 'Proyectos',
						skills: 'Habilidades',
						education: 'Formación',
						contact: 'Contacto'
					},
					rights: '© 2026 Cristian Uribe. Todos los derechos reservados.',
					backToTop: 'Volver arriba'
				}
			: {
					description:
						'Software Developer in Medellín. SvelteKit, TypeScript, C# and databases.',
					colSections: 'Sections',
					colMore: 'More',
					colProjects: 'Projects',
					links: {
						about: 'About',
						experience: 'Experience',
						projects: 'Projects',
						skills: 'Skills',
						education: 'Education',
						contact: 'Contact'
					},
					rights: '© 2026 Cristian Uribe. All rights reserved.',
					backToTop: 'Back to top'
				}
	);

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer class="site-footer">
	<div class="footer-top-line" aria-hidden="true"></div>

	<div class="footer-container">
		<div class="footer-grid">
			<div class="footer-brand-col">
				<a href="/#top" class="footer-brand">
					<span class="footer-brand-first">Cristian</span>
					<span class="footer-brand-last">Uribe</span>
				</a>
				<p class="footer-desc">{t.description}</p>
				<div class="footer-socials">
					<a
						href="https://github.com/CristianUribePosada"
						target="_blank"
						rel="noopener noreferrer"
						class="footer-social-btn"
						aria-label="GitHub"
					>
						<Icon icon="mdi:github" width="18" height="18" />
					</a>
					<a
						href="https://www.linkedin.com/in/cristian-uribe-posada/"
						target="_blank"
						rel="noopener noreferrer"
						class="footer-social-btn"
						aria-label="LinkedIn"
					>
						<Icon icon="mdi:linkedin" width="18" height="18" />
					</a>
					<a
						href="mailto:cristianuribeposada4@gmail.com"
						class="footer-social-btn"
						aria-label="Email"
					>
						<Icon icon="lucide:mail" width="18" height="18" />
					</a>
				</div>
			</div>

			<div>
				<h3 class="footer-col-title">{t.colSections}</h3>
				<ul class="footer-links">
					<li><a href="/#sobre-mi" class="footer-link">{t.links.about}</a></li>
					<li><a href="/#experiencia" class="footer-link">{t.links.experience}</a></li>
					<li><a href="/#proyectos" class="footer-link">{t.links.projects}</a></li>
				</ul>
			</div>

			<div>
				<h3 class="footer-col-title">{t.colMore}</h3>
				<ul class="footer-links">
					<li><a href="/#habilidades" class="footer-link">{t.links.skills}</a></li>
					<li><a href="/#formacion" class="footer-link">{t.links.education}</a></li>
					<li><a href="/#contacto" class="footer-link">{t.links.contact}</a></li>
				</ul>
			</div>

			<div>
				<h3 class="footer-col-title">{t.colProjects}</h3>
				<ul class="footer-links">
					<li><a href="/proyectos/draw-this" class="footer-link">Draw This</a></li>
					<li><a href="/proyectos/proyecto-udea" class="footer-link">Proyecto UdeA</a></li>
					<li><a href="/proyectos/athletanet" class="footer-link">AthletaNet</a></li>
					<li><a href="/proyectos/morsenap" class="footer-link">MorseNap</a></li>
				</ul>
			</div>
		</div>

		<div class="footer-bottom">
			<p class="footer-copy">{t.rights}</p>
			<button type="button" class="footer-top-btn" onclick={scrollToTop}>
				<span>{t.backToTop}</span>
				<span aria-hidden="true">↑</span>
			</button>
		</div>
	</div>
</footer>
