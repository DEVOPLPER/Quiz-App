import React, { useState, useEffect } from "react";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";
import { FaQuoteRight } from "react-icons/fa";
import data from "./Data";

function App() {
  // Ya 2 State Bani gai hai aik People jis main Data.jsx hai  Data ko Import kai or people main rakdia
  // Or aik Index ky Current Slider number (Start = 0 se)
  const [people, setPeople] = useState(data);
  const [index, setIndex] = useState(0);

  // useEffect aik React Hook hai jo side Effect run Krti hai jab Dependency array ky under value change hoti hai
  useEffect(() => {
    const lastIndex = people.length - 1; //people ka last index nekal raha hai
    if (index < 0) {
      setIndex(lastIndex);
    }
    if (index > lastIndex) {
      setIndex(0);
    }
  }, [index]);
  // ya dependency main index hai jo her br change ho ga mtlb effect her br chalgy ga
  //  humri jo dependency hai wo index par hai ny ky people par
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////
  useEffect(() => {  // ya useEffect react main Slider ko move krny ky leay gai hai 
    let slider = setInterval(() => {  // JavaScript ka built-in function hai.
      setIndex(index + 1);
    }, 5000);
    return () => {
      clearInterval(slider); // Ye cleanup function hai
    };
  }, [index]);

  return (
    <section className="section">
      <div className="title">
        <h2>
          <span>/</span>reviews
        </h2>
      </div>
      <div className="section-center">
        {people.map((person, personIndex) => {
          const { id, image, name, title, quote } = person; // Object

          let position = "nextSlide";

          if (personIndex === index) {
            position = "activeSlide";
          }
          if (
            personIndex === index - 1 ||
            (index === 0 && personIndex === people.length - 1)
          ) {
            position = "lastSlide";
          }

          return (
            <article className={position} key={id}>
              <img src={image} alt={name} className="person-img" />
              <h4>{name}</h4>
              <p className="title">{title}</p>
              <p className="text">{quote}</p>
              <FaQuoteRight className="icon" />
            </article>
          );
        })}
        <button className="prev" onClick={() => setIndex(index - 1)}>
          <FiChevronLeft />
        </button>

        <button className="next" onClick={() => setIndex(index + 1)}>
          <FiChevronRight />
        </button>
        
      </div>
    </section>
  );
}

export default App;
