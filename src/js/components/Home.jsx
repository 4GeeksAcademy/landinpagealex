import React from "react";

import Navbar from "../component/Navbar";
import Jumbotron from "../component/Jumbotron";
import Card from "../component/Card";
import Footer from "../component/Footer";

const Home = () => {
	return (
		<>
			<Navbar />

			<div className="container">
				<Jumbotron />

				<div className="row g-4">
					<Card
						image="https://picsum.photos/500/325?1"
						title="Card title"
						text="Lorem ipsum dolor sit amet consectetur adipisicing elit."
					/>

					<Card
						image="https://picsum.photos/500/325?2"
						title="Card title"
						text="Lorem ipsum dolor sit amet consectetur adipisicing elit."
					/>

					<Card
						image="https://picsum.photos/500/325?3"
						title="Card title"
						text="Lorem ipsum dolor sit amet consectetur adipisicing elit."
					/>

					<Card
						image="https://picsum.photos/500/325?4"
						title="Card title"
						text="Lorem ipsum dolor sit amet consectetur adipisicing elit."
					/>
				</div>
			</div>

			<Footer />
		</>
	);
};

export default Home;