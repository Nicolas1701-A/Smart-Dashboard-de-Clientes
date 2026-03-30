// 1. O ESTADO (A única fonte da verdade)
let state = {
    clientes: [
    { id: 1, nome: "João Exemplo", plano: "Premium" },
    { id: 2, nome: "Maria Teste", plano: "Free" }
    ]
    };
    // 2. FUNÇÃO DE RENDERIZAÇÃO (Torna o App Reativo)
    function render() {
    const app = document.getElementById('app');
    if (state.clientes.length === 0) {
    app.innerHTML = `
    <div class="alert alert-info animate__animated
    animate__fadeIn">
    Nenhum cliente cadastrado ainda.
    </div>`;
    return;
    }
    app.innerHTML = `
    <div class="row row-cols-1 row-cols-md-2 g-4">
    ${state.clientes.map(cliente => `
    <div class="col animate__animated animate__backInUp"
    id="card-${cliente.id}">
    
    <div class="card h-100 shadow-sm border-0 client-
    card">
    
    <div class="card-body d-flex justify-content-
    between align-items-start">
    
    <div>
    <h6 class="mb-1">${cliente.nome}</h6>
    <span class="badge badge-
    ${cliente.plano.toLowerCase()}">${cliente.plano}</span>
    </div>
    
    <button class="btn btn-outline-danger btn-
    sm" onclick="removerCliente(${cliente.id})">
    
    &times;
    </button>
    </div>
    </div>
    </div>
    `).join('')}
    </div>
    `;
    }
    // 3. AÇÕES (Mudam o estado)
    
    document.getElementById('cadastroForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const novoCliente = {
    id: Date.now(), // Gera um ID único baseado no tempo
    nome: document.getElementById('nome').value,
    plano: document.getElementById('plano').value
    };
    // Atualiza o estado
    state.clientes.push(novoCliente);
    // Limpa o formulário
    e.target.reset();
    // Re-renderiza a interface
    render();
    });
    window.removerCliente = (id) => {
    const elemento = document.getElementById(`card-${id}`);
    // Adiciona animação de saída antes de remover do estado
    elemento.classList.add('animate__animated',
    'animate__fadeOutRight');
    // Espera a animação terminar para atualizar o estado
    setTimeout(() => {
    state.clientes = state.clientes.filter(c => c.id !== id);
    render();
    }, 500);
    };
    // Inicialização
    render();