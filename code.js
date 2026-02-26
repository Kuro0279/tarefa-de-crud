const contas = document.getElementById("contas")
const nome = document.getElementById("inputNome").value;
const email = document.getElementById("inputEmail").value;

fetch("https://crudcrud.com/api/0b23cce8b0544550b6b3b2c4c9460cd4/contas")
.then(resposta => resposta.json())
.then((listaContas) => {
    listaContas.forEach(conta => {
        const item = document.createElement("tr");
        item.innerHTML = `<li id="${nome._id}">Nome: ${nome}; E-mail: ${email}; <button onclick="excluir('${nome._id}')">EXCLUIR</button></li>`;
        contas.appendChild(item);
    })
})

document.getElementById("add").addEventListener("click", ()=>{
    const nome = document.getElementById("inputNome").value;
    const email = document.getElementById("inputEmail").value;
    fetch("https://crudcrud.com/api/0b23cce8b0544550b6b3b2c4c9460cd4/contas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nome: nome, email: email})
    })
    .then(resposta => resposta.json())
    .then((listaContas) => {
            const item = document.createElement("tr");
            item.innerHTML = `<li id="${nome._id}">Nome: ${nome}; E-mail: ${email}; <button onclick="excluir('${nome._id}')">EXCLUIR</button></li>`;
            contas.appendChild(item);
        })
    })

function excluir(id) {
    fetch("https://crudcrud.com/api/0b23cce8b0544550b6b3b2c4c9460cd4/contas/" + id, {
        method: "DELETE"
    })
    const remover = document.getElementById(id).remove();
}