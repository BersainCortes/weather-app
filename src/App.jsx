import { useState } from 'react'
import './index.css'

function App() {
    const date = new Date()
    let time = date.getHours() + ":" + date.getMinutes()
    let current_date = date.getDate() + "-" + (date.getMonth()+1)

    return (
        <section className=' w-full h-screen flex items-center justify-center'>
            <div className='w-5/12 rounded-xl bg-white shadow-2xl'>
                <div className='p-10 flex items-start'>
                    <div className='w-6/12 text-start'>
                        <p className='text-3xl font-semibold'>Soleado</p>
                        <p className='text-6xl font-bold'>36°</p>
                        <p className='text-3xl font-semibold'>11.9 Km/h</p>
                    </div>
                    <div className='w-6/12 text-end'>
                        <p className='text-3xl font-semibold'>{ time }</p>
                        <p className='text-3xl font-semibold'>{ current_date }</p>
                    </div>
                </div>
                <div className='px-10 py-5 flex items-center gap-2'>
                    <div>Lun</div>
                    <div>Mar</div>
                    <div>Mie</div>
                    <div>Jue</div>
                    <div>Vie</div>
                    <div>Sab</div>
                    <div>Dom</div>
                </div>
            </div>
        </section>
    )
}

export default App
