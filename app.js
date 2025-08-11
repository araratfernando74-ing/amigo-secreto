// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaAmigos = [];

//Declaramos la función agregarAmigo que se ejecutará al hacer clic en el botón "Añadir"
function agregarAmigo() {
    let nombreAmigo = document.getElementById("amigo").value;
    // Validamos que el nombre no esté vacío
    if (nombreAmigo !== "") {
        // Cargar el nombre en la lista
        listaAmigos.push(nombreAmigo);
        limpiarCaja();
        mostrarLista();
        
    }else{
        alert("Nombre invalido, por favor ingrese un nombre");
    }

    // Limpiar la caja de texto
function limpiarCaja() {
        document.getElementById("amigo").value = "";
        
    }
}


function mostrarLista() {
    let listaHTML = document.getElementById("listaAmigos");
    listaHTML.innerHTML = ""; // Limpiar la lista antes de mostrar los amigos

    // Mostrar los amigos en la lista
    for (let i = 0 ; i < listaAmigos.length; i++) {
        let elementoLista = document.createElement("li");
        elementoLista.textContent = listaAmigos[i];
        listaHTML.appendChild(elementoLista);
    }    

}
// Declaramos la función sortearAmigo que se ejecutará al hacer clic en el botón "Sortear"
function sortearAmigo() {
    if (listaAmigos.length < 2 ) {
        alert("Necesitas al menos 2 nombres para hacer el sorteo.");

    }else {   

        // Seleccionamos un amigo secreto al azar
        let amigoSecreto = Math.floor(Math.random() * listaAmigos.length);
        // Mostramos el resultado en la lista
        let listaHTML = document.getElementById("listaAmigos");
        listaHTML.innerHTML = ""; // Limpiar la lista antes de mostrar el resultado
        // Creamos un elemento de lista para mostrar el amigo secreto
        resultado.textContent = "Tu amigo secreto es: " + listaAmigos[amigoSecreto];
    
    }
    
}




   

                                      


