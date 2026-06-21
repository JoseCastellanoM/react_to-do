import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Dashboard from './components/Dashboard'
import Cuadricula from './components/Cuadricula'
import './App.css'

function App() {
  const [tareasIniciales] = useState([
    {
      id: 1,
      nombre: 'realizar login',
      estado: 'todo',
      prioridad: 'alta',
      fecha_creacion: '2025-12-15',
      fecha_limite: '2025-12-22'
    },
    {
      id: 2,
      nombre: 'diseñar la base de datos',
      estado: 'in-dev',
      prioridad: 'media',
      fecha_creacion: '2025-12-15',
      fecha_limite: '2025-12-20'
    },
    {
      id: 3,
      nombre: 'configurar el servidor',
      estado: 'done',
      prioridad: 'baja',
      fecha_creacion: '2025-12-15',
      fecha_limite: '2025-12-18'
    },
  ])

  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem('tareas')
    return guardadas ? JSON.parse(guardadas) : tareasIniciales
  })

  const [modoOscuro, setModoOscuro] = useState(() => {
    const guardado = localStorage.getItem('modoOscuro')
    return guardado ? JSON.parse(guardado) : false
  })

  const [vistaActual, setVistaActual] = useState(() => {
    return localStorage.getItem('vistaActual') || 'dashboard' // 'dashboard' o 'cuadricula'
  })

  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
    localStorage.setItem('modoOscuro', JSON.stringify(modoOscuro))
    localStorage.setItem('vistaActual', vistaActual)
  }, [tareas, modoOscuro, vistaActual])

  const agregarTarea = (nuevaTarea) => {
    const tarea = {
      id: Date.now(),
      ...nuevaTarea,
      //anterior |||| fecha_creacion: new Date().toISOString().split('T')[0],
      // nuevo |||| Obtiene la fecha de hoy local en formato AAAA-MM-DD
      fecha_creacion: new Date().toLocaleDateString('sv-SE'),
    }
    setTareas([...tareas, tarea])
  }

  const actualizarTarea = (id, cambios) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, ...cambios } : tarea
    ))
  }

  const cambiarEstadoTarea = (id, nuevoEstado) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, estado: nuevoEstado } : tarea
    ))
  }

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }

  return (
    <div className={`min-h-screen transition-colors duration-200 ${modoOscuro ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 to-slate-100'}`}>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: modoOscuro ? '#1e293b' : '#fff',
            color: modoOscuro ? '#f1f5f9' : '#0f172a',
            border: modoOscuro ? '1px solid #334155' : '1px solid #e2e8f0',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      {/* Header */}
      <header className={`shadow-sm border-b transition-colors duration-200 ${
        modoOscuro ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 flex items-center justify-center ${modoOscuro ? 'bg-slate-300' : 'bg-slate-200'} rounded-full`}>
                  <img src="/assets/perfil.svg" alt="Logo" className="max-w-full max-h-full rounded-full"/>
              </div>
                            
              <h1 className={`text-2xl font-bold ${modoOscuro ? 'text-white' : 'text-slate-800'}`}>JoseCastellanoM</h1>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Navegación */}
              <nav className="flex space-x-2">
                <button
                  onClick={() => setVistaActual('dashboard')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    vistaActual === 'dashboard'
                      ? 'bg-blue-500 text-white shadow-md'
                      : modoOscuro 
                        ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Dashboard</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setVistaActual('cuadricula')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    vistaActual === 'cuadricula'
                      ? 'bg-blue-500 text-white shadow-md'
                      : modoOscuro 
                        ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span>Cuadrícula</span>
                  </div>
                </button>
              </nav>

              {/* Toggle Modo Oscuro */}
              <button
                onClick={() => setModoOscuro(!modoOscuro)}
                className={`p-2 rounded-lg transition-all ${
                  modoOscuro 
                    ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                title={modoOscuro ? 'Modo claro' : 'Modo oscuro'}
              >
                {modoOscuro ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {vistaActual === 'dashboard' ? (
          <Dashboard 
            tareas={tareas} 
            agregarTarea={agregarTarea}
            cambiarEstadoTarea={cambiarEstadoTarea}
            modoOscuro={modoOscuro}
          />
        ) : (
          <Cuadricula 
            tareas={tareas}
            actualizarTarea={actualizarTarea}
            eliminarTarea={eliminarTarea}
            modoOscuro={modoOscuro}
          />
        )}
      </main>
    </div>
  )
}

export default App
