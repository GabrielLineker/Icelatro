import { GerenciadorJogo } from './gerenciadorJogo';
import { Carta } from './carta.ts';
import "./mensagem.ts";
import {Som} from "./sons.ts"
import "./regra.ts";

const jogo = new GerenciadorJogo();
const flipCarta = new Som("/sound/flipcard.mp3", false, 0.6);
// define a callback para atualizar interface quando o jogo muda


jogo.aoAtualizarStatus = () => {
  desenharMao(jogo.mao.MaoDoBaralho);
  atualizarPainel();

};

let trilhaIniciada = false;
const trilha = new Audio('/sound/trilha.mp3');
trilha.loop = true;
trilha.volume = 0.3;

function tentarIniciarTrilha() {
  if (!trilhaIniciada) {
    trilha.play().then(() => {
      trilhaIniciada = true;
    })
  }
}

// Você pode chamar isso em qualquer evento de interação
document.addEventListener('pointerdown', tentarIniciarTrilha);
document.addEventListener('keydown', tentarIniciarTrilha);

// Você pode chamar isso em qualquer evento de interação
document.addEventListener('pointerdown', tentarIniciarTrilha);
document.addEventListener('keydown', tentarIniciarTrilha);

// inicia o jogo (pode preparar mão, baralho, etc)

jogo.iniciarJogo();

const maoEl = document.getElementById('mao')!;
const btnJogar = document.getElementById('jogar')!;
const btnDescartar = document.getElementById('descartar')!;
const btnReiniciar = document.getElementById('reiniciar')!;
const derrota = document.getElementById('derrota')!;
const vitoria = document.getElementById('vitoria')!;
const btnNovaRodada = document.getElementById('novaRodada')!;
const volumeSlider = document.getElementById('volumeRange') as HTMLInputElement;


function atualizarPainel() {
  console.log('Atualizando meta:', jogo.meta_visual);
  document.getElementById('rodada')!.textContent = jogo.rodada_atual.toString();
  document.getElementById('pontuacao')!.textContent = jogo.pontuacao.toString();
  document.getElementById('meta')!.textContent = jogo.meta_visual.toString();
  document.getElementById('jogadas')!.textContent = jogo.jogadas_restantes.toString();
  document.getElementById('descartes')!.textContent = jogo.descartes_restantes.toString();
}


function desenharMao(mao: Carta[]) {
  maoEl.innerHTML = ''; // limpa cartas antigas

  mao.forEach((carta, index) => {
    const div = document.createElement('div');
    div.classList.add('carta');
    div.textContent = `${carta.Valor}${carta.Naipe}`;
    if (String(carta.Naipe) === '♥️' || String(carta.Naipe) === '♦️') {
      div.classList.add('vermelho');
    } else {
      div.classList.add('preto');
    }

    div.addEventListener('click', () => {
      const jaSelecionada = div.classList.contains('selecionada');
      const selecionadas = document.querySelectorAll('.carta.selecionada').length;

      if (!jaSelecionada && selecionadas >= 5) {
        return;
      }
      div.classList.toggle('selecionada');
      jogo.mao.selecionarCarta(index);
      flipCarta.pararSom();
      flipCarta.tocarSom();
    });

    maoEl.appendChild(div);
  });
}

btnJogar.addEventListener('click', () => {
  jogo.jogar();
  desenharMao(jogo['mao'].MaoDoBaralho);
  desenharMao(jogo.mao.MaoDoBaralho);
  atualizarPainel();
});


btnDescartar.addEventListener('click', () => {
  jogo.descartar(); // chama a função do jogo
});

btnReiniciar.addEventListener('click', () => {
  derrota.style.display = 'none';
  jogo.reiniciarJogo();
  desenharMao(jogo.mao.MaoDoBaralho);
  atualizarPainel();
});

btnNovaRodada.addEventListener('click', () => {
  vitoria.style.display = 'none';
  jogo.novaRodada();
  desenharMao(jogo.mao.MaoDoBaralho);
  atualizarPainel();
});


volumeSlider.addEventListener('input', () => {
  trilha.volume = parseFloat(volumeSlider.value);
});

desenharMao(jogo['mao'].MaoDoBaralho);
atualizarPainel();
