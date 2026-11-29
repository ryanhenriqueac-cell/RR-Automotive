// Central de atualizações RR: monta um quadro por produto a partir de catalogo.json
// e do arquivo de versão de cada produto (o do app é o mesmo que o kit RR consulta).
(async function () {
  const lista = document.getElementById("lista");
  const carregando = document.getElementById("carregando");
  const modelo = document.getElementById("modelo");

  const lerJson = async (caminho) => {
    const resposta = await fetch(caminho, { cache: "no-cache" });
    if (!resposta.ok) throw new Error(resposta.status);
    return resposta.json();
  };

  const formatarData = (texto) => {
    const data = new Date(texto + "T12:00:00");
    return isNaN(data) ? "" : "de " + data.toLocaleDateString("pt-BR");
  };

  let catalogo;
  try {
    catalogo = await lerJson("catalogo.json");
  } catch (erro) {
    carregando.textContent = "Não foi possível carregar as versões agora. Tente de novo em alguns minutos.";
    return;
  }

  const versoes = await Promise.all(
    catalogo.produtos.map((produto) => lerJson(produto.fonte).catch(() => null))
  );

  carregando.remove();
  catalogo.produtos.forEach((produto, i) => {
    const versao = versoes[i];
    const card = modelo.content.firstElementChild.cloneNode(true);
    const q = (seletor) => card.querySelector(seletor);

    card.id = produto.id;
    q(".upd-img").src = produto.imagem;
    q(".upd-img").alt = produto.nome;
    q(".upd-nome").textContent = produto.nome;
    q(".upd-resumo").textContent = produto.resumo;
    q(".upd-numero").textContent = versao ? versao.versionName : "Em breve";
    q(".upd-data").textContent = versao && versao.date ? formatarData(versao.date) : "";

    if (versao && versao.notes) {
      q(".upd-notas").hidden = false;
      q(".upd-notas p").textContent = versao.notes;
    }

    produto.como.forEach((passo) => {
      const item = document.createElement("li");
      item.textContent = passo;
      q(".upd-como ol").appendChild(item);
    });

    if (versao && versao.url) {
      const baixar = q(".upd-baixar");
      // url relativa ao arquivo de versão (ex.: "rr-automotive-0.2.0.apk" dentro de app/)
      baixar.href = new URL(versao.url, new URL(produto.fonte, location.href)).href;
      baixar.textContent = produto.botao;
      baixar.setAttribute("download", "");
      baixar.hidden = false;
      if (versao.sha256) {
        q(".upd-sha").textContent = "SHA-256: " + versao.sha256;
        q(".upd-sha").hidden = false;
      }
    } else {
      q(".upd-indisponivel").hidden = false;
    }

    lista.appendChild(card);
  });
})();
