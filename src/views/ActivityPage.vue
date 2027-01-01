<template>
  <div class="page">
    <div class="page-kicker">
      <span class="kicker-line"></span> STACK ACTIVIDAD
    </div>

    <h1>Actividad</h1>

    <p class="page-intro">
      Este padre mantiene su propio historial de hijos, separado del catálogo.
    </p>

    <div class="section-heading">
      <div>
        <div class="eyebrow">RECORRIDO</div>
        <h2>Eventos de ejemplo</h2>
      </div>
    </div>

    <button
      v-for="item in items"
      :key="item.id"
      class="list-card"
      @click="nav.push({ name: 'activity-detail', params: { id: item.id } })"
    >
      <span class="feature-icon violet">
        <Icon name="activity" />
      </span>

      <span
        ><strong>{{ item.title }}</strong
        ><small>{{ item.text }}</small></span
      >
      <Icon name="chevron" :size="18" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { useNativeRouter } from "@certainbore/vue-router-app";
import { useDemoView } from "../state";
import Icon from "../Icon.vue";

const nav = useNativeRouter();
useDemoView("Actividad");

const items = [
  {
    id: "1",
    title: "Pedido preparado",
    text: "Una vista hija del stack de actividad.",
  },
  {
    id: "2",
    title: "Entrega programada",
    text: "Otra vista con identidad independiente.",
  },
  {
    id: "3",
    title: "Pedido entregado",
    text: "Prueba el retroceso entre detalles.",
  },
];
</script>
