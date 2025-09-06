const form = document.getElementById('form-numeros')
const primeiroNumero = document.querySelector('#primeiro-numero')
const segundoNumero = document.querySelector('#segundo-numero')
const botaoEnviar = document.getElementById('#btn-enviar')
let formEValido = false

let mensagemSuceso = document.querySelector('.message-sucess')
let mensagemErro = document.querySelector('.error')

function validadorFormulario(numero1, numero2) {
    if (numero1 > numero2) {
        return true
    } else if (numero1 <= numero2) {
        return false
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault()

    formEValido = validadorFormulario(primeiroNumero.value, segundoNumero.value)

    if (formEValido) {
        mensagemSuceso.innerHTML = `O <b>Campo A: ${primeiroNumero.value}</b> é maior que o <b>Campo B: ${segundoNumero.value}</b>. Sucesso ao enviar o formulário!`
        mensagemSuceso.style.display = 'block'
        primeiroNumero.value = ''
        segundoNumero.value = ''

        mensagemErro.style.display = 'none'
        segundoNumero.classList.remove('input-error')
    } else {
        mensagemErro.style.display = 'block'
        segundoNumero.classList.add('input-error')
    }
})