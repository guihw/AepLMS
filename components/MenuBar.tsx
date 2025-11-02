import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from '@heroui/navbar'
import React from 'react'
import { Button } from './ui/button'

function MenuBar() {
  return (
    <div>
        <Navbar className='pt-4 pb-4'>
            <NavbarBrand>
                <p className="font-bold text-inherit">AEP</p>
            </NavbarBrand>
            <NavbarContent className='hidden sm:flex gap-4 justify-center'>
                <NavbarItem>
                    Browse
                </NavbarItem>
                <NavbarItem>
                    Meu Aprendizado
                </NavbarItem>
                <NavbarItem>
                    Educadores
                </NavbarItem>
                <NavbarItem>
                    <Button>Login</Button>
                </NavbarItem>
            </NavbarContent>
        </Navbar>
    </div>
  )
}

export default MenuBar