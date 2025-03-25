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
        { title: 'defer的作用和特点', route: '/views/code_view/defer.vue' },
        { title: 'map的底层结构实现原理简单理解', route: '/views/code_view/mapDetail.vue' },
        { title: 'go在运行的过程中，如何判断变量类型', route: '/views/code_view/variateType.vue' },
        { title: 'Go语言中,方法(method)和函数(function)的差异', route: '/views/code_view/methodAndFunction.vue' },
        { title: 'context.WithCancel 和 context.WithTimeout的使用技巧', route: '/views/code_view/contextGo.vue' },
        { title: 'Mutex（互斥锁）和 RWMutex（读写锁）的简单应用', route: '/views/code_view/syncMutex.vue' },
        { title: '切片扩容实现的原理', route: '/views/code_view/sliceAppend.vue' },
        { title: 'channel的底层结构实现原理简单理解', route: '/views/code_view/channelDetail.vue' },
        { title: 'mutex的底层结构实现原理简单理解', route: '/views/code_view/mutexDetail.vue' },
        { title: 'GMP调度模型抽象理解', route: '/views/code_view/GMPDetail.vue' },
        { title: '条件语句select和switch的差异', route: '/views/code_view/selectSwitch.vue' },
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
