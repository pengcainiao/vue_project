<template>
  <div class="layout">
    <div class="main-content">
      <h1>Redis 内存淘汰策略</h1>
      <p>当 Redis 的运行内存已经超过 Redis 设置的最大内存之后，则会使用内存淘汰策略删除符合条件的 key，以此来保障 Redis
        高效的运行。</p>
      <h2>八种淘汰策略</h2>
      <p style="line-height: 2">
        <b>1、不进行数据淘汰的策略</b><br>
        noeviction（Redis3.0之后，默认的内存淘汰策略） ：它表示当运行内存超过最大设置内存时，不淘汰任何数据，这时如果有新的数据写入，则会触发
        OOM，但是如果没用数据写入的话，只是单纯的查询或者删除操作的话，还是可以正常工作。
        <br>
        <b>2、进行数据淘汰的策略</b>
        <br>
        针对「进行数据淘汰」这一类策略，又可以细分为「在设置了过期时间的数据中进行淘汰」和「在所有数据范围内进行淘汰」这两类策略。
        <br>
        在设置了过期时间的数据中进行淘汰：
        <br>
        volatile-random：随机淘汰设置了过期时间的任意键值；<br>
        volatile-ttl：优先淘汰更早过期的键值。<br>
        volatile-lru（Redis3.0 之前，默认的内存淘汰策略）：淘汰所有设置了过期时间的键值中，最久未使用的键值；<br>
        volatile-lfu（Redis 4.0 后新增的内存淘汰策略）：淘汰所有设置了过期时间的键值中，最少使用的键值；<br>
        在所有数据范围内进行淘汰：<br>

        allkeys-random：随机淘汰任意键值;<br>
        allkeys-lru：淘汰整个键值中最久未使用的键值；<br>
        allkeys-lfu（Redis 4.0 后新增的内存淘汰策略）：淘汰整个键值中最少使用的键值。<br>
        <img src="../../assets/code_img/img_12.png" alt="Google Chrome" width=100% height="320"><br>
        <h3>如何查看当前 Redis 使用的内存淘汰策略？</h3><br>

        可以使用 config get maxmemory-policy 命令，来查看当前 Redis 的内存淘汰策略，命令如下：<br>

        127.0.0.1:6379> config get maxmemory-policy
      </p>
      <a href="https://www.xiaolincoding.com/redis/module/strategy.html">参考https://www.xiaolincoding.com/redis/module/strategy.html</a>

    </div>
    <div class="sidebar">
      <SearchRedis></SearchRedis>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchRedis from '../../components/home/SearchRedis.vue';

// 示例代码字符串
</script>