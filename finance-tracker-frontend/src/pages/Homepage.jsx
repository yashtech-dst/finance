const Homepage = () => {
    return (
        <div className="flex gap-4 items-center mx-auto">
            <div>
                <h1 className="text-5xl text-semibold  italic">Finance</h1>
                <h1 className="text-5xl text-semibold  italic">Tracking Management Tool</h1>

                <div className="mt-5">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus beatae nemo voluptatum laborum saepe dolore repudiandae dignissimos fugiat soluta ut!
                </div>
            </div>

            <div className="w-full ">
                <img src="banner.jpg" className="mx-auto max-w-xl" alt="img" />
            </div>

        </div>
    )
}

export default Homepage;