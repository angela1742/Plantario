

const btnPlantas = document.getElementById("btnPlantas");

btnPlantas.addEventListener("click", function() {
    document.getElementById("plantas").scrollIntoView({
        behavior: "smooth"
    });
});

const API_URL = "https://plantario-api-jrce.onrender.com";

async function carregarPlantas() {
    const lista = document.getElementById("listaPlantas");

    try {
        const resposta = await fetch(`${API_URL}/plantas`);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar as plantas.");
        }

        const dados = await resposta.json();

        lista.innerHTML = "";

        if (dados.plantas.length === 0) {
            lista.innerHTML = "<p>Nenhuma planta cadastrada.</p>";
            return;
        }

        dados.plantas.forEach(planta => {
            const card = document.createElement("div");
            card.classList.add("card-planta");

            card.innerHTML = `
                <h3>${planta.nome}</h3>
                <p>Espécie: ${planta.especie}</p>
                <p>Local: ${planta.local}</p>
                <p>Data de plantio: ${planta.data_plantio}</p>

                <button onclick="editarPlanta(${planta.id})">
                    Editar
                </button>

                <button onclick="excluirPlanta(${planta.id})">
                    Excluir
                </button>

                <button onclick="carregarRegistros(${planta.id})">
                    Ver registros
                </button>

                <button onclick="carregarCuidados(${planta.id})">
                    Ver cuidados
                </button>
            `;

            lista.appendChild(card);
        });

    } catch (erro) {
        lista.innerHTML = `<p>${erro.message}</p>`;
    }
}


const formPlanta = document.getElementById("formPlanta");

formPlanta.addEventListener("submit", async function(event) {
    event.preventDefault();

    const planta = {
        nome: document.getElementById("nome").value,
        especie: document.getElementById("especie").value,
        data_plantio: document.getElementById("data_plantio").value,
        local: document.getElementById("local").value
    };

    const mensagem = document.getElementById("mensagemCadastro");

    try {
        const resposta = await fetch(`${API_URL}/plantas`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(planta)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao cadastrar a planta."
            );
        }

        mensagem.textContent = "Planta cadastrada com sucesso!";
        mensagem.style.color = "green";

        formPlanta.reset();

        await carregarPlantas();

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.style.color = "red";
    }
});


carregarPlantas();


async function editarPlanta(id) {
    const nome = prompt("Novo nome da planta:");
    const especie = prompt("Nova espécie:");
    const data_plantio = prompt("Nova data de plantio (AAAA-MM-DD):");
    const local = prompt("Novo local:");

    if (!nome || !especie || !data_plantio || !local) {
        alert("Todos os campos são obrigatórios.");
        return;
    }

    const planta = {
        nome,
        especie,
        data_plantio,
        local
    };

    try {
        const resposta = await fetch(`${API_URL}/plantas/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(planta)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao editar a planta."
            );
        }

        alert("Planta atualizada com sucesso!");

        await carregarPlantas();

    } catch (erro) {
        alert(erro.message);
    }
}


async function excluirPlanta(id) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir esta planta?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/plantas/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            const dados = await resposta.json();

            throw new Error(
                dados.detail || "Erro ao excluir a planta."
            );
        }

        alert("Planta excluída com sucesso!");

        await carregarPlantas();

    } catch (erro) {
        alert(erro.message);
    }
}


async function carregarRegistros(plantaId) {
    const lista = document.getElementById("listaRegistros");

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/registros`
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao carregar registros."
            );
        }

        lista.innerHTML = "";

        if (dados.length === 0) {
            lista.innerHTML = "<p>Nenhum registro encontrado.</p>";
            return;
        }

        dados.forEach(registro => {
            const card = document.createElement("div");

            card.classList.add("card-planta");

            card.innerHTML = `
                <h3>Registro ${registro.id_registro}</h3>
                <p>Data: ${registro.data_registro}</p>
                <p>Altura: ${registro.altura ?? "Não informada"} cm</p>
                <p>Descrição: ${registro.descricao}</p>

                <button onclick="editarRegistro(${plantaId}, ${registro.id_registro})">
                    Editar registro
                </button>

                <button onclick="excluirRegistro(${plantaId}, ${registro.id_registro})">
                    Excluir registro
                </button>
            `;

            lista.appendChild(card);
        });

    } catch (erro) {
        lista.innerHTML = `<p>${erro.message}</p>`;
    }
}


async function excluirRegistro(plantaId, registroId) {
    const confirmar = confirm(
        "Deseja realmente excluir este registro?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/registros/${registroId}`,
            {
                method: "DELETE"
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao excluir registro."
            );
        }

        alert("Registro excluído com sucesso!");

        await carregarRegistros(plantaId);

    } catch (erro) {
        alert(erro.message);
    }
}


const formRegistro = document.getElementById("formRegistro");

