// Sistema de Tema 
document.addEventListener('DOMContentLoaded', function() {
    // Verifica o tema salvo
    const temaSalvo = localStorage.getItem('tema-site');
    
    // Aplica o tema salvo ou usa o claro como padrão
    if (temaSalvo === 'escuro') {
        document.documentElement.classList.add('dark-theme');
    } else {
        document.documentElement.classList.add('light-theme');
    }
    
    // Só cria controles na página inicial
    if (isPaginaInicial()) {
        criarControlesTema();
    }
});

function isPaginaInicial() {
    const path = window.location.pathname;
    return path === '/' || path.endsWith('index.html') || path.endsWith('/');
}

function criarControlesTema() {
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'theme-controls';
    
    // Botão de Chuva
    const botaoChuva = document.createElement('button');
    botaoChuva.className = 'theme-btn';
    botaoChuva.id = 'botao-chuva';
    botaoChuva.innerHTML = '🌧️';
    botaoChuva.title = 'Iniciar/Parar Chuva de Blocos';
    
    // Botão de Tema ÚNICO
    const botaoTema = document.createElement('button');
    botaoTema.className = 'theme-btn';
    botaoTema.id = 'botao-tema';
    
    // Define ícone inicial baseado no tema atual
    const temaAtual = localStorage.getItem('tema-site') || 'claro';
    if (temaAtual === 'claro') {
        botaoTema.innerHTML = '🌙';
        botaoTema.title = 'Mudar para tema escuro';
    } else {
        botaoTema.innerHTML = '☀️';
        botaoTema.title = 'Mudar para tema claro';
    }
    
    // Evento do botão de tema
    botaoTema.addEventListener('click', function() {
        const html = document.documentElement;
        const temaAtual = localStorage.getItem('tema-site') || 'claro';
        const novoTema = temaAtual === 'claro' ? 'escuro' : 'claro';
        
        // Alterna as classes
        html.classList.remove('light-theme', 'dark-theme');
        html.classList.add(novoTema === 'escuro' ? 'dark-theme' : 'light-theme');
        
        // Atualiza localStorage
        localStorage.setItem('tema-site', novoTema);
        
        // Atualiza o ícone do botão
        if (novoTema === 'claro') {
            botaoTema.innerHTML = '🌙';
            botaoTema.title = 'Mudar para tema escuro';
        } else {
            botaoTema.innerHTML = '☀️';
            botaoTema.title = 'Mudar para tema claro';
        }
    });
    
    // Evento do botão de chuva
    botaoChuva.addEventListener('click', function() {
        if (window.chuvaGlobal) {
            window.chuvaGlobal.alternarChuva();
        }
    });
    
    controlsDiv.appendChild(botaoChuva);
    controlsDiv.appendChild(botaoTema);
    document.body.appendChild(controlsDiv);
    
    // Atualiza estado inicial da chuva
    atualizarEstadoChuva();
}

function atualizarEstadoChuva() {
    const botaoChuva = document.getElementById('botao-chuva');
    if (botaoChuva) {
        const chuvaAtiva = localStorage.getItem('chuva-ativa') === 'true';
        if (chuvaAtiva) {
            botaoChuva.classList.remove('inativo');
        } else {
            botaoChuva.classList.add('inativo');
        }
    }
}