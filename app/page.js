"use client"
import MacContainer from '@/Components/MacContainer'
import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import { Environment } from '@react-three/drei'
import { ScrollControls } from '@react-three/drei'
const page = () => {
  return (
    <>
      <div className='overflow-hidden h-screen w-full'>
        <div className='text-zinc-200 navbar w-full h-20 flex items-center justify-center'>
          <a className='px-5' href=''>Store</a>
          <a className='px-5' href=''>Mac</a>
          <a className='px-5' href=''>iPad</a>
          <a className='px-5' href=''>iPhone</a>
          <a className='px-5' href=''>Watch</a>
          <a className='px-5' href=''>Vision</a>
          <a className='px-5' href=''>AirPods</a>
          <a className='px-5' href=''>Entertainment</a>
          <a className='px-5' href=''>Accessories</a>
          <a className='px-5' href=''>Support</a>
        </div>
        <div className='text-white flex items-center justify-center flex-col absolute top-32 left-1/2 -translate-x-1/2'>
          <h3 className='text-4xl tracking-tight font-[600]'>MacBook Pro</h3>
          <h2 className='text-green-600 text-5xl font-[500] tracking-tight'>Built For Apple Intelligence</h2>
        </div>
        <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
          <OrbitControls />
          <Environment files={["https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr"]} />
          <ScrollControls pages={3}>
            <MacContainer />
          </ScrollControls>
        </Canvas>
      </div>
    </>
  )
}
export default page