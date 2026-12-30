function mostrar(idModal){
    document.getElementById(idModal).style.display = "block";
}



window.onclick = function(event){
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

document.body.classList.add('modal-open');





