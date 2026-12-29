import ThemeToggle from './components/theme-toggle.vue';

const THEME_KEY = 'vue-virtual-sortable-theme';

let toggleMounted = false;

function readInitialTheme() {
  if (typeof window === 'undefined') return 'light';

  try {
    const storedTheme = localStorage.getItem(THEME_KEY);
    if (storedTheme === 'dark' || storedTheme === 'light') return storedTheme;
  } catch (e) {}

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default ({ Vue, options, router, siteData }) => {
  if (typeof window !== 'undefined') {
    const applyTheme = (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    };

    applyTheme(readInitialTheme());

    Vue.prototype.$toggleDocsTheme = () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);

      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}

      return next === 'dark';
    };
  }

  Vue.mixin({
    mounted() {
      import('../../src/index').then(function (m) {
        Vue.component(m.default);
      });

      if (toggleMounted || typeof document === 'undefined') return;

      const links = document.querySelector('.navbar .links');
      if (!links) return;

      toggleMounted = true;
      const Toggle = Vue.extend(ThemeToggle);
      links.insertBefore(new Toggle().$mount().$el, links.firstChild);
    },
  });
};
