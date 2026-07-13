import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { DownloadIcon, ShareIcon, SongIcon } from "../components/Icons"
import { handleDownload, handleShare } from "../utils/functions"
import songs from "../data/songs.json"

export const SongsPage = () => {
    const songsData = songs.data

    return (
        <>
            <Header/>
            <main>
                <section className="section bg-light">
                    <div className="max-w-7xl mx-auto">
                        <div className="full-width flex items-center gap-4 mb-4">
                            <div className="section__icon bg-secondary-light">
                                <SongIcon size={32} color="rgb(82, 214, 129)"/>
                            </div>
                            <h1 className="text-4xl font-bold color-dark m-0">Canciones Educativas</h1>
                        </div>
                        <p className="text-lg max-w-2xl">Descubre canciones infantiles diseñadas para potenciar el aprendizaje a través de la música. Rimas, ritmo y educación combinados para divertirse aprendiendo.</p>
                    </div>
                </section>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <div className="grid grid-cols-s-2 grid-cols-l-3 gap-8">
                            {
                                songsData.map((song) => (
                                    <div className="card" key={song.id}>
                                        <div className="card__content">
                                            <div className="card__image">
                                                <img src={song.image} alt={song.title} />
                                            </div>
                                            <h5 className="card__title">{song.title}</h5>
                                            <p className="text-mx">{song.description}</p>
                                            <div className="flex items-center gap-2">
                                                <button 
                                                    className="btn btn-secondary text-sm flex-1" 
                                                    onClick={() => window.open(song.download, "_blank", "noopener,noreferrer")}>Explorar</button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleDownload(song.download)}
                                                >
                                                    <DownloadIcon size={18} />
                                                </button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleShare(song.download)}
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