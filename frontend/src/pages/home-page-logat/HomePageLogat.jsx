import "./HomePageLogat.css"

export default function HomePageLogat({ logoutError }) {
    return (
        <div className="home-page-logat">
            {logoutError && (
                <p className="home-logout-error" role="alert">
                    {logoutError}
                </p>
            )}
        </div>
    )
}
