import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { GameIcon, ShareIcon } from "../components/Icons"
import { handleShare } from "../utils/functions"
import games from "../data/games.json"

export const GamesPage = () => {
    const gamesData = games.data

    return (
        <>
            <Header/>
            <main>
                <section className="section bg-light">
                    <div className="max-w-7xl mx-auto">
                        <div className="full-width flex items-center gap-4 mb-4">
                            <div className="section__icon bg-quinary-light">
                                <GameIcon size={32} color="rgb(255, 107, 107)"/>
                            </div>
                            <h1 className="text-4xl font-bold color-dark m-0">Juegos Educativos</h1>
                        </div>
                        <p className="text-lg max-w-2xl">Diviértete mientras aprendes con nuestros juegos educativos interactivos. Diseñados para estimular la creatividad, lógica y habilidades cognitivas de los más pequeños.</p>
                    </div>
                </section>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <div className="grid grid-cols-s-2 grid-cols-l-3 gap-8">
                            {
                                gamesData.map((game) => (
                                    <div className="card" key={game.id}>
                                        <div className="card__content">
                                            <div className="card__image">
                                                <img src={game.image} alt={game.title} />
                                            </div>
                                            <h5 className="card__title">{game.title}</h5>
                                            <p className="text-mx">{game.description}</p>
                                            <div className="flex items-center gap-2">
                                                <button 
                                                    className="btn btn-quinary text-sm flex-1" 
                                                    onClick={() => window.open(game.download, "_blank", "noopener,noreferrer")}>Explorar</button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleShare(game.download)}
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