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
    </div>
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

.card1 {
  position: absolute;
  width: 70%;
  color: #ffffff;
  background-color: rgba(199, 15, 119, 0.7);
  padding: 20px;
  height: 25%;
  top: 50%;
  left: 8%;
  border-radius: 20px;
}


.rightSide {
  position: fixed;
  right: 20px;
  width: 50%;
  height: 90%;
  top: 8%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.rightColumn {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
//background-color: rgba(42, 151, 210, 0.7);
  padding-left: 10px;  /* 左内边距 */
  padding-right: 8%; /* 右内边距 */
  padding-bottom: 26%; /* 右内边距 */
}

.top {
  height: 50%;
//background-color: rgba(111, 199, 76, 0.7);
}

.bottom {
  height: 50%;
}

.card2 {
  flex: 1 1 25%;
  color: #ffffff;
  background-color: rgba(61, 57, 71,0.7);
  padding: 20px;
  height: 28%;
  border-radius: 10px;
}
</style>
<script setup lang="ts">
</script>