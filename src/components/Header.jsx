import "./Header.css";

const Header = () => {
  return (
    <div>
      <header class="first-box">
        <div class="header-side">
          <img src="./src/assets/logo/invoriem logo.svg" alt="" />
          <a href="">About us</a>
          <button class="header-btn">Let's Talk</button>
        </div>

        <h1>We build dreams, not just walls</h1>
        <p class="p-text">
          Fulfill your international property developments with us
        </p>
        <button class="main-btn">Let's Talk</button>
      </header>
    </div>
  );
};

export default Header;
