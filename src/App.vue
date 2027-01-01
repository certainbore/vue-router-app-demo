<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"><Icon name="layers" :size="26" /></div>
        <div><strong>Stack Studio</strong><small>ROUTER DEMO</small></div>
      </div>

      <div v-if="!standalone" class="side-label">NAVEGACIÓN</div>

      <nav
        v-if="!standalone"
        class="side-nav"
        aria-label="Navegación principal"
      >
        <button
          v-for="tab in tabs"
          :key="tab.name"
          :class="{ selected: activeTab === tab.name }"
          @click="go(tab.name)"
        >
          <Icon :name="tab.icon" /><span>{{ tab.label }}</span
          ><span v-if="activeTab === tab.name" class="selected-dot"></span>
        </button>
      </nav>

      <div class="side-bottom">
        <div class="side-label">ENTORNO</div>
        <div class="environment">
          <span class="status-dot"></span>
          <div><strong>Demo local</strong><small>Vue 3 · Router 4</small></div>
        </div>
      </div>
    </aside>

    <div class="workspace">
      <header class="topbar">
        <div class="crumb">
          <span>Workspace</span>
          <Icon name="chevron" :size="15" />
          <strong>{{ route.name }}</strong>
        </div>

        <div class="top-actions">
          <span class="mode-pill">
            <span class="status-dot"></span>
            {{ navigation.mode }}
          </span>

          <button
            v-if="!standalone"
            class="icon-button"
            title="Abrir laboratorio"
            aria-label="Abrir laboratorio"
            @click="go('lab')"
          >
            <Icon name="settings" :size="19" />
          </button>
        </div>
      </header>

      <div class="workspace-grid">
        <main class="main-content"><NativeRouterOutlet /></main>
        <aside class="inspector">
          <div class="inspector-heading">
            <div class="inspector-icon"><Icon name="layers" /></div>
            <div>
              <div class="eyebrow">DEVTOOLS</div>
              <h2>Inspector</h2>
            </div>
            <span class="live"><i></i> Live</span>
          </div>

          <section class="inspect-card">
            <div class="card-heading">
              <Icon name="route" :size="18" />
              <h3>Stack principal</h3>
            </div>

            <template v-if="navigation.mode === 'native'">
              <div class="stack-list">
                <div
                  v-for="(entry, index) in stack"
                  :key="entry.id"
                  class="stack-row"
                  :class="{ 'stack-active': index === stack.length - 1 }"
                >
                  <span class="stack-index">{{ index + 1 }}</span>
                  <span class="stack-name">{{ entry.route.name }}</span>
                  <span v-if="index === 0" class="tiny-tag">raíz</span>
                </div>
              </div>
              <div class="sub-label">HIJOS DEL PADRE ACTIVO</div>
              <div v-if="children.length" class="chips">
                <span v-for="entry in children" :key="entry.id">{{
                  entry.route.fullPath
                }}</span>
              </div>
              <p v-else class="muted small">Sin hijos en este stack.</p>
            </template>

            <p v-else class="muted small">
              El modo web utiliza el historial de Vue Router.
            </p>
          </section>

          <section class="inspect-card">
            <div class="card-heading">
              <Icon name="box" :size="18" />
              <h3>Memoria</h3>
              <strong class="count">{{ cached }}</strong>
            </div>
            <p class="muted small">Vistas montadas en caché</p>
            <div class="cache-list">
              <span
                v-for="view in navigation.cache.views.value"
                :key="view.key"
                :title="view.key"
                >{{ view.entry.value.route.name }}
              </span>
            </div>
          </section>

          <section class="inspect-card">
            <div class="card-heading">
              <Icon name="log" :size="18" />
              <h3>Eventos recientes</h3>
            </div>

            <div class="event-list">
              <div v-for="event in recent" :key="event.id" class="event-row">
                <span class="event-dot"></span>
                <div>
                  <strong>{{ event.kind }}</strong>
                  <p>{{ event.text }}</p>
                </div>
                <time>{{ event.time }}</time>
              </div>
            </div>
          </section>

          <button
            v-if="navigation.canBack()"
            class="button secondary full"
            @click="navigation.back()"
          >
            <Icon name="back" :size="17" /> Ejecutar back()
          </button>
        </aside>
      </div>
    </div>

    <nav v-if="!standalone" class="bottom-nav" aria-label="Navegación móvil">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        :class="{ selected: activeTab === tab.name }"
        @click="go(tab.name)"
      >
        <Icon :name="tab.icon" /><span>{{ tab.label }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { NativeRouterOutlet } from "@certainbore/vue-router-app";
import { router, navigation } from "./router";
import { events } from "./state";
import Icon from "./Icon.vue";

const tabs = [
  { name: "home", label: "Inicio", icon: "home" },
  { name: "catalog", label: "Catálogo", icon: "catalog" },
  { name: "activity", label: "Actividad", icon: "activity" },
  { name: "lab", label: "Laboratorio", icon: "lab" },
];

const route = computed(() => router.currentRoute.value);

const standalone = computed(() => route.value.meta.standalone === true);

const activeTab = computed(
  () => route.value.meta.navigation?.parent ?? route.value.name,
);

const stack = computed(() => {
  void navigation.current.value;
  return navigation.mode === "native" ? navigation.stack.parentEntries : [];
});

const children = computed(() => {
  void navigation.current.value;
  return navigation.mode === "native" ? navigation.stack.childEntries : [];
});

const cached = computed(() => navigation.cache.views.value.length);

const recent = computed(() => events.value.slice(0, 6));

const go = (name: string) => navigation.push({ name });
</script>
