const lista = document.querySelector("#lista");
const campoPesquisa = document.querySelector("#pesquisa");
const campoTema = document.querySelector("#tema");
const total = document.querySelector("#total");
const limpar = document.querySelector("#limpar");


const oradores = [
  
  {
    nome: "Ana Silva", tema: "IA", empresa: "TechLab"
  },

  {
    nome: "João Costa", tema: "Web", empresa: "DevHub"

  },

  {
    nome: "Matos Costa", tema: "Web", empresa: "Ddsad"

  },

  {
    nome: "Duarte Costa", tema: "Web", empresa: "532Dda"

  },


  {

    nome: "Maria Lopes", tema: "IA", empresa: "DataLab"
  },


  {
    nome: "Rui Santos", tema: "Cibersegurança", empresa: "SecureLab"
  },



];


oradores.forEach(orador => {
  orador.nome = orador.nome.trim();
  orador.tema = orador.tema.trim();
  orador.empresa = orador.empresa.trim();
}
);



const oradoresIA = oradores.filter(orador => {
  return orador.tema === "IA";
});


function apresentarOradores(dados) {
  lista.replaceChildren();
  total.textContent = `${dados.length} resultado(s)`;

  if (dados.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhum orador encontrado.";
    lista.append(aviso);
    return;
  }

  dados.forEach(orador => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao");
    const nome = document.createElement("h2");
    nome.textContent = orador.nome;
    const tema = document.createElement("p");
    tema.textContent = orador.tema;
    const empresa = document.createElement("p");
    empresa.textContent = orador.empresa;
    cartao.append(nome, tema, empresa);
    lista.append(cartao);
  });
}


function atualizar() {
  const pesquisa = campoPesquisa.value.trim().toLowerCase();
  const tema = campoTema.value;

  const resultados = oradores.filter(orador => {
    
    const nomeValido = orador.nome.toLowerCase()
      .includes(pesquisa);
    const temaValido = tema === "" || orador.tema === tema;
    return nomeValido && temaValido;
  });

  apresentarOradores(resultados);
}

campoPesquisa.addEventListener("input", atualizar);
campoTema.addEventListener("change", atualizar);

limpar.addEventListener("click", () => {
  campoPesquisa.value = "";
  campoTema.value = "";
  atualizar();
});

atualizar();

