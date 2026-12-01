<script>
export default {
  name: "Message",
  props: {
    color: {
      type: String,
      default: "info",
      validator(value) {
        return ["primary", "link", "info", "success", "warning", "danger"].includes(value);
      }
    },
    size: {
      type: String,
      default: "",
      validator(value) {
        return ["", "small", "normal", "medium", "large"].includes(value);
      }
    }
  }
};
</script>

<template>
  <article class="message" :class="[`is-${color}`, size ? `is-${size}` : '']">
    <div class="message-body">
      <slot />
    </div>
  </article>
</template>
