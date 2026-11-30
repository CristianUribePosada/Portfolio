export type Language = 'es' | 'en';
export type Theme = 'dark' | 'light';

const LANG_KEY = 'portfolio_lang';
const THEME_KEY = 'portfolio_theme';

class PreferencesStore {
	lang = $state<Language>('es');
	theme = $state<Theme>('dark');
	private initialized = false;

	init() {
		if (this.initialized || typeof window === 'undefined') return;
		this.initialized = true;

		const savedLang = localStorage.getItem(LANG_KEY);
		if (savedLang === 'es' || savedLang === 'en') {
			this.lang = savedLang;
		}

		const savedTheme = localStorage.getItem(THEME_KEY);
		if (savedTheme === 'dark' || savedTheme === 'light') {
			this.theme = savedTheme;
		}

		this.applyTheme();
		this.applyLang();
	}

	setLang(lang: Language) {
		this.lang = lang;
		if (typeof window !== 'undefined') {
			localStorage.setItem(LANG_KEY, lang);
			this.applyLang();
		}
	}

	toggleLang() {
		this.setLang(this.lang === 'es' ? 'en' : 'es');
	}

	setTheme(theme: Theme) {
		this.theme = theme;
		if (typeof window !== 'undefined') {
			localStorage.setItem(THEME_KEY, theme);
			this.applyTheme();
		}
	}

	toggleTheme() {
		this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
	}

	private applyTheme() {
		document.documentElement.setAttribute('data-theme', this.theme);
	}

	private applyLang() {
		document.documentElement.setAttribute('lang', this.lang);
	}
}

export const preferences = new PreferencesStore();
