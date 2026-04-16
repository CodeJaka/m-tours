/* =============================================
   M-TOURS KENYA — mtours-script.js
   SPA Router · 5 Pages · Full Experience
   ============================================= */

const EJS_PUBLIC_KEY  = "ns-lRFEs6kc2-THt4";
const EJS_SERVICE_ID  = "service_lj3fwhf";
const EJS_TEMPLATE_ID = "template_u0ncvp7";

/* =============================================
   DESTINATIONS DATA
   ============================================= */
const destinations = {
  maasai: {
    name: "Maasai Mara",
    tagline: "Where the Wild Roam Free",
    category: "Safari",
    duration: "2–3 Days",
    groupSize: "10–50 People",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=600&q=80",
    desc: "Experience the greatest wildlife spectacle on Earth. Our Maasai Mara packages include full transport from Nairobi, game drives at dawn and dusk, authentic Maasai village visits, bush lunches, and stargazing sessions under Africa's most magnificent skies.",
    desc2: "M-Tours has partnered with the finest camps and lodges in the Mara ecosystem, ensuring you get the best wildlife viewing positions during the Great Migration and year-round.",
    includes: ["Return transport from Nairobi","All meals (breakfast, lunch & dinner)","Game drives (morning & evening)","Maasai village experience","Swimming at lodge pool","Bush picnic lunch","Professional safari guide","Park entry fees"],
    activities: ["Game Drives","Swimming","Village Visit","Birdwatching","Sundowner Drinks","Bush Walks"]
  },
  diani: {
    name: "Diani Beach",
    tagline: "White Sands. Blue Horizons. Total Bliss.",
    category: "Coastal",
    duration: "2–4 Days",
    groupSize: "15–80 People",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80",
    desc: "Escape to Kenya's most stunning coastline. Diani Beach stretches for 17km of powder-white sand lapped by turquoise Indian Ocean waters. M-Tours makes this paradise accessible — with full transport, beach resort access, swimming, beach volleyball, football on the sand, and unforgettable sunsets.",
    desc2: "Perfect for corporate team-building retreats, friend groups, and family getaways. Our Diani packages are fully customizable — from day trips to multi-day coastal escapes with activities from sunrise to sunset.",
    includes: ["Return transport from Nairobi","Beach resort lunch included","Swimming (ocean & pool)","Beach volleyball court booking","Football on the beach","Accommodation options","Snorkelling equipment","Team-building activities"],
    activities: ["Swimming","Beach Volleyball","Football","Snorkelling","Sunset Cruise","Water Sports"]
  },
  elementaita: {
    name: "Lake Elementaita",
    tagline: "Flamingos, Fossils & Rift Valley Magic",
    category: "Nature & Scenery",
    duration: "1–2 Days",
    groupSize: "10–60 People",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=600&q=80",
    desc: "Nestled in the spectacular Rift Valley, Lake Elementaita is a UNESCO World Heritage Site famous for its flamingo flocks, prehistoric fossil sites, and dramatic crater landscapes. A breathtaking day trip or overnight escape just 90 minutes from Nairobi.",
    desc2: "Flamingo watching, spa experiences at Sentrim Elementaita, team-building games on the lake shore, swimming, and a sumptuous lunch make this one of M-Tours' most beloved packages.",
    includes: ["Return transport from Nairobi","Full lunch included","Swimming","Flamingo lake walk","Team-building outdoor games","Nature trail hike","Optional spa access","Professional guide"],
    activities: ["Swimming","Flamingo Watching","Nature Walk","Outdoor Games","Hiking","Team Building"]
  },
  lalanasi: {
    name: "Lala Nasi Lodge",
    tagline: "Get Lost in the Forests of Nyandarua",
    category: "Forest Retreat",
    duration: "2–3 Days",
    groupSize: "8–40 People",
    image: "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=600&q=80",
    desc: "Lala Nasi Lodge is a hidden gem nestled in the Aberdare forest ecosystem — rustic, romantic, and utterly rejuvenating. Named after a Swahili phrase meaning 'go to sleep', the lodge invites you to slow down, breathe forest air, and reconnect with nature and each other.",
    desc2: "M-Tours brings Lala Nasi to life with campfire evenings, forest walks, outdoor team games, and hearty local cuisine. Ideal for intimate group getaways, couple retreats, and small corporate offsites.",
    includes: ["Return transport from Nairobi","All meals included","Forest nature walks","Swimming (pool)","Campfire evening","Outdoor team games","Basketball & volleyball","Accommodation in cozy cottages"],
    activities: ["Swimming","Forest Hikes","Team Games","Campfire","Basketball","Volleyball"]
  },
  mtkenya: {
    name: "Mount Kenya Foothills",
    tagline: "Chase the Peak. Find Yourself.",
    category: "Mountains",
    duration: "2–4 Days",
    groupSize: "8–30 People",
    image: "https://images.unsplash.com/photo-1469521669194-babb45599def?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=600&q=80",
    desc: "Africa's second highest peak commands attention — but you don't need to summit to be awestruck. M-Tours' Mount Kenya foothills packages take you through ancient cedar forests, past waterfalls, to scenic viewpoints with the glacier crown floating above you.",
    desc2: "Ideal for adventure-loving groups and companies wanting a challenging team-building outdoor experience. Our certified guides ensure safety while maximising the drama and wonder of this iconic landscape.",
    includes: ["Return transport from Nairobi","All meals (including packed trekking lunch)","Certified mountain guide","Camping or lodge accommodation","Forest trail hikes","Team-building challenges","Wildlife spotting","First aid support"],
    activities: ["Trekking","Waterfall Visit","Wildlife Spotting","Camping","Photography","Team Challenges"]
  },
  amboseli: {
    name: "Amboseli & Kilimanjaro Views",
    tagline: "Elephants Under Kilimanjaro",
    category: "Safari",
    duration: "2–3 Days",
    groupSize: "10–50 People",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80",
    desc: "Amboseli National Park offers one of Africa's most iconic views — vast elephant herds drifting through the savanna with the snow-capped cone of Mount Kilimanjaro towering behind them. M-Tours' Amboseli packages deliver this cinematic experience with full comfort.",
    desc2: "Every moment in Amboseli is a photograph. From the swamp-dwelling elephants to the flamingo-lined lake fringes, this park rewards patient observers and photography enthusiasts especially.",
    includes: ["Return transport from Nairobi","Full-board accommodation","Game drives (morning & evening)","Maasai village visit","Swimming at lodge","Guided swamp walk","Park entry fees","Professional safari guide"],
    activities: ["Game Drives","Photography","Maasai Visit","Swimming","Bird Watching","Sundowner"]
  },
  hellsgate: {
    name: "Hell's Gate & Naivasha",
    tagline: "Cycle Through a Gorge. Sail a Lake.",
    category: "Adventure",
    duration: "1 Day",
    groupSize: "10–100 People",
    image: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1469521669194-babb45599def?w=600&q=80",
    desc: "Hell's Gate National Park inspired The Lion King's 'Pride Rock' — and one visit explains why. Towering volcanic cliffs, roaming giraffes and zebras, and dramatic gorge walks make this one of Kenya's most spectacular day-trip destinations.",
    desc2: "Combine with a Lake Naivasha boat ride to spot hippos, egrets, and fisheagles for the perfect adventure day. M-Tours' Hell's Gate package is one of our most popular for large corporate groups and school excursions.",
    includes: ["Return transport from Nairobi","Full lunch at lakeside restaurant","Bicycle hire for gorge ride","Lake Naivasha boat ride","Team-building outdoor games","Park entry fees","Professional guide","Swimming (optional)"],
    activities: ["Cycling","Gorge Walk","Boat Safari","Team Games","Wildlife Spotting","Swimming"]
  },
  coastal: {
    name: "Coastal Escapes (Mombasa & Beyond)",
    tagline: "Old Town. Coral Reefs. Endless Ocean.",
    category: "Coastal",
    duration: "3–5 Days",
    groupSize: "15–80 People",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
    desc: "Kenya's coastline is a world apart — ancient Swahili culture, colonial architecture, coral reefs teeming with life, and hospitality that will steal your heart. M-Tours' coastal packages cover Mombasa Old Town, Nyali Beach, Kilifi, Watamu, and Malindi.",
    desc2: "Whether you want a party-ready beach weekend or a cultural deep-dive into Kenya's Swahili heritage, our coast packages deliver. Swimming, snorkelling, dhow cruises, and the freshest seafood await.",
    includes: ["Return transport or flights from Nairobi","Beach hotel accommodation","All meals option available","Swimming (ocean & pool)","Mombasa Old Town tour","Dhow sunset cruise","Snorkelling at coral reef","Team-building activities"],
    activities: ["Swimming","Snorkelling","Dhow Cruise","Old Town Tour","Beach Volleyball","Seafood Experience"]
  }
};

