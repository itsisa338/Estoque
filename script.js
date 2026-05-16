const botao = document.getElementById ("carregar");
const tabelaProdutos = document.getElementById ("tabela__produtos");


botao.addEventListener('click', async () => {
    try{
        const reposta = await fetch('/api/produtos');
        const produtos = await resposta.json();
        produtos.forEach(produto => {
            const tr = document.createElement ('tr');
            tr.innerHTML = `
                <td>${produto.nome}</td>
                <td>R$ ${produto.preco.toFixed (2)}</td>
                <td>${produto.estoque}</td>
            `;
            tabelaProdutos.appendChild(tr);
        });
        tabelaProdutos.appendChild(`
            <tr>
               <td colspan="3">
                   Quantidade de Produtos: ${produtos.lenght}
                </td>
            </tr>
         `);
    } catch (erro) {
        tabelaProdutos.appendChild(`
            <tr>
                <td colspan:"3" style="color:red; text-align:center;">
                    Não foi possível carregar os produtos
                </td>
            </tr>
        `);
    }
});

