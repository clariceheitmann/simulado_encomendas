let resposta = document.getElementById('resposta')
let bnt_consultar = document.getElementById('bnt_consultar')

bnt_consultar.addEventListener('click', (e)=>{
    e.preventDefault()

    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/entrega/${id}`)
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML = `
        <table>
            ${thead()}
            ${tbodyUnico(dados)}
        </table>
        `
    })
    .catch((err)=>{
        console.error('Erro ao consultar a encomenda!',err)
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

function tbodyUnico(dados){
    return `
    <tbody>
        <tr>
            <th>${dados.codEntrega}</th>
            <th>${dados.carga}</th>
            <th>${dados.descricao}</th>
            <th>${dados.peso}</th>
            <th>${dados.distancia}</th>
            <th>${dados.prioridade}</th>
            <th>${dados.custo}</th>
        </tr>
    </tbody>
    `
}