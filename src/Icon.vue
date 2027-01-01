<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="d" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ name: string; size?: number }>(), {
  size: 20,
});

const paths: Record<string, string> = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z",
  catalog: "M3 7h18v14H3z M3 7l3-4h12l3 4 M9 11h6",
  activity: "M3 12h4l3-8 4 16 3-8h4",
  lab: "M9 3h6 M10 3v7l-6 9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l-6-9V3 M7 15h10",
  back: "M19 12H5 M5 12l6-6 M5 12l6 6",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  layers: "m12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  route: "M5 5h8a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 8h8 M5 3v4 M19 19v4",
  settings:
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2",
  log: "M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",
  box: "m12 3 9 5-9 5-9-5z M3 8v9l9 5 9-5V8 M12 13v9",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  spark: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  chevron: "m9 18 6-6-6-6",
  play: "m8 5 12 7-12 7z",
};

const d = computed(() => paths[props.name] ?? paths.box);
</script>
