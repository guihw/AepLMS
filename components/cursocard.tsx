import React from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from './ui/badge';
import { Clock } from 'lucide-react';
import { Curso } from '@/types';

interface CursoCardProps {
    curso: Curso

}

function CursoCard({ curso }: CursoCardProps) {
    const niveis = {
        iniciante:'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        intermediario: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
        avancado: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
    };
  return (
    <div>
    <Card className='overflow-hidden hover: shadow-lg transition-shadow cursor-pointer group'>
        <div className='relative aspect-video overflow-hidden group rounded-t-xl'>
            <img src={"https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NjA3ODIxODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"} 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
        <Badge className={`absolute right-3 top-3 ${niveis[curso.level]}`} variant={"default"}>{curso.level}</Badge>
        </div>
        <CardHeader className="text-black space-y-2 pb-3">
            <div className='flex items-center justify-between gap-2'>
            <h3 className='line-clamp-2'>{curso.titulo}</h3>
            </div>
            <p className='line-clamp-3 text-foreground'>{curso.descricao}</p>
            
        </CardHeader>
        <CardContent>
            <div className='flex items-center gap-1 text-foreground'>
                <Clock className='h-4 w-4' />
                <span className='text-sm'>{`${curso.duracao} minutos`}</span>
            </div>
            <p className="mt-2 text-sm text-foreground">
                Feito por Alexandre
            </p>
        </CardContent>

        <CardFooter className='pb-4'>
            <Button className='w-full'>Estudar</Button>
        </CardFooter>
    </Card>
    </div>
  )
}

export default CursoCard