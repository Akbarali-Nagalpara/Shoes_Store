

let burger = document.querySelector('.burger')
let navbar = document.querySelector('.s-nav-main')


burger.addEventListener('click', () => {
    navbar.classList.toggle('h-nav')
    navbar.classList.toggle('v-nav')
})

