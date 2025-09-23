import { useState, useEffect } from 'react'
import { FiWind, FiSun, FiGithub, FiCheck } from "react-icons/fi";
import { LiaSadCry } from "react-icons/lia";
import './index.css'

function App() {
    const date = new Date()

    const days = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]
    let current_date = days[date.getDay() - 1] + " " + date.getDate() + "/" + (date.getMonth() + 1)

    const [support, setSupport] = useState(true)
    const [modal, setModal] = useState(true)

    let lat = 0
    let lon = 0

    let url = 'https://api.open-meteo.com/v1/forecast?latitude='+ lat +'&longitude='+ lon +'&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m'

    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.permissions.query({ name: "geolocation" }).then((result) => {
                if (result.state === "granted") {
                    navigator.geolocation.getCurrentPosition((position) => {
                        lat = position.coords.latitude
                        lon = position.coords.longitude

                        console.log(lat);
                        console.log(lon);
                        
                    })
                } else if (result.state === "denied" || result.state === "prompt") {
                    setModal(false)
                }
            })

        } else {
            setSupport(false)
        }
    }, []);

    return (
        !support ? (
            <div className='bg-gray-100 flex items-center justify-center w-full h-screen'>
                <p className='text-gray-600'>Lo sentimos, tu navegador no puede acceder a tu ubicación.</p>
            </div>
        ) : !modal ? (
            <div className='bg-gray-100 flex flex-col items-center justify-center w-full h-screen'>
                <p className='text-gray-600'>Por favor, da clic en "Permitir" para que podamos acceder a tu ubicación y mostrar el clima local.</p>
                <button onClick={() => { window.location.reload }} className='px-3 py-2 mt-2 bg-blue-600 text-white cursor-pointer rounded flex items-center gap-2 shadow'>
                    <FiCheck></FiCheck> Listo
                </button>
            </div>
        ) : (
            <section className=' w-full h-screen flex items-center justify-center bg-gray-100'>
                <div className='w-5/12'>
                    <div className='w-full rounded-xl bg-white shadow-2xl'>
                        <div className='p-10 flex items-start'>
                            <div className='w-6/12 text-start'>
                                <p className='text-3xl font-light text-gray-800 flex items-center gap-2'>
                                    <FiSun></FiSun > Soleado
                                </p >
                                <p className='text-6xl font-bold mt-2'>36°</p>
                                <p className='text-3xl font-light text-gray-800 mt-2 flex items-center gap-2'>
                                    <FiWind></FiWind> 11.9 km/h
                                </p>
                            </div >
                            <div className='w-6/12 text-end'>
                                {/* <p className='text-3xl font-light text-gray-800'>{time}</p> */}
                                <p className='text-3xl font-light text-gray-800 mt-2'>{current_date}</p>
                            </div>
                        </div >
                        <div className='bg-blue-600/50 rounded-b-xl px-10 py-5 flex items-center justify-between font-semibold'>
                            <div>Lun</div>
                            <div>Mar</div>
                            <div>Mie</div>
                            <div>Jue</div>
                            <div>Vie</div>
                            <div>Sab</div>
                            <div>Dom</div>
                        </div>
                    </div >

                    <div className='mt-10'>
                        <a href="https://github.com/BersainCortes/weather-app.git" className='rounded text-white font-semibold bg-gray-950 px-3 py-2 flex items-center w-fit gap-2'>
                            <FiGithub></FiGithub> GitHub
                        </a>
                    </div>
                </div >
            </section >
        )
    )
}

export default App

