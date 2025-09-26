function obtenerActividad(dia) {
    const actividades = {
        lunes: "Debo atender un cliente específico.",
        martes: "Visito una agencia fuera de la ciudad.",
        miércoles: "Debo llevar a mi hija al ballet.",
        jueves: "Debo priorizar entregas de desarrollo.",
        viernes: "Debo atender problemas de manera remota.",
        sábado: "Debo hacer lo que mi esposa quiera.",
        domingo: "Día libre, sin actividades asignadas."
    };
    return actividades[dia.toLowerCase()] || "Día no válido.";
}

document.getElementById("btnRecordar").addEventListener("click", () => {
    const dia = document.getElementById("dia").value.trim().toLowerCase();
    const mensaje = document.getElementById("mensaje").value.trim();
    const actividad = obtenerActividad(dia);

    document.getElementById("resultado").innerText =
        `Hoy es ${dia}. ${actividad} ${mensaje ? "Nota: " + mensaje : ""}`;
});
