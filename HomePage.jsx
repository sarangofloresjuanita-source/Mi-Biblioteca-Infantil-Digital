import { Link } from "react-router-dom"
import { Header } from "../components/Header"
import { BookIcon, ColorIcon, SongIcon, VideoIcon } from "../components/Icons"
import { Footer } from "../components/Footer"

export const HomePage = () => {

    return (
        <>
            <Header/>
            <main>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <div className="grid grid-cols-l-2 gap-12">
                            <div className="flex flex-column justify-center gap-4">
                                <h1 className="section__title">Mi biblioteca infantil digital</h1>
                                <p className="section__description">Explora cientos de recursos educativos para estimular el aprendizaje de los más pequeños.</p>
                                <div className="full-width flex flex-column flex-row-s gap-4">
                                    <button className="btn btn-primary">
                                        Explorar recursos
                                    </button>
                                    <button className="btn btn-transparent-secondary">
                                        Ver categorías
                                    </button>
                                </div>

                            </div>
                            <div className="section__image">
                                <img className="w-full" src="/images/banner.png" alt="Ilustración de niños aprendiendo y jugando" />
                            </div>

                        </div>

                    </div>
                </section>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <h2 className="section__subtitle">Recursos disponibles</h2>
                        <div className="grid grid-cols-m-3 gap-8">
                            <div className="card">
                                <div className="card__content">
                                    <BookIcon size={48} color="#4DA8FF"/>
                                    <h3 className="card__title">Cuentos Infantiles</h3>
                                    <p className="card__description">Historias mágicas y emocionantes para despertar la imaginación</p>
                                    <div className="card__image">
                                        <img src="/images/stories/image.png" alt="Cuentos Infantiles" />
                                    </div>
                                    <Link to="/stories" className="btn btn-primary text-sm">Explorar</Link>
                                </div>
                            </div>
                            
                            <div className="card">
                                <div className="card__content">
                                    <SongIcon size={48} color="#52D681"/>
                                    <h3 className="card__title">Canciones Educativas</h3>
                                    <p className="card__description">Melodías divertidas que enseñan mientras se disfruta</p>
                                    <div className="card__image">
                                        <img src="/images/songs/image.png" alt="Canciones Educativas" />
                                    </div>
                                    <Link to="/songs" className="btn btn-secondary text-sm">Explorar</Link>
                                </div>
                            </div>
                            
                            <div className="card">
                                <div className="card__content">
                                    <ColorIcon size={48} color="#FFD54A"/>
                                    <h3 className="card__title">Fichas para Colorear</h3>
                                    <p className="card__description">Actividades creativas para desarrollar la motricidad fina</p>
                                    <div className="card__image">
                                        <img src="/images/coloring/image.png" alt="Fichas para Colorear" />
                                    </div>
                                    <Link to="/coloring" className="btn btn-tertiary text-sm">Explorar</Link>
                                </div>
                            </div>
                            
                            <div className="card">
                                <div className="card__content">
                                    <VideoIcon size={48} color="#FF8A3D"/>
                                    <h3 className="card__title">Videos Educativos</h3>
                                    <p className="card__description">Contenido visual interesante para aprender de forma dinámica</p>
                                    <div className="card__image">
                                        <img src="/images/videos/image.png" alt="Videos Educativos" />
                                    </div>
                                    <Link to="/videos" className="btn btn-quaternary text-sm">Explorar</Link>
                                </div>
                            </div>

                            <div className="card">
                                <div className="card__content">
                                    <VideoIcon size={48} color="#FF8A3D"/>
                                    <h3 className="card__title">Juegos Interactivos</h3>
                                    <p className="card__description">Diviértete aprendiendo con juegos educativos interactivos</p>
                                    <div className="card__image">
                                        <img src="/images/games/image.png" alt="Juegos Interactivos" />
                                    </div>
                                    <Link to="/games" className="btn btn-quinary text-sm">Explorar</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}