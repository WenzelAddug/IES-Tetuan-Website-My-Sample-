<!-- Componente con <script setup> (Composition API), para comparar con los de Options API.
     Enseña los módulos de 1º y 2º del ciclo elegido. -->
<template>
    <section class="panel" aria-labelledby="titulo-modulos">
        <div class="panel__cabecera">
            <h2 id="titulo-modulos">Módulos de {{ ciclo.siglas }}</h2>
            <BaseButton label="Cerrar" @click="emit('cerrar')" />
        </div>
        <div class="panel__cursos">
            <div v-for="curso in cursos" :key="curso" class="panel__curso">
                <h3>{{ curso }}º curso</h3>
                <table>
                    <thead>
                        <tr>
                            <th scope="col">Código</th>
                            <th scope="col">Módulo</th>
                            <th scope="col">Horas</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="modulo in ciclo.modulosDelCurso(curso)" :key="modulo.codigo">
                            <td>{{ modulo.codigo }}</td>
                            <td>{{ modulo.nombre }}</td>
                            <td>{{ modulo.horas }}</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <th scope="row" colspan="2">Total</th>
                            <td>{{ ciclo.horasDelCurso(curso) }} h</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    </section>
</template>

<script setup>
import BaseButton from "./BaseButton.vue";

defineProps({
    ciclo: { type: Object, required: true }
});

const emit = defineEmits(["cerrar"]);

const cursos = [1, 2];
</script>

<style scoped>
.panel {
    padding: 24px;
    background-color: var(--blanco);
    border: 2px solid var(--azul);
    border-radius: var(--radio);
}

.panel__cabecera {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

h2 {
    margin: 0;
    color: var(--azul);
}

.panel__cursos {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
}

.panel__curso {
    flex: 1 1 340px;
}

table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95rem;
}

th,
td {
    padding: 6px 8px;
    border-bottom: 1px solid var(--nude);
    text-align: left;
}

thead th {
    background-color: var(--azul);
    color: var(--blanco);
}

tfoot th,
tfoot td {
    font-weight: 700;
    border-bottom: none;
}
</style>
