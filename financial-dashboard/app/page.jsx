'use client'
import {useEffect,useState} from 'react'
export default function Page(){const [d,sd]=useState(null);useEffect(()=>{fetch('/api/mock?days=30').then(r=>r.json()).then(sd)},[]);return <main className='p-4'>Dashboard</main>}