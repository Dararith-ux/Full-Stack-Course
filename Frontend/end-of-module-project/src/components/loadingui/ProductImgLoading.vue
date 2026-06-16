<script>
export default {
  name: 'ProductImgLoading',
  props: {
    src: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    },
    wrapperClass: {
      type: String,
      default: ''
    },
    imgClass: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      imageLoaded: false,
      hasError: false
    }
  },
  computed: {
    showPlaceholder() {
      return !this.src || this.hasError
    }
  },
  watch: {
    src: {
      immediate: true,
      handler() {
        this.imageLoaded = false
        this.hasError = false
      }
    }
  },
  methods: {
    handleLoad() {
      this.imageLoaded = true
    },
    handleError() {
      this.hasError = true
    }
  }
}
</script>

<template>
  <div :class="['relative overflow-hidden bg-gray-100', wrapperClass]">
    <div
      v-if="!imageLoaded && !showPlaceholder"
      class="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100"
    />

    <img
      v-if="!showPlaceholder"
      :src="src"
      :alt="alt"
      :class="[
        imgClass,
        'transition-opacity duration-300',
        imageLoaded ? 'opacity-100' : 'opacity-0'
      ]"
      @load="handleLoad"
      @error="handleError"
    />

    <div
      v-if="showPlaceholder"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 text-xs font-medium text-gray-400"
    >
      No image
    </div>
  </div>
</template>
