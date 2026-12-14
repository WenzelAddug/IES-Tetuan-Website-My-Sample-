<!-- Componente estático: pie de página -->
<template>
    <footer class="pie">
        <p>Hecho por <strong>Wenzel Addug</strong> (2º DAW) con Vue 3 y TypeScript · IES Tetuán de las Victorias (C/ Vía Límite, 14, Madrid)</p>
        <p class="pie__nota">No es la web oficial del instituto. Datos de <a href="https://new.iestetuan.es/" target="_blank" rel="noopener">new.iestetuan.es</a>.</p>
    </footer>
</template>

<script>
export default {
    name: "PiePagina"
};
</script>

<style scoped>
.pie {
    margin-top: 40px;
    padding: 20px 5%;
    background-color: var(--tinta);
    color: var(--beige);
    text-align: center;
    font-size: 0.9rem;
}

p {
    margin: 0;
}

.pie__nota {
    margin-top: 6px;
    color: var(--nude);
}

a {
    color: var(--celeste);
}
</style>
