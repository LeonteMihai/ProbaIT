import "./HomePageLogat.css"
import Logo2 from "../../assets/logo2.svg"

export default function HomePageLogat({ logoutError }) {
    return (
        <div className="home-page-logat">
            <section className="bare">
                {logoutError && (
                    <p className="home-logout-error" role="alert">
                        {logoutError}
                    </p>
                )}
                <div className="logo2">
                    <img src={Logo2} alt="Logo VLOGS" />
                    <p>VLOGS</p>
                </div>
            </section>
        </div>
    )
}
