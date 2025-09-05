import "./styles.css"

interface CardProps {
    image: string;
    title: string;
    description: string;
}

export default function Card({ image, title, description }: CardProps) {
    return (
        <div className="card">
            <div>
                <img src={image} alt={title} className="card-image" />
                <h2 className="card-titulo">{title}</h2>
            </div>
            <div>
                <p className="card-texto">{description}</p>
            </div>
            <div>
                <a href="#" className="card-link">Saiba mais</a>
            </div>
        </div>
    )
}
