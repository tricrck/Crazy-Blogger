<template>
  <article v-if="post" class="post-container">
    <header>
      <h1>{{ post.title }}</h1>
      <div class="meta">
        <time>{{ formatDate(post.date) }}</time>
        <span>By {{ post.author }}</span>
      </div>
      <div class="tags" v-if="post.tags && post.tags.length">
        <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </header>
    
    <ContentRenderer :value="post" class="content" />
    
    <!-- Comments Section -->
    <section class="comments-section">
      <h2>Comments</h2>
      <div id="giscus-comments"></div>
    </section>
  </article>
</template>

<script setup>
const route = useRoute()

const slug = Array.isArray(route.params.slug) 
  ? route.params.slug.join('/') 
  : route.params.slug


const { data: post } = await useAsyncData(`post-${slug}`, async () => {
  const allPosts = await queryCollection('blog').all()
  
  const foundPost = allPosts.find(p => 
    p.path.includes(slug) || 
    p.id.includes(slug) ||
    p.stem.includes(slug)
  )
  return foundPost || null
})


// If post not found, show 404
if (!post.value) {
  throw createError({ 
    statusCode: 404, 
    message: 'Post not found',
    fatal: true 
  })
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// SEO
useHead({
  title: post.value.title,
  meta: [
    { name: 'description', content: post.value.description },
    { property: 'og:title', content: post.value.title },
    { property: 'og:description', content: post.value.description },
    { property: 'og:type', content: 'article' },
    { property: 'article:published_time', content: post.value.date }
  ]
})

// Load Giscus for comments
onMounted(() => {
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.setAttribute('data-repo', 'YOUR_USERNAME/YOUR_REPO')
  script.setAttribute('data-repo-id', 'YOUR_REPO_ID')
  script.setAttribute('data-category', 'Comments')
  script.setAttribute('data-category-id', 'YOUR_CATEGORY_ID')
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-theme', 'light')
  script.setAttribute('crossorigin', 'anonymous')
  script.async = true
  
  const commentsContainer = document.getElementById('giscus-comments')
  if (commentsContainer) {
    commentsContainer.appendChild(script)
  }
})
</script>

<style scoped>
.post-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

header {
  margin-bottom: 3rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.meta {
  display: flex;
  gap: 1rem;
  color: #666;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: #f0f0f0;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
  color: #333;
}

.content {
  line-height: 1.8;
  font-size: 1.1rem;
}

.content :deep(h2) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.8rem;
}

.content :deep(h3) {
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  font-size: 1.4rem;
}

.content :deep(p) {
  margin-bottom: 1rem;
}

.content :deep(ul), .content :deep(ol) {
  margin-bottom: 1rem;
  padding-left: 2rem;
}

.content :deep(li) {
  margin-bottom: 0.5rem;
}

.content :deep(code) {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9em;
}

.content :deep(pre) {
  background: #1e1e1e;
  padding: 1rem;
  border-radius: 8px;
  overflow-x: auto;
  margin-bottom: 1rem;
}

.content :deep(pre code) {
  background: transparent;
  padding: 0;
}

.comments-section {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 2px solid #e0e0e0;
}

.comments-section h2 {
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .post-container {
    padding: 1rem;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .content {
    font-size: 1rem;
  }
}
</style>