// Perguntas do quiz - Apenas 5 para ser breve e educativo
const perguntas = [
    {
        pergunta: "🧠 Qual é a função principal de uma variável em programação?",
        opcoes: [
            "Armazenar dados que podem ser usados e modificados",
            "Fazer cálculos matemáticos complexos",
            "Criar animações coloridas", 
            "Conectar à internet"
        ],
        resposta: 0
    },
    {
        pergunta: "🔄 No Scratch, o que é um 'loop' ou repetição?",
        opcoes: [
            "Um tipo de personagem que gira",
            "Um som que se repete continuamente",
            "Um bloco que repete ações várias vezes",
            "Um erro no código"
        ],
        resposta: 2
    },
    {
        pergunta: "🎮 No jogo 'Salve o Sapo', o que acontece quando clicamos no fantasma?",
        opcoes: [
            "O sapo comemora dançando",
            "O jogo termina automaticamente", 
            "Ele some e reaparece em outro lugar",
            "A velocidade diminui"
        ],
        resposta: 2
    },
    {
        pergunta: "💡 O que é 'pensamento computacional'?",
        opcoes: [
            "Uma forma de resolver problemas de maneira lógica e organizada",
            "Pensar como um computador literalmente",
            "Programar sem usar o teclado",
            "Um tipo de linguagem de programação"
        ],
        resposta: 0
    },
    {
        pergunta: "🚀 Qual é o principal objetivo do nosso projeto de extensão?",
        opcoes: [
            "Criar jogos para ganhar dinheiro", 
            "Substituir as aulas regulares da escola",
            "Ensinar apenas alunos talentosos",
            "Democratizar o acesso ao conhecimento em programação"
        ],
        resposta: 3
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respostaSelecionada = null;

function iniciarQuiz() {
    document.getElementById('tela-inicial').classList.remove('ativa');
    document.getElementById('tela-perguntas').classList.add('ativa');
    mostrarPergunta();
}

function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    
    // Atualizar contador e progresso
    document.getElementById('numero-pergunta').textContent = perguntaAtual + 1;
    document.getElementById('barra-progresso').style.width = `${((perguntaAtual + 1) / perguntas.length) * 100}%`;
    
    // Mostrar pergunta
    document.getElementById('pergunta-texto').textContent = pergunta.pergunta;
    
    // Criar opções
    const opcoesContainer = document.getElementById('opcoes-container');
    opcoesContainer.innerHTML = '';
    
    pergunta.opcoes.forEach((opcao, index) => {
        const botaoOpcao = document.createElement('div');
        botaoOpcao.className = 'opcao-quiz';
        botaoOpcao.textContent = opcao;
        botaoOpcao.onclick = () => selecionarOpcao(index, botaoOpcao);
        opcoesContainer.appendChild(botaoOpcao);
    });
    
    // Resetar seleção e botão próximo
    respostaSelecionada = null;
    document.getElementById('botao-proximo').classList.remove('ativo');
}

function selecionarOpcao(index, elemento) {
    // Remover seleção anterior
    document.querySelectorAll('.opcao-quiz').forEach(opcao => {
        opcao.classList.remove('selecionada');
    });
    
    // Selecionar nova opção
    elemento.classList.add('selecionada');
    respostaSelecionada = index;
    
    // Ativar botão próximo
    document.getElementById('botao-proximo').classList.add('ativo');
}

function proximaPergunta() {
    if (respostaSelecionada === null) return;
    
    // Verificar resposta
    if (respostaSelecionada === perguntas[perguntaAtual].resposta) {
        pontuacao++;
    }
    
    // Próxima pergunta ou resultado final
    perguntaAtual++;
    
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    document.getElementById('tela-perguntas').classList.remove('ativa');
    document.getElementById('tela-resultado').classList.add('ativa');
    
    // Atualizar pontuação
    document.getElementById('pontuacao-texto').textContent = 
        `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;
    
    // Mensagem personalizada baseada na pontuação
    const mensagemResultado = document.getElementById('mensagem-resultado');
    if (pontuacao === perguntas.length) {
        mensagemResultado.textContent = "🎉 Excelente! Você é um verdadeiro programador!";
        mensagemResultado.style.color = "var(--text-success)";
    } else if (pontuacao >= perguntas.length * 0.7) {
        mensagemResultado.textContent = "👏 Muito bom! Você já entende bem os conceitos!";
        mensagemResultado.style.color = "var(--accent-secondary)";
    } else if (pontuacao >= perguntas.length * 0.5) {
        mensagemResultado.textContent = "💪 Bom trabalho! Continue praticando!";
        mensagemResultado.style.color = "var(--accent-blue)";
    } else {
        mensagemResultado.textContent = "📚 Continue aprendendo - você vai conseguir!";
        mensagemResultado.style.color = "var(--text-muted)";
    }
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    respostaSelecionada = null;
    
    document.getElementById('tela-resultado').classList.remove('ativa');
    document.getElementById('tela-inicial').classList.add('ativa');
}

// Inicializar quiz quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('tela-inicial').classList.add('ativa');
});

// Adicionar evento de Enter para o botão próximo
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('botao-proximo').classList.contains('ativo')) {
        proximaPergunta();
    }
});