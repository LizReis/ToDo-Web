var botao = document.querySelector("button");

botao.addEventListener("click", function (){
    let valorInput = document.querySelector("input").value;

    if(valorInput == ""){
        alert("Digite algo no campo de tarefas");
    }else{
        let li = document.createElement("li");
        li.innerHTML = valorInput + "<span onclick='deletar(this)' style='cursor: pointer'>❌</span>";

        document.querySelector("ul").appendChild(li);

        valorInput = "";
    }
    
});


function deletar(li){
    li.parentElement.remove();
};

