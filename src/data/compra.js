export { peliculas } from "./peliculas";
export const ciudades = [
    { nombre: "Lima", cines: ["CP Alcázar", "CP Brasil", "CP Canto Grande", "CP Centro Cívico"] },
    { nombre: "Arequipa", cines: ["CP Arequipa Mall Plaza", "CP Arequipa Paseo Central", "CP Arequipa Real Plaza"] },
    { nombre: "Cajamarca", cines: ["CP Cajamarca"] },
    { nombre: "Cusco", cines: ["CP Cusco Real Plaza"] },
];
export const formatos = ["2D Doblada", "2D Subtitulada", "3D Doblada"];
export const horarios = [
    { hora: "13:10", formato: "2D Doblada" },
    { hora: "16:00", formato: "2D Doblada" },
    { hora: "19:30", formato: "2D Doblada" },
    { hora: "15:20", formato: "2D Subtitulada" },
    { hora: "21:45", formato: "2D Subtitulada" },
    { hora: "17:40", formato: "3D Doblada" },
    { hora: "20:50", formato: "3D Doblada" },
];
export const tiposEntrada = [
    { id: "general", nombre: "General", detalle: "Desde 12 años", precio: 18 },
    { id: "ninos", nombre: "Niños", detalle: "Hasta 11 años", precio: 14 },
    { id: "mayores", nombre: "Adulto mayor", detalle: "Desde 60 años", precio: 12 },
];
export const maximoEntradas = 8;
export const filasAsientos = ["A", "B", "C", "D", "E", "F", "G"];
export const columnasAsientos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const asientosOcupados = ["B4", "B5", "C6", "D3", "D4", "E8", "F5", "F6", "G1", "G2"];
const nombresDias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const nombresMeses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export function generarFechas() {
    const lista = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        let dia = nombresDias[d.getDay()];
        if (i === 0) dia = "Hoy";
        if (i === 1) dia = "Mañana";
        lista.push({ id: d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(), dia, numero: d.getDate(), texto: nombresDias[d.getDay()] + " " + d.getDate() + " " + nombresMeses[d.getMonth()] });
    }
    return lista;
}
