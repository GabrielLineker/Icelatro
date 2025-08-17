import { Carta } from "./carta";
import { Baralho } from "./baralho";
import { Mao } from "./mao";
import "./mensagem.ts";
import {Som} from "./sons.ts"
export type dicionario = Record<string, number>;

export class GerenciadorJogo {
  private num_jogadas_restante: number = 4;
  private num_descartes_restante: number = 3;
  private meta: number = 100;
  public aoAtualizarStatus?: () => void;
  private vitoria = new Som('/sound/vitoria.mp3');
  private derrota = new Som('/sound/gameover.mp3');

  public rodada_atual: number = 1;
  public pontuacao: number = 0;
  public mao: Mao;
  private baralho: Baralho;

  constructor() {
    this.baralho = new Baralho();
    this.mao = new Mao(this.baralho);
  }

  public iniciarJogo(): void {
    this.mao = new Mao(this.baralho);
  }

  public get meta_visual(): number {
    return this.meta;
  }

  public get jogadas_restantes(): number {
    return this.num_jogadas_restante;
  }

  public get descartes_restantes(): number {
    return this.num_descartes_restante;
  }

  public novaRodada(): void {
    this.rodada_atual++;
    this.num_jogadas_restante = 4;
    this.num_descartes_restante = 3;
    this.meta *= 2;
    this.pontuacao = 0;
    this.baralho = new Baralho(); // <---- aqui, baralho novo
    this.mao = new Mao(this.baralho);
    const msgEl = document.getElementById("mensagem") as any;
    msgEl.limparHistorico();

    if (this.aoAtualizarStatus) this.aoAtualizarStatus();
    }


    public jogar(): void {
    if (this.num_jogadas_restante <= 0) {
        this.mostrarMensagem("Você não tem mais jogadas restantes.");
        return;
    }

    const jogadas = this.mao.jogarSelecionadas();

    if (jogadas.length === 0) {
        this.mostrarMensagem("Nenhuma carta selecionada para jogar.");
        return;
    }

    const { nome: combo, multiplicador } = this.identificarCombos(jogadas);
    const pontos = this.calcularPontuacao(jogadas);

    this.pontuacao += pontos;
    this.num_jogadas_restante--;

    this.mostrarMensagem(
        `Você jogou ${jogadas.length} carta(s): combo ${combo} (x${multiplicador}). +${pontos} pontos.`
    );

    this.verificarResultado();

    if (this.aoAtualizarStatus) this.aoAtualizarStatus();
    }


    public descartar(): void {
        if (this.num_descartes_restante <= 0) {
            this.mostrarMensagem("Você não tem mais descartes.");
            return;
        }

        const descartadas = this.mao.descartarSelecionadas();
        if (descartadas.length === 0) {
            this.mostrarMensagem("Selecione cartas para descartar.derrota");
            return;
        }

        this.num_descartes_restante--;

        this.mostrarMensagem(
            `Você descartou ${descartadas.length} carta(s).`
        );

    if (this.aoAtualizarStatus) this.aoAtualizarStatus();
    }


    // dentro do verificarResultado(), depois de novaRodada(), chama isso:
  private verificarResultado(): void {
    if (this.pontuacao >= this.meta) {
      const vitoria = document.getElementById("vitoria");
      if(vitoria) vitoria.style.display = "flex";
      this.vitoria.tocarSom();
      // Notifica front pra atualizar UI:
      if (this.aoAtualizarStatus) this.aoAtualizarStatus();
    } else if (this.num_jogadas_restante === 0) {
      const msgEl = document.getElementById("mensagem") as any;
      msgEl.limparHistorico();
      const derrota = document.getElementById("derrota");
      if(derrota) derrota.style.display = "flex";
      this.derrota.tocarSom();
      this.rodada_atual = 1;
      this.meta = 100;
      this.pontuacao = 0;
      this.num_jogadas_restante = 4;
      this.num_descartes_restante = 3;
      this.baralho = new Baralho();      // Também cria baralho novo aqui
      this.mao = new Mao(this.baralho);
      
      if (this.aoAtualizarStatus) this.aoAtualizarStatus();
    }
  }

  private identificarCombos(cartas: Carta[]): { nome: string; multiplicador: number } {
    const valores = cartas.map(c => c.Valor);
    const naipes = cartas.map(c => c.Naipe);

    const contagemValores: dicionario = {};
    for (const valor of valores) {
      contagemValores[valor] = (contagemValores[valor] || 0) + 1;
    }

    const quantidade = Object.values(contagemValores).sort((a, b) => b - a);
    const temPar = quantidade.includes(2);
    const temDoisPares = quantidade.filter(q => q === 2).length === 2;
    const temTrinca = quantidade.includes(3);
    const temQuadra = quantidade.includes(4);
    const temFullHouse = temTrinca && temPar;
    const temFlush = naipes.every(n => n === naipes[0] && naipes.length === 5);

    if (temQuadra) return { nome: "Quadra", multiplicador: 8 };
    if (temFullHouse) return { nome: "Full House", multiplicador: 6 };
    if (temFlush) return { nome: "Flush", multiplicador: 5 };
    if (temTrinca) return { nome: "Trinca", multiplicador: 3 };
    if (temDoisPares) return { nome: "Dois Pares", multiplicador: 2 };
    if (temPar) return { nome: "Par", multiplicador: 2 };
    return { nome: "Carta Alta", multiplicador: 1 };
  }

  private calcularPontuacao(cartas: Carta[]): number {
    const { nome, multiplicador } = this.identificarCombos(cartas);
    const soma = cartas.reduce((acc, c) => acc + c.Peso, 0);
    const pontos = soma * multiplicador;
    this.mostrarMensagem(` Combo: ${nome} | Soma: ${soma} x${multiplicador} = ${pontos} pontos`);
    return pontos;
  }

  private mostrarMensagem(msg: string): void {
    const msgEl = document.getElementById('mensagem') as any;;
    if (msgEl) msgEl.setMensagem(msg); // Se msgEl existir, chama setMensagem com msg 
  }

  public reiniciarJogo(){
    this.rodada_atual = 1;
    this.meta = 100;
    this.pontuacao = 0;
    this.num_jogadas_restante = 4;
    this.num_descartes_restante = 3;
    this.iniciarJogo();
  }

}
