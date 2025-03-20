<template>
  <div class="layout">
    <div class="main-content">
      <h1>map的底层结构实现原理简单理解</h1>
      <div>
        <h3>————————————————————————</h3>
        <a>Go 中的 map 实际上是一个哈希表（hash table）。它使用一种特殊结构来处理键值对、冲突和内存的动态管理。</a>
        <HighlightCode language="golang" biaoti="map的底层代码">
          type hmap struct {
          // Note: the format of the hmap is also encoded in cmd/compile/internal/reflectdata/reflect.go.
          // Make sure this stays in sync with the compiler's definition.
          count int // # live cells == size of map. Must be first (used by len() builtin)
          // 当前 map 中存储的键值对数量。
          flags uint8 //标志位，表示一些状态;包含一些状态标记，比如哈希表是否正在被迭代
          B uint8 // log_2 of # of buckets (can hold up to loadFactor * 2^B items)
          // 代表哈希桶的大小（通常是 2 的幂）。哈希桶用于存储链表或其他结构，以处理哈希冲突。
          noverflow uint16 // approximate number of overflow buckets; see incrnoverflow for details
          // 指向溢出桶的指针，用于处理冲突较多的情况。
          hash0 uint32 // hash seed;一个随机的哈希种子，用于减少哈希冲突，提升散列的均匀性

          buckets unsafe.Pointer // array of 2^B Buckets. may be nil if count==0.
          // 指向实际存储数据的桶数组的指针
          oldbuckets unsafe.Pointer // previous bucket array of half the size, non-nil only when growing
          nevacuate uintptr // progress counter for evacuation (buckets less than this have been evacuated)

          extra *mapextra // optional fields
          }

          type bmap struct {
          // tophash generally contains the top byte of the hash value
          // for each key in this bucket. If tophash[0] < minTopHash,
          // tophash[0] is a bucket evacuation state instead.
          tophash [bucketCnt]uint8
          // Followed by bucketCnt keys and then bucketCnt elems.
          // NOTE: packing all the keys together and then all the elems together makes the
          // code a bit more complicated than alternating key/elem/key/elem/... but it allows
          // us to eliminate padding which would be needed for, e.g., map[int64]int8.
          // Followed by an overflow pointer.
          }

        </HighlightCode>
        <h3>————————————————————————</h3>
        <img src="../../assets/code_img/img.png" alt="Google Chrome" width=80% height="320">
        <h3>————————————————————————</h3>
        <img src="../../assets/code_img/img_1.png" alt="Google Chrome" width=80% height="320">
        <HighlightCodeClear language="golang" biaoti="抽象理解">
          1.底层的结构可以理解成数组加链表的样式；
          其中数组的专有名词是哈希桶数组，buckets。数组长度是2^B；
          每个桶bucket连接着一个bmap结构；每个桶中保存了8个kv对，如果8个满了，又来了一个key落在了这个桶里，会使用overflow连接下一个桶(溢出桶)
          2.map的key值通过hash计算，得到二进制的64个比特位:101010010010...110101;
          3.假设现在B值为4，则数组长度为16；hash值的后四位0101表示的桶数组的定位。前八位10101001代表的map值在链表桶的位置；
          4.对比key完整的hash是否匹配，如果匹配则获取对应value；如果都没有找到，就去连接的下一个溢出桶中找；
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <img src="../../assets/code_img/img_2.png" alt="Google Chrome" width=80% height="320">
        <HighlightCodeClear language="golang" biaoti="扩容的两种方式------等量扩容">
          由于map中不断的put和delete key，桶中可能会出现很多断断续续的空位，这些空位会导致连接的bmap溢出桶很长，导致扫描时间边长。
          这种扩容实际上是一种整理，把后置位的数据整理到前面。这种情况下，元素会发生重排，但不会换桶。
        </HighlightCodeClear>
        <img src="../../assets/code_img/img_3.png" alt="Google Chrome" width=80% height="320">
        <HighlightCodeClear language="golang" biaoti="扩容的两种方式------2倍扩容">
          这种2倍扩容是由于当前桶数组确实不够用了，发生这种扩容时，元素会重排，可能会发生桶迁移。B值由2变3，数组长度翻倍；
          1.创建新的桶数组：新的大小通常是原大小的两倍。
          2.重新哈希现有元素：将现有元素根据新的桶大小进行重新哈希并放入新的桶数组中。
          3.切换引用：将 hmap 的 buckets 指针从旧的桶数组更新为新的桶数组。
        </HighlightCodeClear>

        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="发生扩容的条件">
          oadFactor:=count / (2^B) 即 装载因子 = map中元素的个数 / map中当前桶的个数；
          扩容条件1：装载因子 > 6.5 (源码中定义的)
          这个也非常容易理解，正常情况下，如果没有溢出桶，那么一个桶中最多有8个元素，当平均每个桶中的数据超过了6.5个，
          那就意味着当前容量要不足了，发生扩容。

          扩容条件2: 溢出桶的数量过多；
          当 B < 15 时，如果overflow的bucket数量超过 2^B。
          当 B >= 15 时，overflow的bucket数量超过 2^15。
          简单来讲，新加入key的hash值后B位都一样，使得个别桶一直在插入新数据，进而导致它的溢出桶链条越来越长。
          如此一来，当map在操作数据时，扫描速度就会变得很慢。及时的扩容，可以对这些元素进行重排，使元素在桶的位置更平均一些。
        </HighlightCodeClear>
        <a>参考https://juejin.cn/post/7029679896183963678#heading-1</a>

      </div>

    </div>
    <div class="sidebar">
      <Search></Search>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCode.vue';
import HighlightCodeClear from '../../components/home/HighlightCodeClear.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>