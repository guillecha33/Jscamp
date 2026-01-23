const boton = document.querySelector('#boton-importante');

// if (boton !== null) {
//     boton.addEventListener('click', function() {
//         boton.textContent = '¡Aplicado!'
//         boton.classList.add('is-applied')
//         boton.disabled = true
//     })
// }

const botones = document.querySelectorAll('.button-apply-job');
 // devuelve un ModeList (array-like) con todos los botones 
 // que encuentre
 // o una lista vacia [] si no encuentra ninguno

// botones.forEach(boton => {
//     boton.addEventListener('click', function() {
//         boton.textContent = '¡Aplicado!'
//         boton.classList.add('is-applied')
//         boton.disabled = true
//     });  
// });

const jobsListingSection = document.querySelector('.jobs-listings');


    jobsListingSection?.addEventListener('click', function(event) {
        const element = event.target;

        if (element.classList.contains('button-apply-job')) {
            element.textContent = '¡Aplicado!'
            element.classList.add('is-applied')
            element.disabled = true
        }
    })




const filterTechnology = document.querySelector('#filter-technology')

filterTechnology.addEventListener('change', function () {
  console.log(filterTechnology.value)
})