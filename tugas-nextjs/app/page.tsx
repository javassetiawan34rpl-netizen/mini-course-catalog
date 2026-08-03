'use client'
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const[isOpen, setIsOpen] = useState(false)
  return (
    <main>
      {}
  <div className="flex justify-between gap-20 items-center md:pl-80 md:pr-80 pr-8 pl-8 bg-[#4aeee3]">
    
    
    <Image 
    src="/logo/tugas.svg"
    alt="Logo"
    className="h-10"
    width={100}
    height={100}
    />

    <input className="bg-white border-black pl-8 pr-8 pt-2 pb-2 rounded-full w-full text-black" 
    type="text" 
    placeholder="searching..." 
      />
      <button></button>
          <svg onClick={()=>setIsOpen(!isOpen)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-20 md:hidden black" >
             <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>


    <div className="flex text-gray-700">
    <div className="md:flex hidden  text-[#008cff]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 ">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 ">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
          </svg>
          </div>
    </div>
  </div>



<div className={'bg-[#4aeee3] text-black md:px-40 px-8 flex justify-center gap-10 py-2 md:flex '}>
<div className="hover:text-blue-700 cursor-pointer">home</div>
<div className="hover:text-blue-700 cursor-pointer">berita</div>
<div className="hover:text-blue-700 cursor-pointer">tips</div>
<div className="hover:text-blue-700 cursor-pointer">ebook</div>
<div className="hover:text-blue-700 cursor-pointer">video</div>
<div className="hover:text-blue-700 cursor-pointer">paduan</div>
</div>

  <div className="flex md:flex-row flex-col justify-between gap-8 md:pl-40 md:pr-40 pr-8 pl-8 bg-linear-to-b from-[#009eed] to-[#009eed]">
        <div className="flex flex-col justify-center md:w-1/2 w-full">
     <h1 className="text-white text-3xl">Selamat datang di website kami</h1>
     <p>Halo, selamat datang di website kami!</p>
   </div>

    <div className="md:w-1/2 w-full flex justify-center md:justify-end">
    <Image
    src="/logo/blog-illustration.svg"
    alt="Hero Image"
    width={500}
    height={500}
    />
    </div> 
  </div>

  <div className="px-40 py-10 bg-white flex justify-between text-black">
    <div><h1 className="text-md text-blue-500">Artikel</h1>
        <h1 className="text-xl font-bold">Berita Pilihan</h1>
        </div>
    <button className="py-4 px-2 bg-blue-500 text-white rounded-full self-center hover:drop-shadow-lg transition-all duration-300">Lainnya</button>
  </div>
  
        <div className="md:px-40 py-10 bg-white grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-10 ">
        <div className="bg-white rounded-lg drop-shadow-lg hover:-mt-2 transition-all duration-300">
          <Image
            src="/logo/ai.jpg"
            alt="Berita 1"
            width={500}
            className="rounded-lg w-full"
            height={500}
            priority
          />
          <div className="p-4 text-black">
            <div>Berita</div>
            <h1>Supabase: Solusi Open-Source untuk Backend</h1>
            <div className="flex justify-between">
              <div>Oleh Jane Doe</div>
              <div>28 July 2026</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg drop-shadow-lg hover:-mt-2 transition-all duration-300">
          <Image
            src="/logo/ai.jpg"
            alt="Berita 1"
            width={500}
            className="rounded-lg w-full"
            height={500}
          />
          <div className="p-4 text-black">
            <div>Berita</div>
            <h1>Supabase: Solusi Open-Source untuk Backend</h1>
            <div className="flex justify-between">
              <div>Oleh Jane Doe</div>
              <div>28 July 2026</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg drop-shadow-lg hover:-mt-2 transition-all duration-300">
          <Image
            src="/logo/ai.jpg"
            alt="Berita 1"
            width={500}
            className="rounded-lg w-full"
            height={500}
          />
          <div className="p-4 text-black">
            <div>Berita</div>
            <h1>Supabase: Solusi Open-Source untuk Backend</h1>
            <div className="flex justify-between">
              <div>Oleh Jane Doe</div>
              <div>28 July 2026</div>
            </div>
          </div>
        </div>
<div className="bg-white rounded-lg drop-shadow-lg hover:-mt-2 transition-all duration-300">
          <Image
            src="/logo/ai.jpg"
            alt="Berita 1"
            width={500}
            className="rounded-lg w-full"
            height={500}
          />
          <div className="p-4 text-black">
            <div>Berita</div>
            <h1>Supabase: Solusi Open-Source untuk Backend</h1>
            <div className="flex justify-between">
              <div>Oleh Jane Doe</div>
              <div>28 July 2026</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}