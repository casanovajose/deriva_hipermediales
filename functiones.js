document.addEventListener('DOMContentLoaded', () => {
    const listaItems = document.querySelectorAll('.lista li');
    const anotaciones = document.querySelector('.anotaciones');
    const containerId = document.querySelector('.contenedor').id;
    const anotacionesFoto = localStorage.getItem(containerId);

    anotaciones.textContent = anotacionesFoto ? anotacionesFoto : "";


    listaItems.forEach(item => {
        item.addEventListener('click', () => {
            const nuevoItem = document.createElement('li');
            nuevoItem.textContent = item.textContent;
            nuevoItem.className = item.className; // Copy the class for consistent styling
            anotaciones.appendChild(nuevoItem);
            localStorage.setItem(containerId, anotaciones.textContent)
        });
    });
});
