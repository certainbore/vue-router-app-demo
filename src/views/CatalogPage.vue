<template>
  <div class="page">
    <div class="page-kicker">
      <span class="kicker-line"></span> STACK CATÁLOGO
    </div>

    <h1>Catálogo</h1>

    <p class="page-intro">
      Selecciona un producto para abrir una vista hija. Al cambiar de sección,
      el catálogo recuerda dónde estabas.
    </p>

    <div class="section-heading">
      <div>
        <div class="eyebrow">COLECCIÓN</div>
        <h2>Productos</h2>
      </div>
      <span class="neutral-pill">{{ products.length }} vistas</span>
    </div>

    <div class="product-grid">
      <button
        v-for="product in products"
        :key="product.id"
        class="product-card"
        @click="nav.push({ name: 'product', params: { id: product.id } })"
      >
        <ProductArt :art="product.art" :color="product.color" />
        <div class="product-info">
          <span class="product-category">{{ product.category }}</span
          ><strong>{{ product.name }}</strong>
          <div>
            <span>{{ product.price }}</span>
            <Icon name="arrow" :size="17" />
          </div>
        </div>
      </button>
    </div>

    <div class="inline-note">
      <Icon name="route" :size="19" />

      <span>También puedes probar identidad por query.</span>

      <button @click="nav.push({ name: 'product-query', query: { id: '1' } })">
        Abrir ?id=1
        <Icon name="arrow" :size="15" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useNativeRouter } from "@certainbore/vue-router-app";
import { products, useDemoView } from "../state";
import ProductArt from "../ProductArt.vue";
import Icon from "../Icon.vue";

const nav = useNativeRouter();

useDemoView("Catálogo");
</script>
