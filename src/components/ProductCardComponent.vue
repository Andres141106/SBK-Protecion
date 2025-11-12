<template>
  <article
    class="sbk-card h-100 d-flex flex-column"
    role="button"
    @click="openDetail"
  >
    <img
      :src="product.imagen || 'https://via.placeholder.com/600x400?text=SBK'"
      :alt="product.nombre"
      class="rounded-top"
      style="width: 100%; aspect-ratio: 4/5; object-fit: cover"
    />

    />
    <div class="p-3 d-flex flex-column gap-1">
      <h6 class="m-0">{{ product.nombre }}</h6>
      <small class="text-secondary">{{ product.marca }}</small>
      <div class="d-flex justify-content-between align-items-center mt-2">
        <strong>{{ money(product.precio) }}</strong>
        <span class="badge badge-sbk">Nuevo</span>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: "ProductCardComponent",
  props: {
    product: { type: Object, required: true },
  },
  methods: {
    openDetail() {
      this.$router.push(`/dashboard/productos/${this.product.id}`);
    },
    money(v) {
      return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(Number(v) || 0);
    },
  },
};
</script>
