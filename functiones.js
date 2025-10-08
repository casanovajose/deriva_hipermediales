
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