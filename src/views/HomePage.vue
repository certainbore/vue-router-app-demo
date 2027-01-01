<template>
  <div class="page">
    <div class="page-kicker">
      <span class="kicker-line"></span> ESPACIO DE PRUEBAS
    </div>

    <h1>Explora la navegación</h1>
    <p class="page-intro">
      Un laboratorio interactivo para observar cómo se organizan las vistas en
      stacks.
    </p>

    <section class="hero">
      <div class="hero-copy">
        <span class="hero-tag"
          ><Icon name="spark" :size="14" /> STACK STUDIO</span
        >
        <h2>Navegación<br />con memoria.</h2>
        <p>
          Cambia de sección, abre productos y vuelve atrás. El inspector muestra
          lo que ocurre en cada paso.
        </p>
        <button
          class="button hero-button"
          @click="nav.push({ name: 'catalog' })"
        >
          Explorar catálogo <Icon name="arrow" :size="18" />
        </button>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="layer layer-back"><span>01</span><i></i><i></i></div>
        <div class="layer layer-mid"><span>02</span><i></i><i></i></div>
        <div class="layer layer-front">
          <Icon name="layers" :size="25" /><span>03</span><i></i><i></i>
        </div>
      </div>
    </section>

    <div class="section-heading">
      <div>
        <div class="eyebrow">GUÍA RÁPIDA</div>
        <h2>Qué puedes probar</h2>
      </div>
    </div>

    <div class="feature-grid">
      <button class="feature-card" @click="nav.push({ name: 'catalog' })">
        <span class="feature-icon violet"><Icon name="catalog" /></span>

        <strong>Padres e hijos</strong>
        <p>
          Abre productos y cambia de sección para recuperar tu última vista.
        </p>
        <span class="feature-link">
          Ir al catálogo <Icon name="arrow" :size="15" />
        </span>
      </button>

      <button class="feature-card" @click="nav.push({ name: 'lab' })">
        <span class="feature-icon amber"><Icon name="lab" /></span>
        <strong>Laboratorio</strong>
        <p>Ejecuta secuencias y modifica el límite de memoria o el modo.</p>
        <span class="feature-link"
          >Abrir laboratorio <Icon name="arrow" :size="15"
        /></span>
      </button>
    </div>

    <div class="inline-note">
      <Icon name="user" :size="19" /><span>Prueba una ruta independiente.</span
      ><button @click="nav.push({ name: 'login' })">
        Abrir acceso <Icon name="arrow" :size="15" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useNativeRouter } from "@certainbore/vue-router-app";
import { useDemoView } from "../state";
import Icon from "../Icon.vue";

const nav = useNativeRouter();
useDemoView("Inicio");
</script>
