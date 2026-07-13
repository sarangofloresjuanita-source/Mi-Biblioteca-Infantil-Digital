import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { BookIcon, DownloadIcon, ShareIcon } from "../components/Icons"
import { handleDownload, handleShare } from "../utils/functions"
import stories from "../data/stories.json"

export const StoriesPage = () => {
    const storiesData = stories.data

    return (
        <>
            <Header/>
            <main>
                <section className="section bg-light">
                    <div className="max-w-7xl mx-auto">
                        <div className="full-width flex items-center gap-4 mb-4">
                            <div className="section__icon bg-primary-light">
                                <BookIcon size={32} color="rgb(77, 168, 255)"/>
                            </div>
                            <h1 className="text-4xl font-bold color-dark m-0">Cuentos Infantiles</h1>
                        </div>
                        <p className="text-lg max-w-2xl">Explora nuestra amplia colección de cuentos clásicos y modernos diseñados para estimular la imaginación y el aprendizaje de los niños. Historias mágicas llenas de lecciones valiosas.</p>
                    </div>
                </section>
                <section className="section">
                    <div className="section__content max-w-7xl">
                        <div className="grid grid-cols-s-2 grid-cols-l-3 gap-8">
                            {
                                storiesData.map((story) => (
                                    <div className="card" key={story.id}>
                                        <div className="card__content">
                                            <div className="card__image">
                                                <img src={story.image} alt={story.title} />
                                            </div>
                                            <h5 className="card__title">{story.title}</h5>
                                            <p className="text-mx">{story.description}</p>
                                            <div className="flex items-center gap-2">
                                                <button 
                                                    className="btn btn-primary text-sm flex-1" 
                                                    onClick={() => window.open(story.download, "_blank", "noopener,noreferrer")}>Explorar</button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleDownload(story.download)}
                                                >
                                                    <DownloadIcon size={18} />
                                                </button>
                                                <button 
                                                    className="btn text-sm p-3"
                                                    onClick={() => handleShare(story.download)}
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