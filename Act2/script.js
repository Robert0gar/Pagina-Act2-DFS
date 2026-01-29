const input = document.getElementById('tareaInput');
const boton = document.getElementById('btnAgregar');
const lista = document.getElementById('listaTareas');
const mensaje = document.getElementById('mensaje');

class Tarea {
    constructor(nombre) {
        this.id = Date.now();
        this.nombre = nombre;
        this.completada = false;
    }

    toggleEstado() {
        this.completada = !this.completada;
    }

    editar(nuevoNombre) {
        this.nombre = nuevoNombre;
    }
}

class GestorDeTareas {
    constructor() {
        this.tareas = [];
    }

    agregar(nombre) {
        const tarea = new Tarea(nombre);
        this.tareas.push(tarea);
    }

    eliminar(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
    }

    obtenerTodas() {
        return this.tareas;
    }
}

const gestor = new GestorDeTareas();

const renderTareas = () => {
    lista.innerHTML = '';

    gestor.obtenerTodas().forEach(tarea => {
        const li = document.createElement('li');

        li.innerHTML = `
            <span class="${tarea.completada ? 'completada' : ''}">
                ${tarea.nombre}
            </span>
            <div>
                <button class="editar">Editar</button>
                <button class="eliminar">Eliminar</button>
            </div>
        `;

        li.querySelector('.editar').addEventListener('click', () => {
            const nuevoNombre = prompt('Editar tarea:', tarea.nombre);
            if (nuevoNombre && nuevoNombre.trim() !== '') {
                tarea.editar(nuevoNombre);
                renderTareas();
            }
        });

        li.querySelector('.eliminar').addEventListener('click', () => {
            gestor.eliminar(tarea.id);
            renderTareas();
        });

        li.querySelector('span').addEventListener('click', () => {
            tarea.toggleEstado();
            renderTareas();
        });

        lista.appendChild(li);
    });
};

boton.addEventListener('click', () => {
    const texto = input.value.trim();

    if (texto === '') {
        mensaje.textContent = 'No puedes agregar una tarea vacía';
        return;
    }

    mensaje.textContent = '';
    gestor.agregar(texto);
    input.value = '';
    renderTareas();
});
