const btnMenu = document.getElementById('btn-menu');

const menuNav = document.getElementById('menu-nav')

btnMenu.addEventListener('click', () => {
    menuNav.classList.toggle('active')

})

menuNav.addEventListener('click', (e) => {
    if( e.target === menuNav ){
        menuNav.classList.remove('active')
    }
})
