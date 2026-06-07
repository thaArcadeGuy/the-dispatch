<script setup lang="ts">
import type { Post } from '@/types/post'

defineProps<{ post: Post; index: number }>()

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function getExcerpt(post: Post): string {
  if (post.excerpt) return post.excerpt
  // strip basic html/markdown and truncate
  const raw = post.content
    .replace(/<[^>]+>/g, '')
    .replace(/#+\s/g, '')
    .replace(/\*\*/g, '')
    .trim()
  return raw.length > 180 ? raw.slice(0, 180) + '…' : raw
}
</script>

<template>
  <article
    class="post-card"
    :class="{ 'post-card--featured': index === 0 }"
    :style="{ '--delay': `${index * 80}ms` }"
  >
    <RouterLink :to="`/posts/${post.slug || post.id}`" class="post-card__link">
      <header class="post-card__header">
        <span class="post-card__label">
          {{ formatDate(post.createdAt) }}
        </span>
        <h2 class="post-card__title">{{ post.title }}</h2>
      </header>
      <p class="post-card__excerpt">{{ getExcerpt(post) }}</p>
      <footer class="post-card__footer">
        <span class="post-card__cta">Read article →</span>
      </footer>
    </RouterLink>
  </article>
</template>

<style scoped>
.post-card {
  border-top: 1px solid var(--rule);
  padding: 2rem 0;
  animation: slide-up 0.5s ease both;
  animation-delay: var(--delay, 0ms);
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.post-card--featured {
  border-top: 3px solid var(--accent);
  padding-top: 2.5rem;
}

.post-card__link {
  display: block;
  text-decoration: none;
}
.post-card__link:hover .post-card__title { color: var(--accent); }
.post-card__link:hover .post-card__cta   { letter-spacing: 0.08em; }

.post-card__header { margin-bottom: 0.75rem; }

.post-card__label {
  display: block;
  font-size: 0.7rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
  margin-bottom: 0.4rem;
}

.post-card__title {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2.5vw, 1.8rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--ink);
  transition: color 0.2s;
}

.post-card--featured .post-card__title {
  font-size: clamp(1.6rem, 3.5vw, 2.5rem);
  font-style: italic;
}

.post-card__excerpt {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.75;
  margin-bottom: 1.25rem;
  max-width: 60ch;
}

.post-card__cta {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent);
  transition: letter-spacing 0.25s ease;
}
</style>
