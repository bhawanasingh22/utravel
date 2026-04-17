const itineraryTemplates = {
  mathura: {
    days: [
      {
        day: 1,
        title: "Divine Beginnings — Temples & Ghats",
        theme: "Spirituality & Culture",
        slots: [
          { time: "5:30 AM", activity: "Early morning arrival at Vishram Ghat", type: "ghat", place: "Vishram Ghat", note: "Witness the morning aarti on the Yamuna — one of India's most magical spiritual experiences." },
          { time: "7:00 AM", activity: "Breakfast at a local dhaba", type: "food", place: "Near Vishram Ghat", note: "Try piping hot Kachori Sabzi and lassi in a clay pot." },
          { time: "8:30 AM", activity: "Visit Krishna Janmabhoomi", type: "temple", place: "Krishna Janmabhoomi", note: "The most sacred site in Mathura. Seek blessings at the exact birthplace of Lord Krishna." },
          { time: "11:00 AM", activity: "Explore Dwarkadhish Temple", type: "temple", place: "Dwarkadhish Temple", note: "Admire the stunning frescoes on the ceiling and the lively morning activities." },
          { time: "1:00 PM", activity: "Lunch at Brijwasi Mithai & Restaurant", type: "food", place: "Holi Gate Area", note: "Famous for pedas. Try their thali for a complete Braj-style meal." },
          { time: "3:00 PM", activity: "Mathura Government Museum", type: "museum", place: "Dampier Nagar", note: "Explore 5000 years of art history — Kushana-era Buddha statues are world-class." },
          { time: "5:30 PM", activity: "Evening Ganga Aarti at Vishram Ghat", type: "ghat", place: "Vishram Ghat", note: "Sit by the river, light a diya, and watch the aarti. Deeply moving." },
          { time: "8:00 PM", activity: "Dinner and night stroll at Holi Gate", type: "food", place: "Holi Gate Bazaar", note: "Shop for Krishna souvenirs, flutes, and Radha-Krishna idols." },
        ],
      },
      {
        day: 2,
        title: "Braj Mandal — Villages & Sacred Ponds",
        theme: "Heritage & Nature",
        slots: [
          { time: "7:00 AM", activity: "Drive to Govardhan Hill", type: "heritage", place: "Govardhan", note: "A 21 km parikrama (circuit) around the hill is done by devotees. Even a short walk is serene." },
          { time: "9:00 AM", activity: "Visit Kusum Sarovar", type: "heritage", place: "Govardhan Road", note: "A stunning stepped reservoir with ornate cenotaphs. Perfect for photography." },
          { time: "11:00 AM", activity: "Drive to Vrindavan — ISKCON Temple", type: "temple", place: "Vrindavan", note: "The grand ISKCON temple with its marble architecture and 24/7 devotional music is awe-inspiring." },
          { time: "1:00 PM", activity: "Lunch in Vrindavan", type: "food", place: "Vrindavan Market", note: "Try the famous Vrindavan-style khichdi at ashram dining halls (free or nominal cost)." },
          { time: "2:30 PM", activity: "Banke Bihari Temple, Vrindavan", type: "temple", place: "Vrindavan", note: "The deity here is never shown for long — the curtain opens and closes. An enchanting ritual." },
          { time: "4:00 PM", activity: "Nidhivan & Seva Kunj", type: "heritage", place: "Vrindavan", note: "A mystical forest where legends say Krishna still dances at night. No one stays after sunset." },
          { time: "6:30 PM", activity: "Return to Mathura | Dinner", type: "food", place: "Mathura", note: "Wind down with a peaceful dinner and peda sweets to take home." },
        ],
      },
      {
        day: 3,
        title: "Departure & Souvenir Hunt",
        theme: "Shopping & Leisure",
        slots: [
          { time: "8:00 AM", activity: "Morning walk along the Yamuna", type: "leisure", place: "Yamuna Ghats", note: "Visit the 25 ghats along the river at your own pace." },
          { time: "10:00 AM", activity: "Shopping at Holi Gate & Tilak Dwar Bazaar", type: "shopping", place: "Old Mathura", note: "Buy Mathura Peda, brass idols, Braj souvenirs, and colorful dupattas." },
          { time: "12:00 PM", activity: "Lunch & Departure", type: "food", place: "Mathura", note: "Grab a final Kachori or Lassi before heading out." },
        ],
      },
    ],
  },

  agra: {
    days: [
      {
        day: 1,
        title: "The Mughal Crown — Taj & Fort",
        theme: "UNESCO Wonders",
        slots: [
          { time: "5:30 AM", activity: "Sunrise at Taj Mahal", type: "monument", place: "Taj Mahal", note: "The pink-orange glow on white marble at sunrise is unmatchable. Enter from East Gate to avoid rush." },
          { time: "8:00 AM", activity: "Breakfast near Taj Ganj", type: "food", place: "Taj Ganj", note: "Try Bedai with Jalebi at a local shop — Agra's signature breakfast combo." },
          { time: "10:00 AM", activity: "Explore Agra Fort", type: "monument", place: "Agra Fort", note: "Visit the Diwan-i-Khas, Diwan-i-Aam, Khas Mahal, and the window from which Shah Jahan viewed the Taj." },
          { time: "1:00 PM", activity: "Lunch at Pinch of Spice or Dasaprakash", type: "food", place: "Fatehabad Road", note: "Award-winning Mughlai cuisine. Try the Murgh Musallam or Mutton Korma." },
          { time: "3:00 PM", activity: "Mehtab Bagh at sunset", type: "garden", place: "Mehtab Bagh", note: "Watch the Taj Mahal turn golden across the river. The BEST photography spot in Agra." },
          { time: "6:00 PM", activity: "Explore Sadar Bazaar", type: "shopping", place: "Sadar Bazaar", note: "Shop for Petha, Dalmoth, marble inlay souvenirs, and leather goods." },
          { time: "8:00 PM", activity: "Dinner | Rooftop Taj view", type: "food", place: "Rooftop restaurants, Taj Ganj", note: "Many rooftop cafés offer stunning Taj Mahal views. Try Saniya Palace Hotel café." },
        ],
      },
      {
        day: 2,
        title: "Hidden Gems & Fatehpur Sikri",
        theme: "Off the Beaten Path",
        slots: [
          { time: "7:00 AM", activity: "Baby Taj — Itmad-ud-Daulah", type: "monument", place: "Itmad-ud-Daulah", note: "Visit early to avoid crowds. The marble inlay work here is even more intricate than the Taj." },
          { time: "9:00 AM", activity: "Chini Ka Rauza", type: "monument", place: "Agra", note: "A largely unknown Persian-style tomb covered in glazed tile mosaic. Rarely visited but stunning." },
          { time: "10:30 AM", activity: "Drive to Fatehpur Sikri (40 km)", type: "heritage", place: "Fatehpur Sikri", note: "Akbar's abandoned capital. The Buland Darwaza (Victory Gate) is one of India's tallest gateways." },
          { time: "1:30 PM", activity: "Lunch near Fatehpur Sikri", type: "food", place: "Fatehpur Sikri Town", note: "Simple dhabas serve excellent dal, roti, and sabzi. Authentic UP flavors." },
          { time: "3:30 PM", activity: "Return to Agra | Marble Craft Workshops", type: "experience", place: "Agra Artisan Workshops", note: "Watch artisans create intricate marble inlay work (pietra dura) — the same technique used in the Taj." },
          { time: "6:00 PM", activity: "Mughal Sound & Light Show at Agra Fort", type: "experience", place: "Agra Fort", note: "Spectacular after-dark show narrating Mughal history. Book tickets in advance." },
        ],
      },
      {
        day: 3,
        title: "Spiritual Agra & Departure",
        theme: "Culture & Farewell",
        slots: [
          { time: "8:00 AM", activity: "Visit Jama Masjid, Agra", type: "heritage", place: "Jama Masjid", note: "One of the largest mosques in India, built by Shah Jahan's daughter. Serene in the mornings." },
          { time: "10:00 AM", activity: "Final Petha shopping at Panchhi Petha", type: "shopping", place: "Panchhi Sweets", note: "The most famous Petha shop in Agra. Buy assorted flavors as gifts." },
          { time: "12:00 PM", activity: "Lunch & Departure", type: "food", place: "Agra", note: "A final Mughlai meal before you go. Safe travels!" },
        ],
      },
    ],
  },

  delhi: {
    days: [
      {
        day: 1,
        title: "Old Delhi — The Mughal Labyrinth",
        theme: "History & Street Food",
        slots: [
          { time: "8:00 AM", activity: "Jama Masjid & Old Delhi walk", type: "heritage", place: "Jama Masjid, Old Delhi", note: "India's largest mosque. Climb the minaret for a panoramic view of Old Delhi's rooftops." },
          { time: "9:30 AM", activity: "Breakfast at Paranthe Wali Gali", type: "food", place: "Chandni Chowk", note: "400-year-old lane selling stuffed paranthas since the Mughal era. A bucket-list food stop." },
          { time: "11:00 AM", activity: "Chandni Chowk exploration", type: "market", place: "Chandni Chowk", note: "Wander through Kinari Bazaar (ribbons), Dariba Kalan (silver), and Khari Baoli (spice market)." },
          { time: "1:00 PM", activity: "Red Fort", type: "monument", place: "Red Fort", note: "Massive Mughal fort. Visit the Diwan-i-Aam, Rang Mahal, and Mumtaz Mahal museum inside." },
          { time: "3:30 PM", activity: "Raj Ghat — Gandhi Memorial", type: "memorial", place: "Raj Ghat", note: "Simple yet deeply moving black marble memorial. The eternal flame burns in honor of Mahatma Gandhi." },
          { time: "5:00 PM", activity: "India Gate at sunset", type: "monument", place: "India Gate", note: "Watch the war memorial light up at dusk. Great for an evening walk on Kartavya Path." },
          { time: "8:00 PM", activity: "Dinner at Karim's, Jama Masjid", type: "food", place: "Old Delhi", note: "Delhi's most legendary Mughlai restaurant since 1913. The Mutton Burra and Naan are unforgettable." },
        ],
      },
      {
        day: 2,
        title: "New Delhi — Monuments & Markets",
        theme: "Architecture & Culture",
        slots: [
          { time: "8:00 AM", activity: "Qutub Minar complex", type: "monument", place: "Mehrauli", note: "India's tallest minaret and the oldest mosque. The Iron Pillar's rust-resistance has baffled scientists." },
          { time: "10:30 AM", activity: "Humayun's Tomb", type: "monument", place: "Nizamuddin", note: "The architectural inspiration for the Taj Mahal. Gardens are immaculately maintained by Aga Khan Trust." },
          { time: "12:30 PM", activity: "Lunch at Khan Market", type: "food", place: "Khan Market", note: "Delhi's poshest market. Try Big Chill Café (pasta and milkshakes) or The Lodhi for fine dining." },
          { time: "2:30 PM", activity: "Lodhi Garden walk", type: "nature", place: "Lodhi Garden", note: "Beautiful 15th-century tombs in a lush garden. A quiet oasis in the middle of the capital." },
          { time: "4:00 PM", activity: "Lotus Temple", type: "religious", place: "Bahapur", note: "Striking lotus-shaped temple open to all religions. Sit inside for 10 minutes of silence — transformative." },
          { time: "6:00 PM", activity: "Hauz Khas Village", type: "experience", place: "Hauz Khas", note: "Medieval reservoir surrounded by cafés, boutiques, and art galleries. Great sunset over the lake." },
          { time: "8:00 PM", activity: "Dinner in Hauz Khas Village", type: "food", place: "Hauz Khas", note: "Try Social Offline, Naivedyam, or Burma Burma for a memorable dinner experience." },
        ],
      },
      {
        day: 3,
        title: "Markets, Temples & Departure",
        theme: "Shopping & Farewell",
        slots: [
          { time: "8:30 AM", activity: "Akshardham Temple (exterior)", type: "temple", place: "Akshardham", note: "One of the world's largest Hindu temples. No photography allowed inside. Musical fountain show at night." },
          { time: "11:00 AM", activity: "Shopping at Dilli Haat", type: "shopping", place: "INA Market", note: "Government-run craft fair with artisans from all 28 states. Best place for authentic handicrafts." },
          { time: "1:30 PM", activity: "Lunch at Connaught Place", type: "food", place: "Connaught Place", note: "Try Rajma Chawal at United Coffee House or Chole Bhature at Sita Ram Diwan Chand (a short detour)." },
          { time: "3:30 PM", activity: "Janpath Market", type: "shopping", place: "Janpath", note: "Bargain for ethnic clothes, Tibetan jewelry, and vintage items. Excellent value." },
          { time: "5:00 PM", activity: "Departure", type: "transit", place: "Delhi", note: "Your Delhi adventure ends here. Come back — there's always more to discover." },
        ],
      },
    ],
  },
};

module.exports = itineraryTemplates;