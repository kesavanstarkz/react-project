import { useNavigate } from "react-router-dom";

const AnimalCard = ({ animal }) => {
    const navigate = useNavigate();

    return (
        <div className="card" onClick={() => navigate(`/animal/${animal.id}`)}>
            <div className="card-image-container">
                <img src={animal.image} alt={animal.name} />
                <div className="card-overlay">
                    <div className="card-content">
                        <h3>{animal.name}</h3>
                        <p className="card-description">{animal.description.substring(0, 100)}...</p>
                        <span className="card-badge">{animal.conservation || "Unknown"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnimalCard;
