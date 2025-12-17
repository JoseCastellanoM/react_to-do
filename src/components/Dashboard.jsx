import { useState } from 'react'
import toast from 'react-hot-toast'

function Dashboard({ tareas, agregarTarea, cambiarEstadoTarea, modoOscuro }) {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [draggedTask, setDraggedTask] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)
  const [nuevaTarea, setNuevaTarea] = useState({
    nombre: '',
    estado: 'todo',
    prioridad: 'baja',
    fecha_limite: ''
  })

  // Obtener fecha mínima (hoy)
  const getFechaMinima = () => {
    const hoy = new Date()
    return hoy.toISOString().split('T')[0]
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (nuevaTarea.nombre.trim()) {
      agregarTarea(nuevaTarea)
      toast.success('¡Tarea creada exitosamente!', {
        icon: '✅',
      })
      setNuevaTarea({
        nombre: '',
        estado: 'todo',
        prioridad: 'media',
        fecha_limite: ''
      })
      setMostrarFormulario(false)
    }
  }

  // Filtrar tareas por búsqueda
  const tareasFiltradas = tareas.filter(tarea =>
    tarea.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  // Separar tareas por estado
  const tareasTodo = tareasFiltradas.filter(t => t.estado === 'todo')
  const tareasInDev = tareasFiltradas.filter(t => t.estado === 'in-dev')
  const tareasDone = tareasFiltradas.filter(t => t.estado === 'done')

  const getPrioridadColor = (prioridad) => {
    switch(prioridad) {
      case 'alta': return 'bg-red-500'
      case 'media': return 'bg-yellow-500'
      case 'baja': return 'bg-teal-500'
      default: return 'bg-gray-500'
    }
  }

  // Drag and Drop handlers mejorados
  const handleDragStart = (e, tarea) => {
    setDraggedTask(tarea)
    e.dataTransfer.effectAllowed = 'move'
    // Usar setTimeout para evitar que el efecto visual se aplique inmediatamente
    setTimeout(() => {
      e.target.style.opacity = '0.4'
    }, 0)
  }

  const handleDragEnd = (e) => {
    e.target.style.opacity = '1'
    setDraggedTask(null)
    setDragOverColumn(null)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, nuevoEstado) => {
    e.preventDefault()
    if (draggedTask && draggedTask.estado !== nuevoEstado) {
      cambiarEstadoTarea(draggedTask.id, nuevoEstado)
      
      const estadoTexto = {
        'todo': 'Por hacer',
        'in-dev': 'En desarrollo',
        'done': 'Completada'
      }
      
      toast.success(`Tarea movida a "${estadoTexto[nuevoEstado]}"`, {
        icon: '🔄',
      })
    }
    setDraggedTask(null)
    setDragOverColumn(null)
  }

  const handleDragEnter = (e, estado) => {
    e.preventDefault()
    setDragOverColumn(estado)
  }

  const handleDragLeave = (e) => {
    // Solo remover si realmente salimos del contenedor
    if (e.currentTarget === e.target) {
      setDragOverColumn(null)
    }
  }

  const TareaCard = ({ tarea }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, tarea)}
      onDragEnd={handleDragEnd}
      className={`rounded-lg shadow-sm border p-4 transition-all cursor-move active:cursor-grabbing hover:shadow-md ${
        modoOscuro 
          ? 'bg-slate-700 border-slate-600 hover:bg-slate-650' 
          : 'bg-white border-slate-200 hover:bg-slate-50'
      } ${draggedTask?.id === tarea.id ? 'ring-2 ring-blue-400 scale-105' : ''}`}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className={`font-semibold flex-1 pr-2 ${modoOscuro ? 'text-slate-100' : 'text-slate-800'}`}>
          {tarea.nombre}
        </h4>
        <div className={`w-3 h-3 rounded-full ${getPrioridadColor(tarea.prioridad)} flex-shrink-0`} 
             title={`Prioridad ${tarea.prioridad}`}>
        </div>
      </div>
      <div className={`space-y-1 text-xs ${modoOscuro ? 'text-slate-400' : 'text-slate-500'}`}>
        <div className="flex items-center">
          <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>Creada: {tarea.fecha_creacion}</span>
        </div>
        {tarea.fecha_limite && (
          <div className="flex items-center">
            <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Límite: {tarea.fecha_limite}</span>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header con buscador y botón agregar */}
      <div className={`rounded-xl shadow-sm border p-6 ${
        modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <svg className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${modoOscuro ? 'text-slate-400' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar tareas..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  modoOscuro 
                    ? 'bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400' 
                    : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            </div>
          </div>
          
          <button
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
            className="px-5 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Nueva tarea</span>
          </button>
        </div>
      </div>

      {/* Formulario */}
      {mostrarFormulario && (
        <div className={`rounded-xl shadow-sm border p-6 ${
          modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${modoOscuro ? 'text-slate-100' : 'text-slate-800'}`}>
            Crear nueva tarea
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${modoOscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                Nombre de la tarea *
              </label>
              <input
                type="text"
                value={nuevaTarea.nombre}
                onChange={(e) => setNuevaTarea({...nuevaTarea, nombre: e.target.value})}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  modoOscuro 
                    ? 'bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400' 
                    : 'bg-white border-slate-300'
                }`}
                placeholder="Ej: Implementar autenticación"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${modoOscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                  Estado
                </label>
                <select
                  value={nuevaTarea.estado}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, estado: e.target.value})}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    modoOscuro 
                      ? 'bg-slate-700 border-slate-600 text-slate-100' 
                      : 'bg-white border-slate-300'
                  }`}
                >
                  <option value="todo">Por hacer</option>
                  <option value="in-dev">En desarrollo</option>
                  <option value="done">Completada</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${modoOscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                  Prioridad
                </label>
                <select
                  value={nuevaTarea.prioridad}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, prioridad: e.target.value})}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    modoOscuro 
                      ? 'bg-slate-700 border-slate-600 text-slate-100' 
                      : 'bg-white border-slate-300'
                  }`}
                >
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${modoOscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                  Fecha límite
                </label>
                <input
                  type="date"
                  value={nuevaTarea.fecha_limite}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, fecha_limite: e.target.value})}
                  min={getFechaMinima()}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    modoOscuro 
                      ? 'bg-slate-700 border-slate-600 text-slate-100' 
                      : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Crear tarea
              </button>
              <button
                type="button"
                onClick={() => setMostrarFormulario(false)}
                className={`px-6 py-2 rounded-lg transition-colors font-medium ${
                  modoOscuro 
                    ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Instrucción de Drag and Drop */}
      <div className={`border rounded-lg p-4 flex items-start space-x-3 ${
        modoOscuro 
          ? 'bg-blue-900/20 border-blue-800' 
          : 'bg-blue-50 border-blue-200'
      }`}>
        <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${modoOscuro ? 'text-blue-400' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className={`text-sm font-medium ${modoOscuro ? 'text-blue-300' : 'text-blue-800'}`}>
            Arrastra y suelta las tareas
          </p>
          <p className={`text-xs mt-1 ${modoOscuro ? 'text-blue-400' : 'text-blue-600'}`}>
            Puedes mover las tareas entre columnas arrastrándolas
          </p>
        </div>
      </div>

      {/* Tablero Kanban con 3 columnas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Columna TODO */}
        <div 
          className={`rounded-xl p-4 transition-all min-h-[300px] ${
            modoOscuro ? 'bg-slate-800' : 'bg-slate-200'
          } ${dragOverColumn === 'todo' ? 'ring-2 ring-blue-400 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]' : ''}`}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'todo')}
          onDragEnter={(e) => handleDragEnter(e, 'todo')}
          onDragLeave={handleDragLeave}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold flex items-center ${modoOscuro ? 'text-slate-300' : 'text-slate-700'}`}>
              <div className="w-3 h-3 bg-slate-400 rounded-full mr-2"></div>
              Por hacer
            </h3>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              modoOscuro 
                ? 'bg-slate-700 text-slate-300' 
                : 'bg-slate-300 text-slate-700'
            }`}>
              {tareasTodo.length}
            </span>
          </div>
          <div className="space-y-3">
            {tareasTodo.length === 0 ? (
              <div className={`text-sm text-center py-8 border-2 border-dashed rounded-lg ${
                modoOscuro 
                  ? 'text-slate-600 border-slate-700' 
                  : 'text-slate-400 border-slate-300'
              }`}>
                <svg className={`w-8 h-8 mx-auto mb-2 ${modoOscuro ? 'text-slate-600' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <p>Arrastra tareas aquí</p>
              </div>
            ) : (
              tareasTodo.map(tarea => <TareaCard key={tarea.id} tarea={tarea} />)
            )}
          </div>
        </div>

        {/* Columna IN-DEV */}
        <div 
          className={`rounded-xl p-4 transition-all min-h-[300px] ${
            modoOscuro ? 'bg-slate-800' : 'bg-blue-100'
          } ${dragOverColumn === 'in-dev' ? 'ring-2 ring-blue-400 bg-blue-100 dark:bg-blue-800/30 scale-[1.02]' : ''}`}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'in-dev')}
          onDragEnter={(e) => handleDragEnter(e, 'in-dev')}
          onDragLeave={handleDragLeave}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold flex items-center ${modoOscuro ? 'text-blue-400' : 'text-blue-700'}`}>
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              En desarrollo
            </h3>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              modoOscuro 
                ? 'bg-blue-900/50 text-blue-300' 
                : 'bg-blue-200 text-blue-700'
            }`}>
              {tareasInDev.length}
            </span>
          </div>
          <div className="space-y-3">
            {tareasInDev.length === 0 ? (
              <div className={`text-sm text-center py-8 border-2 border-dashed rounded-lg ${
                modoOscuro 
                  ? 'text-blue-500 border-blue-800' 
                  : 'text-blue-300 border-blue-300'
              }`}>
                <svg className={`w-8 h-8 mx-auto mb-2 ${modoOscuro ? 'text-blue-700' : 'text-blue-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <p>Arrastra tareas aquí</p>
              </div>
            ) : (
              tareasInDev.map(tarea => <TareaCard key={tarea.id} tarea={tarea} />)
            )}
          </div>
        </div>

        {/* Columna DONE */}
        <div 
          className={`rounded-xl p-4 transition-all min-h-[300px] ${
            modoOscuro ? 'bg-slate-800' : 'bg-green-50'
          } ${dragOverColumn === 'done' ? 'ring-2 ring-blue-400 bg-green-100 dark:bg-green-900/20 scale-[1.02]' : ''}`}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'done')}
          onDragEnter={(e) => handleDragEnter(e, 'done')}
          onDragLeave={handleDragLeave}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold flex items-center ${modoOscuro ? 'text-green-400' : 'text-green-700'}`}>
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Completadas
            </h3>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              modoOscuro 
                ? 'bg-green-900/50 text-green-300' 
                : 'bg-green-200 text-green-700'
            }`}>
              {tareasDone.length}
            </span>
          </div>
          <div className="space-y-3">
            {tareasDone.length === 0 ? (
              <div className={`text-sm text-center py-8 border-2 border-dashed rounded-lg ${
                modoOscuro 
                  ? 'text-green-500 border-green-800' 
                  : 'text-green-300 border-green-300'
              }`}>
                <svg className={`w-8 h-8 mx-auto mb-2 ${modoOscuro ? 'text-green-700' : 'text-green-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <p>Arrastra tareas aquí</p>
              </div>
            ) : (
              tareasDone.map(tarea => <TareaCard key={tarea.id} tarea={tarea} />)
            )}
          </div>
        </div>
      </div>

      {busqueda && tareasFiltradas.length === 0 && (
        <div className={`rounded-xl shadow-sm border p-8 text-center ${
          modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <svg className={`w-12 h-12 mx-auto mb-3 ${modoOscuro ? 'text-slate-600' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className={modoOscuro ? 'text-slate-400' : 'text-slate-500'}>
            No se encontraron tareas con "{busqueda}"
          </p>
        </div>
      )}
    </div>
  )
}

export default Dashboard