/* =============================================
   PAGE TEMPLATES
   ============================================= */
const pages = {

  /* ==================== HOME ==================== */
  home: () => `
  <!-- HERO CAROUSEL -->
  <section class="hero">
    <div class="carousel-wrap">
      <div id="carTrack">

        <div class="car-slide active" style="background-image:url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600&q=80')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-badge"><div class="car-badge-dot"></div>Nairobi's #1 Tour Company · Est. 2020</div>
            <h1 class="car-title">Creating<br><em>Unforgettable</em><br>Journeys</h1>
            <p class="car-sub">Group trips, team building, coastal escapes, mountain adventures — one incredible experience at a time, right here in Kenya.</p>
            <div class="car-actions">
              <a href="#" data-page="destinations" class="btn-ocean"><i class="fas fa-compass"></i> Explore Destinations</a>
              <a href="https://wa.me/254746092920?text=Hello%20M-Tours!%20I'd%20like%20to%20book%20a%20trip." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Book on WhatsApp</a>
            </div>
            <div class="car-includes">
              <div class="inc-pill"><i class="fas fa-bus"></i> Transport Included</div>
              <div class="inc-pill"><i class="fas fa-utensils"></i> Lunch Included</div>
              <div class="inc-pill"><i class="fas fa-swimmer"></i> Swimming</div>
              <div class="inc-pill"><i class="fas fa-users"></i> Group Packages</div>
            </div>
          </div>
        </div>

        <div class="car-slide" style="background-image:url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-badge"><div class="car-badge-dot"></div>Diani Beach · Indian Ocean Coast</div>
            <h1 class="car-title">White Sand.<br><em>Blue Water.</em><br>Pure Bliss.</h1>
            <p class="car-sub">Kenya's most beautiful beach is waiting. M-Tours brings you there — with full transport, lunch, swimming, beach volleyball, and unforgettable ocean sunsets.</p>
            <div class="car-actions">
              <a href="#" data-dest="diani" class="btn-ocean dest-btn"><i class="fas fa-umbrella-beach"></i> View Diani Package</a>
              <a href="#" data-page="contact" class="btn-ghost">Get a Quote</a>
            </div>
            <div class="car-includes">
              <div class="inc-pill"><i class="fas fa-swimmer"></i> Ocean Swimming</div>
              <div class="inc-pill"><i class="fas fa-volleyball-ball"></i> Beach Volleyball</div>
              <div class="inc-pill"><i class="fas fa-football-ball"></i> Football on Sand</div>
            </div>
          </div>
        </div>

        <div class="car-slide" style="background-image:url('https://images.unsplash.com/photo-1469521669194-babb45599def?w=1600&q=80')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-badge"><div class="car-badge-dot"></div>Mount Kenya · Alpine Adventure</div>
            <h1 class="car-title">Reconnect<br>With <em>Nature.</em></h1>
            <p class="car-sub">Ancient forests, waterfalls, and Africa's second highest peak — M-Tours' mountain adventures challenge and inspire in equal measure.</p>
            <div class="car-actions">
              <a href="#" data-dest="mtkenya" class="btn-ocean dest-btn"><i class="fas fa-mountain"></i> Mountain Packages</a>
              <a href="#" data-page="contact" class="btn-ghost">Enquire Now</a>
            </div>
            <div class="car-includes">
              <div class="inc-pill"><i class="fas fa-hiking"></i> Guided Hikes</div>
              <div class="inc-pill"><i class="fas fa-campfire"></i> Camping</div>
              <div class="inc-pill"><i class="fas fa-users-cog"></i> Team Challenges</div>
            </div>
          </div>
        </div>

        <div class="car-slide" style="background-image:url('https://images.unsplash.com/photo-1549366021-9f761d450615?w=1600&q=80')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-badge"><div class="car-badge-dot"></div>Maasai Mara · Wild Africa</div>
            <h1 class="car-title">Where the<br><em>Wild</em><br>Roam Free.</h1>
            <p class="car-sub">The greatest wildlife destination on Earth. M-Tours delivers the Maasai Mara experience — game drives, bush lunches, Maasai culture, and five-star hospitality.</p>
            <div class="car-actions">
              <a href="#" data-dest="maasai" class="btn-ocean dest-btn"><i class="fas fa-paw"></i> Safari Packages</a>
              <a href="#" data-page="contact" class="btn-ghost">Plan My Safari</a>
            </div>
            <div class="car-includes">
              <div class="inc-pill"><i class="fas fa-binoculars"></i> Game Drives</div>
              <div class="inc-pill"><i class="fas fa-drumstick-bite"></i> All Meals</div>
              <div class="inc-pill"><i class="fas fa-swimming-pool"></i> Lodge Pool</div>
            </div>
          </div>
        </div>

        <div class="car-slide" style="background-image:url('https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1600&q=80')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-badge"><div class="car-badge-dot"></div>Team Building · Corporate Retreats</div>
            <h1 class="car-title">Events &<br><em>Memories</em><br>That Last.</h1>
            <p class="car-sub">Corporate retreats, group getaways, birthday trips — M-Tours plans every detail so your team leaves refreshed, bonded, and ready to conquer anything.</p>
            <div class="car-actions">
              <a href="#" data-page="events" class="btn-ocean"><i class="fas fa-calendar-alt"></i> View Events</a>
              <a href="https://wa.me/254746092920?text=Hello!%20I'd%20like%20to%20plan%20a%20team%20building%20event." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Plan an Event</a>
            </div>
            <div class="car-includes">
              <div class="inc-pill"><i class="fas fa-basketball-ball"></i> Basketball</div>
              <div class="inc-pill"><i class="fas fa-volleyball-ball"></i> Volleyball</div>
              <div class="inc-pill"><i class="fas fa-football-ball"></i> Football</div>
            </div>
          </div>
        </div>

      </div>

      <!-- Carousel controls -->
      <div class="car-controls">
        <button class="car-ctrl" id="carPrev"><i class="fas fa-chevron-left"></i></button>
        <div class="car-dots" id="carDots">
          <span class="car-dot active"></span><span class="car-dot"></span><span class="car-dot"></span><span class="car-dot"></span><span class="car-dot"></span>
        </div>
        <button class="car-ctrl" id="carNext"><i class="fas fa-chevron-right"></i></button>
      </div>

      <!-- Thumb strip -->
      <div class="car-thumbs" id="carThumbs">
        <div class="car-thumb active"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=120&q=60" alt=""/></div>
        <div class="car-thumb"><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120&q=60" alt=""/></div>
        <div class="car-thumb"><img src="https://images.unsplash.com/photo-1469521669194-babb45599def?w=120&q=60" alt=""/></div>
        <div class="car-thumb"><img src="https://images.unsplash.com/photo-1549366021-9f761d450615?w=120&q=60" alt=""/></div>
        <div class="car-thumb"><img src="https://images.unsplash.com/photo-1496545672447-f699b503d270?w=120&q=60" alt=""/></div>
      </div>

      <div class="car-progress"><div class="car-prog-bar" id="carProgBar"></div></div>
    </div>

    <!-- Stats Strip -->
    <div class="stats-strip">
      <div class="ss-inner">
        <div class="ss-stat"><div class="ss-num"><span class="counter" data-target="5000">0</span><span class="ss-unit">+</span></div><span class="ss-label">Happy Adventurers</span></div>
        <div class="ss-stat"><div class="ss-num"><span class="counter" data-target="50">0</span><span class="ss-unit">+</span></div><span class="ss-label">Destinations</span></div>
        <div class="ss-stat"><div class="ss-num"><span class="counter" data-target="200">0</span><span class="ss-unit">+</span></div><span class="ss-label">Trips Completed</span></div>
        <div class="ss-stat"><div class="ss-num"><span class="counter" data-target="98">0</span><span class="ss-unit">%</span></div><span class="ss-label">Satisfaction Rate</span></div>
        <div class="ss-stat"><div class="ss-num"><span class="counter" data-target="4">0</span><span class="ss-unit">+</span></div><span class="ss-label">Years Exploring Kenya</span></div>
      </div>
    </div>
  </section>

  <!-- FEATURED DESTINATIONS -->
  <section class="dest-section section">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow">Where We Go</div>
        <h2 class="display-title">Kenya's Most <em>Breathtaking</em> Destinations</h2>
        <p class="body-lead">From the Maasai Mara to Diani Beach — we take you there in style and comfort, with everything included.</p>
      </div>
      <div class="dest-grid">
        <div class="dest-card featured fade-up" data-dest="maasai">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=80" alt="Maasai Mara" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-paw"></i> Safari</div>
            <h3>Maasai Mara</h3>
            <p>Witness the Great Migration — Africa's greatest wildlife spectacle. Game drives, Maasai culture, bush lunches.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> 2–3 Days</span><span><i class="fas fa-users"></i> Groups Welcome</span><span><i class="fas fa-swimming-pool"></i> Pool Included</span></div>
          </div>
        </div>
        <div class="dest-card fade-up" data-dest="diani">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80" alt="Diani Beach" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-umbrella-beach"></i> Coastal</div>
            <h3>Diani Beach</h3>
            <p>White sand, turquoise ocean, beach volleyball, football, and the freshest seafood on Kenya's coast.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> 2–4 Days</span><span><i class="fas fa-swimmer"></i> Swimming</span></div>
          </div>
        </div>
        <div class="dest-card fade-up" data-dest="elementaita">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80" alt="Lake Elementaita" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-water"></i> Rift Valley</div>
            <h3>Lake Elementaita</h3>
            <p>UNESCO flamingo paradise just 90 mins from Nairobi. Stunning Rift Valley views and total relaxation.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> 1–2 Days</span><span><i class="fas fa-dove"></i> Flamingos</span></div>
          </div>
        </div>
        <div class="dest-card featured fade-up" data-dest="lalanasi">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1496545672447-f699b503d270?w=900&q=80" alt="Lala Nasi Lodge" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-tree"></i> Forest Retreat</div>
            <h3>Lala Nasi Lodge</h3>
            <p>Disconnect and breathe. Forest walks, campfires, outdoor games, basketball, volleyball — total peace.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> 2–3 Days</span><span><i class="fas fa-campground"></i> Camping</span><span><i class="fas fa-basketball-ball"></i> Sports</span></div>
          </div>
        </div>
        <div class="dest-card fade-up" data-dest="mtkenya">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1469521669194-babb45599def?w=600&q=80" alt="Mount Kenya" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-mountain"></i> Mountains</div>
            <h3>Mount Kenya</h3>
            <p>Trek through cedar forests and discover why Africa's second-highest peak takes your breath away.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> 2–4 Days</span><span><i class="fas fa-hiking"></i> Trekking</span></div>
          </div>
        </div>
        <div class="dest-card fade-up" data-dest="hellsgate">
          <div class="dest-img"><img src="https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=600&q=80" alt="Hell's Gate" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-bicycle"></i> Adventure</div>
            <h3>Hell's Gate & Naivasha</h3>
            <p>Cycle through dramatic gorges, spot giraffes on foot, then sail Lake Naivasha past hippos.</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> Day Trip</span><span><i class="fas fa-ship"></i> Boat Safari</span></div>
          </div>
        </div>
      </div>
      <div style="text-align:center;margin-top:2.5rem;">
        <a href="#" data-page="destinations" class="btn-ocean">See All Destinations <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  </section>

  <!-- WHY M-TOURS -->
  <section class="why-section section">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow">Why Choose Us</div>
        <h2 class="display-title">Nairobi's <em>Best</em> Tour Company</h2>
        <p class="body-lead">We don't just plan trips — we create memories. Here's why thousands of Kenyans choose M-Tours every year.</p>
      </div>
      <div class="why-grid">
        <div class="why-card fade-up"><div class="why-num">01</div><div class="why-icon"><i class="fas fa-bus"></i></div><h3>Transport Always Included</h3><p>Comfortable, reliable transport from Nairobi to every destination — no surprises, no haggling. Just board and enjoy the journey.</p></div>
        <div class="why-card fade-up"><div class="why-num">02</div><div class="why-icon"><i class="fas fa-utensils"></i></div><h3>Lunch Always Included</h3><p>Every M-Tours package includes a hearty lunch. We believe great adventures deserve great food — from bush picnics to seaside feasts.</p></div>
        <div class="why-card fade-up"><div class="why-num">03</div><div class="why-icon"><i class="fas fa-swimmer"></i></div><h3>Swimming on Every Trip</h3><p>Whether it's the Indian Ocean, a Rift Valley lodge pool, or a mountain waterfall — M-Tours trips include swimming as standard. Take the plunge.</p></div>
        <div class="why-card fade-up"><div class="why-num">04</div><div class="why-icon"><i class="fas fa-users-cog"></i></div><h3>Epic Team Building</h3><p>Basketball, volleyball, football, outdoor games, and leadership challenges designed to bring your team closer while having the time of their lives.</p></div>
        <div class="why-card fade-up"><div class="why-num">05</div><div class="why-icon"><i class="fas fa-mobile-alt"></i></div><h3>Easy M-Pesa Booking</h3><p>Book your adventure in minutes. M-Pesa Till Number <strong>3486078</strong> — buy goods, get instant confirmation. Simple, safe, Kenyan.</p></div>
        <div class="why-card fade-up"><div class="why-num">06</div><div class="why-icon"><i class="fas fa-heart"></i></div><h3>Memories That Last</h3><p>We obsess over every detail so you can focus entirely on the experience. M-Tours trips become stories you'll tell for years to come.</p></div>
      </div>
    </div>
  </section>

  <!-- TRIP INCLUDES -->
  <section class="trip-includes">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow light">Every Trip Includes</div>
        <h2 class="display-title white">Everything You Need, <em>All Included</em></h2>
        <p class="body-lead" style="color:rgba(255,255,255,0.65);">No hidden costs. No awkward extras. Just pure adventure from first mile to last.</p>
      </div>
      <div class="ti-grid">
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-bus-alt"></i></div><span>Return Transport</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-utensils"></i></div><span>Lunch Served</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-swimmer"></i></div><span>Swimming Access</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-basketball-ball"></i></div><span>Basketball</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-volleyball-ball"></i></div><span>Volleyball</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-football-ball"></i></div><span>Football</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-users-cog"></i></div><span>Team Building</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-gamepad"></i></div><span>Outdoor Games</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-camera"></i></div><span>Photo Moments</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-user-shield"></i></div><span>Safety First</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-headset"></i></div><span>24/7 Support</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-leaf"></i></div><span>Nature Time</span></div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="testimonials section">
    <div class="test-bg"></div>
    <div class="container">
      <div class="center-block">
        <div class="eyebrow light">What Our Adventurers Say</div>
        <h2 class="display-title white">Real Reviews from <em>Real Adventurers</em></h2>
      </div>
      <div class="test-track">
        <div class="test-card active">
          <div class="test-quote">"</div>
          <p>"M-Tours took our entire office team to Lala Nasi Lodge and it was the best decision we ever made. The transport was on time, the food was amazing, we played basketball and volleyball till sunset — and came back as a much stronger team. Johnson and the team are absolute legends!"</p>
          <div class="test-author">
            <div class="test-avatar-placeholder">WN</div>
            <div><div class="test-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><strong>Wanjiku Nganga</strong><span>HR Manager, Westlands · Lala Nasi Lodge Trip</span></div>
          </div>
        </div>
        <div class="test-card">
          <div class="test-quote">"</div>
          <p>"Diani Beach with M-Tours was EVERYTHING. The beach volleyball was so much fun, we swam in the most beautiful water, lunch was incredible — and the whole trip was so affordable. Johnson was responsive on WhatsApp the whole time. Will definitely book again for our next group!"</p>
          <div class="test-author">
            <div class="test-avatar-placeholder">AM</div>
            <div><div class="test-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><strong>Amina Mwangi</strong><span>Group of 30 · Diani Beach Weekend</span></div>
          </div>
        </div>
        <div class="test-card">
          <div class="test-quote">"</div>
          <p>"We've done three trips with M-Tours now — Lake Elementaita, Hell's Gate, and Maasai Mara. Every single one has been perfectly organised. The guides are knowledgeable, transport is always comfortable and on time, lunch is delicious, and the memories are priceless. Best in Nairobi, no debate."</p>
          <div class="test-author">
            <div class="test-avatar-placeholder">DK</div>
            <div><div class="test-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><strong>David Kariuki</strong><span>Repeat Client · 3 Trips & Counting</span></div>
          </div>
        </div>
        <div class="test-card">
          <div class="test-quote">"</div>
          <p>"M-Pesa booking made everything so easy — sent the money to Till 3486078 and got confirmed within minutes! The Mount Kenya trip was magical. Our team hiked through forests, saw incredible wildlife, and came back feeling like superheroes. Cannot recommend M-Tours highly enough."</p>
          <div class="test-author">
            <div class="test-avatar-placeholder">FK</div>
            <div><div class="test-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><strong>Faith Kamau</strong><span>Corporate Group · Mount Kenya Trek</span></div>
          </div>
        </div>
        <div class="test-card">
          <div class="test-quote">"</div>
          <p>"Booked Amboseli for my birthday group of 25 — M-Tours delivered beyond expectations. Seeing elephants with Kilimanjaro in the background was surreal. Johnson personally checked in on us the entire trip. This company genuinely cares about your experience. 10/10!"</p>
          <div class="test-author">
            <div class="test-avatar-placeholder">SR</div>
            <div><div class="test-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><strong>Sandra Ruto</strong><span>Birthday Trip · Amboseli Safari</span></div>
          </div>
        </div>
      </div>
      <div class="test-controls">
        <button class="test-ctrl" id="testPrev"><i class="fas fa-chevron-left"></i></button>
        <div class="test-dots" id="testDots"></div>
        <button class="test-ctrl" id="testNext"><i class="fas fa-chevron-right"></i></button>
      </div>
    </div>
  </section>

  <!-- INSTAGRAM -->
  <section class="insta-section">
    <div class="container">
      <div class="insta-handle">
        <div class="insta-icon"><i class="fab fa-instagram"></i></div>
        <div class="insta-at">@_m.tours</div>
      </div>
      <p class="insta-note">Follow our adventures · Tag us in your M-Tours memories · We repost the best ones</p>
      <div class="insta-grid">
        ${["https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&q=80",
           "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80",
           "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&q=80",
           "https://images.unsplash.com/photo-1469521669194-babb45599def?w=400&q=80",
           "https://images.unsplash.com/photo-1549366021-9f761d450615?w=400&q=80",
           "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=400&q=80",
           "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80",
           "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400&q=80",
           "https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=400&q=80",
           "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&q=80",
           "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80",
           "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&q=80"
        ].map((src,i) => `
        <div class="insta-item">
          <img src="${src}" alt="M-Tours Instagram post ${i+1}" loading="lazy" />
          <div class="insta-hover"><i class="fab fa-instagram"></i><span>@_m.tours</span></div>
        </div>`).join('')}
      </div>
      <div class="insta-cta-wrap">
        <a href="https://www.instagram.com/_m.tours" target="_blank" class="btn-ocean"><i class="fab fa-instagram"></i> Follow @_m.tours on Instagram</a>
      </div>
    </div>
  </section>

  <!-- PARTNERS -->
  <section class="partners-section">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow">Our Partners</div>
        <h2 class="display-title" style="font-size:2rem;">Trusted Partners & <em>Collaborators</em></h2>
        <p class="body-lead" style="margin:0.5rem auto 0;">We work with Kenya's finest venues, gyms, and experience providers to deliver the best for our adventurers.</p>
      </div>
      <div class="partners-row">
        <div class="partner-chip"><i class="fas fa-dumbbell"></i> Gymkhana Club Nairobi</div>
        <div class="partner-chip"><i class="fas fa-dumbbell"></i> PowerHouse Gym Kenya</div>
        <div class="partner-chip"><i class="fas fa-swimming-pool"></i> Panari Hotel & Resort</div>
        <div class="partner-chip"><i class="fas fa-hotel"></i> Sentrim Lodges</div>
        <div class="partner-chip"><i class="fas fa-hotel"></i> Sarova Hotels</div>
        <div class="partner-chip"><i class="fas fa-leaf"></i> Kenya Wildlife Service</div>
        <div class="partner-chip"><i class="fas fa-bus"></i> Easy Coach Kenya</div>
        <div class="partner-chip"><i class="fas fa-camera"></i> Photoworks Kenya</div>
        <div class="partner-chip"><i class="fas fa-dumbbell"></i> Klub House Fitness</div>
        <div class="partner-chip"><i class="fas fa-star"></i> Maasai Mara Sopa Lodge</div>
        <div class="partner-chip"><i class="fas fa-umbrella-beach"></i> Diani Reef Resort</div>
        <div class="partner-chip"><i class="fas fa-globe-africa"></i> Kenya Tourism Board</div>
      </div>
    </div>
  </section>

  <!-- CTA BAND -->
  <section class="cta-band">
    <div class="cta-bg"></div>
    <div class="cta-dim"></div>
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy">
          <h2>Your Next Adventure<br><em>Starts Today.</em></h2>
          <p>WhatsApp Johnson now and let's plan something unforgettable. M-Pesa Till: <strong>3486078</strong></p>
        </div>
        <div class="cta-btns">
          <a href="https://wa.me/254746092920?text=Hello%20Johnson!%20I'd%20like%20to%20book%20an%20M-Tours%20adventure." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Johnson</a>
          <a href="#" data-page="contact" class="btn-white">Plan My Trip <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== DESTINATIONS ==================== */
  destinations: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="eyebrow light">Where We Go</div>
      <h1 class="display-title white" style="font-size:clamp(2.5rem,6vw,5rem);">Destinations that <em>Steal Your Breath</em></h1>
      <p class="body-lead" style="color:rgba(255,255,255,0.75);">Click any destination to explore full itinerary, what's included, activities, and booking details.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Destinations</span></div>
    </div>
  </section>

  <section class="dest-section section" style="background:var(--off);">
    <div class="container">
      <div class="center-block" style="margin-bottom:3.5rem;">
        <div class="eyebrow">All Destinations</div>
        <h2 class="display-title">Pick Your <em>Perfect Adventure</em></h2>
        <p class="body-lead">Every destination includes transport, lunch, swimming & team activities. Click to explore.</p>
      </div>
      <div class="dest-grid">
        ${Object.entries(destinations).map(([key,d],i) => `
        <div class="dest-card${i===0||i===3?` featured`:''} fade-up" data-dest="${key}">
          <div class="dest-img"><img src="${d.image}" alt="${d.name}" loading="lazy" /></div>
          <div class="dest-overlay">
            <div class="dest-badge"><i class="fas fa-map-marker-alt"></i> ${d.category}</div>
            <h3>${d.name}</h3>
            <p>${d.tagline}</p>
            <div class="dest-meta"><span><i class="fas fa-clock"></i> ${d.duration}</span><span><i class="fas fa-users"></i> ${d.groupSize}</span></div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-bg"></div><div class="cta-dim"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Can't Decide? <em>Let Us Help.</em></h2><p>Tell us your group size and budget — Johnson will recommend the perfect trip.</p></div>
      <div class="cta-btns">
        <a href="https://wa.me/254746092920?text=Hello!%20I%20need%20help%20choosing%20a%20destination." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Ask Johnson</a>
        <a href="#" data-page="contact" class="btn-white">Contact Us</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== EXPERIENCES ==================== */
  experiences: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="eyebrow light">What We Offer</div>
      <h1 class="display-title white" style="font-size:clamp(2.5rem,6vw,5rem);">Experiences That <em>Reconnect You</em></h1>
      <p class="body-lead" style="color:rgba(255,255,255,0.75);">From team-building games to ocean swims — every M-Tours experience is designed to create lasting bonds and memories.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Experiences</span></div>
    </div>
  </section>

  <section class="section" style="background:var(--off);">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow">Our Experiences</div>
        <h2 class="display-title">Every Trip is Packed <em>With Adventure</em></h2>
        <p class="body-lead">We curate every experience to maximise fun, bonding, and memories — tailored to your group.</p>
      </div>
      <div class="exp-categories">
        <div class="exp-cat fade-up"><div class="exp-cat-num">01</div><div class="exp-cat-icon"><i class="fas fa-users-cog"></i></div><h3>Team Building</h3><p>Leadership challenges, trust exercises, problem-solving adventures, and group games designed to transform a group of individuals into a genuine team.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">02</div><div class="exp-cat-icon"><i class="fas fa-swimmer"></i></div><h3>Swimming & Water Fun</h3><p>Ocean dips in Diani, lodge pools in the Mara, cool waterfalls on Mount Kenya — every M-Tours trip features incredible swimming experiences.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">03</div><div class="exp-cat-icon"><i class="fas fa-basketball-ball"></i></div><h3>Sports & Outdoor Games</h3><p>Basketball, volleyball, football, tug-of-war, relay races, and custom outdoor games. M-Tours brings the sports kit — you bring the energy.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">04</div><div class="exp-cat-icon"><i class="fas fa-leaf"></i></div><h3>Nature & Wildlife</h3><p>Game drives, bird watching, forest hikes, flamingo encounters, lake boat safaris — reconnect with Kenya's extraordinary natural world.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">05</div><div class="exp-cat-icon"><i class="fas fa-globe-africa"></i></div><h3>Cultural Immersion</h3><p>Maasai village visits, coastal Swahili culture, local craft markets, community interactions — experience the authentic soul of Kenya.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">06</div><div class="exp-cat-icon"><i class="fas fa-camera"></i></div><h3>Photography & Content</h3><p>Every destination is a masterpiece. We know the best spots, best times, and best angles — your Instagram will never look the same again.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">07</div><div class="exp-cat-icon"><i class="fas fa-utensils"></i></div><h3>Food & Dining</h3><p>Bush picnic lunches, beachside feasts, lodge buffets, Swahili coastal cuisine — M-Tours trips are a culinary journey as much as a visual one.</p></div>
        <div class="exp-cat fade-up"><div class="exp-cat-num">08</div><div class="exp-cat-icon"><i class="fas fa-campfire"></i></div><h3>Campfire & Evenings</h3><p>Storytelling under starlit skies, campfire dinners, evening games, and the kind of conversations that only happen far from city noise.</p></div>
      </div>
    </div>
  </section>

  <!-- Trip Includes -->
  <section class="trip-includes">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow light">Every Trip Includes</div>
        <h2 class="display-title white">All <em>Included.</em> No Surprises.</h2>
      </div>
      <div class="ti-grid">
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-bus-alt"></i></div><span>Return Transport</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-utensils"></i></div><span>Lunch Served</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-swimmer"></i></div><span>Swimming</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-basketball-ball"></i></div><span>Basketball</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-volleyball-ball"></i></div><span>Volleyball</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-football-ball"></i></div><span>Football</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-users-cog"></i></div><span>Team Building</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-gamepad"></i></div><span>Outdoor Games</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-user-shield"></i></div><span>Safety Support</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-headset"></i></div><span>24/7 Support</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-star"></i></div><span>Professional Guide</span></div>
        <div class="ti-item fade-up"><div class="ti-icon"><i class="fas fa-leaf"></i></div><span>Nature Time</span></div>
      </div>
    </div>
  </section>

  <!-- Payment -->
  <section class="payment-section">
    <div class="container">
      <div class="center-block" style="margin-bottom:3.5rem;">
        <div class="eyebrow">Easy Booking</div>
        <h2 class="display-title">Pay Instantly <em>via M-Pesa</em></h2>
        <p class="body-lead">Secure your spot in seconds with M-Pesa. No bank transfers, no delays — just adventure.</p>
      </div>
      <div class="pay-grid">
        <div class="mpesa-card fade-up">
          <div class="mpesa-logo">M-PESA</div>
          <div class="mpesa-type">Buy Goods — Till Number</div>
          <div class="mpesa-till-big">3486078</div>
          <div class="mpesa-till-label" style="margin-top:0.5rem;">M-Tours Kenya</div>
          <div class="mpesa-steps">
            <div class="mpesa-step"><div class="ms-num">1</div><div class="ms-text">Open M-Pesa → Lipa Na M-Pesa → Buy Goods</div></div>
            <div class="mpesa-step"><div class="ms-num">2</div><div class="ms-text">Enter Till Number: <strong>3486078</strong></div></div>
            <div class="mpesa-step"><div class="ms-num">3</div><div class="ms-text">Enter the trip amount & confirm with your PIN</div></div>
            <div class="mpesa-step"><div class="ms-num">4</div><div class="ms-text">WhatsApp your receipt to 0746 092 920</div></div>
          </div>
        </div>
        <div class="pay-info fade-up">
          <div class="eyebrow">Contact Us to Book</div>
          <h3 class="display-title" style="font-size:2rem;">Ready to <em>Adventure?</em></h3>
          <p>WhatsApp Johnson directly to enquire about pricing, availability, and group discounts. We respond within minutes during business hours.</p>
          <p>All trips are subject to minimum group sizes. Corporate packages, birthday specials, and school excursion rates available on request.</p>
          <div class="pay-contact">
            <div class="pc-item"><div class="pc-icon wa"><i class="fab fa-whatsapp"></i></div><div><strong>WhatsApp (Booking)</strong><a href="https://wa.me/254746092920" target="_blank">0746 092 920</a></div></div>
            <div class="pc-item"><div class="pc-icon"><i class="fas fa-phone-alt"></i></div><div><strong>Phone (Johnson)</strong><a href="tel:+254707708341">0707 708 341</a></div></div>
            <div class="pc-item"><div class="pc-icon"><i class="fas fa-phone-alt"></i></div><div><strong>Phone (Enquiries)</strong><a href="tel:+254716424083">0716 424 083</a></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== EVENTS ==================== */
  events: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="eyebrow light">Events & Group Experiences</div>
      <h1 class="display-title white" style="font-size:clamp(2.5rem,6vw,5rem);">Great <em>Events.</em> Great <em>Memories.</em></h1>
      <p class="body-lead" style="color:rgba(255,255,255,0.75);">Corporate retreats, birthday getaways, school trips, and friend group adventures — we plan every detail so you just show up and enjoy.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Events</span></div>
    </div>
  </section>

  <section class="section" style="background:var(--off);">
    <div class="container">
      <div class="center-block" style="margin-bottom:3.5rem;">
        <div class="eyebrow">Event Types</div>
        <h2 class="display-title">Built for Every <em>Group & Occasion</em></h2>
        <p class="body-lead">Whether it's 8 people or 200, M-Tours crafts the perfect group experience for any occasion.</p>
      </div>
      <div class="events-grid">
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1496545672447-f699b503d270?w=600&q=80" alt="Corporate Retreat" /><div class="event-badge">Corporate</div></div>
          <div class="event-body"><h3>Corporate Team Retreats</h3><p>Strategic offsites, leadership retreats, and end-of-year celebrations that bring teams together and generate real results. Custom packages for companies of all sizes.</p><div class="event-tags"><span class="event-tag">Team Building</span><span class="event-tag">Leadership</span><span class="event-tag">Customisable</span></div></div>
        </div>
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80" alt="Birthday Trip" /><div class="event-badge">Celebrations</div></div>
          <div class="event-body"><h3>Birthday & Milestone Trips</h3><p>Make your birthday unforgettable with a handpicked destination, personalised touches, and a group of people you love. From intimate 10-person trips to 100+ celebrations.</p><div class="event-tags"><span class="event-tag">Birthday</span><span class="event-tag">Anniversaries</span><span class="event-tag">Graduation</span></div></div>
        </div>
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&q=80" alt="School Trip" /><div class="event-badge">Schools</div></div>
          <div class="event-body"><h3>School & Uni Excursions</h3><p>Educational and enriching trips for schools and universities — wildlife, culture, nature, and character-building activities that students remember for life.</p><div class="event-tags"><span class="event-tag">Educational</span><span class="event-tag">Safari</span><span class="event-tag">Nature</span></div></div>
        </div>
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80" alt="Friend Group" /><div class="event-badge">Friends</div></div>
          <div class="event-body"><h3>Friend Group Adventures</h3><p>Chama trips, squad getaways, or just a group of friends who need to escape Nairobi — M-Tours handles logistics so you handle the vibes.</p><div class="event-tags"><span class="event-tag">Group Trip</span><span class="event-tag">Chama</span><span class="event-tag">Weekend</span></div></div>
        </div>
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=600&q=80" alt="Fitness Retreat" /><div class="event-badge">Fitness</div></div>
          <div class="event-body"><h3>Fitness & Wellness Retreats</h3><p>Partner with your gym or wellness community for active trips that combine adventure sports, nature hikes, swimming, and mindful reconnection with the outdoors.</p><div class="event-tags"><span class="event-tag">Gym Partners</span><span class="event-tag">Active</span><span class="event-tag">Wellness</span></div></div>
        </div>
        <div class="event-card fade-up">
          <div class="event-img"><img src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80" alt="Coastal Event" /><div class="event-badge">Large Groups</div></div>
          <div class="event-body"><h3>Large Group Experiences</h3><p>We've handled groups of 200+. Churches, SACCOs, NGOs, and associations trust M-Tours to deliver seamless, safe, and spectacular large-group adventures.</p><div class="event-tags"><span class="event-tag">SACCO</span><span class="event-tag">Church</span><span class="event-tag">NGO</span></div></div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-bg"></div><div class="cta-dim"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Let's Plan Your <em>Event Together.</em></h2><p>WhatsApp Johnson — tell us your occasion, group size, and preferred dates. We'll do the rest.</p></div>
      <div class="cta-btns">
        <a href="https://wa.me/254746092920?text=Hello%20Johnson!%20I%20want%20to%20plan%20a%20group%20event." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Plan My Event</a>
        <a href="#" data-page="contact" class="btn-white">Send Enquiry</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== CONTACT ==================== */
  contact: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="eyebrow light">Get In Touch</div>
      <h1 class="display-title white" style="font-size:clamp(2.5rem,6vw,5rem);">Book Your Next <em>Adventure</em></h1>
      <p class="body-lead" style="color:rgba(255,255,255,0.75);">WhatsApp Johnson, fill the form, or call us. We're ready to plan something unforgettable for you.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Contact</span></div>
    </div>
  </section>

  <section class="contact-section section">
    <div class="container">
      <div class="contact-layout">
        <div class="cl-info fade-up">
          <div class="eyebrow">Contact M-Tours</div>
          <h3 class="display-title" style="font-size:2rem;">Talk to <em>Johnson</em></h3>
          <p>We're Nairobi's most responsive tour company. WhatsApp is fastest — Johnson typically replies within minutes during the day. We're here to make your dream trip a reality.</p>
          <div class="contact-cards">
            <div class="cc-card"><div class="cc-icon wa"><i class="fab fa-whatsapp"></i></div><div><strong>WhatsApp (Booking)</strong><a href="https://wa.me/254746092920?text=Hello%20M-Tours!%20I'd%20like%20to%20book%20a%20trip." target="_blank" style="color:#25d366;font-weight:700;">0746 092 920 — Chat Now</a></div></div>
            <div class="cc-card"><div class="cc-icon"><i class="fas fa-phone-alt"></i></div><div><strong>Phone (Main)</strong><a href="tel:+254707708341">0707 708 341</a><a href="tel:+254716424083">0716 424 083</a></div></div>
            <div class="cc-card"><div class="cc-icon ig"><i class="fab fa-instagram"></i></div><div><strong>Instagram</strong><a href="https://www.instagram.com/_m.tours" target="_blank">@_m.tours — DM Us</a></div></div>
            <div class="cc-card"><div class="cc-icon"><i class="fas fa-map-marker-alt"></i></div><div><strong>Location</strong><span>Nairobi, Kenya</span></div></div>
          </div>
          <!-- M-Pesa Box -->
          <div class="mpesa-card" style="margin-top:2rem;max-width:100%;box-shadow:none;">
            <div class="mpesa-logo" style="font-size:1.5rem;">M-PESA</div>
            <div class="mpesa-type">Buy Goods · Pay for Your Trip</div>
            <div class="mpesa-till-big" style="font-size:2.5rem;">3486078</div>
            <div class="mpesa-till-label">Till Number — M-Tours Kenya</div>
            <div class="mpesa-note" style="color:var(--text-muted);margin-top:0.5rem;">After payment, WhatsApp your receipt to 0746 092 920</div>
          </div>
          <!-- Map -->
          <div style="margin-top:2rem;border:1.5px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8076!2d36.8219!3d-1.2832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTUnNTQuMyJTIDM2wrA0OScxNC40IkU!5e0!3m2!1sen!2ske" width="100%" height="220" style="border:0;display:block;" allowfullscreen="" loading="lazy"></iframe>
          </div>
        </div>

        <div class="form-wrap fade-up">
          <div class="fw-head">
            <h3>Plan My <em>Trip</em></h3>
            <p>Fill in your details and we'll get back to you within the hour.</p>
          </div>
          <form id="contactForm" onsubmit="return false;">
            <div class="form-row">
              <div class="form-group"><label>Full Name <span>*</span></label><input type="text" name="from_name" placeholder="Your full name" required /></div>
              <div class="form-group"><label>Phone / WhatsApp <span>*</span></label><input type="tel" name="phone_number" placeholder="0700 000 000" required /></div>
            </div>
            <div class="form-group"><label>Email Address</label><input type="email" name="from_email" placeholder="your@email.com" /></div>
            <div class="form-row">
              <div class="form-group"><label>Destination Interest</label>
                <select name="service_interest">
                  <option value="">Select destination</option>
                  <option>Maasai Mara Safari</option>
                  <option>Diani Beach</option>
                  <option>Lake Elementaita</option>
                  <option>Lala Nasi Lodge</option>
                  <option>Mount Kenya</option>
                  <option>Amboseli</option>
                  <option>Hell's Gate & Naivasha</option>
                  <option>Coastal (Mombasa & Beyond)</option>
                  <option>Not Sure — Suggest Something</option>
                </select>
              </div>
              <div class="form-group"><label>Group Size</label>
                <select name="group_size">
                  <option value="">Select group size</option>
                  <option>1–10 People</option>
                  <option>10–30 People</option>
                  <option>30–50 People</option>
                  <option>50–100 People</option>
                  <option>100+ People</option>
                </select>
              </div>
            </div>
            <div class="form-group"><label>Tell Us About Your Trip <span>*</span></label><textarea name="project_desc" rows="5" placeholder="Dates, occasion, special requests..." required></textarea></div>
            <button type="submit" class="btn-ocean form-submit" id="cfBtn"><span id="cfTxt">Send Trip Enquiry</span> <i class="fas fa-paper-plane"></i></button>
            <div id="formSuccess" class="form-success"><i class="fas fa-check-circle"></i> Thank you! Johnson will WhatsApp you shortly. Adventure awaits!</div>
          </form>
        </div>
      </div>
    </div>
  </section>
  `
};

/* =============================================
   DESTINATION DETAIL TEMPLATE
   ============================================= */
function renderDestDetail(key) {
  const d = destinations[key];
  if (!d) return '';
  return `
  <section class="dest-detail-hero" style="background-image:url('${d.image}')">
    <div class="ddh-dim"></div>
    <div class="container ddh-content">
      <div class="ddh-back" id="backToDests"><i class="fas fa-arrow-left"></i> All Destinations</div>
      <div class="eyebrow light">${d.category}</div>
      <h1 class="display-title white" style="font-size:clamp(2.2rem,6vw,4.5rem);">${d.name}</h1>
      <p style="color:rgba(255,255,255,0.8);font-style:italic;font-family:var(--font-display);font-size:1.1rem;margin-top:0.5rem;">"${d.tagline}"</p>
    </div>
  </section>
  <div class="dest-detail-body">
    <div class="container ddb-grid">
      <div class="ddb-imgs fade-up">
        <img src="${d.image}" alt="${d.name}" class="ddb-main-img" />
        <div class="ddb-sub">
          <img src="${d.img2}" alt="${d.name} experience" />
          <img src="${d.img3}" alt="${d.name} activities" />
        </div>
      </div>
      <div class="ddb-copy fade-up">
        <div class="eyebrow">About This Destination</div>
        <h2 class="display-title" style="font-size:2.2rem;">${d.name} <em>with M-Tours</em></h2>
        <p>${d.desc}</p>
        <p>${d.desc2}</p>
        <h4 style="font-family:var(--font-body);font-weight:700;color:var(--text);margin:1.5rem 0 0.75rem;">What's Included</h4>
        <div class="includes-grid">
          ${d.includes.map(item => `<div class="inc-item"><i class="fas fa-check-circle"></i><span>${item}</span></div>`).join('')}
        </div>
        <h4 style="font-family:var(--font-body);font-weight:700;color:var(--text);margin:1.5rem 0 0.75rem;">Activities</h4>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
          ${d.activities.map(a => `<span class="inc-pill"><i class="fas fa-star"></i> ${a}</span>`).join('')}
        </div>
        <div class="ddb-btns">
          <a href="https://wa.me/254746092920?text=Hello%20Johnson!%20I%27d%20like%20to%20book%20${encodeURIComponent(d.name)}." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Book on WhatsApp</a>
          <a href="#" data-page="contact" class="btn-ocean">Send Enquiry</a>
        </div>
        <div class="price-box" style="margin-top:2rem;">
          <div class="price-label">Pay Via M-Pesa</div>
          <div style="display:flex;align-items:baseline;gap:0.5rem;"><div class="price-amount">Till: 3486078</div></div>
          <div class="price-note"><i class="fas fa-info-circle"></i> Send payment then WhatsApp receipt to 0746 092 920</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* =============================================
   SPA ROUTER
   ============================================= */
let currentPage = 'home';

function navigateTo(page, extra) {
  if (!pages[page]) page = 'home';
  currentPage = page;
  const app = document.getElementById('app');
  app.style.opacity = '0';
  setTimeout(() => {
    app.innerHTML = pages[page](extra);
    app.style.opacity = '1';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPage();
    updateNav(page);
  }, 220);
}

function updateNav(page) {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active-link', a.dataset.page === page);
  });
}

