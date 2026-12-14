// Tipos y clases de los ciclos formativos (Ampliación de DWEC, UD1: TypeScript)
// Wenzel Addug - 2º DAW

// Tipos literales: solo se pueden usar estos valores exactos (Tema 5)
export type Grado = "Básico" | "Medio" | "Superior";

export type Familia = "Informática y Comunicaciones" | "Administración y Gestión" | "Hostelería y Turismo";

export type Curso = 1 | 2;

// Clase Modulo (Tema 6: clases, constructor y métodos)
export class Modulo {
    codigo: string;
    nombre: string;
    curso: Curso;
    horas: number;

    constructor(codigo: string, nombre: string, curso: Curso, horas: number) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.curso = curso;
        this.horas = horas;
    }
}

// Clase Ciclo
export class Ciclo {
    siglas: string;
    nombre: string;
    grado: Grado;
    familia: Familia;
    horasTotales: number;
    horasEmpresa: number;
    pagina: string;
    modulos: Modulo[];

    constructor(siglas: string, nombre: string, grado: Grado, familia: Familia,
                horasTotales: number, horasEmpresa: number, pagina: string, modulos: Modulo[]) {
        this.siglas = siglas;
        this.nombre = nombre;
        this.grado = grado;
        this.familia = familia;
        this.horasTotales = horasTotales;
        this.horasEmpresa = horasEmpresa;
        this.pagina = pagina;
        this.modulos = modulos;
    }

    // Horas que se hacen en el centro (el resto son en la empresa)
    horasCentro(): number {
        return this.horasTotales - this.horasEmpresa;
    }

    // Módulos de un curso (1º o 2º)
    modulosDelCurso(curso: Curso): Modulo[] {
        return filtrar<Modulo>(this.modulos, (modulo: Modulo): boolean => modulo.curso === curso);
    }

    // Suma de las horas de los módulos de un curso
    horasDelCurso(curso: Curso): number {
        let total: number = 0;
        for (const modulo of this.modulosDelCurso(curso)) {
            total = total + modulo.horas;
        }
        return total;
    }

    // ¿El nombre o las siglas contienen el texto buscado? (sin importar mayúsculas)
    coincide(texto: string): boolean {
        const buscado: string = texto.trim().toLowerCase();
        return this.siglas.toLowerCase().includes(buscado) || this.nombre.toLowerCase().includes(buscado);
    }
}

// Funciones genéricas (Tema 8): sirven para listas de cualquier tipo <T>

// Devuelve los elementos de la lista que cumplen la condición
export function filtrar<T>(lista: T[], cumple: (elemento: T) => boolean): T[] {
    const resultado: T[] = [];
    for (const elemento of lista) {
        if (cumple(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

// Devuelve el primer elemento de la lista, o undefined si está vacía
export function primero<T>(lista: T[]): T | undefined {
    return lista[0];
}

// Busca ciclos por familia ("Todas" = sin filtro) y por texto.
// "Todas" se añade a la unión de familias.
export function buscarCiclos(lista: Ciclo[], familia: Familia | "Todas", texto: string): Ciclo[] {
    return filtrar<Ciclo>(lista, (ciclo: Ciclo): boolean => {
        const familiaVale: boolean = familia === "Todas" || ciclo.familia === familia;
        return familiaVale && ciclo.coincide(texto);
    });
}
