<script>
import { getProtecciones } from "@/services/apiService";
export default {
  name: "ProductView",
  data() {
    return { items: [], loading: true, err: "" };
  },
  async created() {
    try {
      this.items = await getProtecciones();
    } catch (e) {
      this.err = String(e.message || e);
      console.error("🔥 ProductView load error:", e);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    money(v) {
      return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(Number(v) || 0);
    },
    open(it) {
      this.$router.push(`/dashboard/productos/${it.id}`);
    },
  },
};
</script>

<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-end mb-3">
      <h3 class="m-0">Protecciones</h3>
    </div>

    <div v-if="loading" class="text-secondary">Cargando…</div>
    <div v-else-if="err" class="alert alert-danger">Error: {{ err }}</div>

    <div v-else class="grid-products">
      <article
        v-for="p in items"
        :key="p.id"
        class="sbk-card h-100 d-flex flex-column"
        role="button"
        @click="open(p)"
      >
        <img
          :src="p.imagen || 'https://via.placeholder.com/600x400?text=SBK'"
          :alt="p.nombre"
          class="rounded-top"
          style="width: 100%; aspect-ratio: 4/3; object-fit: cover"
        />
        <div class="p-3">
          <h6 class="m-0">{{ p.nombre }}</h6>
          <small class="text-secondary">{{ p.marca }}</small>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <strong>{{ money(p.precio) }}</strong>
            <span class="badge badge-sbk">Nuevo</span>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
