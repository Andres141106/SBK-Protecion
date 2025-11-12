<script>
import { login, isAuth } from "@/services/auth";

export default {
  name: "LoginView",
  data() {
    return { usuario: "", clave: "", error: "" };
  },
  created() {
    // Si ya está autenticado, manda a productos
    if (isAuth()) this.$router.replace({ name: "productos" });
  },
  methods: {
    async doLogin() {
      this.error = "";
      try {
        const res = await fetch("/usuarios.json");
        const lista = await res.json();
        const ok = lista.find(
          (u) => u.usuario === this.usuario && u.clave === this.clave
        );
        if (!ok) {
          this.error = "Credenciales incorrectas";
          return;
        }
        login({ usuario: ok.usuario });
        const redirect = this.$route.query.redirect || "/dashboard/productos";
        this.$router.replace(redirect);
      } catch (e) {
        this.error = "No se pudo validar. (Demo educativa)";
      }
    },
  },
};
</script>

<template>
  <div class="container section" style="max-width: 480px">
    <h2 class="mb-3">Iniciar sesión</h2>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <form class="sbk-card p-4" @submit.prevent="doLogin">
      <div class="mb-3">
        <label class="form-label">Usuario</label>
        <input v-model="usuario" class="form-control" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Clave</label>
        <input v-model="clave" type="password" class="form-control" required />
      </div>
      <button class="btn btn-sbk w-100">Entrar</button>
      <p class="text-secondary small mt-2">
        * Validación educativa con JSON local. No es autenticación real.
      </p>
    </form>
  </div>
</template>
