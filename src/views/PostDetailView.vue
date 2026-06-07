<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePost } from '@/composables/usePosts'

const route  = useRoute()
const router = useRouter()

const { post, loading, error, fetchPost } = usePost()

const slug = computed(() => route.params.slug as string)

onMounted(() => fetchPost(slug.value))
watch(slug, (val) => fetchPost(val))

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// crude Markdown-ish → HTML (no dep needed for this exercise)
function renderContent(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/^#{3} (.+)$/gm, '<h3>$1</h3>')
    .replace(/^#{2} (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/^(?!<[h])(.+)/, '<p>$1')
    + '</p>'
}
</script>

<template>
  <div class="detail">
    <!-- Back navigation bar -->
    <div class="detail__back-bar">
      <div class="detail__back-inner">
        <button class="back-btn" @click="router.back()">
          ← Previous page
        </button>
        <RouterLink to="/" class="home-btn">All posts</RouterLink>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="detail__loading">
      <div class="detail__skeleton-title"></div>
      <div class="detail__skeleton-meta"></div>
      <div class="detail__skeleton-body"></div>
    </div>

    <!-- Error (incl. 404) -->
    <div v-else-if="error" class="detail__error">
      <p class="detail__error-code">
        {{ error.includes('not found') ? '404' : 'Error' }}
      </p>
      <h1 class="detail__error-title">
        {{ error.includes('not found') ? 'Post not found' : 'Something went wrong' }}
      </h1>
      <p class="detail__error-msg">{{ error }}</p>
      <RouterLink to="/" class="btn-primary">← Back to Home</RouterLink>
    </div>

    <!-- Article -->
    <article v-else-if="post" class="detail__article">
      <header class="detail__header">
        <div class="detail__header-inner">
          <time class="detail__date" :datetime="post.createdAt">
            {{ formatDate(post.createdAt) }}
          </time>
          <h1 class="detail__title">{{ post.title }}</h1>
          <div class="detail__rule" aria-hidden="true"></div>
        </div>
      </header>

      <div class="detail__body">
        <div class="detail__body-inner">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="prose" v-html="renderContent(post.content)"></div>
        </div>
      </div>

      <footer class="detail__footer">
        <div class="detail__footer-inner">
          <RouterLink to="/" class="btn-primary">← Back to all posts</RouterLink>
        </div>
      </footer>
    </article>
  </div>
</template>

<style scoped>
/* ─── Back bar ─────────────────────────────────────────────────── */
.detail__back-bar {
  border-bottom: 1px solid var(--rule);
  background: var(--cream);
}

.detail__back-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0.75rem var(--col);
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.back-btn, .home-btn {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-body);
  transition: color 0.2s;
  padding: 0;
}
.back-btn:hover, .home-btn:hover { color: var(--accent); }

/* ─── Header ───────────────────────────────────────────────────── */
.detail__header { background: var(--cream); padding: 5rem 0 3rem; }

.detail__header-inner {
  max-width: 48rem;
  margin: 0 auto;
  padding: 0 var(--col);
}

.detail__date {
  display: block;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--muted);
  margin-bottom: 1rem;
}

.detail__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.75rem);
  font-weight: 900;
  font-style: italic;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--ink);
  margin-bottom: 2rem;
}

.detail__rule {
  height: 3px;
  background: linear-gradient(90deg, var(--accent) 0%, var(--gold) 60%, transparent 100%);
  border: none;
}

/* ─── Body ─────────────────────────────────────────────────────── */
.detail__body { padding: 3.5rem 0; }

.detail__body-inner {
  max-width: 48rem;
  margin: 0 auto;
  padding: 0 var(--col);
}

/* Prose styles (applied to v-html content) */
:deep(.prose) {
  font-size: 1.05rem;
  line-height: 1.85;
  color: var(--ink);
}

:deep(.prose p)  { margin-bottom: 1.5rem; }
:deep(.prose h1),
:deep(.prose h2) { font-family: var(--font-display); margin: 2.5rem 0 1rem; }
:deep(.prose h3) { margin: 2rem 0 0.75rem; }
:deep(.prose strong) { font-weight: 600; }

/* ─── Footer ───────────────────────────────────────────────────── */
.detail__footer {
  border-top: 1px solid var(--rule);
  padding: 2.5rem 0 5rem;
}

.detail__footer-inner {
  max-width: 48rem;
  margin: 0 auto;
  padding: 0 var(--col);
}

.btn-primary {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-primary:hover { background: var(--accent); }

/* ─── Skeleton ─────────────────────────────────────────────────── */
.detail__loading {
  max-width: 48rem;
  margin: 5rem auto;
  padding: 0 var(--col);
  animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}

.detail__skeleton-title {
  height: 3.5rem;
  background: var(--rule);
  border-radius: 2px;
  margin-bottom: 1rem;
  width: 80%;
}

.detail__skeleton-meta {
  height: 0.7rem;
  background: var(--cream);
  border-radius: 2px;
  margin-bottom: 2rem;
  width: 14rem;
}

.detail__skeleton-body {
  height: 20rem;
  background: var(--cream);
  border-radius: 2px;
}

/* ─── Error ────────────────────────────────────────────────────── */
.detail__error {
  max-width: 36rem;
  margin: 10vh auto;
  padding: 0 var(--col);
  text-align: center;
}

.detail__error-code {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.detail__error-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
}

.detail__error-msg {
  color: var(--muted);
  margin-bottom: 2rem;
}
</style>
