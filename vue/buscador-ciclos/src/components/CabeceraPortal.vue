<!-- Componente estático: la cabecera del buscador -->
<template>
    <header class="cabecera">
        <a class="cabecera__logo" href="../index.html">
            <img src="../assets/logo-ies-tetuan.png" alt="IES Tetuán de las Victorias" width="56" height="56">
        </a>
        <div>
            <h1>Buscador de ciclos</h1>
            <p>IES Tetuán de las Victorias (Madrid) · Curso 2026/2027</p>
        </div>
        <a class="cabecera__volver" href="../index.html">Volver a la web</a>
    </header>
</template>

<script>
export default {
    name: "CabeceraPortal"
};
</script>

<style scoped>
.cabecera {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
    padding: 20px 5%;
    background-color: var(--azul);
    color: var(--blanco);
    border-bottom: 5px solid var(--celeste);
}

.cabecera__logo img {
    display: block;
    background-color: var(--blanco);
    border-radius: 50%;
    padding: 4px;
}

h1 {
    margin: 0;
    font-size: 1.8rem;
}

p {
    margin: 4px 0 0;
    color: var(--celeste);
    font-weight: 600;
}

.cabecera__volver {
    margin-left: auto;
    color: var(--blanco);
    font-weight: 700;
}
</style>
