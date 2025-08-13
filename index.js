const contenedor = document.getElementById('contenedor')
const contenedorAction = document.querySelector('.box_action')
const actionTema = document.querySelector('.action_tema')

let trabajos = []

const mostrarDatos = async () => {
    try{
        const response = await fetch('data.json')
        const datos = await response.json()
        trabajos = JSON.parse(localStorage.getItem('trabajos')) || [...datos]
        mostrarTrabajos(trabajos)
    }catch(e){
        console.log('Error al obtener los datos', e)
    }
}
const cargarTema = () => {
    const temaGuardado = localStorage.getItem('tema')
    if (temaGuardado) {
    document.documentElement.setAttribute('data-theme', temaGuardado);
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }
}

const mostrarTrabajos = (filrarTrabajos) => {
    contenedor.innerHTML = ''

    filrarTrabajos.forEach((item) => {
        const plantilla = `
              <div class="box_content" data-id="${item.id}">
              <div class="container_detalles_trabajos">
                <div class="box_detalles">
                    <div class="box_imagen">
                    <img src="${item.logo}">
                  </div>

                  <div class="box_parrafo">
                    <h2 class="title">${item.name}</h2>
                    <p class="parrafo">${item.description}</p>
                  </div>
                </div>

                <div class="container_header">
                  <button type="button" class="action btn action_remove" data-action="eliminar">Remove</button>
                  <button type="button" class="actions btn switch ${item.isActive ? 'active_switch': ''}" data-action="switch"></button>
                </div>
              </div>
            </div>
        `
        contenedor.insertAdjacentHTML('beforeend', plantilla)
    })

    
}
 
contenedorAction.addEventListener('click', (e) => {
    if(e.target.classList.contains('action_action')){
        const botones = contenedorAction.querySelectorAll('.action_action')
        botones.forEach((boton) => {
            boton.classList.remove('active')
        })
        e.target.classList.add('active')
        
       const action = e.target.dataset.action
       const todo = filtrarElementos(trabajos, null)
       const activo = filtrarElementos(trabajos, true)
       const inactivo = filtrarElementos(trabajos, false)
        
       if(action === 'todo'){
            mostrarTrabajos(todo)
       }else if(action === 'activo'){
            mostrarTrabajos(activo)
       }else if(action === 'inactivo'){
            mostrarTrabajos(inactivo)    
       }
    }
})

contenedor.addEventListener('click', (e) => {
    const content = e.target.closest('.box_content')
    if(!content) return
    const id = content.dataset.id

    const botones = e.target.closest('.btn')
    if(!botones) return
    const modo = botones.dataset.action


    if(modo === 'eliminar'){
        actualizar(id, 'eliminar', null)
    }
    
    const botonSwitch = e.target.closest('.switch')
    if(!botonSwitch) return
    
    let activo = false
    
    if(botonSwitch){
        botonSwitch.classList.toggle('active_switch')
        activo = botonSwitch.classList.contains('active_switch')

        if(activo){
            actualizar(id, 'editarValor', true)
        }else{
            actualizar(id, 'editarValor', false)
        }
        localStorage.setItem(`boton${id}`, activo)
    }
    
})
const actualizar = (id, modo, estado) => {
    for(let i = 0; i < trabajos.length; i++){
        if(trabajos[i].id === parseInt(id)){
            if(modo === 'eliminar'){
                trabajos.splice(i, 1)
                const elemento = document.querySelector(`.box_content[data-id="${id}"]`)
                if(elemento){
                    elemento.remove()
                }
                break
            }else if(modo === 'editarValor'){
                trabajos[i].isActive = estado
            }
        }
        localStorage.setItem('trabajos', JSON.stringify(trabajos))
    }
}

const cambiarColor = () => {
   const elemento = document.documentElement
   const tema = elemento.dataset.theme
   if(tema === 'light'){
         elemento.setAttribute('data-theme', 'dark')
         localStorage.setItem('tema', 'dark')
   }else{
        elemento.setAttribute('data-theme', 'light')
        localStorage.setItem('tema', 'light')
   }
}

const filtrarElementos = (arreglo, estado) => {
    let resultados = []
    for(let i = 0; i < arreglo.length; i++){
        if(estado === null || arreglo[i].isActive === estado){
            resultados.push(arreglo[i])
        }
    }
    return resultados
}

actionTema.addEventListener('click', () => {
    cambiarColor()
})

cargarTema()
mostrarDatos()