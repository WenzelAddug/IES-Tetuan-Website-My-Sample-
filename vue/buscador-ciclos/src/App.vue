<!-- Componente padre: junta todos los componentes y guarda el estado (familia, texto y ciclo elegido).
     Los datos bajan por props y los avisos suben con eventos. -->
<template>
    <div class="layout">
        <CabeceraPortal />

        <main class="contenido">
            <p class="intro">
                Elige una familia profesional o escribe en el buscador. Los datos vienen de un módulo en
                <strong>TypeScript</strong> (<code>src/datos/ciclos.ts</code>) y cada parte de la página es un componente de Vue.
            </p>

            <FiltroFamilias :familia="familia" @cambiar-familia="cambiarFamilia" @buscar="buscar" />

            <p class="resultado" aria-live="polite">
                {{ ciclosVisibles.length }} {{ ciclosVisibles.length === 1 ? "ciclo" : "ciclos" }}
            </p>

            <PanelModulos v-if="seleccionado" :ciclo="seleccionado" @cerrar="seleccionado = null" />

            <div class="tarjetas">
                <TarjetaCiclo
                    v-for="ciclo in ciclosVisibles"
                    :key="ciclo.siglas"
                    :ciclo="ciclo"
                    @ver-modulos="verModulos"
                />
                <p v-if="ciclosVisibles.length === 0">No hay ningún ciclo con esa búsqueda.</p>
            </div>
        </main>

        <PiePagina />
    </div>
</template>

<script>
import CabeceraPortal from "./components/CabeceraPortal.vue";
import FiltroFamilias from "./components/FiltroFamilias.vue";
import TarjetaCiclo from "./components/TarjetaCiclo.vue";
import PanelModulos from "./components/PanelModulos.vue";
import PiePagina from "./components/PiePagina.vue";
import { ciclos } from "./datos/lista-ciclos";
import { buscarCiclos } from "./datos/ciclos";

export default {
    name: "App",
    components: { CabeceraPortal, FiltroFamilias, TarjetaCiclo, PanelModulos, PiePagina },
    data() {
        return {
            familia: "Todas",
            texto: "",
            seleccionado: null
        };
    },
    computed: {
        // Se recalcula sola cuando cambian familia o texto
        ciclosVisibles() {
            return buscarCiclos(ciclos, this.familia, this.texto);
        }
    },
    methods: {
        cambiarFamilia(familia) {
            this.familia = familia;
        },
        buscar(texto) {
            this.texto = texto;
        },
        verModulos(ciclo) {
            this.seleccionado = ciclo;
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }
};
</script>

<style>
.layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.contenido {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 90%;
    max-width: 1180px;
    margin: 32px auto 0;
}

.intro {
    margin: 0;
    max-width: 70ch;
}

.resultado {
    margin: 0;
    font-weight: 700;
    color: var(--gris);
}

.tarjetas {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}
</style>
