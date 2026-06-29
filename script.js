const burgerBtn = document.getElementById('burger-btn') 
const nav = document.querySelector('.nav')
const navOverlay = document.querySelector('.nav-overlay') 

burgerBtn.addEventListener('click', () => { 
nav.classList.toggle('is-open')
const isOpen = nav.classList.contains('is-open')

burgerBtn.setAttribute(
    'aria-label',
    isOpen ? 'Закрити меню' : 'Відкрити меню', 
)
})

const navLinks = document.querySelectorAll('.nav-menu a') 
navLinks.forEach(link => { 
link.addEventListener('click', () => { 
nav.classList.remove('is-open') 
}) 
})

navOverlay.addEventListener('click', (event) => { 
nav.classList.remove('is-open')  
});