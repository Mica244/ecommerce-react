
import imagen from "../../../public/images/HOME.png";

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