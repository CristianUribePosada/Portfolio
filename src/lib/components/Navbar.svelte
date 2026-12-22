<script lang="ts">
	import '../css/navbar.css';
	import { slide } from 'svelte/transition';
	import { page } from '$app/state';
	import { preferences } from '../stores/preferences.svelte';
	import { translations } from '../data/translations';
	// @ts-expect-error vite-imagetools query
	import logo from '../assets/logo.png?w=80&h=80&format=webp&quality=80';
	import Icon from '@iconify/svelte';

	let menuOpen = $state(false);
	let activeSection = $state('');

	const t = $derived(translations[preferences.lang].nav);

	const navItems = $derived([
		{ id: 'sobre-mi', href: '/#sobre-mi', label: t.links.about },
		{ id: 'experiencia', href: '/#experiencia', label: t.links.experience },
		{ id: 'proyectos', href: '/#proyectos', label: t.links.projects },
		{ id: 'habilidades', href: '/#habilidades', label: t.links.skills },
		{ id: 'formacion', href: '/#formacion', label: t.links.education },
		{ id: 'contacto', href: '/#contacto', label: t.links.contact }
	]);

	function closeMenu() {
		menuOpen = false;
	}

	$effect(() => {
		const pathname = page.url.pathname;

		if (pathname.startsWith('/proyectos/')) {
			activeSection = 'proyectos';
			return;
		}

		if (pathname !== '/') {
			activeSection = '';
			return;
		}

		const sectionIds = [
			'sobre-mi',
			'experiencia',
			'proyectos',
			'habilidades',
			'formacion',
			'contacto'
		];

		const updateActiveSection = () => {
			const scrollMarker = window.scrollY + window.innerHeight * 0.35;
			const firstSection = document.getElementById(sectionIds[0]);

			if (firstSection && scrollMarker < firstSection.offsetTop) {
				activeSection = '';
				return;
			}

			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
				activeSection = 'contacto';
				return;
			}

			let current = '';
			for (const id of sectionIds) {
				const el = document.getElementById(id);
				if (el && scrollMarker >= el.offsetTop) {
					current = id;
				}
			}
			activeSection = current;
		};

		updateActiveSection();
		window.addEventListener('scroll', updateActiveSection, { passive: true });
		window.addEventListener('resize', updateActiveSection, { passive: true });

		return () => {
			window.removeEventListener('scroll', updateActiveSection);
			window.removeEventListener('resize', updateActiveSection);
		};
	});
</script>

<header class="navbar">
	<nav class="navbar-container" aria-label="Main navigation">
		<a href="/#top" class="navbar-brand" onclick={closeMenu}>
			<img src={logo} alt="" class="navbar-brand-logo" width="32" height="32" />
			<span class="navbar-brand-first">Cristian</span>
			<span class="navbar-brand-last">Uribe</span>
		</a>

		<ul class="navbar-links">
			{#each navItems as item (item.href)}
				<li>
					<a
						href={item.href}
						class="navbar-link"
						class:active={activeSection === item.id}
						aria-current={activeSection === item.id ? 'location' : undefined}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>

		<div class="navbar-controls">
			<div class="lang-toggle" role="group" aria-label={t.langAria}>
				<button
					type="button"
					class="lang-option"
					class:active={preferences.lang === 'es'}
					onclick={() => preferences.setLang('es')}
					aria-pressed={preferences.lang === 'es'}
				>
					ES
				</button>
				<button
					type="button"
					class="lang-option"
					class:active={preferences.lang === 'en'}
					onclick={() => preferences.setLang('en')}
					aria-pressed={preferences.lang === 'en'}
				>
					EN
				</button>
			</div>

			<button
				type="button"
				class="theme-btn"
				onclick={() => preferences.toggleTheme()}
				aria-label={t.themeAria}
			>
				<Icon
					icon={preferences.theme === 'dark'
						? 'ant-design:sun-outlined'
						: 'ant-design:moon-outlined'}
					width="18"
					height="18"
				/>
			</button>

			<a
				href="/HV_Cristian_Uribe_Posada_Desarrollador.pdf"
				download="HV_Cristian_Uribe_Posada_Desarrollador.pdf"
				class="nav-cv-btn"
			>
				<span aria-hidden="true"><Icon icon="lucide:download" width="18" height="18" /></span>
				<span>{t.cv}</span>
			</a>
		</div>

		<button
			type="button"
			class="hamburger-btn"
			class:open={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
			aria-label={t.menuAria}
			aria-expanded={menuOpen}
		>
			<span class="hamburger-line"></span>
			<span class="hamburger-line"></span>
			<span class="hamburger-line"></span>
		</button>
	</nav>

	{#if menuOpen}
		<div class="mobile-menu open" transition:slide={{ duration: 280 }}>
		<ul class="mobile-links">
			{#each navItems as item (item.href)}
				<li>
					<a
						href={item.href}
						class="mobile-link"
						class:active={activeSection === item.id}
						onclick={closeMenu}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>

		<div class="mobile-controls">
			<div class="mobile-controls-left">
				<div class="lang-toggle" role="group" aria-label={t.langAria}>
					<button
						type="button"
						class="lang-option"
						class:active={preferences.lang === 'es'}
						onclick={() => preferences.setLang('es')}
						aria-pressed={preferences.lang === 'es'}
					>
						ES
					</button>
					<button
						type="button"
						class="lang-option"
						class:active={preferences.lang === 'en'}
						onclick={() => preferences.setLang('en')}
						aria-pressed={preferences.lang === 'en'}
					>
						EN
					</button>
				</div>

				<button
					type="button"
					class="theme-btn"
					onclick={() => preferences.toggleTheme()}
					aria-label={t.themeAria}
				>
					<Icon
						icon={preferences.theme === 'dark'
							? 'ant-design:sun-outlined'
							: 'ant-design:moon-outlined'}
						width="18"
						height="18"
					/>
				</button>
			</div>

			<a
				href="/HV_Cristian_Uribe_Posada_Desarrollador.pdf"
				download="HV_Cristian_Uribe_Posada_Desarrollador.pdf"
				class="nav-cv-btn"
				onclick={closeMenu}
			>
				<span aria-hidden="true"><Icon icon="lucide:download" width="18" height="18" /></span>
				<span>{t.cv}</span>
			</a>
		</div>
		</div>
	{/if}
</header>
