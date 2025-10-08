
const listaItems = document.querySelectorAll('.lista li');
const anotaciones = document.querySelector('.anotaciones');
const containerId = document.querySelector('.contenedor').id;
const anotacionesFoto = localStorage.getItem(containerId);

anotaciones.textContent = anotacionesFoto ? anotacionesFoto : "";


listaItems.forEach(item => {
    item.addEventListener('click', () => {
        const anotacion = `${anotaciones.textContent} ${item.textContent}`;
        anotaciones.textContent = anotacion;
        localStorage.setItem(containerId,  anotacion);
    });
});

// Minimal album loader
if (document.querySelector('.album-grid')) {
    ['origen','el-mar','invierno','carnaval','desconocido','fantasmagorico'].forEach(key => {
        const caption = document.querySelector(`#${key} .anotaciones`);
        if (caption) caption.textContent = localStorage.getItem(key) || '';
    });
}