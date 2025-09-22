const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const colunas = document.querySelectorAll(".coluna .cards");
const primeiraColuna = document.getElementById("novas");

function atualizarTotal(coluna) {
  const totalCards = coluna.children.length;
  const elementoTotal = coluna.parentNode.querySelector('.total');
  elementoTotal.textContent = `Total: ${totalCards}`;
}

colunas.forEach(coluna => {
  atualizarTotal(coluna);
});

btnAdicionar.addEventListener("click", () => {
  const textoTarefa = inputTarefa.value.trim();

  if (textoTarefa !== "") {
    const novoCard = document.createElement("div");
    novoCard.className = "card";
    novoCard.setAttribute("draggable", true);
    novoCard.textContent = textoTarefa;
    novoCard.id = `tarefa-${Date.now()}`; 

    novoCard.addEventListener("dragstart", (evento) => {
      evento.dataTransfer.setData("text/plain", evento.target.id);
      setTimeout(() => {
        novoCard.classList.add("arrastando");
      }, 0);
    });

    novoCard.addEventListener("dragend", () => {
      novoCard.classList.remove("arrastando");
    });

    primeiraColuna.appendChild(novoCard);

    atualizarTotal(primeiraColuna);

    inputTarefa.value = "";
  }
});

colunas.forEach((coluna) => {
  coluna.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    const arrastando = document.querySelector(".arrastando");
    const apos = getArrastadoAposElemento(coluna, evento.clientY);
    if (apos == null) {
      coluna.appendChild(arrastando);
    } else {
      coluna.insertBefore(arrastando, apos);
    }
  });

  coluna.addEventListener("drop", (evento) => {
    evento.preventDefault();
    const idItem = evento.dataTransfer.getData("text/plain");
    const itemArrastado = document.getElementById(idItem);

    const colunaOrigem = itemArrastado.parentNode;

    coluna.appendChild(itemArrastado);

    atualizarTotal(coluna);
    if (colunaOrigem !== coluna) {
      atualizarTotal(colunaOrigem);
    }
  });
});

function getArrastadoAposElemento(coluna, y) {
  const cards = [...coluna.querySelectorAll(".card:not(.arrastando)")];

  return cards.reduce(
    (maisProximo, card) => {
      const box = card.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > maisProximo.offset) {
        return { offset: offset, element: card };
      } else {
        return maisProximo;
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}