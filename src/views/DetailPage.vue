<template>
  <div class="page">
    <button class="back-link" @click="nav.back()">
      <Icon name="back" :size="17" /> Volver
    </button>

    <div class="page-kicker"><span class="kicker-line"></span> VISTA HIJA</div>

    <h1>Evento {{ id }}</h1>

    <p class="page-intro">Instancia #{{ instance }} del stack de actividad.</p>
    <section class="panel">
      <h2>Nota local</h2>
      <p>
        Escribe algo, cambia de sección y regresa para comprobar la memoria de
        la vista.
      </p>
      <input v-model="note" placeholder="Escribe una nota de prueba" />
    </section>

    <div class="action-row">
      <button
        class="button primary"
        @click="
          nav.push({
            name: 'activity-detail',
            params: { id: String((Number(id) % 3) + 1) },
          })
        "
      >
        Siguiente evento <Icon name="arrow" :size="17" />
      </button>
      <button class="button secondary" @click="nav.push({ name: 'catalog' })">
        Cambiar al catálogo
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useNativeRouter } from "@certainbore/vue-router-app";
import { useDemoView } from "../state";
import Icon from "../Icon.vue";

const props = defineProps<{ id: string }>();
const nav = useNativeRouter();
const instance = useDemoView("Actividad " + props.id);
const note = ref("");
</script>
