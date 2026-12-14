// Informe de los ciclos por consola. Se ejecuta sin compilar con:  npm run informe  (npx tsx)
// Tema 7: módulos con import / export

import { ciclos } from "./lista-ciclos";
import { Ciclo, Familia, buscarCiclos, primero } from "./ciclos";

const familias: Familia[] = ["Informática y Comunicaciones", "Administración y Gestión", "Hostelería y Turismo"];

console.log("Ciclos del IES Tetuán de las Victorias: " + ciclos.length);
console.log("");

for (const familia of familias) {
    const deLaFamilia: Ciclo[] = buscarCiclos(ciclos, familia, "");
    console.log(familia + " (" + deLaFamilia.length + " ciclos)");
    for (const ciclo of deLaFamilia) {
        console.log("  " + ciclo.siglas.padEnd(5) + " " + ciclo.grado.padEnd(9) + " " + ciclo.horasCentro() + " h en el centro y " + ciclo.horasEmpresa + " h en la empresa");
    }
}

// Comprobación de los planes que tienen módulos: las horas de 1º + 2º tienen que dar las horas totales del ciclo
console.log("");
const conModulos: Ciclo[] = ciclos.filter((ciclo: Ciclo): boolean => ciclo.modulos.length > 0);
for (const ciclo of conModulos) {
    const suma: number = ciclo.horasDelCurso(1) + ciclo.horasDelCurso(2);
    console.log(ciclo.siglas + ": 1º " + ciclo.horasDelCurso(1) + " h + 2º " + ciclo.horasDelCurso(2) + " h = " + suma + " h (" + (suma === ciclo.horasTotales ? "correcto" : "no cuadra") + ")");
}

const daw: Ciclo | undefined = primero<Ciclo>(buscarCiclos(ciclos, "Todas", "daw"));
if (daw !== undefined) {
    console.log("");
    console.log("Primer módulo de " + daw.siglas + ": " + daw.modulos[0].nombre);
}
