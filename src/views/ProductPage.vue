<template>
  <div class="page">
    <button class="back-link" @click="nav.back()">
      <Icon name="back" :size="17" /> Volver
    </button>

    <div class="page-kicker">
      <span class="kicker-line"></span> VISTA HIJA ·
      {{ isQuery ? "QUERY" : "PATH" }}
    </div>

    <h1>{{ product?.name ?? "Producto desconocido" }}</h1>

    <p class="page-intro">
      Instancia #{{ instance }} ·
      {{ isQuery ? "/product?id=" + id : "/products/" + id }}
    </p>

    <template v-if="product">
      <div class="detail-art">
        <ProductArt :art="product.art" :color="product.color" />
      </div>

      <div class="detail-summary">
        <div>
          <span class="eyebrow">{{ product.category }}</span>
          <h2>{{ product.price }}</h2>
        </div>
        <span class="neutral-pill">ID {{ id }}</span>
      </div>

      <section class="panel">
        <div class="eyebrow">ESTADO LOCAL</div>
        <h2>Contador de esta vista</h2>
        <p>
          Incrementa el contador y abre otro producto. Al regresar, la instancia
          conserva su valor mientras siga en caché.
        </p>
        <div class="counter-row">
          <strong>{{ count }}</strong
          ><button class="button secondary" @click="count++">
            + Incrementar
          </button>
        </div>
      </section>

      <div class="action-row">
        <button class="button primary" @click="open(nextId)">
          Abrir producto {{ nextId }} <Icon name="arrow" :size="17" />
        </button>
        <button class="button secondary" @click="open('1')">Push a ID 1</button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useNativeRouter } from "@certainbore/vue-router-app";
import { products, useDemoView } from "../state";
import ProductArt from "../ProductArt.vue";
import Icon from "../Icon.vue";

const props = defineProps<{ id?: string }>();
const nav = useNativeRouter();
const instance = useDemoView("Producto " + props.id);
const count = ref(0);

const product = computed(() => products.find((item) => item.id === props.id));

const nextId = computed(() =>
  String((Number(props.id ?? 0) % products.length) + 1),
);

const queryMode = computed(
  () => nav.getCurrentRoute().name === "product-query",
);

// The route form belongs to the cached view, so capture it at setup.
const isQuery = queryMode.value;

function open(id: string) {
  return isQuery
    ? nav.push({ name: "product-query", query: { id } })
    : nav.push({ name: "product", params: { id } });
}
</script>
