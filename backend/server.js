const express = require("express");
const cors = require("cors");
const cities = require("./data/cities");
const itineraryTemplates = require("./data/itinerary");

const app = express();
app.use(cors());
app.use(express.json());

// GET all cities (summary)
app.get("/api/cities", (req, res) => {
  const summary = Object.values(cities).map((c) => ({
    id: c.id,
    name: c.name,
    tagline: c.tagline,
    description: c.description,
    bestTime: c.bestTime,
    coordinates: c.coordinates,
  }));
  res.json(summary);
});

// GET a single city detail
app.get("/api/cities/:id", (req, res) => {
  const city = cities[req.params.id.toLowerCase()];
  if (!city) return res.status(404).json({ error: "City not found" });
  res.json(city);
});

// GET itinerary for a city and number of days
app.get("/api/itinerary/:cityId/:days", (req, res) => {
  const { cityId, days } = req.params;
  const template = itineraryTemplates[cityId.toLowerCase()];
  if (!template) return res.status(404).json({ error: "Itinerary not found" });
  const numDays = Math.min(parseInt(days), template.days.length);
  res.json({ city: cityId, days: template.days.slice(0, numDays) });
});

// GET budget estimate
app.get("/api/budget/:cityId", (req, res) => {
  const { cityId } = req.params;
  const { days = 1, type = "standard", people = 1 } = req.query;
  const city = cities[cityId.toLowerCase()];
  if (!city) return res.status(404).json({ error: "City not found" });
  const perDay = city.budgetPerDay[type] || city.budgetPerDay.standard;
  const total = perDay * parseInt(days) * parseInt(people);
  res.json({
    city: city.name,
    days: parseInt(days),
    people: parseInt(people),
    travelType: type,
    perDayPerPerson: perDay,
    total,
    breakdown: {
      accommodation: Math.round(total * 0.4),
      food: Math.round(total * 0.25),
      transport: Math.round(total * 0.2),
      sightseeing: Math.round(total * 0.1),
      miscellaneous: Math.round(total * 0.05),
    },
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Utravel API running on http://localhost:${PORT}`));