<template>
  <div class="page">
    <div class="page-kicker">
      <span class="kicker-line"></span> HERRAMIENTAS
    </div>

    <h1>Laboratorio</h1>

    <p class="page-intro">
      Ejecuta recorridos reproducibles y cambia la configuración del
      controlador.
    </p>
    <div class="section-heading">
      <div>
        <div class="eyebrow">PRUEBAS GUIADAS</div>
        <h2>Escenarios</h2>
      </div>
    </div>

    <section
      v-for="scenario in scenarios"
      :key="scenario.title"
      class="scenario-card"
    >
      <div>
        <strong>{{ scenario.title }}</strong>
        <p>{{ scenario.description }}</p>
      </div>
      <button
        class="button secondary"
        :disabled="running"
        @click="run(scenario.steps)"
      >
        <Icon name="play" :size="15" /> Ejecutar
      </button>
    </section>

    <p v-if="running" class="muted small">En curso · {{ progress }}</p>

    <section class="panel settings-panel">
      <div class="eyebrow">CONTROLADOR</div>
      <h2>Configuración</h2>
      <label
        >Modo de navegación<select v-model="mode">
          <option value="native">Native</option>
          <option value="web">Web</option>
          <option value="auto">Auto</option>
        </select></label
      >
      <label
        >Límite de vistas en caché<input
          v-model.number="limit"
          type="number"
          min="1"
          step="1"
      /></label>
      <p>
        Guardar reinicia la demo para crear un controlador nuevo. Prueba un
        límite de 2 para observar desmontajes.
      </p>
      <div class="action-row">
        <button
          class="button primary"
          :disabled="!Number.isInteger(limit) || limit < 1"
          @click="save"
        >
          Guardar y reiniciar
        </button>
        <button class="button secondary" @click="reset">Reiniciar stack</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useNativeRouter } from "@certainbore/vue-router-app";
import { useDemoView, record } from "../state";
import Icon from "../Icon.vue";

const nav = useNativeRouter();
useDemoView("Laboratorio");

const mode = ref(localStorage.getItem("stack-demo-mode") ?? "native");
const limit = ref(Number(localStorage.getItem("stack-demo-limit") ?? 50));
const running = ref(false);
const progress = ref("");

const scenarios = [
  {
    title: "Promoción de padres",
    description:
      "Inicio → Catálogo → Actividad → Laboratorio → Catálogo → Laboratorio",
    steps: ["home", "catalog", "activity", "lab", "catalog", "lab"],
  },
  {
    title: "Hijos independientes",
    description:
      "Abre dos detalles, cambia de padre y recupera la última vista.",
    steps: [
      "catalog",
      "product:1",
      "activity",
      "activity-detail:1",
      "activity-detail:2",
      "catalog",
      "activity",
    ],
  },
  {
    title: "Identidad por query",
    description:
      "Producto 1 → 2 → 1. Observa los IDs de instancia en el registro.",
    steps: ["catalog", "product-query:1", "product-query:2", "product-query:1"],
  },
];

const pause = () => new Promise((resolve) => setTimeout(resolve, 450));

async function run(steps: string[]) {
  if (running.value) return;
  running.value = true;
  try {
    for (const step of steps) {
      const [name, id] = step.split(":");
      progress.value = step;
      if (name === "product-query") await nav.push({ name, query: { id } });
      else if (id) await nav.push({ name, params: { id } });
      else await nav.push({ name });
      await pause();
    }
    record("Escenario", "Recorrido terminado");
  } finally {
    running.value = false;
    progress.value = "";
  }
}

function save() {
  if (!Number.isInteger(limit.value) || limit.value < 1) return;
  localStorage.setItem("stack-demo-mode", mode.value);
  localStorage.setItem("stack-demo-limit", String(limit.value));
  window.location.assign("/");
}

function reset() {
  window.location.assign("/");
}
</script>