formRegistro.addEventListener("submit", async function(event) {
    event.preventDefault();

    const plantaId = document.getElementById("planta_id").value;

    const registro = {
        planta_id: Number(plantaId),
        data_registro: document.getElementById("data_registro").value,
        altura: document.getElementById("altura").value
            ? Number(document.getElementById("altura").value)
            : null,
        descricao: document.getElementById("descricao").value
    };

    const mensagem = document.getElementById("mensagemRegistro");

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/registros`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(registro)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao cadastrar registro."
            );
        }

        mensagem.textContent = "Registro cadastrado com sucesso!";
        mensagem.style.color = "green";

        formRegistro.reset();

        await carregarRegistros(plantaId);

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.style.color = "red";
    }
});


async function editarRegistro(plantaId, registroId) {
    const data_registro = prompt("Nova data (AAAA-MM-DD):");
    const alturaTexto = prompt("Nova altura (cm):");
    const descricao = prompt("Nova descrição:");

    if (data_registro === null || alturaTexto === null || descricao === null) {
        return;
    }

    if (!data_registro || !descricao.trim()) {
        alert("A data e a descrição são obrigatórias.");
        return;
    }

    const registro = {
        data_registro,
        altura: alturaTexto.trim() === ""
            ? null
            : Number(alturaTexto),
        descricao
    };

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/registros/${registroId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(registro)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao editar registro."
            );
        }

        alert("Registro atualizado com sucesso!");

        await carregarRegistros(plantaId);

    } catch (erro) {
        alert(erro.message);
    }
}



const formCuidado = document.getElementById("formCuidado");

formCuidado.addEventListener("submit", async function(event) {
    event.preventDefault();

    const plantaId = document.getElementById("planta_cuidado_id").value;

    const cuidado = {
        planta_id: Number(plantaId),
        tipo: document.getElementById("tipo").value,
        descricao: document.getElementById("descricao_cuidado").value,
        data_cuidado: document.getElementById("data_cuidado").value
    };

    const mensagem = document.getElementById("mensagemCuidado");

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/cuidados`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(cuidado)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            const detalhes = Array.isArray(dados.detail)
                ? dados.detail.map(item => item.msg).join(" ")
                : dados.detail;

            throw new Error(
                detalhes || "Erro ao cadastrar cuidado."
            );
        }

        mensagem.textContent = "Cuidado cadastrado com sucesso!";
        mensagem.style.color = "green";

        formCuidado.reset();

        await carregarCuidados(plantaId);

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.style.color = "red";
    }
});



async function carregarCuidados(plantaId) {
    const lista = document.getElementById("listaCuidados");

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/cuidados`
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao carregar cuidados."
            );
        }

        lista.innerHTML = "";

        if (dados.length === 0) {
            lista.innerHTML = "<p>Nenhum cuidado encontrado.</p>";
            return;
        }

        dados.forEach(cuidado => {
            const card = document.createElement("div");

            card.classList.add("card-planta");

            card.innerHTML = `
                <h3>${cuidado.tipo}</h3>
                <p>Data: ${cuidado.data_cuidado}</p>
                <p>Descrição: ${cuidado.descricao}</p>

                <button onclick="editarCuidado(${plantaId}, ${cuidado.id_cuidado})">
                    Editar cuidado
                </button>

                <button onclick="excluirCuidado(${plantaId}, ${cuidado.id_cuidado})">
                    Excluir cuidado
                </button>
            `;

            lista.appendChild(card);
        });

    } catch (erro) {
        lista.innerHTML = `<p>${erro.message}</p>`;
    }
}

async function editarCuidado(plantaId, cuidadoId) {
    const tipo = prompt("Novo tipo de cuidado:");
    const descricao = prompt("Nova descrição:");
    const data_cuidado = prompt("Nova data (AAAA-MM-DD):");

    if (tipo === null || descricao === null || data_cuidado === null) {
        return;
    }

    if (!tipo.trim() || !descricao.trim() || !data_cuidado) {
        alert("Todos os campos são obrigatórios.");
        return;
    }

    const cuidado = {
        tipo,
        descricao,
        data_cuidado
    };

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/cuidados/${cuidadoId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(cuidado)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao editar cuidado."
            );
        }

        alert("Cuidado atualizado com sucesso!");

        await carregarCuidados(plantaId);

    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirCuidado(plantaId, cuidadoId) {
    const confirmar = confirm(
        "Deseja realmente excluir este cuidado?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(
            `${API_URL}/plantas/${plantaId}/cuidados/${cuidadoId}`,
            {
                method: "DELETE"
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.detail || "Erro ao excluir cuidado."
            );
        }

        alert("Cuidado excluído com sucesso!");

        await carregarCuidados(plantaId);

    } catch (erro) {
        alert(erro.message);
    }
}
