import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { DownloadIcon, ShareIcon, VideoIcon } from "../components/Icons"
import { handleDownload, handleShare } from "../utils/functions"
import videos from "../data/videos.json"

export const VideosPage = () => {
    const videosData = videos.data

    return (
        <>
            <Header/>
            <main>
                <section className="section bg-light">
                    <div className="max-w-7xl mx-auto">
                        <div className="full-width flex items-center gap-4 mb-4">
                            <div className="section__icon bg-quaternary-light">
                                <VideoIcon size={32} color="rgb(255, 138, 61)"/>
                            </div>
                            <h1 className="text-4xl font-bold color-dark m-0">Videos Educativos</h1>
                        </div>
                        <p className="text-lg max-w-2xl">Videos de alta calidad diseñados especialmente para el aprendizaje infantil. Desde matemáticas hasta ciencias, con contenido que entretiene mientras enseña.</p>
                    </div>
                </section>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <div className="grid grid-cols-s-2 grid-cols-l-3 gap-8">
                            {
                                videosData.map((video) => (
                                    <div className="card" key={video.id}>
                                        <div className="card__content">
                                            <div className="card__image">
                                                <img src={video.image} alt={video.title} />
                                            </div>
                                            <h5 className="card__title">{video.title}</h5>
                                            <p className="text-mx">{video.description}</p>
                                            <div className="flex items-center gap-2">
                                                <button 
                                                    className="btn btn-quaternary text-sm flex-1" 
                                                    onClick={() => window.open(video.download, "_blank", "noopener,noreferrer")}>Explorar</button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleDownload(video.download)}
                                                >
                                                    <DownloadIcon size={18} />
                                                </button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleShare(video.download)}
                                                >
                                                    <ShareIcon size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}