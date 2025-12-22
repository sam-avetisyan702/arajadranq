import './style.css'

document.querySelector('#app').innerHTML = `
  <header>
      <div class="webSiteLogo">
        <img id="logo" src="public/logo.png" alt="" />
      </div>
      <div class="headerTexts">
        <a class="texts" href="#aboutUs">About Us</a>
        <a class="texts" href="#aboutmeTitle">CEO</a>
        <a class="texts" href="#historyTextDiv">History</a>
        <a class="texts" href="#somecarTitle">Some Car Models</a>
        <a class="texts" href="#engeeneringTitle">Engineering Perfection</a>
      </div>
      <div class="searchIcon">
        <i class="fa-solid fa-magnifying-glass"></i>
      </div>
    </header>
`