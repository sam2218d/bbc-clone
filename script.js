document.addEventListener('DOMContentLoaded', () => {

    const menuicon = document.getElementById('topBarLeft');
    const closeIcon = document.getElementById('close-icon');
    const sideBar = document.getElementById('sidebar');

    menuicon.addEventListener('click', () => {
        sideBar.classList.add('show');
    });

    closeIcon.addEventListener('click', () => {
        sideBar.classList.remove('show');
    });

});