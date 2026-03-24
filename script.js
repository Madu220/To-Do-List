let tarefas = JSON.parse(localStorage.getItem("kanban")) || [];

function salvar() {
    localStorage.setItem("kanban", JSON.stringify(tarefas));
}

function addColunaBtn(status) {
    const input = document.getElementById(`input-${status}`);
    const texto = input.value.trim();

    if (!texto) return;

    tarefas.push({
        id: Date.now(),
        texto,
        status
    });

    input.value = "";
    salvar();
    renderizar();
}

function renderizar() {
    ["todo", "doing", "done"].forEach(col => {
        document.getElementById(col).innerHTML = "";
    });

    tarefas.forEach(tarefa => {
        const card = document.createElement("div");
        card.className = "card";
        card.draggable = true;
        card.id = tarefa.id;

        card.innerHTML = `
            <p onclick="editar(${tarefa.id})">${tarefa.texto}</p>
            <button onclick="remover(${tarefa.id})">×</button>
        `;

        card.addEventListener("dragstart", dragStart);
        card.addEventListener("dragend", dragEnd);

        document.getElementById(tarefa.status).appendChild(card);
    });
}

function editar(id) {
    const tarefa = tarefas.find(t => t.id === id);
    const novoTexto = prompt("Editar tarefa:", tarefa.texto);

    if (novoTexto !== null && novoTexto.trim() !== "") {
        tarefa.texto = novoTexto.trim();
        salvar();
        renderizar();
    }
}

function remover(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvar();
    renderizar();
}

function limparTudo() {
    localStorage.removeItem("kanban");
    tarefas = [];
    renderizar();
}

/* DRAG */
function dragStart(e) {
    e.dataTransfer.setData("id", e.target.id);
    e.target.classList.add("dragging");
}

function dragEnd(e) {
    e.target.classList.remove("dragging");
}

document.querySelectorAll(".lista").forEach(lista => {
    lista.addEventListener("dragover", e => e.preventDefault());

    lista.addEventListener("drop", e => {
        const id = e.dataTransfer.getData("id");

        const tarefa = tarefas.find(t => t.id == id);
        tarefa.status = lista.id;

        salvar();
        renderizar();
    });
});

renderizar();