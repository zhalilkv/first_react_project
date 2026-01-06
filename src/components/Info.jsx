import "./Info.css";

const Info = () => {
  return (
    <div>
      <section class="second-box">
        <h2>Case Studies</h2>
        <p class="desc">
          We deliver a unique and truly bespoke approach to delivering
          international developments to market, with over 10 years success
          around the world.
        </p>

        <div class="cards">
          <div class="card">
            <img src="./src/assets/image/slider-01.png" alt="France" />
            <h3 class="title">France</h3>
          </div>

          <div class="card">
            <img src="./src/assets/image/slider-02.png" alt="Morocco" />
            <h3 class="title">Moroco</h3>
          </div>

          <div class="card">
            <img src="./src/assets/image/slider-03.png" alt="London" />
            <h3 class="title">London</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Info;
