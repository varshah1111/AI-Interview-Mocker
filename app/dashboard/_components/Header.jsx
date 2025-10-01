"use client"
import React,{useEffect, useState} from 'react'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import { usePathname } from 'next/navigation';
import Link from 'next/link';

function Header() {

    const path=usePathname();
    const [menuOpen,setMenuOpen]=useState(false);
    useEffect(()=>{
        console.log(path)
    },[])

  return (
    <div className='flex p-4 items-center justify-between bg-secondary shadow-sm'>
      <div className='flex items-center gap-3'>
        <button className="md:hidden p-2 rounded hover:bg-gray-200" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>
          <span className="block w-5 h-0.5 bg-black mb-1"></span>
          <span className="block w-5 h-0.5 bg-black mb-1"></span>
          <span className="block w-5 h-0.5 bg-black"></span>
        </button>
        <Image src={'/AI Mock interview.svg'} width={90} height={45} alt='logo'/>
      </div>
      <ul className='hidden md:flex gap-6'>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/'&&'text-primary font-bold'}`}>
          <Link href={'/'}>Home</Link>
        </li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard'&&'text-primary font-bold'}`}>
          <Link href={'/dashboard'}>Dashboard</Link>
        </li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/howitworks'&&'text-primary font-bold'}`}>
          <Link href={'/howitworks'}>How it works?</Link>
        </li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/aboutus'&&'text-primary font-bold'}`}>
          <Link href={'/aboutus'}>About Us</Link>
        </li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/sign-in'&&'text-primary font-bold'}`}>
          <Link href={'/sign-in'}>Sign In</Link>
        </li>
      </ul>
      <UserButton/>
      {menuOpen && (
        <div className='absolute top-16 left-0 right-0 bg-secondary border-t md:hidden z-50'>
          <ul className='flex flex-col p-4 gap-4'>
            <li onClick={()=>setMenuOpen(false)} className={`${path=='/'&&'text-primary font-bold'}`}><Link href={'/'}>Home</Link></li>
            <li onClick={()=>setMenuOpen(false)} className={`${path=='/dashboard'&&'text-primary font-bold'}`}><Link href={'/dashboard'}>Dashboard</Link></li>
            <li onClick={()=>setMenuOpen(false)} className={`${path=='/howitworks'&&'text-primary font-bold'}`}><Link href={'/howitworks'}>How it works?</Link></li>
            <li onClick={()=>setMenuOpen(false)} className={`${path=='/aboutus'&&'text-primary font-bold'}`}><Link href={'/aboutus'}>About Us</Link></li>
            <li onClick={()=>setMenuOpen(false)} className={`${path=='/sign-in'&&'text-primary font-bold'}`}><Link href={'/sign-in'}>Sign In</Link></li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Header
