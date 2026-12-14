<!-- Componente contenedor: la tarjeta de un ciclo. Recibe el ciclo por props
     y dentro tiene un BaseButton que avisa al padre para ver los módulos. -->
<template>
    <article :class="['tarjeta', claseFamilia]">
        <span class="tarjeta__grado">Grado {{ ciclo.grado }}</span>
        <h3><abbr :title="ciclo.nombre">{{ ciclo.siglas }}</abbr></h3>
        <p class="tarjeta__nombre">{{ ciclo.nombre }}</p>
        <p class="tarjeta__familia">{{ ciclo.familia }}</p>
        <p class="tarjeta__horas">{{ ciclo.horasCentro() }} h en el centro · {{ ciclo.horasEmpresa }} h en la empresa</p>
        <div class="tarjeta__acciones">
            <BaseButton v-if="ciclo.modulos.length > 0" label="Ver módulos" @click="$emit('ver-modulos', ciclo)" />
            <a :href="'../paginas/' + ciclo.pagina + '.html'">Página del ciclo</a>
        </div>
    </article>
</template>

<script>
import BaseButton from "./BaseButton.vue";

export default {
    name: "TarjetaCiclo",
    components: { BaseButton },
    props: {
        ciclo: { type: Object, required: true }
    },
    emits: ["ver-modulos"],
    computed: {
        // Clase del borde según la familia
        claseFamilia() {
            if (this.ciclo.familia === "Informática y Comunicaciones") {
                return "tarjeta--informatica";
            } else if (this.ciclo.familia === "Administración y Gestión") {
                return "tarjeta--administracion";
            }
            return "tarjeta--turismo";
        }
    }
};
</script>

<style scoped>
.tarjeta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1 1 260px;
    max-width: 360px;
    padding: 20px;
    background-color: var(--blanco);
    border: 1px solid var(--nude);
    border-top: 6px solid var(--azul);
    border-radius: var(--radio);
    box-shadow: 0 2px 8px hsla(232, 40%, 22%, 0.08);
}

.tarjeta--administracion {
    border-top-color: var(--azul-medio);
}

.tarjeta--turismo {
    border-top-color: var(--turismo);
}

.tarjeta__grado {
    align-self: flex-start;
    padding: 2px 10px;
    border-radius: 999px;
    background-color: var(--nude);
    font-size: 0.85rem;
    font-weight: 700;
}

h3 {
    margin: 4px 0 0;
    font-size: 1.6rem;
    color: var(--azul);
}

abbr {
    text-decoration: none;
}

p {
    margin: 0;
}

.tarjeta__nombre {
    font-weight: 600;
}

.tarjeta__familia,
.tarjeta__horas {
    color: var(--gris);
    font-size: 0.95rem;
}

.tarjeta__acciones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: auto;
    padding-top: 12px;
}
</style>
