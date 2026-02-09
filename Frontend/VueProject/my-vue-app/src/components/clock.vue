<template>
  <p class="text-xl">{{ timer }}</p>
</template>

<script>
export default {
  data() {
    return {
      timer: "00:00:00",
      intervalId: null
    };
  },
  methods: {
    updateTime() {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      this.timer = `${h}:${m}:${s}`;
    }
  },
  mounted() {
    this.updateTime(); // show immediately
    this.intervalId = setInterval(this.updateTime, 1000);
  },
  unmounted() {
    clearInterval(this.intervalId);
  }
};
</script>
