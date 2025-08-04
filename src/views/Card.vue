<template>
  <div class="leftColumn">
    <div class="card1">
      <p></p>
    </div>
  </div>

  <div class="rightSide">
    <div class="rightColumn top">
      <p>----------</p>
    </div>

    <div class="rightColumn bottom">
      <div class="card2">
        <router-link style="text-decoration: none; position:relative;" to="/views/code_view/mapDetail.vue">
          <div class="card-text"> Golang进阶</div>
        </router-link>
      </div>
      <div class="card2">
        <router-link style="text-decoration: none; position:relative;" to="/views/golang_code/deferFor.vue">
          <div class="card-text"> Golang实例</div>
        </router-link>
      </div>
      <div class="card2">
        <router-link style="text-decoration: none; position:relative;" to="/views/redis/delPolicy.vue">
          <div class="card-text"> redis笔记</div>
        </router-link>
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
  <div class="clockClass"  style="text-align: center; ">
    <CrayonClock/>
  </div>

  <div style="position: fixed; top:92%;" class="center">
    <!-- 备案号 -->
    <footer>
      <p style="text-align: center; margin-top: 20px;">
        <a href="https://beian.miit.gov.cn/" target="_blank" style="color:#ffffff;text-decoration: none;">备案号:鄂ICP备2023017847号-2</a>
      </p>
    </footer>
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
  top: 85%;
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
}

.top {
  height: 50%;
}

.bottom {
  height: 50%;
}

.card2 {
  color: #ffffff;
  background-color: rgba(61, 57, 71, 0.7);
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

.card-text {
  display: flex;
  position: relative;
  font-size: 2.4vw; /* 设置合适的字体大小，可以根据需要调整 */
  margin: 0;
  color: #ffffff; /* 去掉默认的外边距 */
  justify-content: center;
  line-height: 1.5;
  border-radius: 10px;
  top: 30%;
  font-weight: bold;
}

.card-text:hover {
  display: flex;
  position: relative;
  font-size: 2.4vw; /* 设置合适的字体大小，可以根据需要调整 */
  margin: 0;
  color: #de6969; /* 去掉默认的外边距 */
  justify-content: center;
  line-height: 1.5;
  border-radius: 10px;
  top: 20%;
  font-weight: bold;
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