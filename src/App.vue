<script setup lang="ts">
import { ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'

const router = useRouter()

// Global error state for the error boundary
const routerError = ref<Error | null>(null)

router.onError((err) => {
  routerError.value = err
})

function clearError() {
  routerError.value = null
  router.push('/')
}
</script>

<template>
  <div class="app-shell">
    <!-- Site-wide header -->
    <header class="site-header">
      <div class="site-header__inner">
        <RouterLink to="/" class="masthead">
          <span class="masthead__label">The</span>
          <span class="masthead__title">Dispatch</span>
        </RouterLink>
        <nav class="site-nav">
          <RouterLink to="/" class="site-nav__link">Home</RouterLink>
        </nav>
      </div>
      <div class="header-rule" aria-hidden="true"></div>
    </header>

    <!-- Error boundary: catches chunk-load / router errors -->
    <main class="site-main">
      <div v-if="routerError" class="error-boundary">
        <p class="error-boundary__code">Error</p>
        <h2 class="error-boundary__title">Something went wrong</h2>
        <p class="error-boundary__msg">{{ routerError.message }}</p>
        <button class="btn-primary" @click="clearError">← Back to Home</button>
      </div>

      <!-- Suspense wraps all lazy-loaded route views -->
      <Suspense v-else>
        <template #default>
          <RouterView v-slot="{ Component, route }">
            <Transition name="fade" mode="out-in">
              <component :is="Component" :key="route.path" />
            </Transition>
          </RouterView>
        </template>

        <template #fallback>
          <div class="suspense-loader">
            <div class="suspense-loader__spinner" aria-label="Loading page…"></div>
            <p class="suspense-loader__text">Loading…</p>
          </div>
        </template>
      </Suspense>
    </main>

    <footer class="site-footer">
      <p>© {{ new Date().getFullYear() }} The Dispatch · conceptMedia</p>
    </footer>
  </div>
</template>

<style scoped>
/* ─── App Shell ────────────────────────────────────────────────── */
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

/* ─── Header ───────────────────────────────────────────────────── */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--paper);
  border-bottom: 1px solid var(--rule);
}

.site-header__inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 1.25rem var(--col);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 2rem;
}

.masthead {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  text-decoration: none;
}

.masthead__label {
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--muted);
  padding-top: 0.2rem;
}

.masthead__title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 900;
  font-style: italic;
  color: var(--ink);
  letter-spacing: -0.02em;
}

.header-rule {
  height: 2px;
  background: linear-gradient(90deg, var(--accent) 0%, var(--gold) 50%, transparent 100%);
}

.site-nav__link {
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
  transition: color 0.2s;
}
.site-nav__link:hover,
.site-nav__link.router-link-active {
  color: var(--accent);
}

/* ─── Main ─────────────────────────────────────────────────────── */
.site-main { flex: 1; }

/* ─── Suspense Loader ──────────────────────────────────────────── */
.suspense-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 40vh;
}

.suspense-loader__spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid var(--rule);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.suspense-loader__text {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
}

/* ─── Error Boundary ───────────────────────────────────────────── */
.error-boundary {
  max-width: 36rem;
  margin: 8vh auto;
  padding: 0 var(--col);
  text-align: center;
}

.error-boundary__code {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.error-boundary__title {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  margin-bottom: 1rem;
}

.error-boundary__msg {
  color: var(--muted);
  margin-bottom: 2rem;
}

.btn-primary {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-primary:hover { background: var(--accent); }

/* ─── Footer ───────────────────────────────────────────────────── */
.site-footer {
  border-top: 1px solid var(--rule);
  padding: 2rem var(--col);
  text-align: center;
  font-size: 0.75rem;
  color: var(--muted);
  letter-spacing: 0.05em;
}
</style>
