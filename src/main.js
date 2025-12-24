import "./style.css";

document.querySelector("#app").innerHTML = `
    <!-- Footer -->
    <footer>
      <div class="icons">
        <a href="https://www.facebook.com/KoenigseggAutomotiveAB/">
          <i class="fa-brands fa-facebook icon"></i>
        </a>
        <a href="https://www.instagram.com/koenigsegg/">
          <i class="fa-brands fa-instagram icon"></i>
        </a>
        <a href="https://www.youtube.com/@koenigsegg/videos">
          <i class="fa-brands fa-youtube icon"></i>
        </a>
      </div>
      <div class="footerTextDiv">
        <p class="footerText">
          Koenigsegg is a leading designer and manufacturer of high-performance
          sports <br />
          cars. Founded in 1994 by Christian von Koenigsegg, the company is
          driven by <br />
          a passion to create the perfect supercar, blending extreme speed with
          unparalleled luxury.
        </p>
      </div>
      <div class="secondLogoDiv">
        <img id="secondLogo" src="public/KeonigseggSecondLogo.png" alt="" />
      </div>
    </footer>
`;
