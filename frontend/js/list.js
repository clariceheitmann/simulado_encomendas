let resposta = document.getElementById('resposta')
let bnt_listar = document.getElementById('bnt_listar')

bnt_listar.addEventListener('click', (e)=>{
    e.preventDefault()

    fetch(`http://localhost:3000/entregas`)
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML += `
        <table>
        ${thead()}
        ${tbody(dados)} 
        </table>
        `
    })
    .catch((err)=>{
        console.error('Erro ao listar encomendas!',err)
    })
})

function thead(){
    let cabTabela = `
    <thead>
        <tr>
            <th>Código</th>
            <th>Carga</th>
            <th>Descrição</th>
            <th>Peso(kg)</th>
            <th>Distância(km)</th>
            <th>Prioridade</th>
            <th>Custo de Entrega R$</th>
        </tr>
    </thead>
    `
    return cabTabela
}

function tbody(dados){
    let tabela = `<tbody>`
    dados.forEach(el => {
        tabela += `
        <tr>
            <td>${el.codEntrega}</td>
            <td>${el.carga}</td>
            <td>${el.descricao}</td>
            <td>${el.peso}</td>
            <td>${el.distancia}</td>
            <td>${el.prioridade}</td>
            <td>${el.custo}</td>
        </tr>`
    })
    tabela += `<tbody>`
    return tabela
}