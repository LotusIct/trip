import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Sobre from "./components/Sobre";
import Destinos from "./components/Destinos";
import Pets from "./components/Pets";
import Custos from "./components/Custos";
import Noticias from "./components/Noticias";
import Footer from "./components/Footer";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Header />

      <main>
        <section id="home">
          <Sobre />
        </section>

        <section id="destinos">
          <Destinos />
        </section>

        <section id="experiencias">
          <Pets />
        </section>

        <section id="custos">
          <Custos />
        </section>

        <section id="noticias">
          <Noticias />
        </section>
      </main>

      <Footer />
    </>
  );
}


export default App;
