
let tareas = JSON.parse(localStorage.getItem("misTareas")) || [];

let filtroActual = "Todas";

function guardar() {
    localStorage.setItem("misTareas", JSON.stringify(tareas));
}

function agregarTarea() {
    let nombre = document.getElementById("nombre").value.trim();
    let descripcion = document.getElementById("descripcion").value.trim();
    let fecha = document.getElementById("fecha").value;
    let prioridad = document.getElementById("prioridad").value;

    if (nombre === "") {
        alert("Escribe el nombre de tu tarea");
        return;
    }

    tareas.push({
        id: Date.now(),
        nombre,
        descripcion,
        fecha,
        prioridad,
        completada: false
    });

    guardar();
    mostrar();

    document.getElementById("nombre").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("fecha").value = "";
}

function completar(id) {
    tareas = tareas.map(t => {
        if (t.id === id) {
            t.completada = !t.completada;
        }
        return t;
    });

    guardar();
    mostrar();
}

function eliminar(id) {
    if (confirm("¿Eliminar esta tarea?")) {
        tareas = tareas.filter(t => t.id !== id);
        guardar();
        mostrar();
    }
}

function filtrar(tipo) {
    filtroActual = tipo;
    mostrar();
}

function mostrar() {
    let lista = document.getElementById("lista");

    let pendientes = tareas.filter(t => !t.completada);
    let hechas = tareas.filter(t => t.completada);

    document.getElementById("total").textContent = tareas.length;
    document.getElementById("pendientes").textContent = pendientes.length;
    document.getElementById("hechas").textContent = hechas.length;

    let visibles = tareas.filter(t => {
        if (filtroActual === "Pendientes") return !t.completada;
        if (filtroActual === "Completadas") return t.completada;
        return true;
    });

    lista.innerHTML = "";

    if (visibles.length === 0) {
        lista.innerHTML = '<p class="vacio">No tienes tareas aquí.</p>';
        return;
    }

    visibles.forEach(t => {
        let tarjeta = document.createElement("div");
        tarjeta.className = "tarea" + (t.completada ? " completada" : "");

        let titulo = document.createElement("h3");
        titulo.textContent = t.nombre;

        let descripcion = document.createElement("p");
        descripcion.textContent = t.descripcion || "Sin descripción";

        let fecha = document.createElement("p");
        fecha.textContent = t.fecha ? "Entrega: " + t.fecha : "Sin fecha";

        let prioridad = document.createElement("p");
        prioridad.className = "prioridad " + t.prioridad.toLowerCase();
        prioridad.textContent = "Prioridad: " + t.prioridad;

        let botones = document.createElement("div");
        botones.className = "botones";

        let terminar = document.createElement("button");
        terminar.className = "completar";
        terminar.textContent = t.completada ? "Deshacer" : "Completar";
        terminar.onclick = () => completar(t.id);

        let borrar = document.createElement("button");
        borrar.className = "eliminar";
        borrar.textContent = "Eliminar";
        borrar.onclick = () => eliminar(t.id);

        botones.append(terminar, borrar);
        tarjeta.append(titulo, descripcion, fecha, prioridad, botones);
        lista.appendChild(tarjeta);
    });
}

mostrar();
