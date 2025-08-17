export class IceRegra extends HTMLElement {
  private shadow: ShadowRoot;
  private container: HTMLDivElement;
  private visivel: boolean = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });

    this.container = document.createElement('div');
    this.container.innerHTML = `
      <style>
        #botao {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #0077cc;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          font-size: 20px;
          cursor: pointer;
          z-index: 1001;
        }

        #caixa {
          position: fixed;
          bottom: 70px;
          right: 20px;
          background: white;
          border: 2px solid #0077cc;
          border-radius: 10px;
          padding: 15px;
          width: 250px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          display: none;
          z-index: 1000;
          font-family: sans-serif;
        }
      </style>
      <button id="botao">❓</button>
      <div id="caixa">
        <strong>📜 Regras do ICElatro:</strong>
        <p>Monte combinações de cartas de pôquer para alcançar a pontuação da rodada.<br><br>
        Use <b>Jogadas</b> para tentar boas combinações e <b>Descartes</b> para trocar cartas.<br><br>
        A cada rodada, a <b>meta de pontos aumenta!</b> Boa sorte!</p>
        <p>As formaçõe disponíveis (Formações do poker): <b>maior carta, duplas, trincas, full-house, flush, quadra</p>
        <ull>Tipos de mãos:
        <li><b>1 Maior carta:</b> cartas altas</li>
        <li><b>2 Duplas:</b> Par ou dois pares de mesmo número</li>
        <li><b>3 Trinca:</b> 3 cartas de mesmo naipe</li>
        <li><b>4 full-house:</b> 1 trinca + 1 par</li>
        <li><b>5 Flush:</b> 5 cartas de mesmo naipe</li>
        <li><b>6 Quadra:</b> 4 cartas iguais</li>
        </ull>

      </div>
    `;

    this.shadow.appendChild(this.container);
  }

  connectedCallback() {
    const botao = this.shadow.querySelector('#botao')!;
    const caixa = this.shadow.querySelector('#caixa') as HTMLElement;


    botao.addEventListener('click', () => {
      this.visivel = !this.visivel;
      caixa.style.display = this.visivel ? 'block' : 'none';
    });
  }
}

customElements.define('ice-regra', IceRegra);
