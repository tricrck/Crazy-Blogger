<template>
  <div class="blog-container">
    <h1>Blog Posts</h1>
    
    <div v-if="!posts || posts.length === 0" class="debug-info">
      <p>No posts found. Please check:</p>
      <ul>
        <li>Content files are in <code>content/blog/</code> directory</li>
        <li>Files have proper frontmatter</li>
        <li>Files use <code>.md</code> extension</li>
      </ul>
      <pre>Posts data: {{ posts }}</pre>
    </div>
    
    <div v-else class="posts-grid">
      <article v-for="post in posts" :key="post.path" class="post-card">
        <NuxtLink :to="post.path">
          <img v-if="post.image" :src="post.image" :alt="post.title" />
          <div v-else class="image-placeholder">No Image</div>
          <h2>{{ post.title }}</h2>
          <p>{{ post.description }}</p>
          <div class="post-meta">
            <time>{{ formatDate(post.date) }}</time>
            <span>By {{ post.author }}</span>
          </div>
          <div v-if="post.tags" class="tags">
            <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </NuxtLink>
      </article>
    </div>
  </div>
</template>

<script setup>
// Use queryCollection for Nuxt Content v3 with collections
const { data: posts } = await useAsyncData('blog-posts', () => 
  queryCollection('blog').all()
)


const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// SEO
useHead({
  title: 'Blog - Crazy Blogger',
  meta: [
    { name: 'description', content: 'Read amazing blog posts about Champions League and more' }
  ]
})
</script>

<style scoped>
.blog-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.debug-info {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 8px;
  margin: 2rem 0;
  border-left: 4px solid #ff6b6b;
}

.debug-info pre {
  overflow-x: auto;
  background: white;
  padding: 1rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.post-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
  background: white;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.post-card img,
.image-placeholder {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.image-placeholder {
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.post-card h2 {
  font-size: 1.5rem;
  margin: 1rem;
  color: #333;
}

.post-card p {
  margin: 0 1rem 1rem;
  color: #666;
  line-height: 1.4;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  margin: 0 1rem 1rem;
  font-size: 0.9rem;
  color: #999;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin: 0 1rem 1rem;
}

.tag {
  background: #e9ecef;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.8rem;
  color: #495057;
}
</style>