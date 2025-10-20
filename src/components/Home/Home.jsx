
import imagen from "../../assets/HOME.PNG";

const Home = () => {
    return(
    <div
        style={{
            width: "100vw",
            height: "100vh",
            backgroundImage: `url(${imagen})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}
        >
    </div>
    );
}
export default Home;