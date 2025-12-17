import { useState } from 'react'
import toast from 'react-hot-toast'

function Cuadricula({ tareas, actualizarTarea, eliminarTarea, modoOscuro }) {
  const [tareaEditando, setTareaEditando] = useState(null)
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [filtroPrioridad, setFiltroPrioridad] = useState('todos')
  const [busqueda, setBusqueda] = useState('')
  const [vistaActual, setVistaActual] = useState('tarjetas') // 'tarjetas' o 'tabla'
  const [tareaAEliminar, setTareaAEliminar] = useState(null) // Para el modal de confirmación

  // Obtener fecha mínima (hoy)
  const getFechaMinima = () => {
    const hoy = new Date()
    return hoy.toISOString().split('T')[0]
  }

  const handleEditar = (tarea) => {
    setTareaEditando({ ...tarea })
  }

  const handleGuardar = () => {
    if (tareaEditando && tareaEditando.nombre.trim()) {
      actualizarTarea(tareaEditando.id, tareaEditando)
      toast.success('¡Tarea actualizada exitosamente!', {
        icon: '✏️',
      })
      setTareaEditando(null)
    }
  }

  const handleCancelar = () => {
    setTareaEditando(null)
  }

  const handleMostrarModalEliminar = (tarea) => {
    setTareaAEliminar(tarea)
  }

  const handleConfirmarEliminar = () => {
    if (tareaAEliminar) {
      eliminarTarea(tareaAEliminar.id)
      toast.success('Tarea eliminada', {
        icon: '🗑️',
      })
      if (tareaEditando?.id === tareaAEliminar.id) {
        setTareaEditando(null)
      }
      setTareaAEliminar(null)
    }
  }

  const handleCancelarEliminar = () => {
    setTareaAEliminar(null)
  }

  const getPrioridadColor = (prioridad) => {
    switch(prioridad) {
      case 'alta': return modoOscuro ? 'border-red-400 bg-red-950' : 'border-red-300 bg-red-50'
      case 'media': return modoOscuro ? 'border-yellow-400 bg-yellow-950' : 'border-yellow-300 bg-yellow-50'
      case 'baja': return modoOscuro ? 'border-teal-400 bg-teal-950' : 'border-teal-500 bg-teal-100'
      default: return modoOscuro ? 'border-gray-400 bg-gray-900' : 'border-gray-300 bg-gray-50'
    }
  }

  const getPrioridadBadge = (prioridad) => {
    switch(prioridad) {
      case 'alta': return modoOscuro ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-700'
      case 'media': return modoOscuro ? 'bg-yellow-900 text-yellow-200' : 'bg-yellow-100 text-yellow-700'
      case 'baja': return modoOscuro ? 'bg-teal-900 text-teal-200' : 'bg-teal-100 text-teal-700'
      default: return modoOscuro ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-700'
    }
  }

  const getEstadoBadge = (estado) => {
    switch(estado) {
      case 'todo': return modoOscuro ? 'bg-slate-700 text-slate-200' : 'bg-slate-200 text-slate-700'
      case 'in-dev': return modoOscuro ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-700'
      case 'done': return modoOscuro ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-700'
      default: return modoOscuro ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-700'
    }
  }

  const getEstadoTexto = (estado) => {
    switch(estado) {
      case 'todo': return 'Por hacer'
      case 'in-dev': return 'En desarrollo'
      case 'done': return 'Completada'
      default: return estado
    }
  }

  // Filtrar tareas
  const tareasFiltradas = tareas.filter(tarea => {
    const cumpleBusqueda = tarea.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const cumpleEstado = filtroEstado === 'todos' || tarea.estado === filtroEstado
    const cumplePrioridad = filtroPrioridad === 'todos' || tarea.prioridad === filtroPrioridad
    return cumpleBusqueda && cumpleEstado && cumplePrioridad
  })

  return (
    <div className="space-y-6">
      {/* Modal de confirmación de eliminación */}
      {tareaAEliminar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`rounded-xl shadow-2xl max-w-md w-full p-6 ${
            modoOscuro ? 'bg-slate-800' : 'bg-white'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className={`text-lg font-semibold ${modoOscuro ? 'text-slate-100' : 'text-slate-900'}`}>
                  Eliminar tarea
                </h3>
                <p className={`text-sm ${modoOscuro ? 'text-slate-400' : 'text-slate-500'}`}>
                  Esta acción no se puede deshacer
                </p>
              </div>
            </div>
            
            <p className={`mb-6 ${modoOscuro ? 'text-slate-300' : 'text-slate-600'}`}>
              ¿Estás seguro de que deseas eliminar la tarea <strong className={modoOscuro ? 'text-slate-100' : 'text-slate-900'}>"{tareaAEliminar.nombre}"</strong>?
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={handleConfirmarEliminar}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              >
                Eliminar
              </button>
              <button
                onClick={handleCancelarEliminar}
                className={`flex-1 px-4 py-2.5 rounded-lg transition-colors font-medium ${
                  modoOscuro 
                    ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header con filtros y buscador */}
      <div className={`rounded-xl shadow-sm border p-6 ${
        modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className={`text-2xl font-bold ${modoOscuro ? 'text-slate-100' : 'text-slate-800'}`}>
                Gestión de tareas
              </h2>
              <p className={`mt-1 ${modoOscuro ? 'text-slate-400' : 'text-slate-600'}`}>
                Edita, modifica o elimina tus tareas
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Toggle Vista */}
              <div className={`flex rounded-lg p-1 ${modoOscuro ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <button
                  onClick={() => setVistaActual('tarjetas')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                    vistaActual === 'tarjetas' 
                      ? modoOscuro
                        ? 'bg-slate-600 text-slate-100 shadow-sm'
                        : 'bg-white text-slate-800 shadow-sm'
                      : modoOscuro
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <span>Tarjetas</span>
                </button>
                <button
                  onClick={() => setVistaActual('tabla')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                    vistaActual === 'tabla' 
                      ? modoOscuro
                        ? 'bg-slate-600 text-slate-100 shadow-sm'
                        : 'bg-white text-slate-800 shadow-sm'
                      : modoOscuro
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Tabla</span>
                </button>
              </div>

              <div className={`flex items-center space-x-2 text-sm px-4 py-2 rounded-lg ${
                modoOscuro ? 'text-slate-300 bg-slate-700' : 'text-slate-600 bg-slate-50'
              }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>Total: <strong>{tareas.length}</strong></span>
              </div>
            </div>
          </div>

          {/* Buscador y filtros */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <div className="relative">
                <svg className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  modoOscuro ? 'text-slate-400' : 'text-slate-400'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar tareas..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    modoOscuro 
                      ? 'bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400' 
                      : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>
            
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                modoOscuro 
                  ? 'bg-slate-700 border-slate-600 text-slate-100' 
                  : 'bg-white border-slate-300'
              }`}
            >
              <option value="todos">Todos los estados</option>
              <option value="todo">Por hacer</option>
              <option value="in-dev">En desarrollo</option>
              <option value="done">Completadas</option>
            </select>
            
            <select
              value={filtroPrioridad}
              onChange={(e) => setFiltroPrioridad(e.target.value)}
              className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                modoOscuro 
                  ? 'bg-slate-700 border-slate-600 text-slate-100' 
                  : 'bg-white border-slate-300'
              }`}
            >
              <option value="todos">Todas las prioridades</option>
              <option value="alta">Alta</option>
              <option value="media">Media</option>
              <option value="baja">Baja</option>
            </select>
          </div>

          {(busqueda || filtroEstado !== 'todos' || filtroPrioridad !== 'todos') && (
            <div className="flex items-center justify-between text-sm">
              <span className={modoOscuro ? 'text-slate-400' : 'text-slate-600'}>
                Mostrando <strong>{tareasFiltradas.length}</strong> de <strong>{tareas.length}</strong> tareas
              </span>
              {(filtroEstado !== 'todos' || filtroPrioridad !== 'todos' || busqueda) && (
                <button
                  onClick={() => {
                    setFiltroEstado('todos')
                    setFiltroPrioridad('todos')
                    setBusqueda('')
                  }}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Contenido según vista */}
      {tareasFiltradas.length === 0 ? (
        <div className={`rounded-xl shadow-sm border p-12 text-center ${
          modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <svg className={`w-16 h-16 mx-auto mb-4 ${modoOscuro ? 'text-slate-600' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className={`text-lg ${modoOscuro ? 'text-slate-400' : 'text-slate-500'}`}>
            {busqueda || filtroEstado !== 'todos' || filtroPrioridad !== 'todos' 
              ? 'No se encontraron tareas con estos filtros' 
              : 'No hay tareas creadas'}
          </p>
          <p className={`text-sm mt-2 ${modoOscuro ? 'text-slate-500' : 'text-slate-400'}`}>
            {busqueda || filtroEstado !== 'todos' || filtroPrioridad !== 'todos'
              ? 'Intenta cambiar los filtros de búsqueda'
              : 'Ve al Dashboard para crear tu primera tarea'}
          </p>
        </div>
      ) : vistaActual === 'tarjetas' ? (
        // Vista de Tarjetas
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tareasFiltradas.map((tarea) => (
            <div
              key={tarea.id}
              className={`rounded-xl shadow-md border-2 transition-all ${
                tareaEditando?.id === tarea.id 
                  ? 'ring-2 ring-blue-500 border-blue-300 shadow-lg' 
                  : `${getPrioridadColor(tarea.prioridad)} hover:shadow-lg`
              }`}
            >
              {tareaEditando?.id === tarea.id ? (
                // Modo edición
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-sm font-semibold flex items-center ${
                      modoOscuro ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      <svg className="w-4 h-4 mr-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Editando tarea
                    </h3>
                    <span className={`text-xs ${modoOscuro ? 'text-slate-500' : 'text-slate-400'}`}>
                      ID: {tarea.id}
                    </span>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${
                      modoOscuro ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Nombre de la tarea *
                    </label>
                    <input
                      type="text"
                      value={tareaEditando.nombre}
                      onChange={(e) => setTareaEditando({...tareaEditando, nombre: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        modoOscuro 
                          ? 'bg-slate-700 border-slate-600 text-slate-100' 
                          : 'bg-white border-slate-300'
                      }`}
                      placeholder="Nombre de la tarea"
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${
                      modoOscuro ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Estado
                    </label>
                    <select
                      value={tareaEditando.estado}
                      onChange={(e) => setTareaEditando({...tareaEditando, estado: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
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
                    <label className={`block text-xs font-medium mb-1.5 ${
                      modoOscuro ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Prioridad
                    </label>
                    <select
                      value={tareaEditando.prioridad}
                      onChange={(e) => setTareaEditando({...tareaEditando, prioridad: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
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
                    <label className={`block text-xs font-medium mb-1.5 ${
                      modoOscuro ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Fecha límite
                    </label>
                    <input
                      type="date"
                      value={tareaEditando.fecha_limite || ''}
                      onChange={(e) => setTareaEditando({...tareaEditando, fecha_limite: e.target.value})}
                      min={getFechaMinima()}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        modoOscuro 
                          ? 'bg-slate-700 border-slate-600 text-slate-100' 
                          : 'bg-white border-slate-300'
                      }`}
                    />
                  </div>

                  <div className={`text-xs p-2 rounded ${
                    modoOscuro ? 'text-slate-400 bg-slate-700' : 'text-slate-500 bg-slate-50'
                  }`}>
                    <strong>Fecha de creación:</strong> {tarea.fecha_creacion}
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <button
                      onClick={handleGuardar}
                      className="flex-1 px-4 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Guardar</span>
                    </button>
                    <button
                      onClick={handleCancelar}
                      className={`flex-1 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                        modoOscuro 
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                // Modo vista
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getEstadoBadge(tarea.estado)}`}>
                          {getEstadoTexto(tarea.estado)}
                        </span>
                        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getPrioridadBadge(tarea.prioridad)}`}>
                          {tarea.prioridad.charAt(0).toUpperCase() + tarea.prioridad.slice(1)}
                        </span>
                      </div>
                      <h3 className={`text-lg font-bold leading-tight ${
                        modoOscuro ? 'text-slate-100' : 'text-slate-800'
                      }`}>
                        {tarea.nombre}
                      </h3>
                    </div>
                  </div>

                  <div className={`space-y-2 mb-4 text-xs ${modoOscuro ? 'text-slate-400' : 'text-slate-600'}`}>
                    <div className="flex items-center">
                      <svg className={`w-4 h-4 mr-1.5 ${modoOscuro ? 'text-slate-500' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Creada: <strong>{tarea.fecha_creacion}</strong></span>
                    </div>

                    {tarea.fecha_limite && (
                      <div className="flex items-center">
                        <svg className={`w-4 h-4 mr-1.5 ${modoOscuro ? 'text-slate-500' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Límite: <strong>{tarea.fecha_limite}</strong></span>
                      </div>
                    )}
                  </div>

                  <div className={`flex space-x-2 pt-3 border-t ${
                    modoOscuro ? 'border-slate-700' : 'border-slate-200'
                  }`}>
                    <button
                      onClick={() => handleEditar(tarea)}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium flex items-center justify-center space-x-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => handleMostrarModalEliminar(tarea)}
                      className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium flex items-center justify-center"
                      title="Eliminar tarea"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        // Vista de Tabla - continuaré en el siguiente mensaje por límite de caracteres
        <div className={`rounded-xl shadow-sm border overflow-hidden ${
          modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={modoOscuro ? 'bg-slate-700 border-b border-slate-600' : 'bg-slate-50 border-b border-slate-200'}>
                <tr>
                  <th className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Nombre
                  </th>
                  <th className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Estado
                  </th>
                  <th className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Prioridad
                  </th>
                  <th className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Fecha creación
                  </th>
                  <th className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Fecha límite
                  </th>
                  <th className={`px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider ${
                    modoOscuro ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y ${modoOscuro ? 'divide-slate-700' : 'divide-slate-200'}`}>
                {tareasFiltradas.map((tarea) => (
                  tareaEditando?.id === tarea.id ? (
                    // Fila en modo edición
                    <tr key={tarea.id} className={modoOscuro ? 'bg-blue-900/20' : 'bg-blue-50'}>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={tareaEditando.nombre}
                          onChange={(e) => setTareaEditando({...tareaEditando, nombre: e.target.value})}
                          className={`w-full px-3 py-1.5 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            modoOscuro 
                              ? 'bg-slate-700 border-slate-600 text-slate-100' 
                              : 'bg-white border-slate-300'
                          }`}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={tareaEditando.estado}
                          onChange={(e) => setTareaEditando({...tareaEditando, estado: e.target.value})}
                          className={`w-full px-3 py-1.5 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            modoOscuro 
                              ? 'bg-slate-700 border-slate-600 text-slate-100' 
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          <option value="todo">Por hacer</option>
                          <option value="in-dev">En desarrollo</option>
                          <option value="done">Completada</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={tareaEditando.prioridad}
                          onChange={(e) => setTareaEditando({...tareaEditando, prioridad: e.target.value})}
                          className={`w-full px-3 py-1.5 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            modoOscuro 
                              ? 'bg-slate-700 border-slate-600 text-slate-100' 
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          <option value="baja">Baja</option>
                          <option value="media">Media</option>
                          <option value="alta">Alta</option>
                        </select>
                      </td>
                      <td className={`px-6 py-4 text-sm ${modoOscuro ? 'text-slate-400' : 'text-slate-600'}`}>
                        {tarea.fecha_creacion}
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="date"
                          value={tareaEditando.fecha_limite || ''}
                          onChange={(e) => setTareaEditando({...tareaEditando, fecha_limite: e.target.value})}
                          min={getFechaMinima()}
                          className={`w-full px-3 py-1.5 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            modoOscuro 
                              ? 'bg-slate-700 border-slate-600 text-slate-100' 
                              : 'bg-white border-slate-300'
                          }`}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={handleGuardar}
                            className="px-3 py-1.5 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm font-medium"
                            title="Guardar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            onClick={handleCancelar}
                            className={`px-3 py-1.5 rounded transition-colors text-sm font-medium ${
                              modoOscuro 
                                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                            title="Cancelar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    // Fila en modo vista
                    <tr key={tarea.id} className={`transition-colors ${
                      modoOscuro ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'
                    }`}>
                      <td className="px-6 py-4">
                        <div className={`font-medium ${modoOscuro ? 'text-slate-200' : 'text-slate-800'}`}>
                          {tarea.nombre}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getEstadoBadge(tarea.estado)}`}>
                          {getEstadoTexto(tarea.estado)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getPrioridadBadge(tarea.prioridad)}`}>
                          {tarea.prioridad.charAt(0).toUpperCase() + tarea.prioridad.slice(1)}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-sm ${modoOscuro ? 'text-slate-400' : 'text-slate-600'}`}>
                        {tarea.fecha_creacion}
                      </td>
                      <td className={`px-6 py-4 text-sm ${modoOscuro ? 'text-slate-400' : 'text-slate-600'}`}>
                        {tarea.fecha_limite || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleEditar(tarea)}
                            className={`p-1.5 rounded transition-colors ${
                              modoOscuro 
                                ? 'text-blue-400 hover:bg-blue-900/30' 
                                : 'text-blue-600 hover:bg-blue-50'
                            }`}
                            title="Editar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleMostrarModalEliminar(tarea)}
                            className={`p-1.5 rounded transition-colors ${
                              modoOscuro 
                                ? 'text-red-400 hover:bg-red-900/30' 
                                : 'text-red-600 hover:bg-red-50'
                            }`}
                            title="Eliminar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cuadricula