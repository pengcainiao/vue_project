<template>
  <div class="leftColumn">
    <div class="card1">
      <p></p>
    </div>
  </div>

  <div class="rightSide">
    <div class="rightColumn top">
      <p>Right Column Top</p>
    </div>

    <div class="rightColumn bottom">
      <div class="card2">
        <p></p>
      </div>
      <div class="card2">
        <p></p>
      </div>
      <div class="card2">
        <p></p>
      </div>
      <div class="card2">
        <p></p>
      </div>
      <div class="card2">
        <p></p>
      </div>
      <div class="card2">
        <p></p>
      </div>
      <div class="card3">
        <p></p>
      </div>
    </div>
  </div>
  <div class="clockClass" style="text-align: center;">
    <CrayonClock/>
  </div>
</template>

<style scoped>
.leftColumn {
  position: fixed;
  left: 0;
  width: 50%;
  height: 90%;
  top: 8%;
}

.clockClass {
  position: fixed;
  left: 42%;
  top: 85%
}

.card1 {
  position: absolute;
  width: 70%;
  color: #ffffff;
  background-color: rgba(61, 57, 71, 0.7);
  padding: 20px;
  height: 25%;
  top: 50%;
  left: 8%;
  border-radius: 20px;
}

.card1:hover {
  background-color: rgba(61, 57, 71, 0.9); /* 改变背景颜色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3); /* 添加盒阴影 */
  transform: translateY(-5px); /* 向上移动 */
}

.rightSide {
  position: fixed;
  right: 4%;
  width: 42%;
  height: 90%;
  top: 8%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.rightColumn {
  display: flex;
  flex-wrap: wrap;
  gap: 2%;
  /*//background-color: rgba(42, 151, 210, 0.7); padding-left: 10px; !* 左内边距 *!
  //padding-right: 8%; !* 右内边距 *!
    //padding-bottom: 26%; !* 右内边距 *!*/
}

.top {
  height: 50%;
  /*
  background-color: rgba(111, 199, 76, 0.7);
  */
}

.bottom {
  height: 50%;
}

.card2 {
  /*
  //flex: 1 1 25%;
  */
  color: #ffffff;
  background-color: rgba(61, 57, 71, 0.7);
  /*
  //padding: 0px 10px;
  */
  height: 29%;
  width: 32%;
  border-radius: 10px;
}

.card3 {
  color: #ffffff;
  height: 60%;
  /*
  //background-color: rgba(92, 49, 197, 0.7);
  */
  top: 40%;
  width: 100%;
}

.card2:hover {
  background-color: rgba(61, 57, 71, 0.9); /* 改变背景颜色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3); /* 添加盒阴影 */
  transform: translateY(-5px); /* 向上移动 */
}

</style>
<script setup lang="ts">
import CrayonClock from "@/components/home/TimeClock.vue";
</script>