/* =============================================
   OPEN DESTINATION DETAIL
   ============================================= */
function openDestDetail(key) {
  if (!destinations[key]) return;
  const app = document.getElementById('app');
  app.style.opacity = '0';
  setTimeout(() => {
    currentPage = 'destinations';
    app.innerHTML = renderDestDetail(key);
    app.style.opacity = '1';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPage();
    updateNav('destinations');
  }, 220);
}

/* =============================================
   INIT PAGE
   ============================================= */
function initPage() {
  // [data-page] links inside app
  document.querySelectorAll('#app [data-page]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); closeMenu(); });
  });

  // [data-dest] — destination drill down
  document.querySelectorAll('[data-dest]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); openDestDetail(el.dataset.dest); closeMenu(); });
  });

  // Back to destinations
  document.getElementById('backToDests')?.addEventListener('click', () => navigateTo('destinations'));

  initFade();
  initCounters();
  if (currentPage === 'home') { initCarousel(); initTestimonials(); }
  if (currentPage === 'contact') initForm();
}

/* =============================================
   CAROUSEL
   ============================================= */
function initCarousel() {
  const track    = document.getElementById('carTrack');
  if (!track) return;
  const slides   = track.querySelectorAll('.car-slide');
  const dots     = document.querySelectorAll('.car-dot');
  const thumbs   = document.querySelectorAll('.car-thumb');
  const prog     = document.getElementById('carProgBar');
  let cur = 0, timer, DUR = 5500;

  function goTo(idx) {
    slides[cur].classList.remove('active');
    dots[cur].classList.remove('active');
    thumbs[cur]?.classList.remove('active');
    cur = (idx + slides.length) % slides.length;
    slides[cur].classList.add('active');
    dots[cur].classList.add('active');
    thumbs[cur]?.classList.add('active');
    resetProg();
  }

  function resetProg() {
    if (!prog) return;
    prog.style.transition = 'none'; prog.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      prog.style.transition = `width ${DUR}ms linear`; prog.style.width = '100%';
    }));
  }

  function start() { timer = setInterval(() => goTo(cur + 1), DUR); }

  document.getElementById('carNext')?.addEventListener('click', () => { clearInterval(timer); goTo(cur + 1); start(); });
  document.getElementById('carPrev')?.addEventListener('click', () => { clearInterval(timer); goTo(cur - 1); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); goTo(i); start(); }));
  thumbs.forEach((t, i) => t.addEventListener('click', () => { clearInterval(timer); goTo(i); start(); }));

  // Swipe
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { clearInterval(timer); goTo(cur + (diff > 0 ? 1 : -1)); start(); }
  });

  resetProg(); start();
}

