import "./Footer.css";
const Footer = () => {
  return (
    <div>
      <footer class="footer">
        <span class="span-1">Copyright © 2020 Invoriem</span>
        <span class="span-2">info@invoriem.com</span>
        <img
          class="footer-logo"
          src="./src/assets/logo/instagram.svg"
          alt="instargam"
        />
        <img
          class="footer-logo"
          src="./src/assets/logo/facebook.svg"
          alt="facebook"
        />
        <img
          class="footer-logo"
          src="./src/assets/logo/twitter.svg"
          alt="twitter"
        />
        <img
          class="footer-logo"
          src="./src/assets/logo/linkedIn.svg"
          alt="linkedIn"
        />
      </footer>
    </div>
  );
};

export default Footer;
