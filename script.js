const list = document.querySelector("ul")
const btnForEach = document.getElementById("btn-foreach")

function mostrarTudo(items) {
    let meuLi = ""
    items.forEach((produto) => {
        meuLi += `
<li>
<img src=${produto.src}>
<p>${produto.name}</p>
<p>
 R$ ${produto.price.toFixed(2).replace('.',',')}</p>
</li>
`
})
list.innerHTML = meuLi
}



btnForEach.addEventListener("click", () => mostrarTudo (menuOptions))

const btnMap = document.getElementById ("btn-map")

function darDesconto(){
const novoMenu = menuOptions.map((produto) => ({
    ...produto,
    price: produto.price * 0.9 
}))
mostrarTudo(novoMenu)
}

btnMap.addEventListener("click", () => darDesconto())


const btnReduce = document.getElementById ("btn-reduce")

function somaTotal(){
const total = menuOptions.reduce ((acc, produto) => acc + produto.price, 0); 
list.innerHTML = `<li><p>Total dos preços: R$ ${total.toFixed(2).replace('.', ',')}</p></li>`;
}

btnReduce.addEventListener("click",  () => somaTotal());

const btnFilter = document.getElementById("btn-filter");

function filtrarVeganos() {
    const veganos = menuOptions.filter((produto) => produto.vegan);
    mostrarTudo(veganos);
}

btnFilter.addEventListener("click", () => filtrarVeganos());