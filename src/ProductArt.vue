<template>
  <div class="product-art" :class="'art-' + color">
    <svg viewBox="0 0 200 150" role="img" :aria-label="art">
      <ellipse cx="100" cy="131" rx="57" ry="7" fill="#24213c" opacity=".12" />

      <g v-if="art === 'headphones'">
        <path
          d="M53 85V69a47 47 0 0 1 94 0v16"
          fill="none"
          stroke="#302b55"
          stroke-width="13"
          stroke-linecap="round"
        />
        <path
          d="M55 69a45 45 0 0 1 90 0"
          fill="none"
          stroke="#7664bb"
          stroke-width="6"
          stroke-linecap="round"
        />
        <rect
          x="45"
          y="73"
          width="27"
          height="43"
          rx="12"
          fill="#51438f"
          transform="rotate(-12 58 95)"
        />
        <rect
          x="128"
          y="73"
          width="27"
          height="43"
          rx="12"
          fill="#51438f"
          transform="rotate(12 142 95)"
        />
        <path
          d="M51 82l4 23 M149 82l-4 23"
          stroke="#9384d1"
          stroke-width="4"
          stroke-linecap="round"
        />
      </g>

      <g v-else-if="art === 'lamp'">
        <path
          d="M99 65l-17 53 M82 118h42"
          stroke="#9d493e"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path d="M74 58q4-36 42-35 29 3 33 39z" fill="#d77557" />
        <path d="M74 58q38-9 75 4-34 15-75-4" fill="#9e4a3d" />
        <ellipse cx="107" cy="61" rx="24" ry="5" fill="#ffd59a" />
        <ellipse cx="103" cy="121" rx="29" ry="6" fill="#b35c48" />
      </g>

      <g v-else-if="art === 'speaker'">
        <rect x="62" y="25" width="77" height="99" rx="19" fill="#387969" />
        <rect x="68" y="30" width="65" height="86" rx="15" fill="#5a9987" />
        <circle cx="100" cy="76" r="23" fill="#326657" />
        <circle cx="100" cy="76" r="15" fill="#447e6c" />
        <circle cx="100" cy="76" r="7" fill="#264d43" />
        <path
          d="M87 39h26"
          stroke="#a7d2bc"
          stroke-width="3"
          stroke-linecap="round"
        />
      </g>

      <g v-else-if="art === 'camera'">
        <rect x="42" y="46" width="116" height="69" rx="12" fill="#435887" />
        <path d="M64 46l9-12h43l9 12" fill="#35476e" />
        <circle cx="102" cy="81" r="29" fill="#273757" />
        <circle cx="102" cy="81" r="21" fill="#6b88ba" />
        <circle cx="102" cy="81" r="13" fill="#304d75" />
        <circle cx="96" cy="75" r="5" fill="#a6cde2" />
        <rect x="135" y="55" width="12" height="7" rx="3" fill="#b2c9e4" />
      </g>

      <g v-else-if="art === 'watch'">
        <rect x="83" y="13" width="34" height="120" rx="11" fill="#b65c49" />
        <rect x="72" y="40" width="56" height="66" rx="20" fill="#873f37" />
        <rect x="78" y="46" width="44" height="54" rx="15" fill="#f8b88c" />
        <path
          d="M100 56v18l12 8"
          fill="none"
          stroke="#873f37"
          stroke-width="4"
          stroke-linecap="round"
        />
      </g>

      <g v-else>
        <path
          d="M87 24h26v19l10 15v57q0 11-12 11H89q-12 0-12-11V58l10-15z"
          fill="#7665b7"
        />
        <rect x="86" y="19" width="28" height="14" rx="4" fill="#403568" />
        <path
          d="M86 59v49"
          stroke="#ad9ce2"
          stroke-width="5"
          stroke-linecap="round"
        />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
defineProps<{ art: string; color: string }>();
</script>
