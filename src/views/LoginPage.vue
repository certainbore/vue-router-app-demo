<template>
  <div class="page">
    <button class="back-link" @click="nav.back()">
      <Icon name="back" :size="17" /> Volver
    </button>

    <div class="page-kicker">
      <span class="kicker-line"></span> RUTA INDEPENDIENTE
    </div>

    <h1>Acceso de prueba</h1>

    <p class="page-intro">
      Esta ruta no pertenece a un padre. La navegación por pestañas se oculta
      mientras está abierta.
    </p>

    <form class="panel settings-panel" @submit.prevent="submitted = true">
      <label
        >Correo de ejemplo<input
          v-model="email"
          type="email"
          required
          placeholder="demo@ejemplo.com"
      /></label>

      <button class="button primary" type="submit">Simular acceso</button>

      <p v-if="submitted">
        Formulario recibido localmente. No se enviaron datos.
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useNativeRouter } from "@certainbore/vue-router-app";
import { useDemoView } from "../state";
import Icon from "../Icon.vue";

const nav = useNativeRouter();
useDemoView("Acceso");
const email = ref("");
const submitted = ref(false);
</script>
