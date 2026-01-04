import { animals } from "../data/animals";
import AnimalCard from "../components/AnimalCard";

const Home = () => {
    return (
        <div className="grid">
            {animals.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} />
            ))}
        </div>
    );
};

export default Home;
