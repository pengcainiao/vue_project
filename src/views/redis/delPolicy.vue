<template>
  <div class="layout">
    <div class="main-content">
      <h1>Redis 过期键的删除策略</h1>
      <h2>常见的过期键的删除策略</h2>
      <p style="line-height: 2">
        1.惰性删除<br>
        2.定期删除<br>
        3.定时删除<br></p>
      <h3>惰性删除 (Lazy Deletion)</h3>
      <p style="line-height: 2">
        1.描述：当客户端尝试访问一个键时，Redis会检查该键是否已经过期。如果过期，则该键被删除；如果未过期，则直接返回对应的值。<br>
        2.优点：简单有效，只在访问时进行检查，避免了不必要的删除操作。惰性删除策略对 CPU 时间最友好。<br>
        3.缺点：如果有很多过期的键但不被访问，它们将占用内存，导致内存没有得到及时释放。惰性删除策略对内存不友好。<br></p>
      <h3> 定期删除（Periodic Deletion）
      </h3>
      <p style="line-height: 2">
        1.描述：Redis 通过一个定时任务定期（每隔 100 毫秒）随机抽取一定数量的键进行过期检查。在这些键中，如果发现符合过期条件的键，则将其删除。
        <br>2.优点：这样可以防止过期键无限制地占用内存。<br>
        3.缺点：由于是随机抽取，有可能并没有完全删除所有过期键，尤其是在高负载的时候，可能会有一定的延迟。<br></p>
      <h3> 定时删除（Timed Deletion）</h3>
      <p style="line-height: 2">
        1.描述：在设置键的过期时间的同时，创建一个定时器timer).让定时器在键的过期时间来临时，立即执行对键的删除操作。<br>
        2.优点：可以保证过期 key 会被尽快删除，也就是内存可以被尽快地释放。因此，定时删除对内存是最友好的。。<br>
        3.缺点：在过期 key 比较多的情况下，删除过期 key 可能会占用相当一部分 CPU 时间，在内
        存不紧张但 CPU 时间紧张的情况下，将 CPU 时间用于删除和当前任务无关的过期键上，无疑会对服务器的响
        应时间和吞吐量造成影响。所以，定时删除策略对 CPU 不友好。<br></p>
      <h2>redis的选择:</h2>
      <p style="line-height: 2"><b>「惰性删除+定期删除」这两种策略配和使用</b><br>
        <h3>惰性删除逻辑：</h3>
        <p style="line-height: 2">  Redis 在访问或者修改 key 之前，都会调用 expireIfNeeded 函数对其进行检查，检查 key 是否过期：<br>
        1.如果过期，则删除该 key，至于选择异步删除，还是选择同步删除，根据 lazyfree_lazy_expire 参数配置决定（Redis 4.0版本开始提供参数），然后返回 null 客户端；<br>
        2.如果没有过期，不做任何处理，然后返回正常的键值对给客户端；
        <br></p>
        <h3>定期删除逻辑：</h3>
        <p style="line-height: 2">1.在 Redis 中，默认每秒进行 10 次过期检查一次数据库，此配置可通过 Redis 的配置文件 redis.conf 进行配置，配置键为 hz 它的默认值是 hz 10。<br>
        2.定期删除的实现在 expire.c 文件下的 activeExpireCycle 函数中，其中随机抽查的数量由 ACTIVE_EXPIRE_CYCLE_LOOKUPS_PER_LOOP 定义的，它是写死在代码中的，数值是 20。<br>

        也就是说，数据库每轮抽查时，会随机选择 20 个 key 判断是否过期。<br> <br> <br>

        接下来，详细说说 Redis 的定期删除的流程：<br>

        1.从过期字典中随机抽取 20 个 key；<br>
        2.检查这 20 个 key 是否过期，并删除已过期的 key；<br>
        3.如果本轮检查的已过期 key 的数量，超过 5 个（20/4），也就是「已过期 key 的数量」占比「随机抽取 key 的数量」大于 25%，则继续重复步骤 1；如果已过期的 key 比例小于 25%，则停止继续删除过期 key，然后等待下一轮再检查。
        可以看到，定期删除是一个循环的流程。<br>

        4.那 Redis 为了保证定期删除不会出现循环过度，导致线程卡死现象，为此增加了定期删除循环流程的时间上限，默认不会超过 25ms。
      </p> </p>
      <HighlightCode language="golang" biaoti="惰性删除代码">
        int expireIfNeeded(redisDb *db, robj *key) {
        // 判断 key 是否过期
        if (!keyIsExpired(db,key)) return 0;
        ....
        /* 删除过期键 */
        ....
        // 如果 server.lazyfree_lazy_expire 为 1 表示异步删除，反之同步删除；
        return server.lazyfree_lazy_expire ? dbAsyncDelete(db,key) :
        dbSyncDelete(db,key);
        }
      </HighlightCode>
      <a href="https://www.xiaolincoding.com/redis/module/strategy.html">参考https://www.xiaolincoding.com/redis/module/strategy.html</a>

    </div>
    <div class="sidebar">
      <SearchRedis></SearchRedis>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchRedis from '../../components/home/SearchRedis.vue';
import HighlightCode from "../../components/home/HighlightCodeLong.vue";

// 示例代码字符串
</script>