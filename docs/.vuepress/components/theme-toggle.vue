<template>
  <button class="docs-theme-toggle" type="button" @click="toggle"></button>
</template>

<script>
export default {
  name: 'DocsThemeToggle',
  data() {
    return {
      isDark: false,
    };
  },
  mounted() {
    this.isDark = document.documentElement.classList.contains('dark');
  },
  methods: {
    toggle() {
      this.isDark = this.$toggleDocsTheme();
    },
  },
};
</script>

<style>
.docs-theme-toggle {
  --toggle-moon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'/%3E%3C/svg%3E");
  --toggle-sun: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3Cpath d='M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42'/%3E%3C/svg%3E");

  display: inline-block;
  flex: 0 0 auto;
  align-self: center;
  width: 1.25rem;
  height: 1.25rem;
  margin: 0 1rem 0 0;
  padding: 0;
  border: 0;
  background-color: var(--docs-text-muted);
  -webkit-mask: var(--toggle-moon) center / contain no-repeat;
  mask: var(--toggle-moon) center / contain no-repeat;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.docs-theme-toggle:hover,
.docs-theme-toggle:focus-visible {
  background-color: var(--docs-accent);
}

html.dark .docs-theme-toggle {
  -webkit-mask-image: var(--toggle-sun);
  mask-image: var(--toggle-sun);
}
</style>
