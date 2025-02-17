<template>
  <div>
    <input type="text" v-model="searchQuery" placeholder="Search topics..." />
    <ul v-if="filteredTopics.length">
      <li v-for="topic in filteredTopics" :key="topic.route">
        <a :href="topic.route">{{ topic.title }}</a>
      </li>
    </ul>
    <p v-else>没有找到相关内容。。。</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      topics: [
        { title: 'defer', route: '../views/code_view/defer.vue' },
        { title: 'Advanced JavaScript', route: '/topics/advanced-javascript' },
        { title: 'Web Development Tips', route: '/topics/web-development-tips' },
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
