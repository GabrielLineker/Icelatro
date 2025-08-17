export class IceMensagem extends HTMLElement {
  private container: HTMLDivElement;
  private lista: HTMLUListElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    const wrapper = document.createElement("div");
    wrapper.classList.add("mensagem");

    this.lista = document.createElement("ul");
    this.lista.style.listStyle = "none";
    this.lista.style.padding = "0";
    this.lista.style.margin = "0";
    this.lista.style.maxHeight = "300px";
    this.lista.style.overflowY = "auto";

    const style = document.createElement("style");
    style.textContent = `
      :host {
        position: fixed;
        top: 10px;
        left: 10px;
        width: 300px;
        max-height: 400px;
        z-index: 1000;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }

      .mensagem {
        background-color: transparent;
        border: 2px solid #ffffffff;
        border-radius: 12px;
        padding: 15px 20px;
        font-size: 0.9rem;
        font-weight: 600;
        color: #17f14dff;
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
        overflow: hidden;
      }

      ul {
        margin: 0;
        padding: 0;
      }

      li {
        margin-bottom: 6px;
        word-break: break-word;
      }

      li.jogada {
        color: #4abe1dff;
      }

      /* Scroll bar estilizado */
      ul::-webkit-scrollbar {
        width: 8px;
      }
      ul::-webkit-scrollbar-thumb {
        background-color: #ffeb3b88;
        border-radius: 4px;
      }

    `;

    shadow.appendChild(style);
    wrapper.appendChild(this.lista);
    shadow.appendChild(wrapper);

    this.container = wrapper;
  }

  get containerElement() {
    return this.container;
  }

  set containerElement(element: HTMLDivElement) {
    this.container = element;
  }

  public setMensagem(texto: string) {
    const li = document.createElement("li");
    li.textContent = texto;
    this.lista.insertBefore(li, this.lista.firstChild);

    if (this.lista.children.length > 20) {
      this.lista.removeChild(this.lista.lastChild!);
    }
  }

  public limparHistorico() {
    this.lista.innerHTML = "";
  }
}


customElements.define("ice-mensagem", IceMensagem);
