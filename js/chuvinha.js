// Sistema de Chuva de blocos simbolizando os blocos do scratch
class ChuvaGlobal {
    constructor() {
        this.chuvaAtiva = localStorage.getItem('chuva-ativa') === 'true';
        this.container = null;
        this.intervalo = null;
        this.inicializar();
    }
      // Inicializa a chuva de blocos
    inicializar() {
        this.criarContainer();
        if (this.chuvaAtiva) {
            this.iniciarChuva();
        }
    }
     // Cria o container para a chuva de blocos
    criarContainer() {
        this.container = document.createElement('div');
        this.container.className = 'chuva-blocos';
        this.container.id = 'container-chuva';
        document.body.appendChild(this.container);
    }
      // Alterna o estado da chuva    
    alternarChuva() {
        this.chuvaAtiva = !this.chuvaAtiva;
        localStorage.setItem('chuva-ativa', this.chuvaAtiva);
        
        if (this.chuvaAtiva) {
            this.iniciarChuva();
        } else {
            this.pararChuva();
        }
        
        // Atualiza visual do botão
        const botaoChuva = document.getElementById('botao-chuva');
        if (botaoChuva) {
            botaoChuva.classList.toggle('inativo', !this.chuvaAtiva);
        }
    }
     // Inicia a chuva de blocos
    iniciarChuva() {
        if (this.intervalo) return;
        
        const tiposBlocos = [
            { tipo: 'movimento', emoji: '↻', texto: '10' },
            { tipo: 'controle', emoji: '⌛', texto: '1s' },
            { tipo: 'aparencia', emoji: '✨', texto: 'Olá!' },
            { tipo: 'som', emoji: '🔊', texto: 'Som' },
            { tipo: 'eventos', emoji: '🚩', texto: 'Início' }
        ];
       // Cria blocos em intervalos regulares
        this.intervalo = setInterval(() => {
            if (!this.chuvaAtiva) return;
            
            const quantidade = 1 + Math.floor(Math.random() * 2);
            for (let i = 0; i < quantidade; i++) {
                this.criarBloco(tiposBlocos);
            }
        }, 1000);
    }
      // Cria um bloco caindo
    criarBloco(tiposBlocos) {
        const bloco = document.createElement('div');
        bloco.className = 'bloco-caindo';
        
        const tipo = tiposBlocos[Math.floor(Math.random() * tiposBlocos.length)];
        bloco.setAttribute('data-tipo', tipo.tipo);
        bloco.textContent = Math.random() > 0.5 ? tipo.emoji : tipo.texto;
        
        const left = Math.random() * (window.innerWidth - 60);
        const duracao = 3 + Math.random() * 3;
        
        bloco.style.left = `${left}px`;
        bloco.style.animationDuration = `${duracao}s`;
        
        this.container.appendChild(bloco);

        setTimeout(() => {
            if (bloco.parentNode) bloco.remove();
        }, duracao * 1000);
    }
      // Para a chuva de blocos
    pararChuva() {
        if (this.intervalo) {
            clearInterval(this.intervalo);
            this.intervalo = null;
        }
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
}
    // Inicializa a chuva global ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    window.chuvaGlobal = new ChuvaGlobal();
});