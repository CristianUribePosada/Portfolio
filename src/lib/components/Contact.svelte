<script lang="ts">
	import '../css/contact.css';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';

	let copied = $state(false);
	const email = 'cristianuribeposada4@gmail.com';

	const copy = $derived(
		preferences.lang === 'es'
			? {
					badge: 'Contacto',
					title: 'Hablemos',
					description:
						'Estoy abierto a nuevas oportunidades como desarrollador de software o frontend, en híbrido o presencial en Medellín. La forma más rápida de contactar conmigo es por correo o LinkedIn.',
					sendEmail: 'Enviar un email',
					downloadCv: 'Descargar HV',
					role: 'Desarrollador de Software',
					copyAria: 'Copiar correo al portapapeles',
					location: 'Medellín, Colombia'
				}
			: {
					badge: 'Contact',
					title: "Let's talk",
					description:
						'I am open to new opportunities as a software or frontend developer, hybrid or on-site in Medellín. The fastest way to reach me is by email or LinkedIn.',
					sendEmail: 'Send an email',
					downloadCv: 'Download CV',
					role: 'Software Developer',
					copyAria: 'Copy email to clipboard',
					location: 'Medellín, Colombia'
				}
	);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			copied = false;
		}
	}

	function reveal(node: HTMLElement, delay = 0) {
		node.classList.add('reveal');
		if (delay > 0) {
			node.style.transitionDelay = `${delay}ms`;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('revealed');
						observer.unobserve(node);
					}
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(node);

		return {
			destroy() {
				observer.disconnect();
			}
		};
	}
</script>

<section id="contacto" class="contact-section">
	<div class="contact-grid">
		<div class="contact-info" use:reveal={0}>
			<span class="contact-badge">{copy.badge}</span>
			<h2 class="contact-title">{copy.title}</h2>
			<p class="contact-desc">{copy.description}</p>

			<div class="contact-actions">
				<a href="mailto:{email}" class="contact-btn-primary">
					<Icon icon="lucide:mail" width="18" height="18" />
					<span>{copy.sendEmail}</span>
				</a>

				<a
					href="/HV_Cristian_Uribe_Posada_Desarrollador.pdf"
					download="HV_Cristian_Uribe_Posada_Desarrollador.pdf"
					class="contact-btn-secondary"
				>
					<Icon icon="lucide:download" width="18" height="18" />
					<span>{copy.downloadCv}</span>
				</a>
			</div>
		</div>

		<div class="contact-card" use:reveal={120}>
			<div class="contact-card-banner" aria-hidden="true"></div>

			<div class="contact-card-profile">
				<div class="contact-avatar">
					<enhanced:img src="../assets/Profile.webp" alt="Cristian Uribe" />
				</div>
				<div class="contact-card-identity">
					<h3 class="contact-card-name">Cristian Uribe</h3>
					<p class="contact-card-role">{copy.role}</p>
				</div>
			</div>

			<div class="contact-rows">
				<div class="contact-row">
					<div class="contact-row-left">
						<span class="contact-row-icon">
							<Icon icon="lucide:mail" width="18" height="18" />
						</span>
						<span class="contact-row-text">{email}</span>
					</div>
					<button
						type="button"
						class="copy-btn"
						class:copied
						onclick={copyEmail}
						aria-label={copy.copyAria}
					>
						<Icon icon={copied ? 'lucide:check' : 'lucide:copy'} width="15" height="15" />
					</button>
				</div>

				<a
					href="https://www.linkedin.com/in/cristian-uribe-posada/"
					target="_blank"
					rel="noopener noreferrer"
					class="contact-row contact-row-interactive"
				>
					<div class="contact-row-left">
						<span class="contact-row-icon">
							<Icon icon="mdi:linkedin" width="18" height="18" />
						</span>
						<span class="contact-row-text">linkedin.com/in/cristian-uribe-posada</span>
					</div>
					<span class="contact-row-arrow" aria-hidden="true">
						<Icon icon="lucide:arrow-up-right" width="16" height="16" />
					</span>
				</a>

				<a
					href="https://github.com/CristianUribePosada"
					target="_blank"
					rel="noopener noreferrer"
					class="contact-row contact-row-interactive"
				>
					<div class="contact-row-left">
						<span class="contact-row-icon">
							<Icon icon="mdi:github" width="18" height="18" />
						</span>
						<span class="contact-row-text">github.com/CristianUribePosada</span>
					</div>
					<span class="contact-row-arrow" aria-hidden="true">
						<Icon icon="lucide:arrow-up-right" width="16" height="16" />
					</span>
				</a>

				<div class="contact-row">
					<div class="contact-row-left">
						<span class="contact-row-icon">
							<Icon icon="lucide:map-pin" width="18" height="18" />
						</span>
						<span class="contact-row-text">{copy.location}</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
