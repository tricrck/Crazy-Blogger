<template>
  <div class="home-container">
    <section class="hero">
      <h1>Welcome to Crazy Blogger</h1>
      <p>Your source for amazing content and insights</p>
      <NuxtLink to="/blog" class="cta-button">
        Read Blog Posts →
      </NuxtLink>
    </section>

    <section class="recent-posts">
      <h2>Recent Posts</h2>
      <div class="posts-grid">
        <article v-for="post in recentPosts" :key="post._path" class="post-card">
          <NuxtLink :to="post._path">
            <img v-if="post.image" :src="post.image" :alt="post.title" />
            <h3>{{ post.title }}</h3>
            <p>{{ post.description }}</p>
            <time>{{ formatDate(post.date) }}</time>
          </NuxtLink>
        </article>
      </div>
      <NuxtLink to="/blog" class="view-all">
        View All Posts →
      </NuxtLink>
    </section>
  </div>
</template>

<script setup>
// Get the 3 most recent posts
const { data: recentPosts } = await useAsyncData('recent-posts', () => 
  queryContent('blog')
    .sort({ date: -1 })
    .limit(3)
    .find()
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
  title: 'Home',
  meta: [
    { name: 'description', content: 'Welcome to Crazy Blogger - Your source for amazing content' }
  ]
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 4rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.cta-button {
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.recent-posts {
  margin-top: 4rem;
}

.recent-posts h2 {
  font-size: 2rem;
  margin-bottom: 2rem;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.post-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.post-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.post-card h3 {
  font-size: 1.5rem;
  margin: 1rem;
}

.post-card p {
  margin: 0 1rem 1rem;
  color: #666;
}

.post-card time {
  display: block;
  margin: 0 1rem 1rem;
  color: #999;
  font-size: 0.9rem;
}

.view-all {
  display: inline-block;
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border: 2px solid #667eea;
  border-radius: 8px;
  transition: all 0.2s;
}

.view-all:hover {
  background: #667eea;
  color: white;
}
</style>