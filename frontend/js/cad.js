let resposta = document.getElementById('resposta')
let bnt_cadastrar = document.getElementById('bnt_cadastrar')

bnt_cadastrar.addEventListener('click', (e) =>{
    e.preventDefault()
    
    const carga = document.getElementById('carga').value
    const descricao = document.getElementById('descricao').value
    const peso = Number(document.getElementById('peso').value)
    const distancia = Number(document.getElementById('distancia').value)
    const prioridade = document.getElementById('prioridade').value

    const valores = {
        carga,
        descricao,
        peso,
        distancia,
        prioridade
    }
    console.log(valores)

    fetch(`http://localhost:3000/entrega`,{
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(valores)
    })

    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `<p> ${dados.message} </p>`
        resposta.innerHTML += `<p>Custo da Entrega: ${dados.custo} </p>`

        document.querySelector('form').reset()
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar a encomenda', err)
    })
})