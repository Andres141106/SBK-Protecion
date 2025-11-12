<template>
  <nav class="navbar navbar-expand-lg navbar-transp sticky-top">
    <div class="container">
      <!-- Logo -->
      <a class="navbar-brand d-flex align-items-center gap-2" href="#">
        <span class="badge bg-danger rounded-pill px-2 py-1">SBK</span>
        <strong>SuperBikes</strong>
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
        aria-controls="nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="nav">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <!-- Enlace Inicio -->
          <li class="nav-item">
            <router-link class="nav-link" to="/">Inicio</router-link>
          </li>

          <!-- Enlace Productos (solo si hay sesión) -->
          <li class="nav-item" v-if="authed">
            <router-link class="nav-link" to="/dashboard/productos"
              >Productos</router-link
            >
          </li>

          <!-- Enlace Acceso (si NO hay sesión) -->
          <li class="nav-item" v-if="!authed">
            <router-link class="nav-link" to="/login">Acceso</router-link>
          </li>

          <!-- Menú Usuario (si hay sesión) -->
          <li class="nav-item dropdown" v-if="authed">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {{ user?.usuario || "Cuenta" }}
            </a>
            <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
              <li>
                <button class="dropdown-item" @click="doLogout">
                  Cerrar sesión
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { isAuth, getUser, logout } from "@/services/auth";

export default {
  name: "NavbarComponent",
  data() {
    return {
      authed: false,
      user: null,
    };
  },
  created() {
    // Chequear estado actual al montar
    this.updateAuth();
    // Escuchar cambios de sesión
    window.addEventListener("storage", this.updateAuth);
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.updateAuth);
  },
  methods: {
    updateAuth() {
      this.authed = isAuth();
      this.user = getUser();
    },
    doLogout() {
      logout();
      this.updateAuth();
      // Redirigir si estás en zona privada
      if (this.$route.path.startsWith("/dashboard")) {
        this.$router.replace("/login");
      }
    },
  },
  watch: {
    // Si cambias de página, revalida el estado
    $route() {
      this.updateAuth();
    },
  },
};
</script>

<style scoped>
.nav-link {
  color: var(--sbk-text);
  margin-left: 1rem;
  transition: 0.3s;
}

.nav-link:hover {
  color: var(--sbk-accent-2);
}
</style>
