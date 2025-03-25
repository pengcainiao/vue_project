<template>
  <div class="search-container">
    <input
        type="text"
        v-model="searchQuery"
        placeholder="Search topics..."
        class="search-input"
    />
    <ul v-if="filteredTopics.length" class="topics-list">
      <li v-for="topic in filteredTopics" :key="topic.route" class="topic-item">
        <router-link :to="topic.route">{{topic.title }}</router-link>
      </li>
    </ul>
    <p v-else class="no-results">没有找到相关内容。。。</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      topics: [
        { title: '腾讯云邮箱发送模板', route: '/views/golang_code/tencentcloudEmail.vue' },
        { title: 'QQ邮箱发送模板', route: '/views/golang_code/qqEmail.vue' },
        { title: '邮箱格式校验', route: '/views/golang_code/verifyEmailFormat.vue' },
        { title: 'errors.New及eError()的用法示例', route: '/views/golang_code/errorsNew.vue' },
        { title: 'defer在for循环里变量的表现', route: '/views/golang_code/deferFor.vue' },
        // 更多主题...
      ]
    };
  },
  computed: {
    filteredTopics() {
      return this.topics.filter(topic =>
          topic.title.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  }
};
</script>

<style>
.search-container {
  position:fixed;
  max-width: 250px;
  padding:40px 20px 20px;
  border-radius: 8px;
  box-shadow: 0 5px 10px rgba(0, 0, 0.3, 0.3);
  background-color: #f9f9f9;
}

.search-input {
  width: 100%;
  padding:10px 2px;
  margin-bottom: 15px;
  border-radius: 4px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.search-input:focus {
  outline: none;
  border-color: #007BFF;
}

.topics-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.topic-item {
  margin: 10px 0;
}

.topic-item a {
  text-decoration: none;
  color: #282828;
  font-weight: 500;
}

.topic-item a:hover {
  text-decoration: underline;
  color: #007BFF;
}

.no-results {
  color: #777;
  font-style: italic;
}
</style>
