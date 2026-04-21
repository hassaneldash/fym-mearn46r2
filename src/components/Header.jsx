import React from 'react';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/components/theme-provider';

const Header = () => {
  const { setTheme } = useTheme();
  return (
    <header className='sticky top-0 z-10 w-full border-b bg-white dark:bg-black shadow-sm p-4'>
      <div className='container mx-auto flex justify-between items-center'>
        {/* window.history.pushState(state, unused, url) */}
        {/* window.history.pushState("State Changed", "", "/") */}
        <Link
          to='/'
          className={({ isActive }) =>
            `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
          }>
          <h1 className='text-xl font-bold'>FYM-MEA|RN46R2</h1>
        </Link>
        {/* Search Bar Section */}
        <div className='flex items-center gap-4'>
          <form className='relative w-full max-w-sm'>
            <Search className='absolute left-1.5 top-1.5 h-4 w-4 text-slate-500' />
            <Input
              type='search'
              placeholder='Search for users'
              className='pl-8 bg-slate-50 focus-visible:ring-blue-500'
            />
          </form>
        </div>
        <NavigationMenu>
          <NavigationMenuList className='flex gap-3'>
            <NavigationMenuItem>
              <NavLink
                to='/'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Home
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='/search'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Query
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='/path/1/'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Path
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='/login'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Login
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='/signup'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Signup
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='dashboard'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Dashboard
              </NavLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavLink
                to='/users'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Users
              </NavLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='outline' size='icon'>
              <Sun className='h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90' />
              <Moon className='absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
              <span className='sr-only'>Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
