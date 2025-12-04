document.addEventListener("DOMContentLoaded", () => {
    const dropMenu = document.getElementById('drop-menu' );
const moblieMenu = document.getElementById('moblie-menu' );
const trackingInput = document.getElementById('tracking-input');
const error = document.getElementById('error');
const form = document.querySelector('form')
console.log(trackingInput)

moblieMenu.addEventListener('click', () => {
    dropMenu.classList.toggle('hidden');
    dropMenu.classList.toggle('block')
})
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    console.log(trackingInput)
    if (trackingInput.value === "LX493820715AE") {
        window.location.replace("./details.html")
    }
    else{
        trackingInput.classList.add('border-red-600');
        trackingInput.classList.add('outline-red')
        error.classList.remove('hidden')
        error.classList.add('block')
    }
})
})
