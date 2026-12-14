<!-- Componente contenedor: agrupa un BaseButton por familia y un cuadro de búsqueda.
     Avisa al padre (App) con dos eventos: cambiar-familia y buscar. -->
<template>
    <div class="filtro">
        <div class="filtro__botones" role="group" aria-label="Familia profesional">
            <BaseButton
                v-for="opcion in opciones"
                :key="opcion"
                :label="opcion"
                :activo="opcion === familia"
                @click="elegir(opcion)"
            />
        </div>
        <label class="filtro__buscar">
            <span>Buscar por nombre o siglas</span>
            <input type="search" placeholder="Por ejemplo: web, DAW, turismo..." @input="escribir">
        </label>
    </div>
</template>

<script>
import BaseButton from "./BaseButton.vue";

export default {
    name: "FiltroFamilias",
    components: { BaseButton },
    props: {
        familia: { type: String, required: true }
    },
    emits: ["cambiar-familia", "buscar"],
    data() {
        return {
            opciones: ["Todas", "Informática y Comunicaciones", "Administración y Gestión", "Hostelería y Turismo"]
        };
    },
    methods: {
        elegir(opcion) {
            // Mensaje con "paquete": la familia elegida
            this.$emit("cambiar-familia", opcion);
        },
        escribir(evento) {
            this.$emit("buscar", evento.target.value);
        }
    }
};
</script>

<style scoped>
.filtro {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.filtro__botones {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.filtro__buscar {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: 420px;
    font-weight: 600;
}

input {
    padding: 10px 12px;
    border: 2px solid var(--gris);
    border-radius: var(--radio);
    font: inherit;
}
</style>
