<script setup lang="ts">
import { onMounted } from 'vue'
import { usePosts } from '@/composables/usePosts'
import PostCard from '@/components/PostCard.vue'

const { posts, loading, error, fetchPosts } = usePosts()

onMounted(() => fetchPosts())
</script>

<template>
  <div class="home">
    <!-- Hero masthead -->
    <section class="home__hero">
      <div class="home__hero-inner">
        <p class="home__hero-eyebrow">Est. 2026 · Longform Writing</p>
        <h1 class="home__hero-headline">
          Ideas worth<br /><em>sitting with.</em>
        </h1>
        <p class="home__hero-sub">
          Thoughtful essays, dispatches, and long-reads curated for curious minds.
        </p>
      </div>
      <div class="home__divider" aria-hidden="true">
        <span>✦</span>
      </div>
    </section>

    <!-- Posts list -->
    <section class="home__posts">
      <div class="home__posts-inner">
        <!-- Loading skeleton -->
        <div v-if="loading" class="skeletons">
          <div v-for="n in 5" :key="n" class="skeleton">
            <div class="skeleton__label"></div>
            <div class="skeleton__title"></div>
            <div class="skeleton__excerpt"></div>
          </div>
        </div>

        <!-- Error state -->
        <div v-else-if="error" class="error-state">
          <span class="error-state__icon">⚠</span>
          <p class="error-state__msg">{{ error }}</p>
          <button class="retry-btn" @click="fetchPosts">Try again</button>
        </div>

        <!-- Empty state -->
        <div v-else-if="posts.length === 0" class="empty-state">
          <p>No posts found.</p>
        </div>

        <!-- Post cards -->
        <TransitionGroup v-else name="fade" tag="div" class="posts-list">
          <PostCard
            v-for="(post, i) in posts"
            :key="post.id"
            :post="post"
            :index="i"
          />
        </TransitionGroup>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ─── Hero ─────────────────────────────────────────────────────── */
.home__hero {
  background: var(--cream);
  border-bottom: 1px solid var(--rule);
}

.home__hero-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 5rem var(--col) 4rem;
}

.home__hero-eyebrow {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--muted);
  margin-bottom: 1.25rem;
}

.home__hero-headline {
  font-family: var(--font-display);
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin-bottom: 1.5rem;
}

.home__hero-headline em {
  font-style: italic;
  color: var(--accent);
}

.home__hero-sub {
  font-size: 1rem;
  color: var(--muted);
  max-width: 44ch;
  line-height: 1.65;
}

.home__divider {
  text-align: center;
  padding: 1.25rem 0;
  color: var(--gold);
  font-size: 0.85rem;
  letter-spacing: 0.5em;
  border-top: 1px solid var(--rule);
}

/* ─── Posts ────────────────────────────────────────────────────── */
.home__posts { padding: 2rem 0 5rem; }

.home__posts-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 var(--col);
}

.posts-list { display: block; }

/* ─── Skeleton loaders ─────────────────────────────────────────── */
.skeletons { padding-top: 1rem; }

.skeleton {
  border-top: 1px solid var(--rule);
  padding: 2rem 0;
  animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.45; }
}

.skeleton__label {
  width: 8rem; height: 0.65rem;
  background: var(--rule);
  border-radius: 2px;
  margin-bottom: 0.75rem;
}

.skeleton__title {
  width: min(28rem, 70%); height: 1.6rem;
  background: var(--rule);
  border-radius: 2px;
  margin-bottom: 0.75rem;
}

.skeleton__excerpt {
  width: min(44rem, 90%); height: 3.5rem;
  background: var(--cream);
  border-radius: 2px;
}

/* ─── Error / Empty ────────────────────────────────────────────── */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 5rem 0;
  text-align: center;
}

.error-state__icon { font-size: 2rem; color: var(--accent); }
.error-state__msg  { color: var(--muted); }

.retry-btn {
  padding: 0.5rem 1.5rem;
  border: 1px solid var(--ink);
  background: transparent;
  font-family: var(--font-body);
  font-size: 0.8rem;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.retry-btn:hover {
  background: var(--ink);
  color: var(--paper);
}

.empty-state {
  padding: 5rem 0;
  text-align: center;
  color: var(--muted);
}
</style>
