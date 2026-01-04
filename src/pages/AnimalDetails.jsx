import { useParams, useNavigate } from "react-router-dom";
import { animals } from "../data/animals";

const AnimalDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const animal = animals.find((a) => a.id === parseInt(id));

    if (!animal) {
        return (
            <div className="details-container">
                <div className="error-message">
                    <h2>Animal not found</h2>
                    <button onClick={() => navigate("/")} className="back-button">
                        ← Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="details-container">
            <button onClick={() => navigate("/")} className="back-button">
                ← Back to Home
            </button>
            <div className="details-content">
                <div className="details-image-wrapper">
                    <img src={animal.image} alt={animal.name} />
                    <div className="conservation-badge">{animal.conservation || "Unknown"}</div>
                </div>
                <div className="details-info">
                    <h1>{animal.name}</h1>
                    <p className="details-description">{animal.description}</p>
                    <div className="details-grid">
                        <div className="detail-item">
                            <span className="detail-label">Habitat</span>
                            <span className="detail-value">{animal.habitat || "Various"}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Diet</span>
                            <span className="detail-value">{animal.diet || "Unknown"}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Lifespan</span>
                            <span className="detail-value">{animal.lifespan || "Unknown"}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Conservation Status</span>
                            <span className={`detail-value status-${animal.conservation?.toLowerCase().replace(" ", "-") || "unknown"}`}>
                                {animal.conservation || "Unknown"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnimalDetails;
