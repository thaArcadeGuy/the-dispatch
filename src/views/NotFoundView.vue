<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="not-found__inner">
      <div class="not-found__number" aria-hidden="true">404</div>
      <h1 class="not-found__title">Page not found</h1>
      <p class="not-found__desc">
        The page you're looking for has moved, been removed,<br />
        or perhaps never existed.
      </p>
      <div class="not-found__actions">
        <button class="btn-outline" @click="router.back()">← Go back</button>
        <RouterLink to="/" class="btn-filled">Home</RouterLink>
      </div>
      <p class="not-found__sub">✦</p>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 4rem var(--col);
  text-align: center;
}

.not-found__inner {
  max-width: 36rem;
  animation: slide-up 0.5s ease both;
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.not-found__number {
  font-family: var(--font-display);
  font-size: clamp(6rem, 20vw, 12rem);
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  color: var(--cream);
  -webkit-text-stroke: 2px var(--rule);
  letter-spacing: -0.05em;
  margin-bottom: 1rem;
  user-select: none;
}

.not-found__title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--ink);
}

.not-found__desc {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.75;
  margin-bottom: 2.5rem;
}

.not-found__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.btn-outline {
  padding: 0.7rem 1.75rem;
  border: 1px solid var(--ink);
  background: transparent;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  color: var(--ink);
}
.btn-outline:hover {
  background: var(--ink);
  color: var(--paper);
}

.btn-filled {
  display: inline-block;
  padding: 0.7rem 1.75rem;
  background: var(--accent);
  color: var(--paper);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background 0.2s;
}
.btn-filled:hover { background: var(--ink); }

.not-found__sub {
  color: var(--gold);
  font-size: 1rem;
  letter-spacing: 0.5em;
}
</style>
