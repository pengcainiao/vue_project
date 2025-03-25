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


</style>
<script setup lang="ts">
</script>