/* =============================================
   TESTIMONIALS
   ============================================= */
function initTestimonials() {
  const cards = document.querySelectorAll('.test-card');
  const dotsC = document.getElementById('testDots');
  if (!cards.length || !dotsC) return;
  let cur = 0; dotsC.innerHTML = '';
  cards.forEach((_, i) => {
    const d = document.createElement('div'); d.className = 'test-dot' + (i===0?' active':'');
    d.addEventListener('click', () => goTo(i)); dotsC.appendChild(d);
  });
  function goTo(idx) {
    cards[cur].classList.remove('active'); dotsC.children[cur].classList.remove('active');
    cur = (idx + cards.length) % cards.length;
    cards[cur].classList.add('active'); dotsC.children[cur].classList.add('active');
  }
  document.getElementById('testNext')?.addEventListener('click', () => goTo(cur + 1));
  document.getElementById('testPrev')?.addEventListener('click', () => goTo(cur - 1));
  let tInt = setInterval(() => goTo(cur + 1), 6000);
  document.querySelector('.testimonials')?.addEventListener('mouseenter', () => clearInterval(tInt));
  document.querySelector('.testimonials')?.addEventListener('mouseleave', () => { tInt = setInterval(() => goTo(cur + 1), 6000); });
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initForm() {
  (function(){ emailjs.init(EJS_PUBLIC_KEY); })();
  const form = document.getElementById('contactForm');
  const suc  = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('cfBtn');
    const txt = document.getElementById('cfTxt');
    txt.innerText = 'Sending...'; btn.disabled = true; btn.style.opacity = '0.7';
    emailjs.sendForm(EJS_SERVICE_ID, EJS_TEMPLATE_ID, this).then(() => {
      suc.style.display = 'block'; txt.innerText = 'Sent!'; form.reset();
      setTimeout(() => { suc.style.display = 'none'; txt.innerText = 'Send Trip Enquiry'; btn.disabled = false; btn.style.opacity = '1'; }, 6000);
    }, () => {
      alert('Oops! Something went wrong. Please try WhatsApp: 0746 092 920');
      txt.innerText = 'Send Trip Enquiry'; btn.disabled = false; btn.style.opacity = '1';
    });
  });
}

