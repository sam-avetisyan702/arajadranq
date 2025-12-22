import "./style.css";

document.querySelector("#app").innerHTML = `
      <!-- Content -->
    <div id="aboutUs">
      <h1 id="title">About Us</h1>
      <p id="aboutUsText">
        Koenigsegg is a leading designer and manufacturer <br />
        of high-performance sports cars. Founded in 1994 <br />
        by Christian von Koenigsegg, the company is driven <br />
        by a passion to create the perfect supercar, blending <br />
        extreme speed with unparalleled luxury.
      </p>
    </div>
    <!-- CEO -->
    <h1 id="aboutmeTitle" class="aboutmeTitle">About Me</h1>
    <div id="ceoCardDiv">
      <div class="ceoCard">
        <img id="devIcon" src="public/userIcon.png" alt="" />
      </div>
      <div class="aboutMeDiv">
        <p id="aboutMe">
          Hi, I'm Sam. I am 12 years old and I am a programmer. <br />
          I have been studying at the Ararat IT Center for 2 years now. <br />
          I am very interested in the world of computers, which is why <br />
          I chose programming. In the future, I plan to learn other <br />
          programming languages; currently, I know HTML, CSS, and JS.
        </p>
      </div>
    </div>
    <!-- Keonigsegg -->
    <div id="historyDiv">
      <div id="historyTextDiv">
        <h1 id="historyTitle">The History Of Koenigsegg</h1>
        <p class="historyTextes">
          1994 – The Dream Begins At just 22 years old, Christian von Koenigsegg
          <br />
          set out to fulfill his childhood dream: creating the world’s greatest
          <br />
          super-sports car. With no prior experience in the industry but a
          <br />
          relentless passion for engineering, he founded Koenigsegg Automotive
          in
          <br />
          Sweden. <br />
        </p>
        <p class="historyTextes">
          1996 – The First Prototype (CC) The first proof of concept, the <br />
          Koenigsegg CC, was completed. It featured a unique carbon-fiber body
          and
          <br />
          the now-iconic Dihedral Synchro-helix Actuation doors, which would
          <br />
          become the brand's signature. <br />
        </p>
        <p class="historyTextes">
          2002 – Guiness World Record (CC8S) The CC8S became the first
          production
          <br />
          model delivered to a customer. Its engine was awarded the Guinness
          World
          <br />
          Record for being the Most Powerful Production Engine in the world at
          the
          <br />
          time. <br />
        </p>
        <p class="historyTextes">
          2005 – World’s Fastest Car (CCR) Koenigsegg shocked the world when the
          <br />
          CCR took the title of the world's fastest production car at Italy’s
          <br />
          Nardò Ring, reaching a top speed of 388.87 km/h, breaking the record
          <br />
          previously held by the legendary McLaren F1. <br />
        </p>
        <p class="historyTextes">
          2010 – The Agera Era The launch of the Agera marked a major shift. The
          <br />
          name means "to take action" in Swedish. This model focused on <br />
          lightweight engineering and aerodynamics, eventually leading to the
          <br />
          Agera RS, which in 2017 reached a top speed of 447.19 km/h (277.8
          mph).
          <br />
        </p>
        <p class="historyTextes">
          2015 – Breaking Boundaries (Regera) Koenigsegg introduced the Regera,
          <br />
          the world's first "megacar" without a traditional gearbox. It uses the
          <br />
          revolutionary Koenigsegg Direct Drive (KDD) system, combining electric
          <br />
          power with a twin-turbo V8 for instant torque. <br />
        </p>
        <p class="historyTextes">
          2020 and Beyond – The Future (Jesko & Gemera) Today, Koenigsegg <br />
          continues to lead with the Jesko (named after Christian's father),
          <br />
          designed to break the 300 mph barrier, and the Gemera, the world’s
          first
          <br />
          four-seater "Mega-GT." <br />
        </p>
      </div>
      <div class="carImg">
        <img src="public/whiteKeonigsegg.png" alt="" />
      </div>
    </div>
    <!-- Some Car Models -->
    <h1 id="somecarTitle">Some Car Models</h1>
    <div id="carModels">
      <!-- Card1 -->
      <div class="cardModelCard">
        <img class="carModelImg" src="public/Keonigsegg Jesko.png" alt="" />
        <p class="carModelTitle">Koenigsegg Jesko</p>
        <p class="carModelText">
          The Jesko is named after Christian von Koenigsegg’s father. It is
          <br />
          designed to be the ultimate track-focused hypercar, featuring a <br />
          revolutionary 9-speed Light Speed Transmission (LST) and a twin-turbo
          <br />
          V8 engine that can produce up to 1,600 hp. Its Absolut version is
          <br />
          built to break the 300 mph (500 km/h) speed barrier. <br />
        </p>
      </div>
      <!-- Card2 -->
      <div class="cardModelCard">
        <img class="carModelImg" src="public/Keonigsegg Gemera.png" alt="" />
        <p class="carModelTitle">Koenigsegg Gemera</p>
        <p class="carModelText">
          The Gemera is Koenigsegg’s first four-seater, combining extreme <br />
          hypercar performance with everyday usability. It features a spacious
          <br />
          interior for four adults and a hybrid powertrain that delivers an
          <br />
          incredible 1,700 hp. It is the perfect blend of family comfort and
          <br />
          record-breaking speed <br />
        </p>
      </div>
      <!-- Card3 -->
      <div class="cardModelCard">
        <img class="carModelImg" src="public/Keonigsegg Regera.png" alt="" />
        <p class="carModelTitle">Koenigsegg Regera</p>
        <p class="carModelText">
          Designed as a more luxury-focused alternative to the traditional
          <br />
          extreme race-like hypercars, the Regera uses the innovative Koenigsegg
          <br />
          Direct Drive (KDD) system. This means it has no traditional gearbox,
          <br />
          providing instant torque and a smooth, seamless driving experience
          <br />
          from 0 to over 400 km/h. <br />
        </p>
      </div>
      <!-- Card4 -->
      <div class="cardModelCard">
        <img class="carModelImg" src="public/Koenigsegg Agera R.png" alt="" />
        <p class="carModelTitle">Koenigsegg Agera RS</p>
        <p class="carModelText">
          The Agera RS is a true automotive legend. In 2017, it became the
          <br />
          world's fastest production car, reaching an average top speed of 277.8
          <br />
          mph (447 km/h). It is celebrated for its lightweight carbon-fiber
          <br />
          construction and advanced aerodynamics, making it one of the most
          <br />
          iconic hypercars in history. <br />
        </p>
      </div>
    </div>
    <!-- Engineering Perfection -->
    <h1 id="engeeneringTitle">Engineering Perfection</h1>
    <div class="maket">
      <div id="engineeringImg">
        <img id="keonigseggMaket" src="public/Keonigsegg Maket.png" alt="" />
      </div>
      <div class="maketInfo">
        <p class="maketTitle">Model Overview: Koenigsegg Agera RS</p>
        <p class="info">
          The Agera RS is the ultimate road and track evolution of the Agera
          line,
          <br />
          combining advanced technology from the extreme One:1 program with the
          <br />
          functionality of previous models like the Agera R and S. Only 25 units
          <br />
          were handcrafted between 2015 and 2018. <br />
        </p>
        <h3 class="maketTitle">Technical Specifications</h3>
        <p class="info">
          1. Powertrain & Performance <br />
          Engine: 5.0L Twin-Turbocharged V8. <br />
          Power Output: 1,160 hp (865 kW) on regular gasoline. <br />
          Optional Upgrade: The 1-Megawatt package increases power to
          <b>1,360 hp</b> (1,000 kW) when using E85 biofuel. <br />
          Torque: 1,280 Nm (944 lb-ft) at 4,100 rpm. <br />
          Transmission: 7-speed dual-clutch with paddle shifters. <br />
          Acceleration: * 0–100 km/h (0–62 mph): 2.8 seconds. <br />
          0–200 km/h: 7 seconds. <br />
          0–300 km/h: 13.5 seconds.
        </p>
        <p class="info">
          2. World Record Speed <br />
          <b>Official Top Speed:</b> In November 2017, the Agera RS set a world
          <br />
          record for the fastest production car on a public road, achieving an
          rb
          <br />
          average top speed of 447.19 km/h (277.87 mph). 0-400-0 km/h: Completed
          <br />
          in 33.29 seconds, breaking the previous industry record. <br />
        </p>
        <p class="info">
          3. Engineering & Aerodynamics <br />
          Chassis: Lightweight carbon fiber monocoque with aluminum honeycomb
          and
          <br />
          integrated fuel tanks. Curb Weight: 1,395 kg (3,075 lbs). Downforce:
          <br />
          Produces 450 kg of downforce at 250 km/h thanks to an active rear
          <br />
          spoiler and optimized front splitter. Braking: Ventilated ceramic
          discs
          <br />
          (397mm front / 380mm rear). <br />
        </p>
        <p class="info">
          Design Features from the Blueprint <br />
          <b>Dihedral Synchro-helix Doors:</b> The signature door mechanism
          unique<br />
          to Koenigsegg.
          <b>Body Construction:</b> Made entirely of pre-impregnated carbon
          fiber
          <br />
          and Kevlar for maximum strength-to-weight ratio. <br />
          <b>Practicality:</b> Features a removable hardtop that can be stowed
          <br />
          internally in the front luggage compartment. <br />
        </p>
      </div>
    </div>
`;
