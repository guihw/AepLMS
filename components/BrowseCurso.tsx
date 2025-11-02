import React from 'react'
import CursoCard from './cursocard'
import { Curso } from '@/types'

interface BrowseCursoProps {
  cursos: Curso[]
}

function BrowseCurso({cursos}:BrowseCursoProps) {
  return (
    <div className='py-8 px-4 space-y-8 md:px-16'>
        <div className='flex flex-col gap-4 items-start lg:items-center'>
          <h1>Explore Nossos Mini-Cursos</h1>
          <p className='text-foreground'>Aprenda algo novo com vídeos curtos estilo tiktok. Hábitos pequenos e consistentes fazem toda a diferença.</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {cursos.map(curso => (
            <CursoCard 
            key={curso.id}
            curso={curso}
            />
          ))}
        </div>
    </div>
  )
}

export default BrowseCurso