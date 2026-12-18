
/* ==========================================================================
   Japan Trip Guide 2027 · Static Reference Data
   Compiled directly from the trip sheets (20–30 March 2027 · 2 Vegan Travellers)
   ========================================================================== */

window.JAPAN_GUIDE_DATA = {
  meta: {
    title: "Japan Trip Guide: 20–30 March 2027",
    subtitle: "Two travellers, strictly vegan. Osaka (2 nights), Kyoto (3), Tokyo (5). Return Tue 30 Mar, Thai AirAsia X 09:15 from Narita via Bangkok (airside transit).",
    defaultExchangeRate: 0.6,
    travellers: 2,
    tripStart: "2027-03-19",
    cities: [
      {
        id: "osaka",
        name: "Osaka",
        nights: 2,
        dates: "Sat 20 – Mon 22 Mar",
        baseArea: "Nipponbashi (HOTEL ASIATO)",
        days: [1, 2],
        highlights: "KIX arrival, Dotonbori neon, Osaka Castle cherry trees, Shitennoji, Shinsekai & Shinsaibashi.",
        hotelRateNote: "Booked: ₹14,163.42 exact (2 nights · Trip.com)"
      },
      {
        id: "kyoto",
        name: "Kyoto",
        nights: 3,
        dates: "Mon 22 – Thu 25 Mar",
        baseArea: "Gojo / Kawaramachi-dori (HOTEL TAVINOS Kyoto)",
        days: [3, 4, 5, 6],
        highlights: "Early Fushimi Inari, Gion, 06:15 Kiyomizu-dera, Philosopher's Path, Arashiyama bamboo grove & Kinkaku-ji.",
        hotelRateNote: "Booked: ~₹25,000 approx (3 nights)"
      },
      {
        id: "tokyo",
        name: "Tokyo",
        nights: 5,
        dates: "Thu 25 – Tue 30 Mar",
        baseArea: "Ueno (APA Hotel Ueno Ekimae)",
        days: [6, 7, 8, 9, 10, 11],
        highlights: "Mt. Fuji day trip, Asakusa & Senso-ji, Kappabashi, Meiji Jingu, Shinjuku Gyoen, Meguro River, teamLab Borderless & Kamakura / Tokyo blossoms.",
        hotelRateNote: "Booked: ~₹65,000 approx (5 nights)"
      }
    ]
  },

  budgetSnapshot: {
    plannedTotalInr: 449659,
    perPersonInr: 224830,
    plannedTotalJpyEq: 749432,
    optionalExtraShoppingJpy: 30000,
    notes: [
      "Planned total about ₹4,49,659 for two: ¥2,77,326 of yen items at ₹0.60/¥1 (₹1,66,396) plus ₹2,83,263.42 of rupee items.",
      "Rupee items: Flights ₹1,70,000 (provisional allowance), Hotels ₹1,04,163.42, Visa ₹2,600, Insurance ₹4,000, eSIM ₹2,500.",
      "Booked hotels (₹1,04,163.42 total): Osaka HOTEL ASIATO ₹14,163.42 (exact); Kyoto HOTEL TAVINOS ~₹25,000 (approx); Tokyo APA Hotel Ueno Ekimae ~₹65,000 (approx)."
    ],
    categories: [
      { name: "Flights (provisional)", currency: "INR", amount: 170000 },
      { name: "Hotels & Tax (10 nights)", currency: "INR", amount: 104163.42 },
      { name: "Food (everyday meals)", currency: "JPY", amount: 72000 },
      { name: "Contingency & Buffer", currency: "JPY", amount: 51466 },
      { name: "Intercity & Local Transport", currency: "JPY", amount: 65660 },
      { name: "Attractions & teamLab", currency: "JPY", amount: 31200 },
      { name: "Premium Dining (Shigetsu, Uzu, Fucha Bon)", currency: "JPY", amount: 30000 },
      { name: "Shopping Fund", currency: "JPY", amount: 20000 },
      { name: "Visa, Insurance & eSIM", currency: "INR", amount: 9100 },
      { name: "Luggage Forwarding (Takkyubin)", currency: "JPY", amount: 7000 }
    ],
    attractionsItemised: [
      { name: "Osaka Castle keep (Day 2)", perPersonJpy: 1200, totalJpy: 2400 },
      { name: "Nishinomaru Garden (Day 2)", perPersonJpy: 200, totalJpy: 400 },
      { name: "Shitennoji inner precinct (Day 2)", perPersonJpy: 300, totalJpy: 600 },
      { name: "Kiyomizu-dera (Day 4)", perPersonJpy: 500, totalJpy: 1000 },
      { name: "Tenryu-ji garden (Day 5)", perPersonJpy: 500, totalJpy: 1000 },
      { name: "Kinkaku-ji (Day 5)", perPersonJpy: 500, totalJpy: 1000 },
      { name: "Shinjuku Gyoen (Day 9)", perPersonJpy: 500, totalJpy: 1000 },
      { name: "teamLab Borderless (Day 9)", perPersonJpy: 3400, totalJpy: 6800 },
      { name: "Ginkaku-ji (Day 4, optional)", perPersonJpy: 500, totalJpy: 1000 },
      { name: "Heian Shrine garden (Day 4, optional)", perPersonJpy: 600, totalJpy: 1200 },
      { name: "Tokyo Skytree Tembo Deck (Day 8, optional; ¥2,800 Sat online)", perPersonJpy: 2800, totalJpy: 5600 },
      { name: "Shibuya Sky (Day 9, optional; ¥3,400 after 15:00 online)", perPersonJpy: 3400, totalJpy: 6800 },
      { name: "Kamakura temples and Great Buddha (Day 10 Plan B, optional)", perPersonJpy: 1200, totalJpy: 2400 }
    ]
  },

  logisticsEssentials: {
    takkyubin: {
      title: "Luggage Forwarding (Takkyubin)",
      summary: "Pack big bags the night before (Tue 23 Mar) and hand them to the Kyoto hotel desk on Wed 24 Mar morning before leaving for Arashiyama (~¥3,500 per bag).",
      points: [
        "Ask the Kyoto desk for their dispatch cut-off time and request delivery to Tokyo (Ueno) on Thu 25 (next day) or Fri 26.",
        "Confirm in advance that your Ueno hotel accepts forwarded luggage.",
        "Keep a small overnight bag for Thursday night."
      ]
    },
    appsAndPrep: [
      { name: "Visit Japan Web", detail: "Register and save immigration & customs QR codes (website, not an app)." },
      { name: "Google Maps Offline", detail: "Download Osaka, Kyoto & Tokyo offline maps before departure." },
      { name: "Google Translate", detail: "Download the Japanese offline pack for camera-scanning konbini labels." },
      { name: "HappyCow", detail: "Check live opening hours & current vegan reviews on the road." },
      { name: "SmartEX & Navitime", detail: "Reserve Shinkansen Nozomi seats and check exact local rail platforms." },
      { name: "Sakura Navi / tenki.jp", detail: "Track 2027 cherry blossom bloom progress and Fuji weather forecasts." },
      { name: "Cash & ICOCA", detail: "Set aside ¥30,000–40,000 cash (7-Eleven ATMs take foreign cards) for cash-only vegan shops; iPhone users can use Welcome Suica Mobile." }
    ]
  },

  flights: {
    outbound: {
      label: "Outbound · Delhi → Osaka",
      airline: "EVA Air",
      totalTime: "10h 30 total",
      waitNote: "2h 10 wait at Taipei Taoyuan (TPE) — stay airside",
      legs: [
        {
          date: "Fri 19 Mar 2027",
          flight: "BR368",
          from: "Delhi (DEL)",
          departs: "19:55",
          to: "Taipei Taoyuan (TPE)",
          arrives: "04:20 (Sat 20 Mar)",

          duration: "5h 55",
          notes: "A330, meal included. EVA lists BR368 on Tue/Wed/Fri/Sat/Sun, so Fri 19 Mar is fine. Request a vegan meal at least 24 h ahead. Stay airside at Taipei."
        },
        {
          date: "Sat 20 Mar 2027",
          flight: "BR178",
          from: "Taipei Taoyuan (TPE)",
          departs: "06:30",
          to: "Kansai (KIX), Osaka",
          arrives: "09:55 (Sat 20 Mar)",
          duration: "2h 25",
          notes: "787, meal included. Weekday pattern for Sat 20 Mar is not confirmed: check with EVA. Then immigration with Visit Japan Web QR, ICOCA, Nankai Airport Express to Namba."
        }
      ]
    },
    returnTrip: {
      label: "Return · Tokyo → Delhi",
      airline: "Thai AirAsia X",
      totalTime: "13h 55 total",
      waitNote: "2h 35 wait at Bangkok Don Mueang (DMK) — stay airside (~1h 55 if XJ601 lands at 14:40)",
      legs: [
        {
          date: "Tue 30 Mar 2027",
          flight: "XJ601",
          from: "Tokyo Narita (NRT)",
          departs: "09:15",
          to: "Bangkok Don Mueang (DMK)",
          arrives: "14:00 (Tue 30 Mar)",
          duration: "6h 45",
          notes: "From your search. A flight tracker shows arrival 14:40 (7h 25) and Terminal 2 at Narita: confirm both. Leave the Ueno hotel about 05:45, Skyliner about 06:00, tax-free customs then check-in about 07:00."
        },
        {
          date: "Tue 30 Mar 2027",
          flight: "XJ230",
          from: "Bangkok Don Mueang (DMK)",
          departs: "16:35",
          to: "Delhi (DEL)",
          arrives: "19:40 (Tue 30 Mar)",
          duration: "4h 35",
          notes: "Arrives Delhi 19:40 on Tue 30 Mar. Total return journey 13h 55 (about 3h 35 shorter than the old VietJet plan). Arrange your ride home from Delhi airport."
        }
      ]
    },
    checks: [
      "The EVA journey is a single booking (one PNR), with bags checked through to Osaka. If not, you would have to collect bags and clear immigration in Taipei.",
      "EVA BR368 operates on Tue, Wed, Fri, Sat and Sun per EVA's Aug 2026 release (so Fri 19 Mar is fine). BR178's weekday pattern for Sat 20 Mar 2027 is not confirmed: check on EVA's site, and ask for the next Taipei → Osaka flight if it does not operate.",
      "Taipei (2h 10 wait): stay airside. Indian passport holders can reportedly transit airside without a visa for up to 24 hours with a confirmed onward ticket; confirm with EVA or Taiwan's immigration agency.",
      "Bangkok Don Mueang (2h 35 wait, about 1h 55 if XJ601 lands at 14:40): stay airside; there is no time to leave. Book the return as one AirAsia X Fly-Thru itinerary (one booking on airasia.com) so bags go through to Delhi. AirAsia's minimum connection is about 90 min. Confirm airside transit.",
      "XJ601 arrival: your search says 14:00, a flight tracker says 14:40. Confirm on the AirAsia X booking page before buying.",
      "EVA: request the vegan meal for both legs at least 24 hours ahead. AirAsia X: meals are paid extras and vegan options are unconfirmed, so carry your own food.",
      "AirAsia X: add checked bags, seats and meals if the fare excludes them; the EVA allowance does not carry over. Put every fee into the flight estimate.",
      "Japan: complete Visit Japan Web and save the immigration and customs QR codes before 20 Mar.",
      "Narita on 30 Mar: confirm the AirAsia X terminal (tracker says Terminal 2) and the Skyliner timetable; aim to reach Narita about 07:00 for the 09:15 flight, and do tax-free customs before check-in."
    ],
    alternatives: [
      {
        title: "Current: Thai AirAsia X XJ601 + XJ230 via Bangkok Don Mueang",
        timing: "09:15 → 19:40 on Tue 30 Mar (13h 55 total)",
        note: "Meets the under-15-hours preference; fare not yet confirmed. Book as one Fly-Thru itinerary."
      },
      {
        title: "Previous plan (replaced): VietJet VJ823 + VJ895 via Ho Chi Minh City",
        timing: "08:55 → 22:55 on Mon 29 Mar (17h 30 total)",
        note: "For comparison only — no longer used (the extra Tokyo day replaced it)."
      },
      {
        title: "Air India nonstop: Tokyo (HND or NRT) → Delhi",
        timing: "About 10 hours in the air",
        note: "30 Mar 2027 fare or schedule not verified; check Air India & Google Flights."
      },
      {
        title: "EVA via Taipei (BR367)",
        timing: "11:00 → 15:35 (from 1 Dec 2026)",
        note: "Runs Tue/Wed/Fri/Sat/Sun (30 Mar 2027 is Tuesday), but a Tokyo → Taipei flight would have to connect before 11:00; not researched."
      }
    ]
  },

  hotelAreas: [
    {
      city: "Osaka",
      nights: "2 nights · Sat 20 – Mon 22 Mar",
      area: "Nipponbashi (HOTEL ASIATO · near Namba/Nippombashi)",
      bookedInr: 14163.42,
      budgetJpy: 24000,
      budgetDetail: "Exact booked total (Trip.com) · Free cancel before 12:00, 16 Mar 2027",
      whyFits: "Booked at HOTEL ASIATO, 2 Chome-10-2 Nipponbashi. Convenient for Namba, Dotonbori and planned food/shopping stops, with direct Nankai Airport Express from KIX.",
      closeTo: "Subway lines for Osaka Castle (Day 2) and Tennoji / Shinsekai.",
      avoid: "Confirm exact station exit and walking route from Nankai Namba. Hotels right on Dotonbori can be noisy.",
      mapQuery: "HOTEL ASIATO 2-10-2 Nipponbashi Osaka"
    },
    {
      city: "Kyoto",
      nights: "3 nights · Mon 22 – Thu 25 Mar",
      area: "Gojo / Kawaramachi-dori (HOTEL TAVINOS Kyoto)",
      bookedInr: 25000,
      budgetJpy: 50000,
      budgetDetail: "Approximate booked total (~₹25,000) · Confirm final receipt & cancellation terms",
      whyFits: "Booked at HOTEL TAVINOS Kyoto, No. 612 Azuchi-cho, Kawaramachi-dori, Gojo. South of the Shijo-Kawaramachi core; convenient for Nishiki, Gion, and Higashiyama.",
      closeTo: "Hankyu Kawaramachi and Keihan Gion-Shijo stations for Fushimi Inari and Higashiyama temples.",
      avoid: "Check exact walking/transit times for each planned stop and confirm early bag drop for Mon 22 Mar.",
      mapQuery: "HOTEL TAVINOS Kyoto Gojo"
    },
    {
      city: "Tokyo (Booked)",
      nights: "5 nights · Thu 25 – Tue 30 Mar",
      area: "Ueno / Higashiueno (APA Hotel Ueno Ekimae)",
      bookedInr: 65000,
      budgetJpy: 83500,
      budgetDetail: "Approximate booked total (~₹65,000) · Confirm final receipt & cancellation terms",
      whyFits: "Booked at APA Hotel Ueno Ekimae, 2-18-7 Higashiueno. Convenient Ueno base near Keisei Skyliner to Narita (~53 min), Ueno Park, Ameyoko, and Ginza/Yamanote/Hibiya lines.",
      closeTo: "Tokyo Station (Shinkansen arrival) is one short JR ride away.",
      avoid: "Confirm exact walk to Keisei Ueno for the Narita departure, early check-out (~05:45 on 30 Mar), and Kyoto Takkyubin bag acceptance.",
      mapQuery: "APA Hotel Ueno Ekimae Tokyo"
    },
    {
      city: "Tokyo (Alternative)",
      nights: "Same 5 nights · Thu 25 – Tue 30 Mar",
      area: "Shinjuku (west side)",
      budgetJpy: 83500,
      budgetDetail: "Similar budget estimate (~¥16,000/night + ~¥3,500 tax)",
      whyFits: "Walk to the Fuji highway bus terminal (Day 7), Shinjuku Gyoen (Day 9), and Shibuya is a short ride.",
      closeTo: "Shibuya, Harajuku, Meiji Jingu.",
      avoid: "Asakusa and Narita Airport are farther, and Narita Express fares vary. Only pick this if Fuji and Shibuya matter more than Asakusa and an easy Skyliner.",
      mapQuery: "Shinjuku Station West Exit Tokyo"
    }
  ],

  itineraryDays: [
    {
      day: 1,
      date: "2027-03-20",
      dateLabel: "Sat 20 Mar",
      city: "Osaka",
      shortCity: "OSA",
      title: "Osaka: Arrive, Namba & Dotonbori",
      summary: "EVA lands 09:55. Easy first day; check-in is usually from 15:00.",
      route: "Hotel in Namba → Paprika Shokudo Vegan → Optional: Namba Yasaka Shrine → Optional: Hozenji Yokocho → Hotel check-in and rest → Dotonbori canal → Don Quijote Dotonbori → Vegan Ramen by Playpen Friends",
      stops: [
        {
          id: "d1-1",
          time: "09:55",
          type: "Transport",
          priority: "Essential",
          stop: "Kansai Airport (KIX)",
          whatToDo: "Immigration with the Visit Japan Web QR code, buy ICOCA, take the Nankai Airport Express to Namba (~45 min).",
          gettingThere: "Arrive at KIX. Nankai Airport Express (~45 min, ¥970) to Nankai Namba. Buy the ICOCA first at the airport station machines.",
          cost: "¥970 train + ¥500 ICOCA deposit",
          costYen: 1470,
          veganNote: "Konbini onigiri and fruit for the first meal if lines are long.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Kansai International Airport Osaka"
        },
        {
          id: "d1-2",
          time: "12:30",
          type: "Stay",
          priority: "Essential",
          stop: "HOTEL ASIATO, Nipponbashi (drop bags)",
          whatToDo: "Leave bags at the hotel; check in after 15:00. Allow about 2.5 hours from landing (immigration, ICOCA, about 45 min on the Nankai train, then the walk); if queues are slow, expect 13:00.",
          gettingThere: "From Nankai Namba Station walk 5–10 min to the hotel (confirm the exit with the hotel).",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "HOTEL ASIATO 2-10-2 Nipponbashi Osaka"
        },
        {
          id: "d1-3",
          time: "13:00",
          type: "Food",
          priority: "Essential",
          stop: "Paprika Shokudo Vegan",
          whatToDo: "Lunch, 100% plant-based and organic, allium-free options.",
          gettingThere: "From the hotel: ~10–15 min on foot north toward Shinsaibashi, or Midosuji Line Namba → Shinsaibashi (1 stop, ~3 min, ¥180). Check the map pin.",
          cost: "",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Paprika Shokudo Vegan Osaka"
        },
        {
          id: "d1-4",
          time: "14:30",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Namba Yasaka Shrine",
          whatToDo: "Optional after the flight. Huge lion-head stage shrine. Free.",
          gettingThere: "Midosuji Line back to Namba, then ~15 min on foot; or Yotsubashi Line to Daikokucho and a 5 min walk. ~25 min in all.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Shrine office.",
          mapQuery: "Namba Yasaka Shrine Osaka"
        },
        {
          id: "d1-5",
          time: "15:30",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Hozenji Yokocho",
          whatToDo: "Optional after the flight. Lantern-lit stone lane with a moss-covered Fudo statue. Free.",
          gettingThere: "From the shrine: walk ~20 min back through Namba, or subway one stop to Namba Station and walk 5 min.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. At Hozenji temple (check hours).",
          mapQuery: "Hozenji Yokocho Osaka"
        },
        {
          id: "d1-6",
          time: "16:15",
          type: "Stay",
          priority: "Essential",
          stop: "HOTEL ASIATO check-in and rest (~1.5 hours)",
          whatToDo: "Shower and rest after the overnight flights before the evening.",
          gettingThere: "From Hozenji: walk ~10 min back to the hotel.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "HOTEL ASIATO 2-10-2 Nipponbashi Osaka"
        },
        {
          id: "d1-7",
          time: "17:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Dotonbori canal",
          whatToDo: "Neon at dusk. Free.",
          gettingThere: "From Hozenji: 2 min on foot. The canal is right next door; walk to Ebisu Bridge for the Glico sign.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Dotonbori Ebisu Bridge Osaka"
        },
        {
          id: "d1-8",
          time: "18:30",
          type: "Shop",
          priority: "Skip first",
          stop: "Don Quijote Dotonbori (Ebisu Tower)",
          whatToDo: "Cheap snacks, cosmetics and gifts, open late. Check snack labels for egg, dairy and fish.",
          gettingThere: "From the canal: 3 min on foot; the Ebisu Tower store is by Ebisu Bridge.",
          cost: "Budget ~¥3,000 for two",
          costYen: 3000,
          veganNote: "Use Google Translate camera on labels.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Don Quijote Dotonbori Osaka"
        },
        {
          id: "d1-9",

          time: "19:30",
          type: "Food",
          priority: "Essential",
          stop: "Vegan Ramen by Playpen Friends",
          whatToDo: "Dinner near Dotonbori.",
          gettingThere: "From Don Quijote: walk ~5–10 min (check the map pin).",
          cost: "",
          veganNote: "Fully vegan. Backup: Green Earth.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Vegan Ramen by Playpen Friends Osaka"
        },
        {
          id: "d1-10",
          time: "19:30",
          type: "Food",
          priority: "Skip first",
          stop: "Green Earth (backup dinner)",
          whatToDo: "Tempeh bowls and plant-based dishes.",
          gettingThere: "Backup only. From Dotonbori: walk or taxi; check the map pin.",
          cost: "",
          veganNote: "Vegan options — confirm each dish.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Green Earth vegetarian restaurant Osaka"
        }
      ]
    },
    {
      day: 2,
      date: "2027-03-21",
      dateLabel: "Sun 21 Mar",
      city: "Osaka",
      shortCity: "OSA",
      title: "Osaka: Osaka Castle, Tennoji & Shinsaibashi",
      summary: "Sun 21 Mar is Spring Equinox Day, so Osaka Castle will be busy: go at opening. Check out of the Osaka hotel tomorrow morning.",
      route: "Osaka Castle Park → Nishinomaru Garden → MERCY Vegan Factory → Shitennoji Temple → Shinsekai → Rest break → Shinsaibashi-suji arcade → OKO okonomiyaki",
      stops: [
        {
          id: "d2-1",
          time: "09:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Osaka Castle Park",
          whatToDo: "Walk the moat paths for cherry trees. Your 21 Mar visit is before the forecasted main Somei Yoshino peak (currently around 31 Mar), so look specifically for early varieties such as Taiwan cherry, October cherry and Yoko cherry; check the official park variety map close to the date. Park is free (keep ~¥1,200 if entering).",
          gettingThere: "From the hotel: Midosuji Line Namba → Hommachi, change to Chuo Line to Tanimachi 4-chome (~25 min, ¥240); 5 min walk to the park.",
          cost: "Free (keep ¥1,200)",
          veganNote: "",
          goshuin: "",
          mapQuery: "Osaka Castle Park"
        },
        {
          id: "d2-2",
          time: "10:30",
          type: "Sight",
          priority: "Nice to have",
          stop: "Nishinomaru Garden",
          whatToDo: "Open in blossom season (small fee), the best castle views with cherry trees. Treat the main Yoshino canopy as uncertain this early; enjoy the garden and any early-blooming varieties that are actually flowering.",
          gettingThere: "From the castle park: walk 5–10 min inside the park.",
          cost: "Small fee (~¥200, check on the day)",
          costYen: 200,
          veganNote: "",
          goshuin: "",
          mapQuery: "Nishinomaru Garden Osaka Castle"
        },
        {
          id: "d2-3",
          time: "12:30",
          type: "Food",
          priority: "Essential",
          stop: "MERCY Vegan Factory",
          whatToDo: "Lunch, 7 min from Tanimachi 9-chome station.",
          gettingThere: "From Nishinomaru: walk 10 min to Tanimachi 4-chome, Tanimachi Line to Tanimachi 9-chome (2 stops), then 7 min on foot.",
          cost: "",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "MERCY Vegan Factory Osaka"
        },
        {
          id: "d2-4",
          time: "14:30",
          type: "Sight",
          priority: "Nice to have",
          stop: "Shitennoji Temple",
          whatToDo: "One of Japan's oldest temples. Grounds free.",
          gettingThere: "From Tanimachi 9-chome: Tanimachi Line one stop to Shitennoji-mae Yuhigaoka (~3 min, ¥180); 5 min walk.",
          cost: "Free (inner areas ~¥300)",
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Shitennoji Temple Osaka"
        },
        {
          id: "d2-5",
          time: "16:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Shinsekai",
          whatToDo: "Retro neon district below Tsutenkaku Tower.",
          gettingThere: "From Shitennoji: walk ~20 min south, or Tanimachi Line to Tennoji then Midosuji Line to Dobutsuen-mae (3 min) and walk 5 min.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shinsekai Tsutenkaku Osaka"
        },
        {
          id: "d2-6",
          time: "16:45",
          type: "Stay",
          priority: "Essential",
          stop: "Rest break (~45 min)",
          whatToDo: "Hotel or a cafe; sit down before the evening shopping.",
          gettingThere: "From Shinsekai: Midosuji Line to Namba (~10 min) and the hotel.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Namba Osaka"
        },
        {
          id: "d2-7",
          time: "17:30",
          type: "Shop",
          priority: "Nice to have",
          stop: "Shinsaibashi-suji arcade",
          whatToDo: "Covered arcade for clothes, cosmetics, gifts, 15 minutes from the hotel. Take your time here.",
          gettingThere: "From the hotel: walk ~15 min north, or Midosuji Line one stop to Shinsaibashi.",
          cost: "Budget ~¥2,000 for two",
          costYen: 2000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shinsaibashi-suji Shopping Street Osaka"
        },
        {
          id: "d2-8",
          time: "19:30",
          type: "Food",
          priority: "Essential",
          stop: "OKO okonomiyaki",
          whatToDo: "Dinner. Marked vegetarian dishes, but it also cooks meat: say no egg, no dashi, no bonito.",
          gettingThere: "From the arcade: walk or take a short subway ride; check the map pin for OKO.",
          cost: "",
          veganNote: "Confirm every dish (no egg, no dashi, no bonito). Backup: Playpen Friends or Green Earth.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "OKO okonomiyaki Osaka"
        }
      ]
    },
    {
      day: 3,
      date: "2027-03-22",
      dateLabel: "Mon 22 Mar",
      city: "Kyoto",
      shortCity: "KYO",
      title: "Osaka → Kyoto: Fushimi Inari & Gion",
      summary: "Mon 22 Mar is the substitute holiday for Equinox Day (Sun 21 Mar), so expect crowds. To-ji is dropped to avoid backtracking.",
      route: "Fushimi Inari Taisha → Hotel: bag drop and rest → Mumokuteki Cafe → Hotel check-in and rest → Shirakawa canal, Gion → Hanamikoji lane → Gion Soy Milk Ramen Uno Yokiko",
      stops: [
        {
          id: "d3-1",
          time: "06:45",
          type: "Transport",
          priority: "Essential",
          stop: "Osaka to Kyoto by early JR Special Rapid",
          whatToDo: "Check out by ~06:30 (~30 min ride). Confirm in advance if the Kyoto hotel accepts early bag drop from ~07:00; otherwise use Kyoto Station coin lockers first (they fill on holidays).",
          gettingThere: "From Namba: Midosuji Line to Umeda (~10 min), walk to JR Osaka Station, then JR Special Rapid to Kyoto (~30 min, ¥580). Leave the hotel ~06:00. Trains every 10–15 min.",
          cost: "¥580",
          costYen: 580,
          veganNote: "",
          goshuin: "",
          mapQuery: "JR Kyoto Station"
        },
        {
          id: "d3-2",
          time: "08:15",
          type: "Sight",
          priority: "Must-see",
          stop: "Fushimi Inari Taisha",
          whatToDo: "Be at the gates by ~08:15 before the torii tunnels fill up. Walk up to the Yotsutsuji junction (~1 hour round trip). Back at hotel ~11:00. Free, open 24 h.",
          gettingThere: "From Kyoto Station: JR Nara Line to Inari (5 min, ~¥150, platform 8–10). Bags are already at the hotel or in a station locker.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Shrine office at the main shrine.",
          mapQuery: "Fushimi Inari Taisha Kyoto"
        },
        {
          id: "d3-3",
          time: "11:00",
          type: "Stay",
          priority: "Essential",
          stop: "HOTEL TAVINOS Kyoto: bag drop and rest (~1 hour)",
          whatToDo: "Confirm early bag drop in advance. Collect bags if you used a locker, then rest.",
          gettingThere: "From Fushimi Inari: JR Nara Line to Kyoto Station (5 min), then Karasuma Subway to Gojo (1 stop) / Shijo.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "HOTEL TAVINOS Kyoto Gojo"
        },
        {
          id: "d3-4",
          time: "12:45",
          type: "Food",
          priority: "Essential",
          stop: "Mumokuteki Cafe",
          whatToDo: "Lunch near Nishiki Market. Vegan gozen sets. 11:30–17:30, closed Wednesdays, cards OK.",
          gettingThere: "From the hotel: walk ~10 min to the cafe (check the map pin).",
          cost: "",
          veganNote: "Vegan options — confirm dish.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Mumokuteki Cafe Kyoto"
        },
        {
          id: "d3-5",
          time: "14:00",
          type: "Stay",
          priority: "Essential",
          stop: "Hotel check-in and rest (~3 hours)",
          whatToDo: "Check-in is usually from 15:00; rest or nap before the evening in Gion.",
          gettingThere: "From the cafe: walk back to the hotel.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shijo Kawaramachi Kyoto"
        },
        {
          id: "d3-6",
          time: "17:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Shirakawa canal, Gion",
          whatToDo: "Cherry trees on the canal at dusk.",
          gettingThere: "From the hotel: walk 15 min east across Shijo Bridge to Gion and the Shirakawa canal.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Gion Shirakawa Kyoto"
        },
        {
          id: "d3-7",
          time: "18:15",
          type: "Sight",
          priority: "Nice to have",
          stop: "Hanamikoji lane",
          whatToDo: "Historic Gion lane.",
          gettingThere: "From the canal: 5 min on foot.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Hanamikoji Dori Kyoto"

        },
        {
          id: "d3-8",
          time: "19:00",
          type: "Food",
          priority: "Essential",
          stop: "Gion Soy Milk Ramen Uno Yokiko",
          whatToDo: "Dinner. 11:00–20:30 daily, cards OK.",
          gettingThere: "From Hanamikoji: walk 5–10 min (check the map pin).",
          cost: "",
          veganNote: "100% vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Gion Soy Milk Ramen Uno Yokiko Kyoto"
        }
      ]
    },
    {
      day: 4,
      date: "2027-03-23",
      dateLabel: "Tue 23 Mar",
      city: "Kyoto",
      shortCity: "KYO",
      title: "Kyoto: Higashiyama & Philosopher's Path",
      summary: "Start early. Heian Shrine and Ginkaku-ji are optional, and shopping is moved to Day 6. Tue 23 Mar is a normal weekday, so crowds should ease after Monday.",
      route: "Kiyomizu-dera → Sannenzaka & Ninenzaka → Yasaka Pagoda → Breakfast break → Tokkyu Ramen → Maruyama Park → Optional: Heian Shrine → Nanzen-ji → Optional: Keage Incline → Optional: Okazaki Canal → Philosopher's Path → Optional: Ginkaku-ji → Hotel rest → Gyoza ChaoChao → Pontocho Alley",
      stops: [
        {
          id: "d4-1",
          time: "06:15",
          type: "Sight",
          priority: "Must-see",
          stop: "Kiyomizu-dera",
          whatToDo: "Opens at 06:00. Be at the gate by ~06:15 before the tour groups.",
          gettingThere: "From the hotel before 06:00: walk east via Gion & Yasaka (~35 min uphill), or Keihan Gion-Shijo → Kiyomizu-Gojo (~3 min) and 20 min uphill, or a taxi (~¥1,500–2,000 split two ways).",
          cost: "Entry fee (~¥500, check on the day)",
          costYen: 500,
          veganNote: "",
          goshuin: "Yes. Stamp desk opens ~08:00–09:00, so collect on the way out or skip.",
          mapQuery: "Kiyomizu-dera Temple Kyoto"
        },
        {
          id: "d4-2",
          time: "07:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Sannenzaka and Ninenzaka lanes",
          whatToDo: "Preserved lanes down from the temple to Yasaka Pagoda. Shops open later, so you get the lanes nearly to yourselves.",
          gettingThere: "From the temple: walk downhill 5 min; the lanes are straight on.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Sannenzaka Ninenzaka Kyoto"
        },
        {
          id: "d4-3",
          time: "08:15",
          type: "Sight",
          priority: "Nice to have",
          stop: "Yasaka Pagoda (Hokan-ji)",
          whatToDo: "Five-storey pagoda in the lane.",
          gettingThere: "From the lanes: 5 min on foot; the pagoda is on the lane.",
          cost: "Free from outside",
          veganNote: "",
          goshuin: "",
          mapQuery: "Yasaka Pagoda Hokan-ji Kyoto"
        },
        {
          id: "d4-4",
          time: "09:30",
          type: "Food",
          priority: "Essential",
          stop: "Breakfast and rest break",
          whatToDo: "You will have been up since ~05:30. Go back to the hotel or find a café; konbini onigiri are fine if the label has no fish.",
          gettingThere: "From the pagoda: walk back to Gion (~15 min) or bus 100/206 to Gion/Shijo (~10 min).",
          cost: "",
          veganNote: "Check labels (avoid fish/bonito).",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Gion Shijo Kyoto"
        },
        {
          id: "d4-5",
          time: "11:45",
          type: "Food",
          priority: "Essential",
          stop: "Tokkyu Ramen",
          whatToDo: "Lunch, vegan sesame-miso ramen, cash only, closed Wednesdays. Backup: Cafebar Mokumoku.",
          gettingThere: "Check the map pin; most central spots are 10–15 min from Shijo by bus or on foot.",
          cost: "About ¥950",
          costYen: 950,
          veganNote: "Fully vegan (cash only).",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Tokkyu Ramen Kyoto"
        },
        {
          id: "d4-6",
          time: "13:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Maruyama Park weeping cherry",
          whatToDo: "Early-blooming weeping cherry tree.",
          gettingThere: "From lunch: Maruyama Park sits behind Yasaka Shrine, ~15 min on foot east of Shijo-Kawaramachi.",
          cost: "Free",
          veganNote: "",
          goshuin: "Nearby: Yasaka Shrine, next to the park.",
          mapQuery: "Maruyama Park Kyoto"
        },
        {
          id: "d4-7",
          time: "14:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Heian Shrine",
          whatToDo: "Optional. Large vermilion shrine with a garden; skip it to save about an hour.",
          gettingThere: "From Maruyama: bus 100/206 from Gion to Kyoto Kaikan Bijutsukan/Heian-jingu (~10–15 min), or walk ~30 min.",
          cost: "Free (garden ~¥600)",
          veganNote: "",
          goshuin: "Yes. Shrine office.",
          mapQuery: "Heian Shrine Kyoto"
        },
        {
          id: "d4-8",
          time: "15:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Nanzen-ji",
          whatToDo: "Temple with a brick aqueduct.",
          gettingThere: "From Heian Shrine: walk east ~10 min.",
          cost: "Free grounds",
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Nanzen-ji Temple Kyoto"
        },
        {
          id: "d4-8a",
          time: "15:30",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Keage Incline",
          whatToDo: "Former railway incline lined with cherry trees. A short photo stop; the famous Somei Yoshino avenue may still be early, so only add it if blossoms are showing and you have energy.",
          gettingThere: "From Nanzen-ji, walk about 5–10 min toward Keage Station / the incline.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Keage Incline Kyoto"
        },
        {
          id: "d4-8b",
          time: "15:50",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Okazaki Canal",
          whatToDo: "Canal-side cherry trees near the museums and Heian Shrine. Treat this as a brief nearby stroll, not a separate long activity; 2027 boat-cruise dates are not yet confirmed.",
          gettingThere: "From Keage Incline, walk about 10–15 min toward the Okazaki Canal / Heian Shrine area.",
          cost: "Free riverside walk; boat cruise extra if operating",
          veganNote: "",
          goshuin: "",
          mapQuery: "Okazaki Canal Kyoto"
        },
        {
          id: "d4-9",
          time: "16:15",
          type: "Sight",
          priority: "Nice to have",
          stop: "Philosopher's Path",
          whatToDo: "Canal path under cherry trees (~30 min); walk it north from Nanzen-ji.",
          gettingThere: "From Nanzen-ji: walk ~10 min to the south end of the path, then north ~30 min.",
          cost: "Free path",
          veganNote: "",
          goshuin: "Yes, at Ginkaku-ji (arrive before desk closes).",
          mapQuery: "Philosopher's Path Kyoto"
        },
        {
          id: "d4-10",
          time: "17:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Ginkaku-ji",
          whatToDo: "Silver Pavilion at the north end of the path; allow ~45 min.",
          gettingThere: "From the end of the path: walk ~5 min.",
          cost: "About ¥500 (check)",
          costYen: 500,
          veganNote: "",
          goshuin: "",
          mapQuery: "Ginkaku-ji Silver Pavilion Kyoto"
        },
        {
          id: "d4-11",
          time: "17:30",
          type: "Stay",
          priority: "Essential",
          stop: "Return to the hotel and rest",
          whatToDo: "Rest before dinner.",
          gettingThere: "From Ginkaku-ji: bus 5 or 17 to Kawaramachi-Sanjo (~25 min, ¥230), then walk to the hotel.",
          cost: "About ¥230",
          costYen: 230,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kawaramachi Sanjo Kyoto"
        },
        {
          id: "d4-12",
          time: "18:30",
          type: "Food",
          priority: "Essential",
          stop: "Gyoza ChaoChao (Shijo-Kawaramachi)",
          whatToDo: "Dinner. Marked vegan yuba and vegetable gyoza. Queues build after 18:00, so arrive early.",
          gettingThere: "From the hotel: walk 3–5 min.",
          cost: "",
          veganNote: "Vegan items marked — kitchen also serves meat.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Gyoza ChaoChao Shijo Kawaramachi Kyoto"
        },
        {
          id: "d4-13",
          time: "19:45",
          type: "Sight",
          priority: "Nice to have",
          stop: "Pontocho Alley",
          whatToDo: "Narrow lantern-lit lane beside the Kamo River from Sanjo to Shijo. Best after dark. Free.",
          gettingThere: "From the restaurant: 3–5 min on foot; runs beside the Kamo River between Sanjo and Shijo.",
          cost: "Free",
          veganNote: "Most restaurants serve fish or meat: walk through, do not eat here.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Pontocho Alley Kyoto"
        }
      ]
    },
    {
      day: 5,
      date: "2027-03-24",
      dateLabel: "Wed 24 Mar",
      city: "Kyoto",
      shortCity: "KYO",
      title: "Kyoto: Arashiyama & Kinkaku-ji",
      summary: "Keep the core Arashiyama morning. Optional add-on: Sagano Romantic Train one-way from Torokko Arashiyama to Kameoka (10:05–10:25), then JR back from Umahori to Saga-Arashiyama (not a full train+boat day; if choosing train + Hozugawa boat, drop Shigetsu and Kinkaku-ji). Pack big bags the night before for Takkyubin.",
      route: "Hotel desk: Takkyubin → Arashiyama bamboo grove → Tenryu-ji garden → Optional: Sagano Romantic Train to Kameoka & JR return → Shigetsu → Togetsukyo Bridge & Katsura River → Optional: % Arabica coffee → Kinkaku-ji → Optional: Kitano Tenmangu → Hotel rest break → Vegan Ramen Uzu",
      stops: [
        {
          id: "d5-1",
          time: "06:45",
          type: "Transport",
          priority: "Essential",
          stop: "Hotel desk: Takkyubin to Tokyo",
          whatToDo: "Hand over big bags before you leave, ahead of the dispatch cut-off. Pack the night before. Ask for delivery Thu 25 (next day) or Fri 26.",
          gettingThere: "At your hotel desk before you leave for Arashiyama.",
          cost: "About ¥3,500 per bag (estimate)",
          costYen: 3500,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shijo Kawaramachi Kyoto"
        },
        {
          id: "d5-2",
          time: "07:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Arashiyama bamboo grove",
          whatToDo: "JR Sagano line to Saga-Arashiyama (~15 min). The grove is free and open at all hours: be here before the tour groups.",
          gettingThere: "From the hotel: Hankyu Kawaramachi → Katsura → Arashiyama (~25–30 min, ~¥230), or Karasuma Subway Shijo → Kyoto Station then JR Sagano Line to Saga-Arashiyama (~25 min, ¥240). JR is nearer the grove (10–15 min walk).",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Arashiyama Bamboo Grove Kyoto"
        },
        {
          id: "d5-3",
          time: "08:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Tenryu-ji garden",
          whatToDo: "Garden opens 08:30. Enter at opening.",
          gettingThere: "From the grove: walk 2 min; Tenryu-ji main gate is beside it.",
          cost: "¥500",
          costYen: 500,
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Tenryu-ji Temple Kyoto"
        },
        {
          id: "d5-sagano",
          time: "10:05",
          type: "Transport",
          priority: "Nice to have",
          stop: "Optional: Sagano Romantic Train (Torokko Arashiyama → Torokko Kameoka)",
          whatToDo: "A 25-minute scenic ride through Hozukyo Gorge. The 2027 timetable operates on Wed 24 Mar (additional service day). Board at Torokko Arashiyama at 10:05; arrive Kameoka 10:25. Standard reserved adult fare from Mar 2027: ¥1,500 each (¥880 fare + ¥620 seat fee).",
          gettingThere: "From Tenryu-ji, walk to Torokko Arashiyama Station (allow 10–15 min). After arriving at Kameoka, walk to JR Umahori Station and take the JR Sagano Line back to Saga-Arashiyama; allow ~35–45 min including the walk and wait. One-way train ride; no round-trip ticket.",
          cost: "¥1,500",
          costYen: 1500,
          veganNote: "No food service assumed; keep the vegan lunch reservation at Shigetsu after returning.",
          goshuin: "",
          mapQuery: "Torokko Arashiyama Station Kyoto"
        },
        {
          id: "d5-4",
          time: "11:45",
          type: "Food",
          priority: "Essential",
          stop: "Shigetsu (Tenryu-ji)",
          whatToDo: "Shojin ryori lunch, 11:00–14:00, closed Thursdays. Reserve online weeks ahead; with the optional Sagano train, reserve around 11:45 (or 12:00 if the JR return is delayed) and allow enough time for the transfer back from Umahori.",
          gettingThere: "Inside Tenryu-ji: no travel if skipping the train, or return by JR from Umahori to Saga-Arashiyama and walk back (allow a buffer).",
          cost: "From ¥3,800",
          costYen: 3800,
          veganNote: "Vegan Buddhist cuisine; confirm no dashi in writing.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Shigetsu Tenryu-ji Kyoto"
        },
        {
          id: "d5-5",
          time: "13:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Togetsukyo Bridge and Katsura River",
          whatToDo: "Walk the river bank.",
          gettingThere: "From Tenryu-ji: walk 10 min southeast to the bridge.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Togetsukyo Bridge Arashiyama Kyoto"
        },
        {
          id: "d5-arabica",
          time: "13:45",
          type: "Food",
          priority: "Nice to have",
          stop: "Optional: % Arabica Kyoto Arashiyama",
          whatToDo: "Scenic flagship café facing Togetsukyo Bridge and the Ooi River. Official listed hours on Wednesday: 09:00–17:00. A coffee stop, not a vegan restaurant.",
          gettingThere: "Beside the riverside / bridge area; short walk from Togetsukyo Bridge (allow 5–10 min).",
          cost: "Order-dependent",
          veganNote: "For strict vegan: order black coffee or confirm plant milk and that no dairy is used. Do not assume every drink is vegan.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "% Arabica Kyoto Arashiyama"
        },
        {
          id: "d5-6",
          time: "15:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Kinkaku-ji",
          whatToDo: "Golden Pavilion. Keep this as the later afternoon stop if the train add-on runs on time; arrive with enough time before closing. If you choose the train + Hozugawa boat instead, drop Shigetsu and Kinkaku-ji (boat returns after ~90–120 min, so plan a late vegan lunch).",
          gettingThere: "From the bridge: Randen tram to Katabiranotsuji, change to Kitano Line to Kitano-Hakubaicho (~35 min, ~¥250), then bus 101/102/205 ~10 min. Allow 45–60 min.",
          cost: "Entry fee (~¥500, check)",
          costYen: 500,
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Kinkaku-ji Golden Pavilion Kyoto"
        },
        {
          id: "d5-7",
          time: "16:15",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Kitano Tenmangu",
          whatToDo: "Optional. Shrine near Kinkaku-ji. Opens 07:00. Free to enter.",
          gettingThere: "From Kinkaku-ji: bus 101 or 205 to Kitano Tenmangu-mae (~10 min).",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Shrine office.",
          mapQuery: "Kitano Tenmangu Shrine Kyoto"
        },
        {
          id: "d5-8",
          time: "17:15",
          type: "Stay",
          priority: "Essential",
          stop: "Hotel rest break (~1.5 hours)",
          whatToDo: "Back to the hotel for a shower and rest before dinner.",
          gettingThere: "From Kinkaku-ji / Kitano Tenmangu: bus 101 or 205 back downtown (~30–40 min), or a taxi.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shijo Kawaramachi Kyoto"
        },
        {
          id: "d5-9",
          time: "19:00",
          type: "Food",
          priority: "Essential",
          stop: "Vegan Ramen Uzu",
          whatToDo: "Dinner. Open Tue–Fri only. Book on TableCheck and check Uzu's calendar for Wed 24 Mar.",
          gettingThere: "From the hotel: check the map pin for Uzu.",
          cost: "",
          veganNote: "100% vegan. Booking needed.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Vegan Ramen Uzu Kyoto"
        }
      ]
    },
    {
      day: 6,
      date: "2027-03-25",
      dateLabel: "Thu 25 Mar",
      city: "Kyoto → Tokyo",
      shortCity: "KYO→TYO",
      title: "Kyoto → Tokyo: Kyoto Shopping & Shinkansen",
      summary: "Nijo Castle is dropped so the morning stays relaxed: shop, lunch, then collect the bag and take a Nozomi around 15:00. Be at Kyoto Station by ~14:30.",
      route: "Ippodo Tea → Aritsugu knives → Nishiki Market → Mumokuteki Cafe → Uniqlo Kyoto → Hotel checkout → Nozomi Shinkansen → T's Tantan → Hotel in Ueno → Optional: Ameyoko → Uniqlo & GU Okachimachi → Ueno Park at night",
      stops: [
        {
          id: "d6-1",
          time: "09:30",
          type: "Shop",
          priority: "Nice to have",
          stop: "Ippodo Tea (Kyoto main shop)",
          whatToDo: "Matcha and sencha gift sets. Tea is vegan; light and portable.",
          gettingThere: "From the hotel: walk ~15 min north up Teramachi-dori to Ippodo (at Nijo).",
          cost: "Budget ~¥3,000",
          costYen: 3000,
          veganNote: "Vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Ippodo Tea Kyoto Main Store"
        },
        {
          id: "d6-2",
          time: "10:15",
          type: "Shop",
          priority: "Nice to have",
          stop: "Aritsugu knives (Nishiki Market)",
          whatToDo: "Hand-forged Japanese knives; ask staff to engrave. Knives must go in checked baggage.",
          gettingThere: "From Ippodo: walk south down Teramachi arcade ~15 min to Nishiki Market.",
          cost: "Budget ~¥4,000 for a small knife (estimate)",
          costYen: 4000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Aritsugu Nishiki Market Kyoto"
        },
        {
          id: "d6-3",
          time: "10:45",
          type: "Shop",
          priority: "Nice to have",
          stop: "Nishiki Market",
          whatToDo: "Pickles, tea, ceramics; many food stalls use fish, so check before buying.",
          gettingThere: "Same street as Aritsugu.",
          cost: "Budget ~¥1,000",
          costYen: 1000,
          veganNote: "Vegan caution — check for fish/dashi.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Nishiki Market Kyoto"
        },
        {
          id: "d6-4",
          time: "12:00",
          type: "Food",
          priority: "Essential",
          stop: "Mumokuteki Cafe",
          whatToDo: "Lunch. Backup: Veg Out by the Kamo River (closed Mondays).",
          gettingThere: "From Nishiki: walk 5–10 min to the cafe, then back to the hotel for the bag.",
          cost: "",
          veganNote: "Vegan options.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Mumokuteki Cafe Kyoto"
        },
        {
          id: "d6-5",
          time: "13:00",
          type: "Shop",
          priority: "Nice to have",
          stop: "Uniqlo Kyoto global flagship (mina Kyoto)",
          whatToDo: "Four-floor flagship (opened Nov 2026) at Kawaramachi & Sanjo, open 11:00–21:00, with Kyoto-only designs. Weekly limited prices from Fri 19 Mar run until today (Thu 25 Mar).",
          gettingThere: "From the cafe: walk ~15 min north to Kawaramachi-Sanjo, or short bus ride.",
          cost: "Tax-free from ¥5,500 per store per day",
          veganNote: "Strict vegan: avoid wool, cashmere, silk, down and leather; check the fabric label.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "mina Kyoto Uniqlo Kawaramachi"
        },
        {
          id: "d6-6",
          time: "14:00",
          type: "Stay",
          priority: "Essential",
          stop: "Hotel: collect the small bag and check out",
          whatToDo: "Leave by ~14:15; Kyoto Station is a 15-minute ride.",
          gettingThere: "From Uniqlo: walk ~10–15 min back to the hotel.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shijo Kawaramachi Kyoto"
        },
        {
          id: "d6-7",
          time: "15:00",
          type: "Transport",
          priority: "Essential",
          stop: "Nozomi Shinkansen, Kyoto → Tokyo",
          whatToDo: "Reserved seats; arrive Tokyo ~17:15.",
          gettingThere: "From hotel: Karasuma Subway Shijo → Kyoto Station (5 min, ¥220); at the station by ~14:30.",
          cost: "About ¥14,200",
          costYen: 14200,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kyoto Station Shinkansen"
        },
        {
          id: "d6-8",
          time: "17:30",
          type: "Food",
          priority: "Essential",
          stop: "T's Tantan (Tokyo Station, Keiyo Street)",
          whatToDo: "Early dinner. Tokyo's best-known fully vegan ramen.",
          gettingThere: "From Tokyo Station Shinkansen gates: follow signs to Keiyo Street (check Google Maps).",
          cost: "",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "T's Tantan Tokyo Station Keiyo Street"
        },
        {
          id: "d6-9",
          time: "18:30",
          type: "Stay",
          priority: "Essential",
          stop: "APA Hotel Ueno Ekimae, Tokyo",
          whatToDo: "Check in; bags arrive by Takkyubin on Thu 25 or Fri 26.",
          gettingThere: "From Tokyo: JR Yamanote or Keihin-Tohoku Line to Ueno (~8 min, ¥170), then walk to 2-18-7 Higashiueno.",
          cost: "",
          veganNote: "",

          goshuin: "",
          mapQuery: "APA Hotel Ueno Ekimae Tokyo"
        },
        {
          id: "d6-10",
          time: "19:00",
          type: "Shop",
          priority: "Skip first",
          stop: "Optional: Ameyoko",
          whatToDo: "Optional. Cheap dried fruit, nuts, snacks and souvenirs under the tracks. After a 17:15 arrival you will reach it about 19:00, when many shops are closing (19:00 to 20:00), so treat it as a quick look; Day 8 after Ueno Park (15:30) is easier, when all stalls are open.",
          gettingThere: "From the hotel: walk 5 min; Ameyoko runs between Ueno and Okachimachi stations.",
          cost: "Budget ~¥1,500",
          costYen: 1500,
          veganNote: "Check labels.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Ameyoko Shopping Street Ueno Tokyo"
        },
        {
          id: "d6-11",
          time: "19:30",
          type: "Shop",
          priority: "Nice to have",
          stop: "Uniqlo and GU Okachimachi",
          whatToDo: "Both stores are by Okachimachi Station, English-speaking staff at Uniqlo; GU open 10:00–21:00. GU's Tuesday markdowns (23 Mar) are live and Uniqlo's Fri 19 Mar limited prices end today.",
          gettingThere: "From Ameyoko: walk to the Okachimachi end (~5–10 min); near JR Okachimachi Station.",
          cost: "Tax-free from ¥5,500 per store per day",
          veganNote: "Strict vegan: avoid wool, cashmere, silk, down and leather; check fabric labels.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Uniqlo Okachimachi Tokyo"
        },
        {
          id: "d6-12",
          time: "20:45",
          type: "Sight",
          priority: "Skip first",
          stop: "Ueno Park at night",
          whatToDo: "Yozakura (night blossom). Free.",
          gettingThere: "From Okachimachi: walk ~10 min to Ueno Park.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Ueno Park Tokyo"
        }
      ]
    },
    {
      day: 7,
      date: "2027-03-26",
      dateLabel: "Fri 26 Mar",
      city: "Mt. Fuji",
      shortCity: "FUJI",
      title: "Tokyo: Mt. Fuji Day Trip",
      summary: "Weekday, so fewer crowds. Check forecast the evening before (Thu 25 Mar): if cloudy, swap with Day 8 (and move Fucha Bon reservation to Fri 26). No blossom at Kawaguchiko in late March (peaks in April).",
      route: "Ueno → Shinjuku → Highway bus to Kawaguchiko → Red Line sightseeing bus → Oishi Park → Lunch by the lake → Fujikyu train to Shimoyoshida → Chureito Pagoda → Return bus → Ain Soph.Ripple",
      stops: [
        {
          id: "d7-1",
          time: "06:30",
          type: "Transport",
          priority: "Essential",
          stop: "Ueno to Shinjuku (JR Yamanote)",
          whatToDo: "About 25 min. Pick up water and snacks at a konbini.",
          gettingThere: "From Ueno hotel: JR Yamanote Line to Shinjuku (~25 min).",
          cost: "About ¥200",
          costYen: 200,
          veganNote: "",
          goshuin: "",
          mapQuery: "Busta Shinjuku Express Bus Terminal"
        },
        {
          id: "d7-2",
          time: "07:15",
          type: "Transport",
          priority: "Essential",
          stop: "Highway bus, Shinjuku to Kawaguchiko",
          whatToDo: "About 1 hr 45 min, reserved seats; ¥2,000 online. First bus 06:45.",
          gettingThere: "Busta Shinjuku is by the station's south side; bus to Kawaguchiko Station takes ~1 hr 45.",
          cost: "¥2,000 each way (online)",
          costYen: 2000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kawaguchiko Station Yamanashi"
        },
        {
          id: "d7-3",
          time: "09:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Kawaguchiko Station & Red Line sightseeing bus",
          whatToDo: "Buy the one-day sightseeing bus pass (¥1,500) and ride to Oishi Park.",
          gettingThere: "Buy pass at the Kawaguchiko Station bus counter; Red Line leaves outside.",
          cost: "¥1,500",
          costYen: 1500,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kawaguchiko Sightseeing Bus"
        },
        {
          id: "d7-4",
          time: "09:30",
          type: "Sight",
          priority: "Must-see",
          stop: "Oishi Park and lake north shore",
          whatToDo: "The classic Fuji-over-the-lake view; mornings are clearest. Free.",
          gettingThere: "Red Line from the station to Oishi Park (~25 min).",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Oishi Park Lake Kawaguchiko"
        },
        {
          id: "d7-5",
          time: "12:00",
          type: "Food",
          priority: "Essential",
          stop: "Lunch by the lake (Hoto Laboratory or konbini)",
          whatToDo: "Vegetable hoto is described as vegan-friendly but not confirmed fully vegan: ask for no dashi, no meat. Konbini backup.",
          gettingThere: "From Oishi Park: Red Line back toward the station area for lunch.",
          cost: "",
          veganNote: "Confirm before ordering (no dashi, no meat). Carry konbini backup.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Hoto Laboratory Kawaguchiko"
        },
        {
          id: "d7-6",
          time: "13:30",
          type: "Transport",
          priority: "Essential",
          stop: "Fujikyu local train to Shimoyoshida",
          whatToDo: "About 15–20 min from Kawaguchiko.",
          gettingThere: "Red Line to Kawaguchiko Station, then Fujikyu Line to Shimoyoshida (~15–20 min, ~¥390).",
          cost: "About ¥500",
          costYen: 500,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shimoyoshida Station Fujiyoshida"
        },
        {
          id: "d7-7",
          time: "14:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Chureito Pagoda (Arakurayama Sengen Park)",
          whatToDo: "398 steps up for the Fuji-and-pagoda view. Free, open 24 h; ~25 min walk from the station.",
          gettingThere: "From Shimoyoshida Station walk 10–15 min to Arakurayama Sengen Park, then 398 steps up.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Chureito Pagoda Arakurayama Sengen Park"
        },
        {
          id: "d7-8",
          time: "16:30",
          type: "Transport",
          priority: "Essential",
          stop: "Return bus, Kawaguchiko to Shinjuku",
          whatToDo: "Last bus back leaves 20:15. Fuji Excursion train (¥4,010) is faster but dearer.",
          gettingThere: "Walk back, Fujikyu train to Kawaguchiko (15–20 min), then bus. Reserve return in advance.",
          cost: "¥2,000 online (check timetable)",
          costYen: 2000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kawaguchiko Station"
        },
        {
          id: "d7-9",
          time: "18:45",
          type: "Food",
          priority: "Essential",
          stop: "Ain Soph.Ripple (Shinjuku)",
          whatToDo: "Dinner. Fully vegan burgers, burritos, falafel; konbini backup if closed.",
          gettingThere: "From Busta Shinjuku: walk ~10 min; check the map pin.",
          cost: "",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Ain Soph Ripple Shinjuku Tokyo"
        }
      ]
    },
    {
      day: 8,
      date: "2027-03-27",
      dateLabel: "Sat 27 Mar",
      city: "Tokyo",
      shortCity: "TYO",
      title: "Tokyo: Asakusa, Sumida, Kappabashi & Ueno",
      summary: "Fuji backup day if Friday is cloudy (Saturday buses are busier); Fucha Bon is booked today, so move it to Fri 26 if you swap.",
      route: "Senso-ji & Nakamise → Sumida Park → Asakusa snacks → Fucha Bon → Kappabashi Kitchen Town → Ueno Park & Shinobazu Pond → Hotel rest → Nataraj Ginza",
      stops: [
        {
          id: "d8-1",
          time: "07:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Senso-ji and Nakamise",
          whatToDo: "Grounds open at all hours; go at ~07:00 before crowds. Free. Nakamise stalls open later, so this is for quiet and photos.",
          gettingThere: "From the hotel: Ginza Line Ueno → Asakusa (~5 min, ¥180); leave ~06:30. Walk 5 min to Kaminarimon.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Stamp desk opens ~08:00–09:00, collect on way out or skip.",
          mapQuery: "Senso-ji Temple Asakusa Tokyo"
        },
        {
          id: "d8-2",
          time: "09:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Sumida Park",
          whatToDo: "Cherry trees along the river with Skytree behind.",
          gettingThere: "From Senso-ji: walk east across Azuma Bridge, ~10–15 min.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Sumida Park Asakusa Tokyo"
        },
        {
          id: "d8-snack",
          time: "09:30",
          type: "Food",
          priority: "Nice to have",
          stop: "Asakusa street food & snacks (~09:30–10:30)",
          whatToDo: "Best food day — go after Senso-ji. Must-try: Hatoya's Vegan Fruit Sandwiches (2-3-3 Asakusa, strawberry ~¥800, V), Funawa imo yokan (V), warabi mochi with kinako (V; skip custard daifuku). Likely vegan (ask/check): mitarashi dango, Kibidango Azuma (¥400/5), Tokiwado kaminari okoshi, amazake, daigaku imo, senbei (skip prawn). Dairy: Kagetsudo melon pan (ask about egg). See Food → Snacks for full list.",
          gettingThere: "Walk from Sumida Park back into Asakusa / Nakamise side streets (2-3-3 Asakusa for Hatoya).",
          cost: "¥400–¥1,500",
          costYen: 800,
          veganNote: "Mixed tags (V / V? / Dairy) — check Food → Snacks tab before buying.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Hatoya Asakusa Tokyo"
        },
        {
          id: "d8-3",
          time: "11:30",
          type: "Food",
          priority: "Essential",
          stop: "Fucha Bon (Ryusenji)",
          whatToDo: "Zen vegan fucha ryori lunch in a private tatami room. Reserve in advance.",
          gettingThere: "~2.5 km northwest of Asakusa; taxi ~10–15 min (~¥1,500) or city bus. Check Google Maps.",
          cost: "About ¥5,000",
          costYen: 5000,
          veganNote: "Vegan temple cuisine — confirm strictly vegan in writing.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Fucha Bon Ryusenji Tokyo"
        },
        {

          id: "d8-4",
          time: "13:30",
          type: "Shop",
          priority: "Nice to have",
          stop: "Kappabashi Kitchen Town",
          whatToDo: "Knives and kitchenware (checked baggage only for knives). Many shops close by ~17:00; check hours.",
          gettingThere: "From Ryusenji: walk ~15–20 min toward Asakusa; Kappabashi Dougu Street is on the way.",
          cost: "Budget ~¥2,000",
          costYen: 2000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kappabashi Kitchen Town Tokyo"
        },
        {
          id: "d8-5",
          time: "15:30",
          type: "Sight",
          priority: "Nice to have",
          stop: "Ueno Park and Shinobazu Pond",
          whatToDo: "Cherry trees and the pond. Free.",
          gettingThere: "From Kappabashi: Ginza Line Tawaramachi → Ueno (3 min, ¥180).",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes, at Benten-do on the pond.",
          mapQuery: "Shinobazu Pond Ueno Park Tokyo"
        },
        {
          id: "d8-6",
          time: "16:30",
          type: "Stay",
          priority: "Essential",
          stop: "Rest break at the hotel (~1 hour)",
          whatToDo: "The hotel is a few minutes from the park.",
          gettingThere: "From Ueno Park: walk ~10 min.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Ueno Tokyo"
        },
        {
          id: "d8-7",
          time: "18:30",
          type: "Food",
          priority: "Essential",
          stop: "Nataraj Ginza",
          whatToDo: "Dinner. Vegetarian with vegan options and clear ingredient signs. Walk past the Marunouchi lights afterwards.",
          gettingThere: "From the hotel: Ginza Line Ueno → Ginza (~15 min, ¥210); check the map pin.",
          cost: "",
          veganNote: "Vegan options — clear ingredient signs.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Nataraj Ginza Tokyo"
        }
      ]
    },
    {
      day: 9,
      date: "2027-03-28",
      dateLabel: "Sun 28 Mar",
      city: "Tokyo",
      shortCity: "TYO",
      title: "Tokyo: Meiji Jingu, Shinjuku Gyoen, Meguro & teamLab",
      summary: "Sunday: the teamLab slot is the fixed point. Meguro River is kept; Shibuya shopping and the crossing are optional so the day is not overloaded.",
      route: "Meiji Jingu → Shinjuku Gyoen → Nataraj Shibuya → Optional: Loft & Muji → Rest break → Meguro River → teamLab Borderless → Optional: Shibuya Crossing → Nagi Shokudo → Optional: Shibuya Sky",
      stops: [
        {
          id: "d9-1",
          time: "07:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Meiji Jingu",
          whatToDo: "Quiet forest shrine in the morning. Free.",
          gettingThere: "From Ueno hotel: JR Yamanote Line to Harajuku (~30 min, ¥200); leave ~06:20. Walk 3 min to the main gate.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Stamp desk opens ~08:00–09:00, collect on way out or skip.",
          mapQuery: "Meiji Jingu Shrine Tokyo"
        },
        {
          id: "d9-2",
          time: "09:00",
          type: "Sight",
          priority: "Must-see",
          stop: "Shinjuku Gyoen",
          whatToDo: "Opens 09:00; over 1,000 cherry trees. Check if advance online reservation is required in blossom season.",
          gettingThere: "From Meiji Jingu: JR Harajuku → Shinjuku (4 min) then 10 min on foot to Shinjuku Gate, or walk ~25 min to Sendagaya Gate.",
          cost: "¥500",
          costYen: 500,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shinjuku Gyoen National Garden Tokyo"
        },
        {
          id: "d9-3",
          time: "11:30",
          type: "Food",
          priority: "Essential",
          stop: "Nataraj (Shibuya)",
          whatToDo: "Vegan Indian lunch buffet from ¥980 (check). Backup: konbini.",
          gettingThere: "From Shinjuku Gyoen: JR Yamanote Shinjuku → Shibuya (7 min, ¥170); walk to restaurant.",
          cost: "From ¥980",
          costYen: 980,
          veganNote: "Vegan options.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Nataraj Shibuya Tokyo"
        },
        {
          id: "d9-4",
          time: "13:00",
          type: "Shop",
          priority: "Skip first",
          stop: "Optional: Loft and Muji (Shibuya)",
          whatToDo: "Optional. Stationery, skincare and gifts; Loft has a large Muji attached. Skip to keep the afternoon calm.",
          gettingThere: "From lunch: walk 5–10 min.",
          cost: "Budget ~¥2,000",
          costYen: 2000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shibuya Loft Tokyo"
        },
        {
          id: "d9-5",
          time: "14:00",
          type: "Stay",
          priority: "Essential",
          stop: "Rest break (~30–45 min)",
          whatToDo: "Cafe near Shibuya; sit down before the canal walk.",
          gettingThere: "From Loft: a cafe within ~5 min on foot.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shibuya Station Tokyo"
        },
        {
          id: "d9-6",
          time: "14:45",
          type: "Sight",
          priority: "Must-see",
          stop: "Meguro River, Nakameguro",
          whatToDo: "Cherry-lined canal; Tokyo blossoms are usually near their best in late March. Sunday afternoon will be crowded; allow 1–1.5 hours.",
          gettingThere: "From Loft: Tokyu Toyoko Line Shibuya → Nakameguro (2 stops, ~5 min, ~¥150); walk down to the canal.",
          cost: "Free",
          veganNote: "Festival food stalls: check for fish and egg.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Meguro River Nakameguro Tokyo"
        },
        {
          id: "d9-7",
          time: "16:30",
          type: "Transport",
          priority: "Essential",
          stop: "Nakameguro to Azabudai Hills (Kamiyacho)",
          whatToDo: "Hibiya line direct (~15 min).",
          gettingThere: "From Nakameguro: Hibiya Line direct to Kamiyacho (~15 min, ¥180); leave by 16:30.",
          cost: "¥180",
          costYen: 180,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kamiyacho Station Tokyo"
        },
        {
          id: "d9-8",
          time: "17:30",
          type: "Sight",
          priority: "Must-see",
          stop: "teamLab Borderless, Azabudai Hills",
          whatToDo: "Timed ticket, 1.5–2 hours.",
          gettingThere: "From Kamiyacho Station follow signs to Azabudai Hills (~5 min).",
          cost: "From ¥3,400",
          costYen: 3400,
          veganNote: "Eat before or after; none inside.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "teamLab Borderless Azabudai Hills Tokyo"
        },
        {
          id: "d9-9",
          time: "20:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Shibuya Crossing",
          whatToDo: "Optional. Look from Starbucks or Hachiko exit after dinner. Free.",
          gettingThere: "From Azabudai Hills: Hibiya Line to Ebisu, then JR to Shibuya (~25 min).",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Shibuya Crossing Tokyo"
        },
        {
          id: "d9-10",
          time: "20:15",
          type: "Food",
          priority: "Essential",
          stop: "Nagi Shokudo (Shibuya)",
          whatToDo: "Dinner, fully vegan set meals. Check closing time first; backup Nataraj.",
          gettingThere: "From the crossing: walk ~10 min; check the map pin.",
          cost: "",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "Nagi Shokudo Shibuya Tokyo"
        },
        {
          id: "d9-11",
          time: "21:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Shibuya Sky (rooftop night view)",
          whatToDo: "Book a timed ticket online (about ¥3,400 for entry after 15:00; ¥3,700 at the counter). Open to 22:30, last entry about 21:20 (from a ticket guide; check). The open-air deck closes in rain or strong wind. The crossing is visible from the top. Dinner at Nagi Shokudo comes first (20:15); take a timed slot at about 21:00, before the last entry. Skip if you are tired after teamLab.",
          gettingThere: "From Nagi Shokudo: walk about 10 min to Shibuya Scramble Square, next to Shibuya Station; take the lift to the 14th floor.",
          cost: "About ¥3,400 each",
          costYen: 3400,
          veganNote: "",
          goshuin: "",
          mapQuery: "Shibuya Sky Shibuya Scramble Square Tokyo"
        }
      ]
    },
    {
      day: 10,
      date: "2027-03-29",
      dateLabel: "Mon 29 Mar",
      city: "Tokyo",
      shortCity: "TYO",
      title: "Tokyo: Extra day — Kamakura if dry, Tokyo blossoms if not",
      summary: "Check the forecast on Sun 28 Mar evening. If dry, follow Plan B (Kamakura: temples, a vegan temple lunch, the Great Buddha). If rainy or cloudy, follow Plan A (Tokyo blossoms, an easy pace). Do one plan only. Be back at the hotel by about 18:00 to pack for the early flight; Mon 29 Mar is a Monday, so the Imperial Palace East Gardens and Tokyo National Museum are closed.",
      route: "Decide: dry = Plan B (Kamakura) or rainy = Plan A (Tokyo) → Plan B: Kita-Kamakura → Engakuji → Hachinoki → Tsurugaoka Hachimangu → Great Buddha → Return to Ueno | Plan A: Chidorigafuchi → Kitanomaru Park → T's Tantan → choose Hamarikyu Gardens OR Rikugien Garden → Return to Ueno → Back at hotel; pack and set alarms",
      stops: [
        {
          id: "d10-1",
          time: "08:00",
          type: "Sight",
          priority: "Nice to have",
          stop: "Decide: dry = Plan B (Kamakura), rainy = Plan A (Tokyo)",
          whatToDo: "Check the forecast the night before. Plan B needs a lunch reservation at Hachinoki, so reserve it conditionally ahead of time and cancel if the weather turns.",
          gettingThere: "From the hotel: decide the plan this morning.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Ueno Station Tokyo"
        },
        {
          id: "d10-2",
          time: "08:15",
          type: "Transport",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), Ueno → Kita-Kamakura",
          whatToDo: "JR to Tokyo Station, then the JR Yokosuka line direct to Kita-Kamakura, about 55–60 min in all, about ¥900 each (Tokyo to Kamakura is ¥918; check Google Maps). Sit on the left for the views.",

          gettingThere: "From the hotel: Ueno to Tokyo Station by JR, then the Yokosuka line to Kita-Kamakura.",
          cost: "About ¥900 each",
          costYen: 900,
          veganNote: "",
          goshuin: "",
          mapQuery: "Kita-Kamakura Station"
        },
        {
          id: "d10-3",
          time: "09:30",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), Engakuji (Kita-Kamakura)",
          whatToDo: "Zen temple right at the station, quiet before the day trippers. Allow about 45–60 min. Entry about ¥500 (check). Goshuin stamp available at the temple office.",
          gettingThere: "From the station: Engakuji is a 1-min walk.",
          cost: "About ¥500 each",
          costYen: 500,
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Engaku-ji Temple Kita-Kamakura"
        },
        {
          id: "d10-4",
          time: "11:30",
          type: "Food",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), shojin lunch at Hachinoki (Kita-Kamakura)",
          whatToDo: "Temple-style plant-based set lunch. Reserve ahead and confirm no dashi, egg or dairy when you book. If it is full, have onigiri and fruit and eat in Kamakura.",
          gettingThere: "From Engakuji: Hachinoki is a short walk; check the map and the booking time.",
          cost: "About ¥3,000–5,000 each (check)",
          veganNote: "Shojin is plant-based but confirm dashi and egg.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Hachinoki Kita-Kamakura"
        },
        {
          id: "d10-5",
          time: "13:15",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), Tsurugaoka Hachimangu",
          whatToDo: "JR one stop to Kamakura, then walk up the Wakamiya-oji approach (blossom tunnel if the trees are in bloom). Free; allow about 1 hour.",
          gettingThere: "From Hachinoki: JR one stop to Kamakura, then walk about 10 min to the shrine approach.",
          cost: "Free",
          veganNote: "",
          goshuin: "Yes. Shrine office.",
          mapQuery: "Tsurugaoka Hachimangu Kamakura"
        },
        {
          id: "d10-6",
          time: "14:45",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), Great Buddha (Kotoku-in)",
          whatToDo: "Enoden from Kamakura to Hase (about 5 min), then walk about 10 min. Entry about ¥300. Hasedera next door is optional; check its closing time (about 17:00).",
          gettingThere: "From the shrine: walk back to Kamakura Station, Enoden to Hase, then walk about 10 min.",
          cost: "About ¥300 each",
          costYen: 300,
          veganNote: "",
          goshuin: "Yes. Temple office.",
          mapQuery: "Kotoku-in Great Buddha of Kamakura"
        },
        {
          id: "d10-7",
          time: "16:00",
          type: "Transport",
          priority: "Skip first",
          stop: "Optional: Plan B (dry), return to Ueno",
          whatToDo: "Enoden to Kamakura, JR to Tokyo, then Ueno. About 1 h 15 door to door, so you reach the hotel about 17:30 to 18:00.",
          gettingThere: "From the Great Buddha: walk or Enoden back to Kamakura Station, then JR to Tokyo and Ueno.",
          cost: "About ¥1,000 each",
          costYen: 1000,
          veganNote: "",
          goshuin: "",
          mapQuery: "Ueno Station Tokyo"
        },
        {
          id: "d10-8",
          time: "09:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan A (rain or cloud), Chidorigafuchi moat",
          whatToDo: "Cherry-lined moat at the Imperial Palace; rowing boats open about 09:00. Reach Kudanshita or Takebashi by train in about 25–30 min (check Google Maps). Go early for fewer crowds. Free to walk.",
          gettingThere: "From Ueno: reach Kudanshita or Takebashi in about 25–30 min (check Google Maps).",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Chidorigafuchi Moat Tokyo"
        },
        {
          id: "d10-9",
          time: "10:30",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan A (rain or cloud), Kitanomaru Park",
          whatToDo: "Next to Chidorigafuchi, with more cherry trees and open lawns. Used instead of the Imperial Palace East Gardens, which are closed on Mondays.",
          gettingThere: "From Chidorigafuchi: Kitanomaru Park is about a 5-min walk.",
          cost: "Free",
          veganNote: "",
          goshuin: "",
          mapQuery: "Kitanomaru Park Tokyo"
        },
        {
          id: "d10-10",
          time: "12:30",
          type: "Food",
          priority: "Skip first",
          stop: "Optional: Plan A (rain or cloud), vegan lunch at T's Tantan (Tokyo Station)",
          whatToDo: "Fully vegan ramen inside Tokyo Station. About 20–25 min from Kudanshita by subway or on foot via Otemachi (check Google Maps). Indoor, so a good rain fallback.",
          gettingThere: "From Kitanomaru Park: walk to Takebashi or Kudanshita, then Tokyo Station (about 25 min).",
          cost: "About ¥1,200–1,500 each",
          veganNote: "Fully vegan.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "T's Tantan Tokyo Station Keiyo Street"
        },
        {
          id: "d10-11",
          time: "14:00",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Plan A (rain or cloud), Hamarikyu Gardens",
          whatToDo: "Tidewater garden with cherry trees and a teahouse. Entry about ¥300 (check). Allow about 1–1.5 hours. Choose this OR Rikugien Garden below, not both, to keep the day relaxed. If it is raining hard, skip both and use Kitte / Tokyo Station's Ichibangai for gift shopping instead.",
          gettingThere: "From Tokyo Station: Metro or taxi to Hamarikyu (about 10–15 min, check the route).",
          cost: "About ¥300 each",
          costYen: 300,
          veganNote: "",
          goshuin: "",
          mapQuery: "Hamarikyu Gardens Tokyo"
        },
        {
          id: "d10-11a",
          time: "14:00 (alternative to Hamarikyu)",
          type: "Sight",
          priority: "Skip first",
          stop: "Optional: Rikugien Garden (choose instead of Hamarikyu)",
          whatToDo: "Traditional landscape garden known for its large weeping cherry tree. A blossom-focused alternative to Hamarikyu; spring evening illumination / extended hours for 2027 are not confirmed, so plan for normal daytime admission unless updated later.",
          gettingThere: "From Tokyo Station, take JR / Metro toward Komagome (roughly 25–35 min; check the live route). From Rikugien, return to Ueno by JR / Metro.",
          cost: "Garden admission; verify 2027 fee and opening hours",
          veganNote: "",
          goshuin: "",
          mapQuery: "Rikugien Garden Tokyo"
        },
        {
          id: "d10-12",
          time: "16:30",
          type: "Transport",
          priority: "Skip first",
          stop: "Optional: Plan A (rain or cloud), return to the Ueno hotel",
          whatToDo: "Take the Metro or JR back (about 25 min) and rest.",
          gettingThere: "From Hamarikyu: Metro or JR back to Ueno.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Ueno Station Tokyo"
        },
        {
          id: "d10-13",
          time: "18:00",
          type: "Stay",
          priority: "Essential",
          stop: "Back at the hotel; pack and set alarms",
          whatToDo: "Sort the tax-free goods, charge phones, and carry onigiri and fruit for the flight tomorrow. Early night: leave about 05:45 on Tue 30 Mar.",
          gettingThere: "From the station: walk to the hotel.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Keisei Ueno Station Tokyo"
        }
      ]
    },
    {
      day: 11,
      date: "2027-03-30",
      dateLabel: "Tue 30 Mar",
      city: "Departure",
      shortCity: "DEP",
      title: "Tokyo: Departure morning",
      summary: "Thai AirAsia X XJ601 leaves Narita at 09:15: leave the hotel about 05:45 and be at the airport about 07:00. Pack and sort the tax-free goods the night before. The Bangkok layover (2h 35) is airside only.",
      route: "Check out and walk to Keisei Ueno Station → Keisei Skyliner → Narita tax-free customs & check-in → XJ601 → Bangkok DMK layover → XJ230 → Delhi 19:40",
      stops: [
        {
          id: "d11-1",
          time: "05:45",
          type: "Stay",
          priority: "Essential",
          stop: "Check out and walk to Keisei Ueno Station",
          whatToDo: "Tell the hotel about the early check-out and key drop the day before.",
          gettingThere: "From the hotel: walk about 5 min to Keisei Ueno Station; leave about 05:45.",
          cost: "",
          veganNote: "Carry onigiri and fruit for the journey; AirAsia X food is extra and vegan meals are unconfirmed.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Keisei Ueno Station Tokyo"
        },
        {
          id: "d11-2",
          time: "06:00",
          type: "Transport",
          priority: "Essential",
          stop: "Keisei Skyliner, Ueno → Narita Airport",
          whatToDo: "About 53 min. Reserve seats online (open one month ahead). Timetable not verified: confirm a train that reaches Narita about 07:00, and the terminal (a tracker says Terminal 2).",
          gettingThere: "From Keisei Ueno: Skyliner to Narita, about 53 min (¥2,580, reserved seat).",
          cost: "¥2,580",
          costYen: 2580,
          veganNote: "",
          goshuin: "",
          mapQuery: "Narita International Airport"
        },
        {
          id: "d11-3",
          time: "07:00",
          type: "Transport",
          priority: "Essential",
          stop: "Narita Airport: tax-free customs, then check-in",
          whatToDo: "Do the tax-free customs step before check-in, with the goods in hand. Check the AirAsia X desks and whether bags are through-checked to Delhi.",
          gettingThere: "At the airport: do the tax-free customs step first, then check in at the AirAsia X desks. Allow about 40 min.",
          cost: "",
          veganNote: "Narita has a T's Tantan vegan ramen branch.",
          veganWarn: false,
          goshuin: "",
          mapQuery: "T's Tantan Narita Airport"
        },
        {
          id: "d11-4",
          time: "09:15",
          type: "Transport",
          priority: "Essential",
          stop: "Thai AirAsia X XJ601 Narita → Bangkok Don Mueang (14:00)",
          whatToDo: "Book as one Fly-Thru itinerary so bags go through to Delhi (confirm). A flight tracker shows arrival 14:40: confirm.",
          gettingThere: "Flight XJ601 departs 09:15, arrives Bangkok Don Mueang 14:00 (confirm).",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Don Mueang International Airport Bangkok"
        },
        {
          id: "d11-5",
          time: "14:00",
          type: "Transport",
          priority: "Essential",
          stop: "Bangkok Don Mueang layover (2 h 35)",
          whatToDo: "Stay airside and follow the transfer signs; no time to leave. About 1h 55 if XJ601 lands at 14:40.",
          gettingThere: "Stay airside at Don Mueang and follow the transfer signs.",
          cost: "",
          veganNote: "Carry your own food; check airport snacks for milk, egg or shrimp.",
          veganWarn: true,
          goshuin: "",
          mapQuery: "Don Mueang International Airport Bangkok"
        },

        {
          id: "d11-6",
          time: "16:35",
          type: "Transport",
          priority: "Essential",
          stop: "Thai AirAsia X XJ230 Bangkok Don Mueang → Delhi (19:40)",
          whatToDo: "Arrange your ride home from Delhi airport in advance.",
          gettingThere: "XJ230 departs 16:35, arrives Delhi 19:40.",
          cost: "",
          veganNote: "",
          goshuin: "",
          mapQuery: "Indira Gandhi International Airport Delhi"
        }
      ]
    }
  ],

  veganCard: {
    phrases: [
      {
        id: "p1",
        jp: "私は完全菜食（ビーガン）です。",
        romaji: "Watashi wa kanzen saishoku (bīgan) desu.",
        en: "I am strictly vegan.",
        core: true
      },
      {
        id: "p2",
        jp: "肉、魚、貝、えび、かつお節、いりこ、卵、牛乳、バター、チーズ、クリーム、はちみつは食べられません。",
        romaji: "Niku, sakana, kai, ebi, katsuobushi, iriko, tamago, gyūnyū, bataa, chīzu, kurīmu, hachimitsu wa taberaremasen.",
        en: "I cannot eat meat, fish, shellfish, shrimp, bonito flakes, dried sardines, eggs, milk, butter, cheese, cream or honey.",
        core: true
      },
      {
        id: "p3",
        jp: "だし（魚や肉のだし）も使わないでください。",
        romaji: "Dashi (sakana ya niku no dashi) mo tsukawanaide kudasai.",
        en: "Please do not use dashi made from fish or meat.",
        core: true
      },
      {
        id: "p4",
        jp: "スープ、ソース、調味料に動物性のものは入っていますか？",
        romaji: "Sūpu, sōsu, chōmiryō ni dōbutsusei no mono wa haitte imasu ka?",
        en: "Do the soup, sauce and seasonings contain any animal products?"
      },
      {
        id: "p5",
        jp: "野菜だし、または昆布だしだけですか？",
        romaji: "Yasai dashi, mata wa konbu dashi dake desu ka?",
        en: "Is it only vegetable or kelp stock?"
      },
      {
        id: "p6",
        jp: "この料理に卵や乳製品は入っていますか？",
        romaji: "Kono ryōri ni tamago ya nyūseihin wa haitte imasu ka?",
        en: "Does this dish contain egg or dairy?"
      },
      {
        id: "p7",
        jp: "同じ油や鍋で肉や魚を調理しましたか？",
        romaji: "Onaji abura ya nabe de niku ya sakana wo chōri shimashita ka?",
        en: "Was it cooked in the same oil or pot as meat or fish?"
      },
      {
        id: "p8",
        jp: "ビーガンのメニューはありますか？",
        romaji: "Bīgan no menyū wa arimasu ka?",
        en: "Do you have a vegan menu?"
      },
      {
        id: "p9",
        jp: "ありがとうございます。",
        romaji: "Arigatō gozaimasu.",
        en: "Thank you."
      }
    ],
    labelWatchlist: [
      { jp: "だし／出汁", romaji: "dashi", meaning: "Stock; usually fish (bonito) in everyday Japanese cooking" },
      { jp: "かつお／鰹節", romaji: "katsuo / katsuobushi", meaning: "Bonito, bonito flakes — found in many sauces, miso soup & toppings" },
      { jp: "いりこ／煮干し", romaji: "iriko / niboshi", meaning: "Dried sardines used for stock" },
      { jp: "魚介", romaji: "gyokai", meaning: "Seafood" },
      { jp: "エキス", romaji: "ekisu", meaning: "Extract (meat or fish extract in sauces and snacks)" },
      { jp: "卵／玉子", romaji: "tamago", meaning: "Egg" },
      { jp: "乳製品／ミルク", romaji: "nyūseihin / mirūku", meaning: "Dairy / milk" },
      { jp: "はちみつ／蜂蜜", romaji: "hachimitsu", meaning: "Honey" },
      { jp: "ゼラチン", romaji: "zerachin", meaning: "Gelatin (sweets, desserts)" },
      { jp: "動物性", romaji: "dōbutsusei", meaning: "Animal-derived" },
      { jp: "みりん・酒", romaji: "mirin, sake", meaning: "Usually vegan, occasionally made with fish-derived fining; ask if strict" }
    ]
  },

  veganRestaurants: [
    { id: "vr1", city: "Osaka", place: "Paprika Shokudo Vegan", status: "Fully vegan", category: "Organic / Cafe", priceRange: "¥¥", usedOn: "Day 1 lunch", notes: "100% plant-based and organic; allium-free options.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Paprika Shokudo Vegan Osaka" },
    { id: "vr2", city: "Osaka", place: "Vegan Ramen by Playpen Friends", status: "Fully vegan", category: "Ramen", priceRange: "¥", usedOn: "Day 1 dinner", notes: "Near Dotonbori.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Vegan Ramen by Playpen Friends Osaka" },
    { id: "vr3", city: "Osaka", place: "Green Earth", status: "Vegan options", category: "Bowls / Cafe", priceRange: "¥", usedOn: "Backup, Day 1", notes: "Tempeh bowls; confirm each dish.", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Green Earth Osaka" },
    { id: "vr4", city: "Osaka", place: "MERCY Vegan Factory", status: "Fully vegan", category: "Cafe / Bakery", priceRange: "¥¥", usedOn: "Day 2 lunch", notes: "7 min from Tanimachi 9-chome.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "MERCY Vegan Factory Osaka" },
    { id: "vr5", city: "Osaka", place: "OKO okonomiyaki", status: "Vegan options", category: "Okonomiyaki", priceRange: "¥¥", usedOn: "Day 2 dinner", notes: "Also cooks meat: say no egg, no dashi, no bonito. Backup: Playpen Friends or Green Earth.", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "OKO okonomiyaki Osaka" },
    { id: "vr6", city: "Kyoto", place: "Mumokuteki Cafe", status: "Vegan options", category: "Japanese Set", priceRange: "¥¥", usedOn: "Day 3 & Day 6 lunch", notes: "Vegan gozen sets; closed Wednesdays; cards OK. Backup: Veg Out (closed Mondays; confirm status).", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Mumokuteki Cafe Kyoto" },
    { id: "vr7", city: "Kyoto", place: "Gion Soy Milk Ramen Uno Yokiko", status: "Fully vegan", category: "Ramen", priceRange: "¥", usedOn: "Day 3 dinner", notes: "11:00–20:30 daily, cards OK.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Gion Soy Milk Ramen Uno Yokiko Kyoto" },
    { id: "vr8", city: "Kyoto", place: "Tokkyu Ramen", status: "Fully vegan", category: "Ramen", priceRange: "¥", usedOn: "Day 4 lunch", notes: "Sesame-miso ramen. Cash only, closed Wednesdays. Backup: Cafebar Mokumoku (confirm).", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Tokkyu Ramen Kyoto" },
    { id: "vr9", city: "Kyoto", place: "Gyoza ChaoChao (Shijo-Kawaramachi)", status: "Vegan options", category: "Gyoza / Izakaya", priceRange: "¥", usedOn: "Day 4 dinner", notes: "Marked vegan yuba & vegetable gyoza; kitchen also serves meat. Queue builds after 18:00.", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Gyoza ChaoChao Shijo Kawaramachi Kyoto" },
    { id: "vr10", city: "Kyoto", place: "Shigetsu (Tenryu-ji)", status: "Fully vegan", category: "Shojin Ryori", priceRange: "¥¥¥", usedOn: "Day 5 lunch", notes: "Shojin ryori Buddhist temple cuisine. Closed Thursdays; reserve online weeks ahead; confirm no dashi.", checks: { meat: true, fish: true, dashi: false, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Shigetsu Tenryu-ji Kyoto" },
    { id: "vr11", city: "Kyoto", place: "Vegan Ramen Uzu", status: "Fully vegan", category: "Ramen", priceRange: "¥¥", usedOn: "Day 5 dinner", notes: "Open Tue–Fri only; book on TableCheck & check calendar.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Vegan Ramen Uzu Kyoto" },
    { id: "vr12", city: "Tokyo", place: "T's Tantan (Tokyo Station & Narita)", status: "Fully vegan", category: "Ramen", priceRange: "¥", usedOn: "Day 6 dinner & Day 10", notes: "Keiyo Street inside Tokyo Station (also at Narita); Google 4.6/5 (3,103 reviews). ~4.0 km / 48 min walk from APA Ueno — use JR from Tokyo Station. Backup: Ain Soph.Ripple or Nagi Shokudo.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "T's Tantan Tokyo Station" },
    { id: "vr13", city: "Tokyo", place: "Ain Soph.Ripple (Shinjuku)", status: "Fully vegan", category: "Burgers / Cafe", priceRange: "¥¥", usedOn: "Day 7 dinner", notes: "Burgers, burritos, falafel. Backup: Nataraj.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Ain Soph Ripple Shinjuku Tokyo" },
    { id: "vr14", city: "Tokyo", place: "Fucha Bon (Ryusenji)", status: "Fully vegan", category: "Shojin Ryori", priceRange: "¥¥¥", usedOn: "Day 8 lunch", notes: "Zen fucha ryori temple cuisine in private tatami room. Reserve & confirm Saturday opening.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Fucha Bon Ryusenji Tokyo" },
    { id: "vr15", city: "Tokyo", place: "Nataraj (Ginza & Shibuya)", status: "Vegan options", category: "Indian", priceRange: "¥¥", usedOn: "Day 8 dinner & Day 9 lunch", notes: "Vegetarian Indian restaurant with vegan options, lunch buffet (~¥980) & clear ingredient signs.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: false }, lastVerified: "2026-12", mapQuery: "Nataraj Ginza Tokyo" },
    { id: "vr16", city: "Tokyo", place: "Nagi Shokudo (Shibuya)", status: "Fully vegan", category: "Japanese Set", priceRange: "¥¥", usedOn: "Day 9 dinner", notes: "Fully vegan set meals. Check closing time. Backup: Nataraj.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Nagi Shokudo Shibuya Tokyo" },
    { id: "vr17", city: "Tokyo", place: "VEGAN GYOZA (Negishi)", status: "Fully vegan", category: "Gyoza", priceRange: "¥", usedOn: "Optional near-Ueno meal", notes: "Specialist vegan gyoza shop; Google 4.8/5 (1,587 reviews). About 2.0 km / 23 min walk from APA Ueno. Confirm current menu/alliums if relevant.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "VEGAN GYOZA Negishi Tokyo" },
    { id: "vr18", city: "Tokyo", place: "Wagashi Kaede (Asakusa)", status: "Vegan options", category: "Sweets / Wagashi", priceRange: "¥", usedOn: "Day 8 snack, if time", notes: "Freshly grilled mitarashi dango; ingredient list reported at display. Ask about fish dashi, honey, and sauce ingredients. Google 4.1/5 (13); Tabelog 3.41/5 (139).", checks: { meat: true, fish: false, dashi: false, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Wagashi Kaede Asakusa Tokyo" },
    { id: "vr19", city: "Tokyo", place: "Kyushu Jangara (Ginza)", status: "Vegan options", category: "Ramen", priceRange: "¥¥", usedOn: "Alternative to Nataraj, Day 8", notes: "Vegan shoyu ramen in a non-vegan ramen shop; HappyCow 112 reviews, Google 4.3/5 (50). Confirm broth and toppings.", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Kyushu Jangara Ginza Tokyo" },
    { id: "vr20", city: "Tokyo", place: "Vegan Izakaya Masaka (Shibuya PARCO)", status: "Fully vegan", category: "Izakaya", priceRange: "¥¥", usedOn: "Alternative dinner, Day 9", notes: "Vegan karaage, gyoza, and izakaya small plates; Google 4.8/5 (9 — small sample). Combine with Shibuya sightseeing.", checks: { meat: true, fish: true, dashi: true, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Vegan Izakaya Masaka Shibuya PARCO Tokyo" },
    { id: "vr21", city: "Tokyo", place: "Brown Rice Tokyo (Omotesando)", status: "Fully vegan", category: "Japanese Set", priceRange: "¥¥", usedOn: "Optional Japanese set-meal lunch", notes: "Seasonal Japanese vegetable meals & seiro-mushi; Google 4.2/5 (103). Daytime hours; confirm soup/miso stock and current opening.", checks: { meat: true, fish: true, dashi: false, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Brown Rice Tokyo Omotesando" },
    { id: "vr22", city: "Tokyo", place: "Ippudo Plant Based Studio (Shinjuku)", status: "Vegan options", category: "Ramen", priceRange: "¥¥", usedOn: "Alternative lunch, Day 9", notes: "Lumine Est Shinjuku: two vegan ramen styles and vegan gyoza reported; 163 HappyCow reviews. Branch also serves non-vegan food; other Ippudo branches may differ.", checks: { meat: false, fish: false, dashi: false, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Ippudo Plant Based Studio Shinjuku Lumine Est Tokyo" },
    { id: "vr23", city: "Tokyo", place: "Oiwake Dango (Shinjuku)", status: "Vegan options", category: "Sweets / Wagashi", priceRange: "¥", usedOn: "Optional snack after Shinjuku Gyoen, Day 9", notes: "Anko / mitarashi dango options listed as vegan-friendly; verify individual toppings and sauces. Google 4.1/5 (52).", checks: { meat: true, fish: false, dashi: false, egg: true, dairy: true }, lastVerified: "2026-12", mapQuery: "Oiwake Dango Shinjuku Tokyo" },
    { id: "vr24", city: "Tokyo", place: "Taiyaki Hiiragi (Ebisu)", status: "Vegan options", category: "Sweets / Taiyaki", priceRange: "¥", usedOn: "Optional snack if visiting Ebisu", notes: "Classic red-bean anko taiyaki reported egg- and dairy-free; confirm batter/oil and avoid soft-serve/custard. Google 4.3/5 (41); queues and sell-outs reported.", checks: { meat: true, fish: true, dashi: true, egg: false, dairy: false }, lastVerified: "2026-12", mapQuery: "Taiyaki Hiiragi Ebisu Tokyo" }
  ],

  foodGuide: {
    tags: [
      { code: "V", label: "Vegan", desc: "Confirmed plant-based." },
      { code: "V?", label: "Likely vegan", desc: "Ask staff or read the label." },
      { code: "Dairy", label: "Dairy (no egg)", desc: "Vegetarian with milk/butter, not vegan." },
      { code: "Unverified", label: "Unverified", desc: "Couldn't confirm ingredients or plant milk." },
      { code: "Skip", label: "Skip", desc: "Contains meat, fish, dashi, or egg." }
    ],
    snacksByPlace: [
      {
        areaId: "asakusa",
        city: "Tokyo",
        title: "Day 8, Sat 27 Mar · Asakusa & Ueno",
        timing: "Best food day — go after Senso-ji (~09:30–10:30)",
        summary: "Highest concentration of vegan-friendly Japanese sweets and street snacks on the route.",
        items: [
          { name: "Hatoya's Vegan Fruit Sandwiches", tag: "V", meta: "2-3-3 Asakusa · Strawberry ~¥800", note: "The viral vegan fruit sando.", mapQuery: "Hatoya Asakusa Tokyo" },
          { name: "Warabi mochi with kinako", tag: "V", meta: "Asakusa stalls", note: "Vegan if it's the red-bean or kinako type. Skip custard daifuku." },
          { name: "Funawa imo yokan", tag: "V", meta: "Sweet potato, sugar, agar", note: "Classic traditional sweet-potato jelly block.", mapQuery: "Funawa Asakusa Tokyo" },
          { name: "Ameyoko (Ueno)", tag: "V", meta: "Ueno market", note: "Dried fruit, nuts, chestnuts, and fresh juice.", mapQuery: "Ameyoko Ueno Tokyo" },
          { name: "Mitarashi dango", tag: "V?", meta: "Soy sauce & sugar glaze", note: "Usually vegan; ask to confirm no mirin/dashi in glaze." },
          { name: "Kibidango Azuma", tag: "V?", meta: "¥400 for five", note: "Millet dango with kinako.", mapQuery: "Kibidango Azuma Asakusa Tokyo" },
          { name: "Tokiwado kaminari okoshi", tag: "V?", meta: "Puffed rice, sugar, syrup", note: "Ask or check packet for honey or milk.", mapQuery: "Tokiwado Kaminarimon Asakusa Tokyo" },
          { name: "Amazake", tag: "V?", meta: "Sweet fermented rice drink", note: "Usually rice + koji only; confirm no milk or honey." },
          { name: "Daigaku imo", tag: "V?", meta: "Candied sweet potato", note: "Check that only sugar/soy/sesame are used (no honey)." },
          { name: "Senbei", tag: "V?", meta: "Soy sauce, seaweed, or salt", note: "Kameya from the reel is unverified. Skip prawn (ebi) ones." },
          { name: "Kagetsudo melon pan", tag: "Dairy", meta: "¥200 · 09:00–17:00", note: "Recipe has milk and butter; egg is not stated, so ask before buying.", mapQuery: "Asakusa Kagetsudo Tokyo" },
          { name: "Fuglen Asakusa (coffee only)", tag: "Unverified", meta: "Coffee / cafe", note: "Unverified for plant milk, and its waffles have egg.", mapQuery: "Fuglen Asakusa Tokyo" }
        ]
      },
      {
        areaId: "osaka",
        city: "Osaka",
        title: "Osaka · Days 1–2",
        timing: "The hardest food area for street snacks",
        summary: "Osaka's famous street foods rely heavily on dashi, batter, egg, and meat. Lean on your planned vegan restaurants.",
        items: [
          { name: "Sweet potato, fruit sticks & konbini onigiri", tag: "V", meta: "Safe street / grab-and-go", note: "Pair with your planned vegan restaurants (Paprika Shokudo, Playpen Friends, MERCY)." },
          { name: "Takoyaki, okonomiyaki & kushikatsu", tag: "Skip", meta: "Osaka street staples", note: "Batter/sauce use dashi, egg, octopus, or meat (except dedicated vegan/custom OKO)." },
          { name: "Taiyaki, castella & crepes", tag: "Skip", meta: "Sweet stalls", note: "Contain egg and dairy." }
        ]
      },
      {
        areaId: "kyoto",
        city: "Kyoto",
        title: "Kyoto · Days 3–6",
        timing: "Market & temple-lane snacks",
        summary: "Lots of traditional mochi and matcha sweets; watch out for dashi in savoury snacks and dairy in soft serve.",
        items: [
          { name: "Nishiki Market · Mochi, dango, fruit & soy-milk items", tag: "V?", meta: "Nishiki Market", note: "Ask about pickles (sometimes use fish extract) and soy-milk doughnuts (egg?).", mapQuery: "Nishiki Market Kyoto" },
          { name: "Nishiki Market · Tamagoyaki skewers", tag: "Skip", meta: "Nishiki Market", note: "Egg omelette skewers." },
          { name: "Kiyomizu & Higashiyama · Yatsuhashi, dango, warabi mochi & matcha sweets", tag: "V?", meta: "Temple lanes", note: "Check labels/ask about egg or honey.", mapQuery: "Kiyomizu-dera Kyoto" },
          { name: "Kiyomizu & Higashiyama · Matcha soft serve", tag: "Dairy", meta: "Temple lanes", note: "Contains milk/cream." },
          { name: "Fushimi Inari · Inari sushi & miso dengaku", tag: "V?", meta: "Fushimi Inari stalls", note: "Check for dashi in the tofu pouch broth or miso glaze.", mapQuery: "Fushimi Inari Taisha Kyoto" },
          { name: "Fushimi Inari · Kitsune udon", tag: "Skip", meta: "Noodle shops", note: "Broth is almost always bonito/fish dashi." },
          { name: "Arashiyama · Kinako mochi, dango, yudofu or yuba", tag: "V?", meta: "Arashiyama", note: "Check the broth on yudofu (hot tofu) and yuba.", mapQuery: "Arashiyama Kyoto" }
        ]
      },
      {
        areaId: "fuji",
        city: "Mt. Fuji",
        title: "Day 7 · Mt. Fuji / Kawaguchiko",
        timing: "Pack konbini snacks before the bus",
        summary: "Limited vegan options around the lake; bring backup food from Tokyo.",
        items: [
          { name: "Shingen mochi", tag: "V", meta: "Kinako & brown-sugar syrup", note: "Usually vegan — check packet label to be sure." },
          { name: "Hōtō & Yoshida udon", tag: "Skip", meta: "Local noodle dishes", note: "Skip unless the shop explicitly confirms vegan vegetable broth (no dashi/meat)." }
        ]
      }
    ],
    konbiniGuide: {
      safeItems: [
        "Ume (plum), kombu (kelp), or takuan (pickled radish) onigiri",
        "Yaki-imo (roasted sweet potato)",
        "Edamame, roasted chestnuts, nuts, and dried fruit",
        "Soy milk (tounyuu), yokan (red-bean jelly), and plain rice crackers"
      ],
      allergenCheck: "Always scan the allergen box for 卵 (egg) or 乳 (milk), plus だし / かつお / エキス in the ingredient list.",
      avoidItems: [
        "Okaka onigiri (bonito flakes)",
        "Anything labelled egg (tamago / 卵)",
        "Pre-made convenience store sandwiches (mayo/egg/dairy)"
      ]
    },
    hiddenIngredients: {
      egg: [
        "Tempura and katsu batter/coatings",
        "Korokke (croquettes)",
        "Tamagoyaki (rolled omelette)",
        "Castella & dorayaki",
        "Most pastries and breads"
      ],
      dashiAndFish: [
        "Miso soup (almost always bonito/iriko dashi)",
        "Ramen, udon, and soba broths",
        "Furikake (rice seasoning — often contains bonito/fish)",
        "Takoyaki and okonomiyaki sauces"
      ]
    },
    reelNotes: {
      skip: [
        { name: "Menchirashi", reason: "Minced-meat cutlet." },
        { name: "Kamo to Negi", reason: "Duck ramen." },
        { name: "Kura Sushi", reason: "Mostly fish." }
      ],
      verifyBeforeAdding: [
        { name: "Fukki ramen, February Cafe, Rizlabo Kitchen, Age.3, Anshib'ya & Sweet Check", note: "Nothing usable confirmed for strictly vegan dining." },
        { name: "Hatoya matcha & Maccha House Tsukiji", note: "Couldn't verify; Tsukiji isn't on your route." }
      ]
    }
  },

  mtFuji: {
    note: "Planned for Day 7 (Fri 26 Mar). Late March is too early for blossom at Lake Kawaguchiko (in 2026 the north shore reached full bloom on 8 April). You go for the mountain and the lake, not for sakura.",
    options: [
      {
        id: "A",
        badge: "Recommended",
        title: "A. Independent full day",
        timing: "Leave Shinjuku 07:15; back in Shinjuku ~18:30",
        route: "Highway bus Shinjuku → Kawaguchiko (~1 hr 45), Red Line sightseeing bus to Oishi Park, lake north shore, lunch, Fujikyu train to Shimoyoshida, Chureito Pagoda (398 steps), bus home.",
        costJpy: 12000,
        costText: "Bus ~¥2,000 each way × 2 × 2 = ¥8,000; sightseeing pass ¥1,500 × 2 = ¥3,000; local train ~¥1,000. Total ~¥12,000 for two.",
        veganFood: "Konbini or hoto vegetable broth (confirm no dashi, no meat). Pack snacks.",
        goodFor: "Cheapest, flexible; you choose the day after seeing the weather forecast.",
        watchOut: "Bus seats are reserved and open one month ahead. Check return timetable. Clouds often hide Fuji; mornings are clearer.",
        mapQuery: "Oishi Park Lake Kawaguchiko"
      },
      {
        id: "B",
        badge: "Time-saver",
        title: "B. Half-day version",
        timing: "Leave Shinjuku 07:15; back by ~16:00",
        route: "Bus to Kawaguchiko, Oishi Park and north shore (09:30–11:00), Chureito Pagoda (11:30–12:30), return bus early afternoon.",
        costJpy: 10000,
        costText: "About ¥10,000 for two (bus ¥8,000 + local fares); skip sightseeing pass if walking/training between stops.",
        veganFood: "Konbini lunch on the bus.",
        goodFor: "If you want an afternoon free for Tokyo (for example Shibuya shopping).",
        watchOut: "Afternoon return bus times are unconfirmed — check the Kawaguchiko timetable. Feels rushed.",

        mapQuery: "Chureito Pagoda Fujiyoshida"
      },
      {
        id: "C",
        badge: "Hands-off",
        title: "C. Guided small-group day tour",
        timing: "Typically 10–12 hours, hotel or Shinjuku pickup",
        route: "Lake Kawaguchi, Chureito Pagoda, Oshino Hakkai and similar stops with a driver and guide (also on Klook).",
        costJpy: 20600,
        costText: "From ~¥7,800 to ¥12,800 per person depending on tour; lunch is often extra.",
        veganFood: "Ask before booking; tour lunches are rarely vegan.",
        goodFor: "No planning, no navigation; good if you dislike buses and trains.",
        watchOut: "Fixed stops and long day; vegan lunch not guaranteed; prices vary by tour.",
        mapQuery: "Lake Kawaguchiko Yamanashi"
      },
      {
        id: "D",
        badge: "Backup Plan",
        title: "D. Weather swap (Fri 26 ⇄ Sat 27 Mar)",
        timing: "Decide the evening before (Thu 25 Mar)",
        route: "If Friday is cloudy, swap Day 7 and Day 8 (Asakusa & Kappabashi). Reserve Saturday return bus seats too since Saturday is busier.",
        costJpy: 12000,
        costText: "Same as Option A.",
        veganFood: "Fucha Bon lunch is booked for Sat 27 (Day 8) — move the Fuji day ONLY if the Fucha Bon table can move to Fri 26.",
        goodFor: "Fuji visibility is the whole point.",
        watchOut: "Day 9 (Sunday) is fixed by the timed teamLab Borderless ticket.",
        mapQuery: "Mt Fuji Japan"
      }
    ]
  },

  crowdTips: [
    { place: "Fushimi Inari Taisha", city: "Kyoto", day: "Day 3, Mon 22 Mar", bestTime: "About 08:15", hours: "Open 24 h", note: "First stop after early train and bag drop. Torii tunnels fill from mid-morning; Equinox substitute holiday will be busy.", mapQuery: "Fushimi Inari Taisha Kyoto" },
    { place: "Kiyomizu-dera", city: "Kyoto", day: "Day 4, Tue 23 Mar", bestTime: "06:15", hours: "06:00–18:00 (night openings differ)", note: "Opens at 06:00, so the terrace is nearly empty. Normal weekday, still peak blossom season.", mapQuery: "Kiyomizu-dera Kyoto" },
    { place: "Arashiyama bamboo grove", city: "Kyoto", day: "Day 5, Wed 24 Mar", bestTime: "About 07:30", hours: "Open 24 h", note: "Free. Tour groups arrive later in the morning.", mapQuery: "Arashiyama Bamboo Grove Kyoto" },
    { place: "Tenryu-ji", city: "Kyoto", day: "Day 5, Wed 24 Mar", bestTime: "08:30 (opening)", hours: "08:30–17:00", note: "Garden ¥500; Shigetsu lunch is inside the temple.", mapQuery: "Tenryu-ji Kyoto" },
    { place: "Kinkaku-ji", city: "Kyoto", day: "Day 5, Wed 24 Mar", bestTime: "Opening ~09:00 (confirm)", hours: "Confirm on the day", note: "Sits in the afternoon here because Arashiyama has the early slot. Swap if preferred.", mapQuery: "Kinkaku-ji Kyoto" },
    { place: "Kitano Tenmangu", city: "Kyoto", day: "Day 5, Wed 24 Mar", bestTime: "Afternoon is fine", hours: "07:00–17:00", note: "Free, usually calmer than Kinkaku-ji.", mapQuery: "Kitano Tenmangu Kyoto" },
    { place: "Kyoto congestion forecast", city: "Kyoto", day: "Before Days 3–5", bestTime: "A few days before", hours: "Online live cameras", note: "Official Kyoto tourism forecast with live cameras. Swap Kyoto days if one looks much busier.", link: "https://global.kyoto.travel/en/comfort/" },
    { place: "Senso-ji", city: "Tokyo", day: "Day 8, Sat 27 Mar", bestTime: "About 07:00", hours: "Grounds open 24 h", note: "Nakamise stalls open later, so this visit is for the quiet.", mapQuery: "Senso-ji Asakusa Tokyo" },
    { place: "Meiji Jingu", city: "Tokyo", day: "Day 9, Sun 28 Mar", bestTime: "07:00", hours: "Open from sunrise (confirm)", note: "Quiet forest path early; Sunday gets busy.", mapQuery: "Meiji Jingu Tokyo" },
    { place: "Shinjuku Gyoen", city: "Tokyo", day: "Day 9, Sun 28 Mar", bestTime: "09:00 (opening)", hours: "Opens 09:00; closed Mondays", note: "Check if an advance online reservation is required in blossom season (applied in 2026; 2027 unconfirmed). Sunday will be busy.", mapQuery: "Shinjuku Gyoen Tokyo" },
    { place: "Meguro River (Nakameguro)", city: "Tokyo", day: "Day 9, Sun 28 Mar", bestTime: "Morning is calmest", hours: "Open 24 h", note: "Sunday afternoon is crowded. Plan goes ~14:45 to fit teamLab; go earlier or after dark if you can.", mapQuery: "Meguro River Nakameguro Tokyo" },
    { place: "Shibuya Crossing & Gion", city: "General", day: "Evenings", bestTime: "After dark", hours: "Always open", note: "Livelier after dark. teamLab is a timed-entry visit, so it stays in the early evening.", mapQuery: "Shibuya Crossing Tokyo" }
  ],

  shopping: {
    plannedTotalJpy: 20000,
    items: [
      { id: "s1", day: 1, date: "Sat 20 Mar", city: "Osaka", shop: "Don Quijote Dotonbori", worthFor: "Snacks, cosmetics, small gifts", why: "Open late; cheap; fits a jet-lagged first evening.", plannedJpy: 3000, note: "Tax refund needs ¥5,000 before tax at one store on one day.", mapQuery: "Don Quijote Dotonbori Osaka" },
      { id: "s2", day: 2, date: "Sun 21 Mar", city: "Osaka", shop: "Shinsaibashi-suji arcade", worthFor: "Clothes, cosmetics, gifts", why: "Covered, close to the hotel, good if it rains.", plannedJpy: 2000, note: "Refund needs ¥5,000 at one store.", mapQuery: "Shinsaibashi-suji Osaka" },
      { id: "s3", day: 6, date: "Thu 25 Mar", city: "Kyoto", shop: "Aritsugu (Nishiki Market)", worthFor: "A good Japanese knife", why: "One of the few things worth buying in Kyoto for a lifetime. Knives go in checked baggage; ask how refund works with checked bags.", plannedJpy: 4000, note: "Refund needs ¥5,000; check the store.", mapQuery: "Aritsugu Nishiki Market Kyoto" },
      { id: "s4", day: 6, date: "Thu 25 Mar", city: "Kyoto", shop: "Nishiki Market", worthFor: "Pickles, tea, ceramics", why: "Look, then buy only what you have checked for fish and dashi.", plannedJpy: 1000, note: "Vegan caution at food stalls.", mapQuery: "Nishiki Market Kyoto" },
      { id: "s5", day: 6, date: "Thu 25 Mar", city: "Kyoto", shop: "Ippodo Tea (Kyoto main shop)", worthFor: "Matcha and tea gift sets", why: "Vegan, light, very Kyoto.", plannedJpy: 3000, note: "Refund needs ¥5,000.", mapQuery: "Ippodo Tea Kyoto" },
      { id: "s6", day: 6, date: "Thu 25 Mar", city: "Tokyo", shop: "Ameyoko (Ueno)", worthFor: "Dried fruit, nuts, snacks", why: "Cheap and lively; shops close early (~19:00–20:00), so go on arrival evening.", plannedJpy: 1500, note: "Stalls often do not offer a tax refund.", mapQuery: "Ameyoko Ueno Tokyo" },
      { id: "s7", day: 8, date: "Sat 27 Mar", city: "Tokyo", shop: "Kappabashi Kitchen Town", worthFor: "Knives, kitchenware", why: "The Tokyo place for cooking tools; shops close ~17:00 and many close Sundays/holidays, so Saturday works.", plannedJpy: 2000, note: "Knives go in checked baggage.", mapQuery: "Kappabashi Kitchen Town Tokyo" },
      { id: "s8", day: 9, date: "Sun 28 Mar", city: "Tokyo", shop: "Loft and Muji (Shibuya)", worthFor: "Stationery, skincare", why: "Loft has a large Muji attached.", plannedJpy: 2000, note: "Check closing times.", mapQuery: "Shibuya Loft Tokyo" },
      { id: "s9", day: 9, date: "Sun 28 Mar", city: "Tokyo", shop: "Mega Don Quijote (Shibuya)", worthFor: "Snacks, character goods", why: "Usually cheap.", plannedJpy: 1500, note: "Check labels for fish/egg/dairy.", mapQuery: "MEGA Don Quijote Shibuya Tokyo" }
    ],
    optionalExtras: [
      { shop: "Daiso", worthFor: "Cheap gifts, kitchen and travel items", where: "Branches in Namba, Shinsaibashi, Kyoto Shijo-Kawaramachi & Ueno/Okachimachi.", estimateJpy: 1000 },
      { shop: "3COINS", worthFor: "Home and fashion accessories", where: "Branches near Shinsaibashi, Kyoto Kawaramachi & Ueno.", estimateJpy: 1000 },
      { shop: "Standard Products (Daiso)", worthFor: "Stylish ¥300 homeware and gifts", where: "Branches in Tokyo (Shibuya, Ginza) & Kyoto.", estimateJpy: 1000 },
      { shop: "Higher optional shopping budget", worthFor: "Uniqlo & GU hauls, Aritsugu upgrade, extra gifts", where: "Separate from the basic ¥20,000 fund (check fabric labels for wool/silk/down/leather).", estimateJpy: 30000 }
    ],
    taxFreeRules: [
      "You pay the full tax-inclusive price at the shop. The refund is claimed when you leave Japan (effective since 1 Nov 2026).",
      "Minimum spend: ¥5,000 before tax (~¥5,500 with 10% tax) at the same store on the same day.",
      "Before checking in at Narita Airport, complete the departure customs step at a terminal or on Visit Japan Web (Green = go to check-in; Red = customs inspection).",
      "Goods must be bought within 90 days of departure, must not be used before leaving Japan, and all items must be with you at departure.",
      "Check India's customs allowance for goods you bring home before buying high-value items."
    ]
  },

  bookings: [
    {
      id: "b1",
      num: 1,
      category: "Flights",
      item: "Flights: Delhi to Osaka, Tokyo to Delhi (NOT BOOKED – proposed itinerary)",
      details: "Not booked – proposed itinerary. EVA Air BR368 Delhi 19:55 → Taipei 04:20, then BR178 06:30 → Kansai 09:55 on Sat 20 Mar. Return Thai AirAsia X XJ601 Narita 09:15 → Bangkok Don Mueang 14:00, then XJ230 16:35 → Delhi 19:40 on Tue 30 Mar (13h 55, one stop; times from your search).",
      forDates: "Fri 19 Mar / Tue 30 Mar",
      bookBy: "2027-01-10",
      whereToBook: "EVA Air / Thai AirAsia X",
      link: "https://www.evaair.com/",
      currency: "INR",
      estAmount: 170000,
      defaultStatus: "To book",
      notes: "Provisional allowance until fares are booked. Not booked. Preferably buy after Japan visa approval (suggested date; it depends on the visa decision). Before purchase verify: (1) one booking reference for the two EVA sectors, (2) the AirAsia X return booked as one connected Fly-Thru itinerary so bags are checked through to Delhi, (3) the XJ601 arrival time (14:00 in your search, 14:40 on a flight tracker), (4) airside transit at Taipei and Bangkok, (5) AirAsia X bag, seat and meal fees. Replace the estimate with actual fares; request the EVA vegan meal at least 24 h ahead."
    },
    {
      id: "b2",
      num: 2,
      category: "Hotels",
      item: "HOTEL ASIATO, Nipponbashi, Osaka",
      details: "Confirmed: Standard Semi-Double Room - Non-Smoking; 1 small double bed; 10 m²; 2 adults; no meals. Address: 2 Chome-10-2 Nipponbashi, Chuo Ward, Osaka, Osaka 542-0073, Japan. Check-in 20 Mar 2027, 15:00–03:00; check-out 22 Mar, before 11:00. Free cancellation before 12:00 on 16 Mar 2027 (hotel local time).",
      forDates: "20–22 Mar",
      bookBy: "2026-12-18",
      whereToBook: "Trip.com",
      link: "https://www.booking.com/",
      currency: "INR",
      estAmount: 14163.42,
      defaultStatus: "Booked",
      defaultActual: { amount: 14163.42, currency: "INR" },
      defaultMeta: {
        status: "Booked",
        cancelBy: "2027-03-16",
        notes: "HOTEL ASIATO · 2-10-2 Nipponbashi, Chuo Ward, Osaka (Trip.com)"
      },
      notes: "Booking confirmed. Exact amount paid: ₹14,163.42. Cancellation deadline: 16 Mar 2027, 12:00 Osaka time. Add your Trip.com confirmation/ref # in the edit section below."
    },
    {
      id: "b3",
      num: 3,
      category: "Hotels",
      item: "HOTEL TAVINOS Kyoto, Gojo",
      details: "Confirmed booking: 2 adults; 3 nights. Address: No. 612, Azuchi-cho, Kawaramachi-dori, Gojo, Shimogyo-ku, Kyoto 600-8040, Japan. Check-in 22 Mar 2027, 15:00; check-out 25 Mar, 11:00. Approximate amount supplied: ₹25,000; verify final receipt and cancellation terms.",
      forDates: "22–25 Mar",
      bookBy: "2026-12-18",
      whereToBook: "Booking confirmation",
      link: "https://www.booking.com/",
      currency: "INR",
      estAmount: 25000,
      defaultStatus: "Booked",
      defaultActual: { amount: 25000, currency: "INR" },
      defaultMeta: {
        status: "Booked",
        notes: "HOTEL TAVINOS Kyoto · 612 Azuchi-cho, Kawaramachi-dori, Gojo"
      },
      notes: "Approximate amount (~₹25,000), not an exact receipt amount. Add your confirmation/ref #, cancellation deadline, and exact total from confirmation."
    },
    {
      id: "b4",
      num: 4,
      category: "Hotels",
      item: "APA Hotel Ueno Ekimae, Tokyo",
      details: "Confirmed booking: 2 adults; 5 nights. Address: 2-18-7 Higashiueno, Taito-ku, Tokyo 110-0015, Japan. Check-in 25 Mar 2027, 15:00; check-out 30 Mar, 10:00. Approximate amount supplied: ₹65,000; verify final receipt and cancellation terms.",
      forDates: "25–30 Mar",
      bookBy: "2026-12-18",
      whereToBook: "Booking confirmation",
      link: "https://www.booking.com/",
      currency: "INR",
      estAmount: 65000,
      defaultStatus: "Booked",
      defaultActual: { amount: 65000, currency: "INR" },
      defaultMeta: {
        status: "Booked",
        notes: "APA Hotel Ueno Ekimae · 2-18-7 Higashiueno, Taito-ku, Tokyo"
      },
      notes: "Approximate amount (~₹65,000), not an exact receipt amount. Add your confirmation/ref #, cancellation deadline, and confirm early check-out (~05:45 on 30 Mar) & Kyoto Takkyubin receipt."
    },
    {
      id: "b5",
      num: 5,
      category: "Insurance",
      item: "Travel insurance",
      details: "Both travellers; the embassy recommends it.",
      forDates: "19 Mar – 30 Mar",
      bookBy: "2027-01-15",
      whereToBook: "Your insurer",
      link: null,
      currency: "INR",
      estAmount: 4000,
      defaultStatus: "To book",
      notes: "Estimate. Buy after the flights are booked (suggested date). Coverage to check for both travellers: medical emergencies, trip cancellation or interruption, baggage loss and travel delays."
    },
    {
      id: "b6",
      num: 6,
      category: "Visa",
      item: "Japan tourist visa, 2 applicants",
      details: "Japan tourist visa for two applicants. The fee in the estimate is an old figure (₹500 embassy + about ₹800 service each), not confirmed. Window opens three months before travel.",
      forDates: "Apply around 19 Dec 2026",
      bookBy: "2026-12-19",
      whereToBook: "Atlys / VFS Global (depending on application route)",
      link: "https://www.in.emb-japan.go.jp/itpr_en/Visa.html",
      currency: "INR",
      estAmount: 2600,
      defaultStatus: "To book",
      notes: "Published fee. Confirm Atlys' current Japan visa checklist and application process. Confirm whether an unpaid flight reservation or proposed itinerary is accepted. Do not purchase non-refundable flights solely for visa documentation. Keep accommodation confirmations and the proposed travel itinerary ready. Verify current visa fees and service charges instead of treating the old estimate as confirmed. Keep the application target around 19 Dec 2026, subject to the actual application window and appointment availability. Do not assume that Atlys and VFS have identical requirements. Visa is valid three months from issue."
    },
    {
      id: "b7",
      num: 7,
      category: "Optional park",
      item: "Universal Studios Japan (optional)",
      details: "Studio Pass about ¥9,900 plus Express Pass 4 from about ¥14,800, each, for two. Would replace Osaka Castle on Day 2.",
      forDates: "Day 2 (Sun 21 Mar)",
      bookBy: "2027-01-15",
      whereToBook: "USJ WEB Ticket Store / Lawson",
      link: "https://www.usj.co.jp/web/en/us",
      currency: "JPY",
      estAmount: 49400,
      defaultStatus: "Optional",
      notes: "Estimate. Tier price for March 2027 not confirmed; sales open about two months ahead, can sell out. Not in the plan total."
    },
    {
      id: "b8",
      num: 8,
      category: "Premium dining",
      item: "Shigetsu, Arashiyama (Tenryu-ji vegan temple lunch)",
      details: "Reserve for 2.",
      forDates: "Day 5, Wed 24 Mar",
      bookBy: "2027-01-31",
      whereToBook: "Restaurant / Google Maps",
      link: null,
      currency: "JPY",
      estAmount: 7600,
      defaultStatus: "To book",
      notes: "Published starting price. Published starting price ¥3,800 each; confirm the set price when you book. Closed Thursdays. Requirement: strictly vegan (no meat, fish, seafood, bonito or dashi, egg, dairy or honey); confirm with the restaurant in writing, do not assume."
    },
    {
      id: "b9",
      num: 9,
      category: "Attractions",
      item: "teamLab Borderless, Azabudai Hills",
      details: "2 timed tickets, early-evening slot (about 17:30–18:00), from ¥3,400 each.",
      forDates: "Sun 28 Mar (Day 9)",
      bookBy: "2027-02-01",
      whereToBook: "teamLab site / Klook",
      link: "https://www.teamlab.art/faq/tokyo/",
      currency: "JPY",
      estAmount: 6800,
      defaultStatus: "To book",
      notes: "Published starting price. Sales open about two months ahead; confirm the release date. Book at least a month ahead for a Sunday. Covered by contingency."
    },
    {
      id: "b10",
      num: 10,
      category: "Premium dining",
      item: "Uzu, Kyoto",
      details: "Vegan dinner, reserve for 2. Open Tue–Fri only.",
      forDates: "Day 5, Wed 24 Mar",
      bookBy: "2027-02-15",
      whereToBook: "Restaurant / TableCheck",
      link: null,
      currency: "JPY",
      estAmount: null,
      defaultStatus: "To book",
      notes: "Estimate. Premium dining line; price not confirmed (add it when you book). Check the Uzu calendar for Wed 24 Mar. Requirement: strictly vegan (no meat, fish, seafood, bonito or dashi, egg, dairy or honey); confirm with the restaurant in writing, do not assume."
    },
    {
      id: "b11",
      num: 11,
      category: "Premium dining",
      item: "Fucha Bon, Ryusenji temple, Tokyo (Zen vegan lunch)",
      details: "About ¥5,000 each at lunch; private tatami rooms.",
      forDates: "Day 8, Sat 27 Mar",

      bookBy: "2027-02-15",
      whereToBook: "Restaurant",
      link: null,
      currency: "JPY",
      estAmount: 10000,
      defaultStatus: "To book",
      notes: "Estimate. Premium dining line. CONFLICT: Sat 27 Mar is also the Fuji weather-backup day. If Fuji swaps to Sat, move this reservation to Fri 26 Mar and confirm availability. Confirm it is open on Saturdays. Requirement: strictly vegan (no meat, fish, seafood, bonito or dashi, egg, dairy or honey); confirm with the restaurant in writing, do not assume."
    },
    {
      id: "b12",
      num: 12,
      category: "Connectivity",
      item: "eSIM for two phones",
      details: "Check that both phones support eSIM; if not, rent pocket Wi-Fi.",
      forDates: "Before 19 Mar",
      bookBy: "2027-02-15",
      whereToBook: "eSIM provider",
      link: "https://www.airalo.com/japan-esim",
      currency: "INR",
      estAmount: 2500,
      defaultStatus: "To book",
      notes: "Estimate. Install and test before leaving; activate on landing."
    },
    {
      id: "b13",
      num: 13,
      category: "Intercity transport",
      item: "Shinkansen Nozomi Kyoto → Tokyo",
      details: "Reserved seats for 2, about ¥14,200 each. Target a train around 15:00 (anything from about 14:30 to 15:30 works).",
      forDates: "Day 6, Thu 25 Mar",
      bookBy: "2027-02-25",
      whereToBook: "SmartEX / Klook",
      link: "https://smart-ex.jp/en/",
      currency: "JPY",
      estAmount: 28400,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. Seats usually open one month ahead; confirm the date on SmartEX. Fare is approximate."
    },
    {
      id: "b14",
      num: 14,
      category: "Luggage forwarding",
      item: "Takkyubin (Yamato): Kyoto hotel → Tokyo hotel",
      details: "2 bags, estimated ¥3,500 each (price depends on size). Hand over on the morning of Wed 24 Mar, before the dispatch cut-off the desk tells you.",
      forDates: "Send Wed 24 Mar",
      bookBy: "2027-03-24",
      whereToBook: "Hotel front desk",
      link: null,
      currency: "JPY",
      estAmount: 7000,
      defaultStatus: "To book",
      notes: "Estimate. Confirm the Kyoto hotel's last collection time and that the Tokyo hotel accepts forwarded luggage. Send the bags early enough for the delivery date you request (ask for Thu 25, usually the next day, or Fri 26). Pack a small overnight bag to carry for Thu night. Confirm price, size and the Yamato cut-off with the hotel desk."
    },
    {
      id: "b15",
      num: 15,
      category: "Intercity transport",
      item: "Nankai Airport Express KIX → Namba",
      details: "2 tickets at ¥970.",
      forDates: "Sat 20 Mar",
      bookBy: "2027-03-20",
      whereToBook: "Ticket machine",
      link: null,
      currency: "JPY",
      estAmount: 1940,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. Buy on arrival."
    },
    {
      id: "b16",
      num: 16,
      category: "Local transport",
      item: "ICOCA cards, loaded",
      details: "2 cards; ¥500 deposit each plus top-ups for metro and buses.",
      forDates: "Sat 20 Mar",
      bookBy: "2027-03-20",
      whereToBook: "KIX ticket machine or JR counter",
      link: null,
      currency: "JPY",
      estAmount: 17000,
      defaultStatus: "To book",
      notes: "Estimate. iPhone users can use Welcome Suica Mobile instead. Nara and other day trips removed from the plan."
    },
    {
      id: "b17",
      num: 17,
      category: "Intercity transport",
      item: "Osaka → Kyoto",
      details: "2 tickets at ¥580.",
      forDates: "Day 3, Mon 22 Mar",
      bookBy: "2027-03-22",
      whereToBook: "Ticket machine",
      link: null,
      currency: "JPY",
      estAmount: 1160,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. JR Special Rapid; no reservation needed."
    },
    {
      id: "b18",
      num: 18,
      category: "Intercity transport",
      item: "Keisei Skyliner Ueno → Narita Airport",
      details: "2 reserved seats at ¥2,580 each (about 53 min). Proposed: a Skyliner from Ueno at about 06:00 (not verified for 30 Mar 2027) to reach Narita about 07:00 for the 09:15 flight. Still to verify: the timetable, the Narita terminal (a flight tracker says Terminal 2, served by the Terminal 2·3 station) and the required airport arrival time.",
      forDates: "Tue 30 Mar",
      bookBy: "2027-02-28",
      whereToBook: "Keisei ticket office / e-ticket",
      link: "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/directions/ueno.html",
      currency: "JPY",
      estAmount: 5160,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. Seats open at 9:00 one month ahead. Backup if the timetable is unsuitable (not verified): Keisei Access Express from Ueno, JR Narita Express via Tokyo Station, or a pre-booked taxi. Keep the hotel early check-out time consistent with the verified train."
    },
    {
      id: "b19",
      num: 19,
      category: "Local transport",
      item: "Mt Fuji: highway bus Shinjuku ⇄ Kawaguchiko",
      details: "2 people × 2 directions at about ¥2,000 online. Leave about 07:15.",
      forDates: "Day 7, Fri 26 Mar",
      bookBy: "2027-02-26",
      whereToBook: "Highway bus operator / Japan Travel",
      link: "https://www.japan-travel-kit.com/guides/attractions/kawaguchiko-day-trip-from-tokyo",
      currency: "JPY",
      estAmount: 8000,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. Seats are reserved and open one month ahead. Weather check: look at the forecast for Fri 26 Mar on Wed 24 Mar and decide by the evening of Thu 25 Mar. Sat 27 Mar is the backup, but Fucha Bon is booked that day: move the reservation to Fri 26 Mar if you swap."
    },
    {
      id: "b20",
      num: 20,
      category: "Local transport",
      item: "Mt Fuji: sightseeing pass and local train",
      details: "2 one-day sightseeing bus passes at ¥1,500, plus about ¥1,000 for the Fujikyu train to Shimoyoshida and back.",
      forDates: "Day 7, Fri 26 Mar",
      bookBy: "2027-03-25",
      whereToBook: "Buy on the day",
      link: "https://www.japan-travel-kit.com/guides/attractions/kawaguchiko-day-trip-from-tokyo",
      currency: "JPY",
      estAmount: 4000,
      defaultStatus: "To book",
      notes: "Published fare, confirm before buying. Fares as listed on the source; confirm locally."
    }
  ],

  prepChecklist: [
    { id: "prep-1", category: "Visa documents", title: "Apply for Japan tourist visa (VFS) with itinerary & flight/hotel proofs", dueDate: "2027-01-25" },
    { id: "prep-2", category: "Flights", title: "Book DEL ⇄ Japan flights & request EVA Air vegan meals (VGML) 24h+ ahead", dueDate: "2027-02-01" },
    { id: "prep-3", category: "Hotels", title: "Book Osaka, Kyoto & Tokyo hotels (free cancellation) + confirm Ueno Takkyubin acceptance", dueDate: "2026-12-18" },
    { id: "prep-11", category: "Attraction reservations", title: "Extra day (Mon 29 Mar): make a provisional Hachinoki shojin lunch reservation (cancel if wet), then decide dry/wet on Sun 28 Mar evening", dueDate: "2027-03-25" },
    { id: "prep-4", category: "Travel insurance", title: "Purchase comprehensive travel & medical insurance for Japan", dueDate: "2027-02-15" },
    { id: "prep-5", category: "SIM/eSIM", title: "Buy & install Japan data eSIM (Ubigi / Airalo) before departure", dueDate: "2027-03-10" },
    { id: "prep-6", category: "IC cards", title: "Set up Welcome Suica Mobile (Apple Wallet) or plan ICOCA pickup at KIX", dueDate: "2027-03-15" },
    { id: "prep-7", category: "Currency", title: "Arrange ¥30,000–¥40,000 cash & enable international ATM/card usage", dueDate: "2027-03-12" },
    { id: "prep-8", category: "Attraction reservations", title: "Reserve teamLab Borderless, Shigetsu, Vegan Ramen Uzu, Fucha Bon & Fuji bus", dueDate: "2027-02-26" },
    { id: "prep-9", category: "Important documents", title: "Complete Visit Japan Web QR codes (immigration + customs) & print backups", dueDate: "2027-03-17" },
    { id: "prep-10", category: "Packing", title: "Download offline Google Maps (Osaka, Kyoto, Tokyo) & Japanese Translate pack", dueDate: "2027-03-18" }
  ],

  packingChecklist: [
    { id: "pack-1", category: "Documents", title: "Passports (valid 6+ months) & printed Japan visa copies" },
    { id: "pack-2", category: "Documents", title: "Flight tickets, hotel confirmations & Visit Japan Web QR screenshots" },
    { id: "pack-3", category: "Documents", title: "Travel insurance policy PDF & emergency contacts" },
    { id: "pack-4", category: "Documents", title: "Forex / zero-markup cards + ¥30,000–¥40,000 cash" },
    { id: "pack-5", category: "Clothing", title: "Comfortable broken-in walking shoes (15,000–20,000 steps/day)" },
    { id: "pack-6", category: "Clothing", title: "Light layers + packable windproof/rain jacket (late March ~8–17°C)" },
    { id: "pack-7", category: "Clothing", title: "Slip-on socks (for temples & tatami rooms like Fucha Bon)" },
    { id: "pack-8", category: "Electronics", title: "Type-A two-flat-pin Japan power adapter + multi-port USB charger" },
    { id: "pack-9", category: "Electronics", title: "10,000mAh+ power bank (carry-on only) & charging cables" },
    { id: "pack-10", category: "Toiletries", title: "Small hand towel / handkerchief (many Japanese restrooms lack paper towels)" },
    { id: "pack-11", category: "Toiletries", title: "Zip-lock pouch for carrying trash (public bins are rare in Japan)" },
    { id: "pack-12", category: "Medicines & essentials", title: "Personal prescriptions, pain relievers, blister plasters & ORS" },
    { id: "pack-13", category: "Travel accessories", title: "Compact daypack + foldable tote bag for konbini & shopping" },
    { id: "pack-14", category: "Travel accessories", title: "Small coin pouch (Japan uses ¥1–¥500 coins heavily) & Goshuincho (stamp book)" }
  ],

  phrasebook: [
    { id: "pb1", category: "Greetings", jp: "おはようございます / こんにちは", romaji: "Ohayō gozaimasu / Konnichiwa", en: "Good morning / Hello" },
    { id: "pb2", category: "Greetings", jp: "すみません", romaji: "Sumimasen", en: "Excuse me / Sorry / To get staff attention" },
    { id: "pb3", category: "Greetings", jp: "ありがとうございます", romaji: "Arigatō gozaimasu", en: "Thank you very much" },
    { id: "pb4", category: "Directions", jp: "駅はどこですか？", romaji: "Eki wa doko desu ka?", en: "Where is the train station?" },
    { id: "pb5", category: "Directions", jp: "これは東京行きですか？", romaji: "Kore wa Tōkyō-yuki desu ka?", en: "Does this train go to Tokyo?" },
    { id: "pb6", category: "Restaurant", jp: "二人です", romaji: "Futari desu", en: "Table for two" },
    { id: "pb7", category: "Restaurant", jp: "英語のメニューはありますか？", romaji: "Eigo no menyū wa arimasu ka?", en: "Do you have an English menu?" },
    { id: "pb8", category: "Restaurant", jp: "お会計お願いします", romaji: "Okaikei onegaishimasu", en: "Check / bill please" },
    { id: "pb9", category: "Shopping", jp: "クレジットカードは使えますか？", romaji: "Kurejitto kādo wa tsukaemasu ka?", en: "Can I pay by credit card?" },
    { id: "pb10", category: "Shopping", jp: "袋はいりません", romaji: "Fukuro wa irimasen", en: "No bag needed, thank you" },
    { id: "pb11", category: "Shopping", jp: "免税できますか？", romaji: "Menzei dekimasu ka?", en: "Is tax-free available?" },
    { id: "pb12", category: "Emergency", jp: "助けてください", romaji: "Tasukete kudasai", en: "Please help me" },
    { id: "pb13", category: "Emergency", jp: "病院はどこですか？", romaji: "Byōin wa doko desu ka?", en: "Where is the hospital?" },
    { id: "pb14", category: "Emergency", jp: "英語を話せる人はいますか？", romaji: "Eigo o hanaseru hito wa imasu ka?", en: "Is there someone who speaks English?" }
  ],

  emergencyInfo: {
    numbers: [
      { label: "Police", number: "110", note: "Free from any phone; English support available in major cities." },
      { label: "Ambulance & Fire", number: "119", note: "Say 'Kyūkyū' (ambulance) or 'Kaji' (fire)." },
      { label: "JNTO 24/7 Visitor Hotline", number: "050-3816-2787", note: "Official Japan National Tourism Organization 24-hour English helpline (emergencies, medical, disasters)." },
      { label: "Medical Consultation (Tokyo)", number: "#7119", note: "24/7 nurse advice line in Tokyo to check if you need an ambulance." }
    ],
    embassy: {
      name: "Embassy of India, Tokyo",
      address: "2-2-11 Kudan-Minami, Chiyoda-ku, Tokyo 102-0074",
      phone: "+81-3-3262-2391",
      note: "Mon–Fri 09:00–17:30. Keep passport photo & visa PDF saved offline."
    }
  },

  konbiniFoodGuide: {
    dataset: {
      title: "Japan Vegetarian Convenience Store Food Guide",
      version: "1.0",
      country: "Japan",
      language: "en",
      currency: "JPY",
      target_stores: [
        "7-Eleven",
        "Lawson",
        "Natural Lawson",
        "FamilyMart"
      ],
      dietary_profile: {
        diet: "lacto_vegetarian",
        meat: false,
        beef: false,
        pork: false,
        chicken: false,
        fish: false,
        seafood: false,
        fish_stock_dashi: false,
        bonito: false,
        meat_extract: false,
        fish_extract: false,
        gelatin: false,
        lard: false,
        dairy: true,
        cheese: true,
        butter: true,
        egg_preference: "avoid_where_possible",
        cooked_egg: true,
        raw_egg: false,
        soft_boiled_egg: false,
        honey: true
      },
      verification_policy: {
        veg_safe: "Inherently vegetarian in its plain, unprocessed form. No ingredient verification needed when purchased in that form.",
        check_ingredients: "Potentially vegetarian, but check the complete ingredient list for the specific warnings provided.",
        avoid: "Generally unsuitable for this dietary profile.",
        important: "A vegetarian-looking product is not necessarily vegetarian. Fish stock, bonito, chicken extract and meat extracts can occur in vegetable dishes, sauces, noodles and rice products."
      },
      status_labels: {
        veg_safe: {
          label: "VEG SAFE",
          color: "green",
          description: "No checking needed in its plain, unprocessed form."
        },
        check_ingredients: {
          label: "CHECK",
          color: "amber",
          description: "Check the ingredients before eating."
        },
        avoid: {
          label: "AVOID",
          color: "red",
          description: "Not suitable for the dietary profile."
        }
      },
      ingredient_dictionary: {
        meat: {
          "肉": "Meat",
          "牛肉": "Beef",
          "豚肉": "Pork",
          "鶏肉": "Chicken",
          "肉エキス": "Meat extract",
          "ビーフエキス": "Beef extract",
          "ポークエキス": "Pork extract",
          "チキンエキス": "Chicken extract"
        },
        fish: {
          "魚": "Fish",
          "魚介類": "Seafood",
          "魚介エキス": "Seafood extract",
          "かつお節": "Bonito flakes",
          "煮干し": "Dried fish",
          "さば": "Mackerel",
          "いわし": "Sardine",
          "魚粉": "Fish powder",
          "魚醤": "Fish sauce"
        },
        other: {
          "だし": "Stock / Dashi",
          "出汁": "Stock / Dashi",
          "ゼラチン": "Gelatin",
          "ラード": "Lard",
          "豚脂": "Pork fat",
          "牛脂": "Beef fat",
          "生卵": "Raw egg",
          "半熟卵": "Soft-boiled egg",
          "卵": "Egg",
          "ショートニング": "Shortening (source needs verification)",
          "チーズ": "Cheese (check rennet if necessary)"
        }
      }
    },
    categories: [
      {
        id: "rice_and_onigiri",
        name: "Rice Balls & Rice Meals",
        icon: "🍙",
        items: [
          {
            id: "onigiri_shio",
            name: "Plain Salted Rice Ball",
            name_ja: "塩むすび",
            status: "check_ingredients",
            tags: ["japanese_speciality", "quick_meal"],
            check_for: ["fish_stock", "meat_extract", "animal_fat"],
            notes: "Usually one of the simplest options. Verify packaged seasoning and rice ingredients."
          },
          {
            id: "onigiri_ume",
            name: "Pickled Plum Rice Ball",
            name_ja: "梅おにぎり",
            status: "check_ingredients",
            tags: ["japanese_speciality"],
            check_for: ["bonito", "fish_stock", "fish_extract"],
            notes: "Check that the plum filling is not seasoned with bonito."
          },
          {
            id: "onigiri_kombu",
            name: "Kelp Rice Ball",
            name_ja: "昆布おにぎり",
            status: "check_ingredients",
            tags: ["japanese_speciality"],
            check_for: ["fish_stock", "bonito", "fish_extract"],
            notes: "Kelp is vegetarian, but the accompanying seasoning may contain fish."
          },
          {
            id: "onigiri_edamame",
            name: "Edamame Rice Ball",
            name_ja: "枝豆おにぎり",
            status: "check_ingredients",
            tags: ["protein", "japanese_speciality"],
            check_for: ["fish_stock", "meat_extract"],
            notes: "Check seasoning."
          },
          {
            id: "onigiri_corn",
            name: "Corn Rice Ball",
            name_ja: "コーンおにぎり",
            status: "check_ingredients",
            tags: ["vegetarian_candidate"],
            check_for: ["butter_flavouring", "fish_stock", "meat_extract"],
            notes: "Corn is suitable; verify flavouring."
          },
          {
            id: "onigiri_hijiki",
            name: "Hijiki Seaweed Rice",
            name_ja: "ひじきご飯",
            status: "check_ingredients",
            tags: ["japanese_speciality"],
            check_for: ["fish_stock", "bonito", "soy_sauce"],
            notes: "Traditional hijiki preparations frequently use dashi."
          },
          {
            id: "rice_vegetable",
            name: "Vegetable Rice",
            name_ja: "野菜ご飯",
            status: "check_ingredients",
            tags: ["vegetarian_candidate"],
            check_for: ["fish_stock", "chicken_extract", "meat_extract"],
            notes: "Vegetable content does not guarantee vegetarian preparation."
          },
          {
            id: "rice_chestnut",
            name: "Chestnut Rice",
            name_ja: "栗ご飯",
            status: "check_ingredients",
            tags: ["seasonal", "japanese_speciality"],
            check_for: ["fish_stock", "meat_extract"],
            notes: "Simple chestnut rice may be suitable."
          }
        ]
      },
      {
        id: "tofu_and_protein",
        name: "Tofu & Protein",
        icon: "🌱",
        items: [
          {
            id: "edamame",
            name: "Plain Salted Edamame",
            name_ja: "枝豆",
            status: "check_ingredients",
            tags: ["protein", "healthy_snack", "vegan_candidate"],
            check_for: ["fish_stock", "meat_extract", "animal_fat"],
            notes: "Plain boiled edamame is vegetarian. Check prepared seasoning."
          },
          {
            id: "tofu_bar",
            name: "Plain Tofu Bar",
            name_ja: "豆腐バー",
            status: "check_ingredients",
            tags: ["protein", "high_protein"],
            check_for: ["bonito", "fish_extract", "fish_stock"],
            notes: "Choose plain rather than fish-flavoured varieties."
          },
          {
            id: "tofu_noodles",
            name: "Tofu Noodles",
            name_ja: "豆腐麺",
            status: "check_ingredients",
            tags: ["protein", "low_carb"],
            check_for: ["fish_stock", "bonito", "fish_sauce"],
            notes: "Check accompanying sauce."
          },
          {
            id: "soybean_snack",
            name: "Roasted Soybeans",
            name_ja: "炒り大豆",
            status: "check_ingredients",
            tags: ["protein", "vegan_candidate"],
            check_for: ["seasoning", "animal_fat"],
            notes: "Plain roasted soybeans are suitable."
          },
          {
            id: "mixed_beans",
            name: "Mixed Beans",
            name_ja: "ミックスビーンズ",
            status: "check_ingredients",
            tags: ["protein", "healthy_snack"],
            check_for: ["dressing", "fish_stock", "meat_extract"],
            notes: "Prefer plain beans without dressing."
          }
        ]
      },
      {
        id: "salads_and_vegetables",
        name: "Salads & Vegetables",
        icon: "🥗",
        items: [
          {
            id: "plain_salad",
            name: "Mixed Vegetable Salad",
            name_ja: "野菜サラダ",
            status: "check_ingredients",
            tags: ["healthy", "vegan_candidate"],
            check_for: ["dressing", "bacon", "ham", "chicken", "tuna"],
            notes: "Buy plain vegetables and verify the dressing separately."
          },
          {
            id: "cabbage_salad",
            name: "Shredded Cabbage Salad",
            name_ja: "千切りキャベツ",
            status: "check_ingredients",
            tags: ["healthy", "vegan_candidate"],
            check_for: ["added_dressing", "preservatives"],
            notes: "Plain cabbage is suitable."
          },
          {
            id: "corn_salad",
            name: "Corn Salad",
            name_ja: "コーンサラダ",
            status: "check_ingredients",
            tags: ["vegetarian_candidate"],
            check_for: ["mayonnaise", "bacon", "dressing"],
            notes: "Plain corn is suitable; prepared salads need checking."
          },
          {
            id: "potato_salad",
            name: "Japanese Potato Salad",
            name_ja: "ポテトサラダ",
            status: "check_ingredients",
            tags: ["vegetarian_candidate", "contains_egg_possible"],
            check_for: ["ham", "bacon", "gelatin"],
            notes: "Mayonnaise and cooked egg are acceptable, but check for ham."
          },
          {
            id: "fruit_cup",
            name: "Cut Fresh Fruit",
            name_ja: "カットフルーツ",
            status: "check_ingredients",
            tags: ["healthy", "vegan_candidate"],
            check_for: ["syrup", "gelatin", "yogurt"],
            notes: "Whole fresh fruit is veg_safe. Packaged fruit cups may contain additions."
          }
        ]
      },
      {
        id: "potato_and_hot_food",
        name: "Potato & Hot Snacks",
        icon: "🍟",
        items: [
          {
            id: "french_fries",
            name: "French Fries",
            name_ja: "フライドポテト",
            status: "check_ingredients",
            tags: ["hot_snack"],
            check_for: ["seasoning", "animal_fat", "shared_fryer"],
            notes: "Plain salted fries are preferable. Check frying oil and preparation."
          },
          {
            id: "hash_brown",
            name: "Hash Brown",
            name_ja: "ハッシュドポテト",
            status: "check_ingredients",
            tags: ["breakfast", "hot_snack"],
            check_for: ["meat_extract", "animal_fat", "seasoning"],
            notes: "Verify ingredients and frying practices."
          },
          {
            id: "sweet_potato",
            name: "Roasted Sweet Potato",
            name_ja: "焼き芋",
            status: "veg_safe",
            tags: ["japanese_speciality", "vegan", "healthy_snack"],
            check_for: [],
            notes: "Whole plain roasted sweet potato without toppings or fillings."
          },
          {
            id: "sweet_potato_chips",
            name: "Sweet Potato Chips",
            name_ja: "さつまいもチップス",
            status: "check_ingredients",
            tags: ["snack"],
            check_for: ["animal_fat", "seasoning"],
            notes: "Check frying fat and flavouring."
          }
        ]
      },
      {
        id: "noodles_and_ready_meals",
        name: "Noodles & Ready Meals",
        icon: "🍜",
        items: [
          {
            id: "soba",
            name: "Plain Soba Noodles",
            name_ja: "ざるそば",
            status: "check_ingredients",
            tags: ["japanese_speciality", "meal"],
            check_for: ["dipping_sauce", "bonito", "fish_stock"],
            notes: "Noodles may be suitable but the dipping sauce often contains fish."
          },
          {
            id: "udon",
            name: "Plain Udon Noodles",
            name_ja: "うどん",
            status: "check_ingredients",
            tags: ["japanese_speciality", "meal"],
            check_for: ["soup", "dashi", "bonito", "fish_extract"],
            notes: "Traditional udon soup commonly contains fish stock."
          },
          {
            id: "vegetable_yakisoba",
            name: "Vegetable Yakisoba",
            name_ja: "野菜焼きそば",
            status: "check_ingredients",
            tags: ["meal"],
            check_for: ["worcestershire_sauce", "fish_extract", "meat_extract"],
            notes: "Sauce and noodles both require checking."
          },
          {
            id: "tomato_pasta",
            name: "Tomato Pasta",
            name_ja: "トマトパスタ",
            status: "check_ingredients",
            tags: ["meal"],
            check_for: ["meat_extract", "bacon", "ham", "cheese_rennet"],
            notes: "Choose a plain tomato sauce without meat."
          },
          {
            id: "mushroom_pasta",
            name: "Mushroom Pasta",
            name_ja: "きのこパスタ",
            status: "check_ingredients",
            tags: ["meal"],
            check_for: ["chicken_stock", "fish_stock", "meat_extract"],
            notes: "Mushroom dishes can still contain meat stock."
          },
          {
            id: "vegetable_curry",
            name: "Vegetable Curry",
            name_ja: "野菜カレー",
            status: "check_ingredients",
            tags: ["meal", "japanese_speciality"],
            check_for: ["beef", "pork", "chicken", "meat_extract", "fish_extract"],
            notes: "Many Japanese curry sauces contain meat-derived ingredients."
          },
          {
            id: "vegetable_gratin",
            name: "Vegetable Gratin",
            name_ja: "野菜グラタン",
            status: "check_ingredients",
            tags: ["meal", "dairy"],
            check_for: ["chicken_stock", "ham", "bacon", "cheese_rennet"],
            notes: "Dairy is acceptable; meat stock and cheese source need checking."
          },
          {
            id: "corn_soup",
            name: "Corn Soup",
            name_ja: "コーンスープ",
            status: "check_ingredients",
            tags: ["soup", "dairy"],
            check_for: ["chicken_stock", "meat_extract"],
            notes: "Look for vegetarian vegetable-stock varieties."
          }
        ]
      },
      {
        id: "bakery",
        name: "Bread & Bakery",
        icon: "🥐",
        items: [
          {
            id: "melon_pan",
            name: "Melon Pan",
            name_ja: "メロンパン",
            status: "check_ingredients",
            tags: ["sweet", "bakery", "japanese_speciality", "cooked_egg_possible"],
            check_for: ["lard", "animal_fat", "gelatin"],
            notes: "Often vegetarian, but check fat and shortening sources."
          },
          {
            id: "chocolate_melon_pan",
            name: "Chocolate Melon Pan",
            name_ja: "チョコメロンパン",
            status: "check_ingredients",
            tags: ["sweet", "bakery"],
            check_for: ["lard", "animal_fat", "gelatin"],
            notes: "Check dough and chocolate filling."
          },
          {
            id: "anpan",
            name: "Red Bean Bun",
            name_ja: "あんぱん",
            status: "check_ingredients",
            tags: ["sweet", "bakery", "japanese_speciality"],
            check_for: ["lard", "gelatin", "animal_fat"],
            notes: "Usually a good vegetarian candidate."
          },
          {
            id: "cream_pan",
            name: "Custard Cream Bun",
            name_ja: "クリームパン",
            status: "check_ingredients",
            tags: ["sweet", "bakery", "dairy", "cooked_egg"],
            check_for: ["gelatin", "lard", "animal_fat"],
            notes: "Cooked egg in custard is acceptable."
          },
          {
            id: "chocolate_cornet",
            name: "Chocolate Cornet",
            name_ja: "チョココロネ",
            status: "check_ingredients",
            tags: ["sweet", "bakery"],
            check_for: ["gelatin", "lard", "animal_fat"],
            notes: "Chocolate-filled bread."
          },
          {
            id: "milk_bread",
            name: "Milk Bread",
            name_ja: "ミルクパン",
            status: "check_ingredients",
            tags: ["bakery", "dairy"],
            check_for: ["lard", "animal_fat"],
            notes: "Check shortening and fat sources."
          },
          {
            id: "butter_roll",
            name: "Butter Roll",
            name_ja: "バターロール",
            status: "check_ingredients",
            tags: ["bakery", "dairy"],
            check_for: ["lard", "animal_fat"],
            notes: "Butter is acceptable; lard is not."
          },
          {
            id: "croissant",
            name: "Croissant",
            name_ja: "クロワッサン",
            status: "check_ingredients",
            tags: ["bakery", "dairy"],
            check_for: ["lard", "animal_fat"],
            notes: "Check fat sources."
          },
          {
            id: "cheese_bread",
            name: "Cheese Bread",
            name_ja: "チーズパン",
            status: "check_ingredients",
            tags: ["bakery", "dairy"],
            check_for: ["cheese_rennet", "lard", "animal_fat"],
            notes: "Verify cheese rennet and dough ingredients."
          },
          {
            id: "plain_bread",
            name: "Plain Sliced Bread",
            name_ja: "食パン",
            status: "check_ingredients",
            tags: ["bakery"],
            check_for: ["lard", "animal_fat", "shortening"],
            notes: "Simple flour, yeast, water and salt varieties are preferable."
          },
          {
            id: "french_bread",
            name: "French Bread",
            name_ja: "フランスパン",
            status: "check_ingredients",
            tags: ["bakery", "vegan_candidate"],
            check_for: ["lard", "animal_fat"],
            notes: "Traditional simple recipes are often vegan."
          },
          {
            id: "raisin_bread",
            name: "Raisin Bread",
            name_ja: "レーズンパン",
            status: "check_ingredients",
            tags: ["bakery", "sweet"],
            check_for: ["lard", "animal_fat"],
            notes: "Check shortening."
          },
          {
            id: "cinnamon_roll",
            name: "Cinnamon Roll",
            name_ja: "シナモンロール",
            status: "check_ingredients",
            tags: ["bakery", "sweet"],
            check_for: ["gelatin", "lard", "animal_fat"],
            notes: "Check icing and filling."
          },
          {
            id: "apple_pie",
            name: "Apple Pie",
            name_ja: "アップルパイ",
            status: "check_ingredients",
            tags: ["bakery", "sweet"],
            check_for: ["lard", "animal_fat", "gelatin"],
            notes: "Pastry fat needs checking."
          },
          {
            id: "sweet_potato_bread",
            name: "Sweet Potato Bread",
            name_ja: "さつまいもパン",
            status: "check_ingredients",
            tags: ["bakery", "sweet"],
            check_for: ["lard", "animal_fat", "gelatin"],
            notes: "Check filling and dough."
          },
          {
            id: "custard_danish",
            name: "Custard Danish",
            name_ja: "カスタードデニッシュ",
            status: "check_ingredients",
            tags: ["bakery", "dairy", "cooked_egg"],
            check_for: ["lard", "animal_fat", "gelatin"],
            notes: "Cooked egg is acceptable."
          }
        ]
      },
      {
        id: "western_desserts",
        name: "Western Desserts",
        icon: "🍰",
        items: [
          {
            id: "custard_pudding",
            name: "Japanese Custard Pudding",
            name_ja: "プリン",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Cooked egg is acceptable. Check gelatin."
          },
          {
            id: "milk_pudding",
            name: "Milk Pudding",
            name_ja: "ミルクプリン",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin"],
            notes: "Check setting agent."
          },
          {
            id: "chocolate_pudding",
            name: "Chocolate Pudding",
            name_ja: "チョコプリン",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin"],
            notes: "Check setting agent."
          },
          {
            id: "roll_cake",
            name: "Japanese Cream Roll Cake",
            name_ja: "ロールケーキ",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Excellent dessert candidate. Check gelatin."
          },
          {
            id: "cheesecake",
            name: "Cheesecake",
            name_ja: "チーズケーキ",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["animal_rennet", "gelatin"],
            notes: "Check cheese and setting ingredients."
          },
          {
            id: "basque_cheesecake",
            name: "Basque Cheesecake",
            name_ja: "バスクチーズケーキ",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["animal_rennet", "gelatin"],
            notes: "Check cheese source."
          },
          {
            id: "shortcake",
            name: "Japanese Strawberry Shortcake",
            name_ja: "ショートケーキ",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Usually suitable apart from possible gelatin."
          },
          {
            id: "cream_puff",
            name: "Cream Puff",
            name_ja: "シュークリーム",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Cooked egg in pastry and custard is acceptable."
          },
          {
            id: "eclair",
            name: "Éclair",
            name_ja: "エクレア",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Check cream setting agents."
          },
          {
            id: "tiramisu",
            name: "Tiramisu",
            name_ja: "ティラミス",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin", "alcohol", "raw_egg"],
            notes: "Verify egg preparation and alcohol."
          },
          {
            id: "chocolate_mousse",
            name: "Chocolate Mousse",
            name_ja: "チョコムース",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin", "raw_egg"],
            notes: "Check gelatin and egg preparation."
          },
          {
            id: "pancakes",
            name: "Japanese Pancakes",
            name_ja: "パンケーキ",
            status: "check_ingredients",
            tags: ["dessert", "breakfast", "cooked_egg"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Cooked egg is acceptable."
          },
          {
            id: "waffle",
            name: "Cream Waffle",
            name_ja: "ワッフル",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin", "lard"],
            notes: "Check filling and dough."
          },
          {
            id: "castella",
            name: "Castella Sponge Cake",
            name_ja: "カステラ",
            status: "check_ingredients",
            tags: ["dessert", "japanese_speciality", "cooked_egg"],
            check_for: ["gelatin"],
            notes: "Usually made with cooked egg, flour and sugar."
          }
        ]
      },
      {
        id: "japanese_sweets",
        name: "Traditional Japanese Desserts",
        icon: "🍡",
        items: [
          {
            id: "dorayaki",
            name: "Dorayaki",
            name_ja: "どら焼き",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "cooked_egg"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Red bean-filled pancakes. Check dough ingredients."
          },
          {
            id: "daifuku",
            name: "Daifuku Mochi",
            name_ja: "大福",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Traditional rice-based mochi is often vegetarian."
          },
          {
            id: "strawberry_daifuku",
            name: "Strawberry Daifuku",
            name_ja: "いちご大福",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "seasonal"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Strawberry and red bean filling."
          },
          {
            id: "warabi_mochi",
            name: "Warabi Mochi",
            name_ja: "わらび餅",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "vegan_candidate"],
            check_for: ["gelatin", "animal_derived_toppings"],
            notes: "Traditionally made with starch, sugar and soybean powder."
          },
          {
            id: "dango",
            name: "Dango",
            name_ja: "だんご",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["sauce", "fish_stock", "gelatin"],
            notes: "Plain rice dumplings are simple; check coatings."
          },
          {
            id: "mitarashi_dango",
            name: "Mitarashi Dango",
            name_ja: "みたらし団子",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["sauce", "fish_stock"],
            notes: "Sweet soy glaze; check sauce ingredients."
          },
          {
            id: "anmitsu",
            name: "Anmitsu",
            name_ja: "あんみつ",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["gelatin", "cream", "toppings"],
            notes: "Traditional agar-based jelly with fruit and red beans."
          },
          {
            id: "mizuyokan",
            name: "Mizuyokan Red Bean Jelly",
            name_ja: "水ようかん",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "vegan_candidate"],
            check_for: ["gelatin"],
            notes: "Traditional versions use agar rather than gelatin."
          },
          {
            id: "kintsuba",
            name: "Kintsuba",
            name_ja: "きんつば",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["lard", "gelatin"],
            notes: "Red bean confection."
          },
          {
            id: "ohagi",
            name: "Ohagi",
            name_ja: "おはぎ",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Rice covered with sweet red bean paste."
          },
          {
            id: "taiyaki",
            name: "Taiyaki",
            name_ja: "たい焼き",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "cooked_egg"],
            check_for: ["filling", "lard", "animal_fat"],
            notes: "Fish-shaped cake, not necessarily fish-containing. Check filling and batter."
          },
          {
            id: "sweet_potato_dessert",
            name: "Japanese Sweet Potato Dessert",
            name_ja: "スイートポテト",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "dairy"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Usually made with sweet potato, butter, milk and sometimes cooked egg."
          },
          {
            id: "sakura_mochi",
            name: "Sakura Mochi",
            name_ja: "桜餅",
            status: "check_ingredients",
            tags: ["seasonal", "japanese_speciality", "dessert"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Seasonal cherry blossom sweet."
          }
        ]
      },
      {
        id: "chips_and_snacks",
        name: "Chips, Crisps & Savoury Snacks",
        icon: "🥔",
        items: [
          {
            id: "salted_chips",
            name: "Plain Salted Potato Chips",
            name_ja: "うすしおポテトチップス",
            status: "check_ingredients",
            tags: ["snack", "vegan_candidate"],
            check_for: ["animal_fat", "flavouring"],
            notes: "Prefer simple salt varieties."
          },
          {
            id: "thick_cut_chips",
            name: "Thick Cut Potato Chips",
            name_ja: "厚切りポテトチップス",
            status: "check_ingredients",
            tags: ["snack"],
            check_for: ["animal_fat", "seasoning"],
            notes: "Check flavouring."
          },
          {
            id: "miino",
            name: "Miino Broad Bean Snacks",
            name_ja: "ミーノ",
            status: "check_ingredients",
            tags: ["japanese_snack", "protein", "vegan_candidate"],
            check_for: ["seasoning", "animal_fat"],
            notes: "Look for plain salted broad bean varieties."
          },
          {
            id: "soy_chips",
            name: "Soybean Crisps",
            name_ja: "大豆チップス",
            status: "check_ingredients",
            tags: ["protein", "snack"],
            check_for: ["milk", "fish_extract", "meat_extract"],
            notes: "Plain varieties are preferable."
          },
          {
            id: "edamame_chips",
            name: "Edamame Crisps",
            name_ja: "えだまめスナック",
            status: "check_ingredients",
            tags: ["snack", "protein"],
            check_for: ["seasoning", "fish_extract"],
            notes: "Check flavouring."
          },
          {
            id: "popcorn",
            name: "Plain Popcorn",
            name_ja: "ポップコーン",
            status: "check_ingredients",
            tags: ["snack"],
            check_for: ["butter_flavouring", "animal_fat"],
            notes: "Choose simple salted popcorn."
          },
          {
            id: "senbei",
            name: "Salted Rice Crackers",
            name_ja: "塩せんべい",
            status: "check_ingredients",
            tags: ["japanese_snack"],
            check_for: ["fish_extract", "animal_fat"],
            notes: "Plain varieties are preferable."
          },
          {
            id: "soy_sauce_senbei",
            name: "Soy Sauce Rice Crackers",
            name_ja: "しょうゆせんべい",
            status: "check_ingredients",
            tags: ["japanese_snack"],
            check_for: ["fish_extract", "bonito"],
            notes: "Check seasoning."
          },
          {
            id: "happy_turn",
            name: "Happy Turn Rice Crackers",
            name_ja: "ハッピーターン",
            status: "check_ingredients",
            tags: ["japanese_snack"],
            check_for: ["milk", "meat_extract", "fish_extract"],
            notes: "Verify current product formulation."
          },
          {
            id: "kaki_no_tane",
            name: "Kaki no Tane",
            name_ja: "柿の種",
            status: "check_ingredients",
            tags: ["japanese_snack"],
            check_for: ["fish_extract", "meat_extract"],
            notes: "Rice crackers with peanuts; check seasoning."
          },
          {
            id: "mixed_nuts",
            name: "Mixed Nuts",
            name_ja: "ミックスナッツ",
            status: "check_ingredients",
            tags: ["protein", "healthy_snack"],
            check_for: ["coating", "seasoning", "animal_fat"],
            notes: "Plain unseasoned nuts are preferable."
          },
          {
            id: "almonds",
            name: "Almonds",
            name_ja: "アーモンド",
            status: "check_ingredients",
            tags: ["protein", "healthy_snack"],
            check_for: ["coating", "seasoning"],
            notes: "Choose plain or salted varieties."
          },
          {
            id: "dried_sweet_potato",
            name: "Dried Sweet Potato",
            name_ja: "干し芋",
            status: "veg_safe",
            tags: ["japanese_speciality", "vegan", "healthy_snack"],
            check_for: [],
            notes: "Plain dried sweet potato with no added ingredients."
          },
          {
            id: "roasted_chestnuts",
            name: "Plain Roasted Chestnuts",
            name_ja: "焼き栗",
            status: "check_ingredients",
            tags: ["japanese_speciality", "vegan_candidate"],
            check_for: ["added_butter", "seasoning"],
            notes: "Plain chestnuts are vegetarian."
          },
          {
            id: "dried_mango",
            name: "Dried Mango",
            name_ja: "ドライマンゴー",
            status: "check_ingredients",
            tags: ["fruit_snack", "vegan_candidate"],
            check_for: ["gelatin", "added_flavouring"],
            notes: "Prefer 100% dried mango."
          },
          {
            id: "chocolate_almonds",
            name: "Chocolate Almonds",
            name_ja: "アーモンドチョコ",
            status: "check_ingredients",
            tags: ["sweet", "snack"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Usually dairy-based."
          }
        ]
      },
      {
        id: "ice_cream",
        name: "Ice Cream & Frozen Desserts",
        icon: "🍦",
        items: [
          {
            id: "azuki_bar",
            name: "Azuki Red Bean Ice Bar",
            name_ja: "あずきバー",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "vegan_candidate"],
            check_for: ["gelatin", "dairy"],
            notes: "Some classic versions use simple plant ingredients. Verify the exact product."
          },
          {
            id: "gari_gari_kun",
            name: "Gari Gari Kun Soda Ice Pop",
            name_ja: "ガリガリ君ソーダ",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert"],
            check_for: ["gelatin", "animal_derived_additives"],
            notes: "Fruit-flavoured ice pop. Verify formulation."
          },
          {
            id: "matcha_icecream",
            name: "Matcha Ice Cream",
            name_ja: "抹茶アイス",
            status: "check_ingredients",
            tags: ["dessert", "dairy", "japanese_speciality"],
            check_for: ["gelatin", "animal_rennet"],
            notes: "Usually dairy-based."
          },
          {
            id: "vanilla_icecream",
            name: "Vanilla Ice Cream",
            name_ja: "バニラアイス",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin"],
            notes: "Check stabilisers."
          },
          {
            id: "yukimi_daifuku",
            name: "Yukimi Daifuku Mochi Ice Cream",
            name_ja: "雪見だいふく",
            status: "check_ingredients",
            tags: ["japanese_speciality", "dessert", "dairy"],
            check_for: ["gelatin", "animal_derived_additives"],
            notes: "Check the wrapper and filling ingredients."
          },
          {
            id: "monaka",
            name: "Monaka Ice Cream",
            name_ja: "モナカアイス",
            status: "check_ingredients",
            tags: ["dessert", "dairy"],
            check_for: ["gelatin", "animal_fat"],
            notes: "Ice cream between crisp wafer shells."
          },
          {
            id: "hojicha_icecream",
            name: "Hojicha Ice Cream",
            name_ja: "ほうじ茶アイス",
            status: "check_ingredients",
            tags: ["dessert", "japanese_speciality", "dairy"],
            check_for: ["gelatin"],
            notes: "Roasted green tea flavour."
          }
        ]
      },
      {
        id: "drinks",
        name: "Drinks & Dairy Beverages",
        icon: "🥛",
        items: [
          {
            id: "water",
            name: "Plain Bottled Water",
            name_ja: "水",
            status: "veg_safe",
            tags: ["vegan", "drink"],
            check_for: [],
            notes: "Plain water."
          },
          {
            id: "whole_banana",
            name: "Fresh Banana",
            name_ja: "バナナ",
            status: "veg_safe",
            tags: ["vegan", "fruit", "healthy"],
            check_for: [],
            notes: "Whole fresh fruit."
          },
          {
            id: "soy_milk",
            name: "Plain Soy Milk",
            name_ja: "無調整豆乳",
            status: "check_ingredients",
            tags: ["protein", "vegan_candidate"],
            check_for: ["added_milk", "gelatin", "flavouring"],
            notes: "Prefer unsweetened soy milk with simple ingredients."
          },
          {
            id: "sweet_soy_milk",
            name: "Sweetened Soy Milk",
            name_ja: "調製豆乳",
            status: "check_ingredients",
            tags: ["drink", "vegan_candidate"],
            check_for: ["dairy", "gelatin"],
            notes: "Check formulation."
          },
          {
            id: "banana_milk",
            name: "Banana Milk",
            name_ja: "バナナミルク",
            status: "check_ingredients",
            tags: ["drink", "dairy"],
            check_for: ["gelatin"],
            notes: "Usually milk-based."
          },
          {
            id: "strawberry_milk",
            name: "Strawberry Milk",
            name_ja: "いちごミルク",
            status: "check_ingredients",
            tags: ["drink", "dairy"],
            check_for: ["gelatin"],
            notes: "Check stabilisers."
          },
          {
            id: "matcha_latte",
            name: "Matcha Latte",
            name_ja: "抹茶ラテ",
            status: "check_ingredients",
            tags: ["drink", "dairy", "japanese_speciality"],
            check_for: ["gelatin", "animal_derived_additives"],
            notes: "Usually milk-based."
          },
          {
            id: "hojicha_latte",
            name: "Hojicha Latte",
            name_ja: "ほうじ茶ラテ",
            status: "check_ingredients",
            tags: ["drink", "dairy", "japanese_speciality"],
            check_for: ["gelatin"],
            notes: "Roasted green tea milk drink."
          },
          {
            id: "cafe_latte",
            name: "Cafe Latte",
            name_ja: "カフェラテ",
            status: "check_ingredients",
            tags: ["drink", "dairy"],
            check_for: ["gelatin", "flavouring"],
            notes: "Check bottled varieties."
          },
          {
            id: "plain_milk",
            name: "Plain Milk",
            name_ja: "牛乳",
            status: "veg_safe",
            tags: ["drink", "dairy"],
            check_for: [],
            notes: "Plain cow's milk."
          },
          {
            id: "plain_yogurt",
            name: "Plain Yogurt",
            name_ja: "プレーンヨーグルト",
            status: "check_ingredients",
            tags: ["dairy", "protein"],
            check_for: ["gelatin"],
            notes: "Choose unsweetened plain yogurt."
          },
          {
            id: "fruit_yogurt",
            name: "Fruit Yogurt",
            name_ja: "フルーツヨーグルト",
            status: "check_ingredients",
            tags: ["dairy", "dessert"],
            check_for: ["gelatin"],
            notes: "Check fruit preparation and setting agents."
          },
          {
            id: "green_tea",
            name: "Plain Green Tea",
            name_ja: "緑茶",
            status: "veg_safe",
            tags: ["vegan", "drink", "japanese_speciality"],
            check_for: [],
            notes: "Plain brewed green tea without additives."
          },
          {
            id: "barley_tea",
            name: "Barley Tea",
            name_ja: "麦茶",
            status: "veg_safe",
            tags: ["vegan", "drink"],
            check_for: [],
            notes: "Plain barley tea."
          },
          {
            id: "jasmine_tea",
            name: "Jasmine Tea",
            name_ja: "ジャスミン茶",
            status: "veg_safe",
            tags: ["vegan", "drink"],
            check_for: [],
            notes: "Plain brewed jasmine tea."
          },
          {
            id: "orange_juice",
            name: "Orange Juice",
            name_ja: "オレンジジュース",
            status: "check_ingredients",
            tags: ["drink", "fruit"],
            check_for: ["gelatin", "added_flavouring"],
            notes: "Prefer 100% orange juice."
          },
          {
            id: "apple_juice",
            name: "Apple Juice",
            name_ja: "りんごジュース",
            status: "check_ingredients",
            tags: ["drink", "fruit"],
            check_for: ["gelatin", "added_flavouring"],
            notes: "Prefer 100% apple juice."
          },
          {
            id: "grape_juice",
            name: "Grape Juice",
            name_ja: "ぶどうジュース",
            status: "check_ingredients",
            tags: ["drink", "fruit"],
            check_for: ["gelatin", "added_flavouring"],
            notes: "Prefer 100% grape juice."
          }
        ]
      },
      {
        id: "whole_fruits",
        name: "Whole Fruits",
        icon: "🍎",
        items: [
          {
            id: "banana",
            name: "Banana",
            name_ja: "バナナ",
            status: "veg_safe",
            tags: ["vegan", "fruit", "healthy"],
            check_for: [],
            notes: "Whole unprocessed banana."
          },
          {
            id: "apple",
            name: "Apple",
            name_ja: "りんご",
            status: "veg_safe",
            tags: ["vegan", "fruit", "healthy"],
            check_for: [],
            notes: "Whole unprocessed apple."
          },
          {
            id: "mandarin",
            name: "Mandarin Orange",
            name_ja: "みかん",
            status: "veg_safe",
            tags: ["vegan", "fruit", "seasonal"],
            check_for: [],
            notes: "Whole unprocessed mandarin."
          },
          {
            id: "strawberries",
            name: "Strawberries",
            name_ja: "いちご",
            status: "veg_safe",
            tags: ["vegan", "fruit", "seasonal"],
            check_for: [],
            notes: "Whole fresh strawberries."
          },
          {
            id: "grapes",
            name: "Grapes",
            name_ja: "ぶどう",
            status: "veg_safe",
            tags: ["vegan", "fruit"],
            check_for: [],
            notes: "Whole fresh grapes."
          }
        ]
      }
    ],
    store_guidance: [
      {
        store: "7-Eleven",
        priority: "high",
        look_for: [
          "onigiri",
          "bakery",
          "desserts",
          "potato_snacks",
          "salads",
          "drinks",
          "ice_cream"
        ]
      },
      {
        store: "Lawson",
        priority: "high",
        look_for: [
          "roll_cakes",
          "cream_puffs",
          "bakery",
          "onigiri",
          "desserts",
          "snacks",
          "drinks"
        ]
      },
      {
        store: "Natural Lawson",
        priority: "very_high",
        look_for: [
          "plant_based_snacks",
          "soy_products",
          "nuts",
          "health_food",
          "salads",
          "bakery"
        ],
        notes: "Health-oriented products may provide more plant-based choices. Do not assume vegetarian certification."
      },
      {
        store: "FamilyMart",
        priority: "high",
        look_for: [
          "bakery",
          "tofu_products",
          "potato_snacks",
          "onigiri",
          "desserts",
          "drinks"
        ]
      }
    ],
    suggested_meal_combinations: [
      {
        id: "breakfast_sweet",
        name: "Sweet Japanese Breakfast",
        items: ["melon_pan", "banana", "plain_milk"],
        notes: "Check bakery ingredients."
      },
      {
        id: "breakfast_savoury",
        name: "Savoury Breakfast",
        items: ["onigiri_shio", "edamame", "soy_milk"],
        notes: "Verify packaged ingredients."
      },
      {
        id: "breakfast_bakery",
        name: "Bakery Breakfast",
        items: ["cream_pan", "plain_yogurt", "almonds"],
        notes: "Check gelatin, animal fat and nuts coating."
      },
      {
        id: "lunch_simple",
        name: "Simple Vegetarian Lunch",
        items: ["onigiri_shio", "plain_salad", "tofu_bar"],
        notes: "Verify all packaged items and dressing."
      },
      {
        id: "snack_japanese",
        name: "Japanese Sweet Snack",
        items: ["dorayaki", "strawberry_milk", "mixed_nuts"],
        notes: "Check ingredients."
      }
    ],
    seasonal_march_recommendations: [
      {
        name: "Sakura Mochi",
        name_ja: "桜餅",
        status: "check_ingredients",
        tags: ["seasonal", "sakura", "japanese_speciality"],
        check_for: ["gelatin", "animal_fat"]
      },
      {
        name: "Strawberry Daifuku",
        name_ja: "いちご大福",
        status: "check_ingredients",
        tags: ["seasonal", "strawberry", "japanese_speciality"],
        check_for: ["gelatin", "animal_fat"]
      },
      {
        name: "Sakura Ice Cream",
        name_ja: "さくらアイス",
        status: "check_ingredients",
        tags: ["seasonal", "sakura"],
        check_for: ["gelatin", "dairy"]
      },
      {
        name: "Strawberry Sweets",
        name_ja: "いちごスイーツ",
        status: "check_ingredients",
        tags: ["seasonal", "strawberry"],
        check_for: ["gelatin", "animal_fat"]
      },
      {
        name: "Sakura Flavoured Drinks",
        name_ja: "さくらドリンク",
        status: "check_ingredients",
        tags: ["seasonal", "sakura"],
        check_for: ["gelatin", "dairy", "animal_derived_additives"]
      }
    ]
  }
};

