<!-- Componente "control": un botón reutilizable (UD3, Paso 4 de la práctica).
     Recibe la etiqueta por props y avisa al padre con $emit. -->
<template>
    <button :class="['boton', { 'boton--activo': activo }]" :aria-pressed="activo" @click="handleClick">
        {{ label }}
    </button>
</template>

<script>
export default {
    name: "BaseButton",
    props: {
        label: { type: String, required: true },
        activo: { type: Boolean, default: false }
    },
    emits: ["click"],
    methods: {
        handleClick() {
            this.$emit("click");
        }
    }
};
</script>

<style scoped>
.boton {
    padding: 8px 16px;
    border: 2px solid var(--azul);
    border-radius: var(--radio);
    background-color: var(--blanco);
    color: var(--azul);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;
}

.boton:hover,
.boton--activo {
    background-color: var(--azul);
    color: var(--blanco);
}
</style>
