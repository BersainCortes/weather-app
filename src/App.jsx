import { useState, useEffect } from 'react'
import { FiWind, FiSun, FiGithub, FiCheck } from "react-icons/fi";
import { WiDaySunny, WiDaySunnyOvercast, WiCloud, WiFog, WiSprinkle, WiShowers, WiRain, WiRainMix, WiSnow, WiSnowflakeCold, WiSleet, WiHail, WiThunderstorm } from "react-icons/wi";
import './index.css'
import axios from 'axios';

function App() {
    const date = new Date()

    const days = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]
    let current_date = days[date.getDay() - 1] + " " + date.getDate() + "/" + (date.getMonth() + 1)

    const [support, setSupport] = useState(true)
    const [modal, setModal] = useState(true)

    let lat = 0
    let lon = 0

    const [temp, setTemp] = useState(0)
    const [wind, setWind] = useState(0)
    const [wcode, setWcode] = useState(0)

    const weatherDictionary = {
        0: { desc: "Despejado", icon: <WiDaySunny /> },
        1: { desc: "Mayormente despejado", icon: <WiDaySunnyOvercast /> },
        2: { desc: "Parcialmente nublado", icon: <WiDaySunnyOvercast /> },
        3: { desc: "Nublado", icon: <WiCloud /> },
        45: { desc: "Niebla", icon: <WiFog /> },
        48: { desc: "Niebla", icon: <WiFog /> },
        51: { desc: "Llovizna ligera", icon: <WiSprinkle /> },
        53: { desc: "Llovizna moderada", icon: <WiSprinkle /> },
        55: { desc: "Llovizna intensa", icon: <WiSprinkle /> },
        56: { desc: "Llovizna helada ligera", icon: <WiSleet /> },
        57: { desc: "Llovizna helada intensa", icon: <WiSleet /> },
        61: { desc: "Lluvia ligera", icon: <WiShowers /> },
        63: { desc: "Lluvia moderada", icon: <WiRain /> },
        65: { desc: "Lluvia intensa", icon: <WiRain /> },
        66: { desc: "Lluvia helada ligera", icon: <WiRainMix /> },
        67: { desc: "Lluvia helada intensa", icon: <WiRainMix /> },
        71: { desc: "Nevada ligera", icon: <WiSnow /> },
        73: { desc: "Nevada moderada", icon: <WiSnow /> },
        75: { desc: "Nevada intensa", icon: <WiSnow /> },
        77: { desc: "Granizo de nieve", icon: <WiSnowflakeCold /> },
        80: { desc: "Chubascos ligeros", icon: <WiShowers /> },
        81: { desc: "Chubascos moderados", icon: <WiRain /> },
        82: { desc: "Chubascos violentos", icon: <WiRain /> },
        85: { desc: "Chubascos de nieve ligeros", icon: <WiSnow /> },
        86: { desc: "Chubascos de nieve intensos", icon: <WiSnow /> },
        95: { desc: "Tormenta eléctrica", icon: <WiThunderstorm /> },
        96: { desc: "Tormenta con granizo ligera", icon: <WiHail /> },
        99: { desc: "Tormenta con granizo fuerte", icon: <WiHail /> }
    };

    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.permissions.query({ name: "geolocation" }).then((result) => {
                if (result.state === "granted") {
                    navigator.geolocation.getCurrentPosition((position) => {
                        lat = position.coords.latitude
                        lon = position.coords.longitude

                        axios.get('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weathercode,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m')
                            .then((response) => {
                                console.log(response.data);
                                setTemp(response.data.current.temperature_2m)
                                setWind(response.data.current.wind_speed_10m)
                                setWcode(response.data.current.weathercode)
                            }).catch((error) => {
                                console.log(error);

                            })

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
                                <p className='text-6xl font-bold mt-2'>{temp}°</p>
                                <p className='text-xl font-light text-gray-800 flex items-center gap-2'>
                                    <span className='text-5xl'>{ weatherDictionary[wcode].icon }</span> { weatherDictionary[wcode].desc }
                                </p >
                                <p className='text-3xl font-light text-gray-800 mt-2 flex items-center gap-2'>
                                    <FiWind></FiWind> {wind} km/h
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

