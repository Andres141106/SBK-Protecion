<template>
  <div class="container section">
    <button class="btn btn-outline-light mb-3" @click="$router.back()">
      ← Volver
    </button>

    <div v-if="loading" class="text-secondary">Cargando…</div>
    <div v-else-if="err" class="alert alert-danger">{{ err }}</div>

    <div v-else class="row g-4 align-items-start">
      <div class="col-lg-6">
        <div class="col-lg-6">
          <div class="sbk-media">
            <img
              :src="
                product.imagen ||
                'https://via.placeholder.com/1000x1000?text=SBK'
              "
              :alt="product.nombre"
            />
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="sbk-card p-4">
          <h2 class="mb-1">{{ product.nombre }}</h2>
          <p class="text-secondary mb-2">
            Marca: <strong>{{ product.marca }}</strong>
          </p>
          <h4 class="mb-4">{{ priceCOP }}</h4>

          <ul class="text-secondary mb-4">
            <li>Protección de alto desempeño</li>
            <li>Diseño inspirado en pista</li>
            <li>Garantía SBK</li>
          </ul>

          <div class="d-flex gap-2">
            <button class="btn btn-sbk btn-lg" @click="comprar">Comprar</button>
            <router-link
              to="/dashboard/productos"
              class="btn btn-outline-sbk btn-lg"
            >
              Ver más productos
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getProteccionById } from "@/services/apiService";

export default {
  name: "ProductDetailView",
  data() {
    return { product: null, loading: true, err: "" };
  },
  async created() {
    try {
      const id = this.$route.params.id;
      this.product = await getProteccionById(id);
    } catch (e) {
      this.err = "No se pudo cargar el producto.";
      console.error(e);
    } finally {
      this.loading = false;
    }
  },
  computed: {
    priceCOP() {
      const v = Number(this.product?.precio || 0);
      return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(v);
    },
  },
  methods: {
    comprar() {
      const nombre = encodeURIComponent(this.product?.nombre || "");
      const precio = encodeURIComponent(this.priceCOP);
      const mensaje = `Hola 👋, estoy interesado en la protección *${nombre}* que cuesta ${precio}. ¿Podrías darme más información?`;
      const numeroWhatsApp = "573156802984";
      const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
      window.open(url, "_blank");
    },
  },
};
</script>