/* =============================================
   FADE ANIMATIONS
   ============================================= */
function initFade() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.fade-up, .fade-in').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 70}ms`; obs.observe(el);
  });

  const auto = ['.dest-card','.why-card','.exp-cat','.event-card','.ti-item','.partner-chip','.cc-card','.mpesa-step','.insta-item'];
  auto.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.classList.contains('fade-up')) { el.classList.add('fade-up'); el.style.transitionDelay = `${i * 55}ms`; obs.observe(el); }
    });
  });
}

/* =============================================
   COUNTERS
   ============================================= */
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        const target = parseInt(entry.target.dataset.target);
        const step = target / (2000 / 16); let cur = 0;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { entry.target.textContent = target.toLocaleString(); clearInterval(t); }
          else entry.target.textContent = Math.floor(cur).toLocaleString();
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

/* =============================================
   NAVBAR
   ============================================= */
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  resetHam();
}
function resetHam() {
  const s = document.getElementById('hamburger').querySelectorAll('span');
  s[0].style.transform = ''; s[1].style.opacity = ''; s[2].style.transform = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const topbar = document.getElementById('topbar');

  window.addEventListener('scroll', () => {
    const s = window.scrollY > 80;
    navbar.classList.toggle('scrolled', s);
    if (topbar) topbar.style.transform = s ? 'translateY(-100%)' : 'translateY(0)';
  }, { passive: true });

  // Hamburger
  const burger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const s = burger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    s[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    s[1].style.opacity   = isOpen ? '0' : '';
    s[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Nav link clicks
  navLinks.querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); closeMenu(); });
  });

  // Logo
  document.querySelectorAll('.nav-logo[data-page]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });

  // Footer links
  document.getElementById('siteFooter').querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); });
  });

  document.getElementById('app').style.transition = 'opacity 0.22s ease';
  navigateTo('home');
});