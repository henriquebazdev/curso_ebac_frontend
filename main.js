$(document).ready(function(){
    $('form').on('submit', function(e) {
        e.preventDefault()

        const tarefa = $('form input').val().trim()

        const novaTarefa = $(`<li><span>${tarefa}</span></li>`).hide()

        novaTarefa.appendTo('ul').fadeIn(800)

        $('form input').val('')
    })

    $('ul').on('click', 'li', function() {
        if ($(this).hasClass('tarefa-concluida')) {
            $(this).removeClass('tarefa-concluida')
        } else {
            $(this).addClass('tarefa-concluida')
        }
    })

    $('ul').on('dblclick', 'li', function() {
        $(this).fadeOut(400, function() {
            $(this).remove()
        })
    })
})
