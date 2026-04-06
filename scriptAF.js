const fotos = document.querySelectorAll('.album img');
const moldeGrande = document.querySelector('.imagem-grande');
const imagemGrande = document.querySelector('.imagem-grande img');
let voltar = document.querySelector('.voltar');
let anterior = document.querySelector('.anterior');
let proximo = document.querySelector('.proximo');
const contador = document.querySelector('#contador');
let indiceAtivo = 0;

fotos.forEach((foto, indice) =>{

    foto.addEventListener('click', () =>{
        indiceAtivo = indice;
    
    function atulizarContador(){
        contador.innerText = `${indiceAtivo + 1} / ${fotos.length}`;
    }
    for (let foto of fotos){
        foto.addEventListener('click', function(){
            moldeGrande.classList.add("active");
            imagemGrande.src = foto.src;
            atulizarContador();   
            voltar.onclick = () =>{ 
            moldeGrande.classList.remove("active");
            imagemGrande.src = "";
        }
        proximo.onclick = () =>{
        indiceAtivo++;

        if (indiceAtivo >= fotos.length){
            indiceAtivo = 0;
        }

        imagemGrande.src = fotos[indiceAtivo].src;
        atulizarContador();
        };
        anterior.onclick = () =>{
        indiceAtivo--;
        
        if (indiceAtivo < 0){
            indiceAtivo = fotos.length - 1;
        }

        imagemGrande.src = fotos[indiceAtivo].src;
        atulizarContador();
        }
    });
    };
});
});

document.addEventListener('keydown', (evento) =>{
    if(evento.key === 'Escape'){
      voltar.click();
    } if(evento.key === 'ArrowRight'){
       proximo.click(); 
    } if(evento.key === 'ArrowLeft'){
        anterior.click();
    }
});
