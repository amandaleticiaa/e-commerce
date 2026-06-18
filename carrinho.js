let totalItens = parseInt(localStorage.getItem("cart_itens")) || 0;
let valorTotal = parseFloat(localStorage.getItem("cart_valor")) || 0.0;

document.addEventListener("DOMContentLoaded", () => {
    
    const botaoUsuario = document.querySelector(".user-btn");
    const nomeSalvo = localStorage.getItem("usuario_nome");

    if (botaoUsuario && nomeSalvo) {
        botaoUsuario.textContent = `👤 Olá, ${nomeSalvo} !`;
    }

    const botoesMais = document.querySelectorAll(".btn-mais");
    const botoesMenos = document.querySelectorAll(".btn-menos");
    const iconeCarrinho = document.querySelector(".cart-btn");

    function atualizarTopo() {
    
        localStorage.setItem("cart_itens", totalItens);
        localStorage.setItem("cart_valor", valorTotal);

        if (iconeCarrinho) {
            if (totalItens > 0) {
                iconeCarrinho.textContent = `🛒 (${totalItens})`;
            } else {
                iconeCarrinho.textContent = "🛒";
            }
        }
    }

    if (iconeCarrinho && iconeCarrinho.parentElement.tagName !== "A") {
        const link = document.createElement("a");
        link.href = "carrinho.html";
        iconeCarrinho.parentNode.insertBefore(link, iconeCarrinho);
        link.appendChild(iconeCarrinho);
    }

    atualizarTopo();

    botoesMais.forEach(botao => {
        botao.addEventListener("click", (event) => {
            const card = event.target.closest(".card-item");
            const textoPreco = card.querySelector(".preco-produto").textContent;
            const preco = parseFloat(textoPreco.replace("R$", "").replace(",", "."));

            totalItens += 1;
            valorTotal += preco;
            atualizarTopo();
        });
    });

    botoesMenos.forEach(botao => {
        botao.addEventListener("click", (event) => {
            const card = event.target.closest(".card-item");
            const textoPreco = card.querySelector(".preco-produto").textContent;
            const preco = parseFloat(textoPreco.replace("R$", "").replace(",", "."));

            if (totalItens > 0 && valorTotal >= preco) {
                totalItens -= 1;
                valorTotal -= preco;
                if (totalItens === 0) valorTotal = 0.0;
                atualizarTopo();
            }
        });
    });

    const campoQuantidade = document.getElementById("resumo-qtd");
    const campoTotal = document.getElementById("resumo-total");
    const btnFinalizar = document.getElementById("btn-finalizar-compra");
    const msgSucesso = document.getElementById("msg-finalizado");

    if (campoQuantidade && campoTotal) {
        campoQuantidade.textContent = totalItens;
        campoTotal.textContent = valorTotal.toFixed(2).replace(".", ",");
    }

    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", () => {
            if (totalItens > 0) {

                msgSucesso.classList.remove("hidden");
                
              
                totalItens = 0;
                valorTotal = 0.0;
                localStorage.removeItem("cart_itens");
                localStorage.removeItem("cart_valor");
                
                atualizarTopo();

                campoQuantidade.textContent = "0";
                campoTotal.textContent = "0,00";
            } else {
                alert("Seu carrinho está vazio!");
            }
        });
    }
});