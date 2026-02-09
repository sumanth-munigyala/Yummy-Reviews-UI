import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAssistantStatus, getPreferences, updatePreferences } from "../api/recommendations";

function toList(value) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

export default function Preferences() {
  const [city, setCity] = useState("");
  const [cuisines, setCuisines] = useState("");
  const [dietaryChoices, setDietaryChoices] = useState("");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [personalizationEnabled, setPersonalizationEnabled] = useState(false);
  const [assistantEnabled, setAssistantEnabled] = useState(false);
  const [assistantStatus, setAssistantStatus] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getPreferences().then(({ preferences }) => {
      setCity(preferences.city || "");
      setCuisines((preferences.cuisines || []).join(", "));
      setDietaryChoices((preferences.dietaryChoices || []).join(", "));
      setMinBudget(preferences.budget?.min ?? "");
      setMaxBudget(preferences.budget?.max ?? "");
      setPersonalizationEnabled(Boolean(preferences.personalizationEnabled));
      setAssistantEnabled(Boolean(preferences.assistantEnabled));
    }).catch((requestError) => {
      if (requestError.message.includes("sign in")) navigate("/login");
      else setError(requestError.message);
    });
  }, [navigate]);

  useEffect(() => {
    getAssistantStatus().then(setAssistantStatus).catch(() => setAssistantStatus(null));
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");

    try {
      const { preferences } = await updatePreferences({
        city,
        cuisines: toList(cuisines),
        dietaryChoices: toList(dietaryChoices),
        budget: { min: minBudget || undefined, max: maxBudget || undefined },
        personalizationEnabled,
        assistantEnabled: personalizationEnabled && assistantEnabled,
      });
      setPersonalizationEnabled(preferences.personalizationEnabled);
      setAssistantEnabled(preferences.assistantEnabled);
      setNotice("Your preferences have been saved.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return <main className="page"><form className="preferences-card" onSubmit={submit}><p className="eyebrow">Personalize your feed</p><h1>What sounds good?</h1><p>These settings only affect recommendations when you turn personalization on.</p>{notice && <p className="notice">{notice}</p>}{error && <p className="notice error">{error}</p>}<label>City<input value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g. Hyderabad" /></label><label>Favourite cuisines<input value={cuisines} onChange={(event) => setCuisines(event.target.value)} placeholder="Indian, Italian" /></label><label>Dietary choices<input value={dietaryChoices} onChange={(event) => setDietaryChoices(event.target.value)} placeholder="Vegetarian, Halal" /></label><div className="budget-row"><label>Minimum budget<input type="number" min="0" value={minBudget} onChange={(event) => setMinBudget(event.target.value)} /></label><label>Maximum budget<input type="number" min="0" value={maxBudget} onChange={(event) => setMaxBudget(event.target.value)} /></label></div><label className="toggle"><input type="checkbox" checked={personalizationEnabled} onChange={(event) => setPersonalizationEnabled(event.target.checked)} /><span><strong>Personalize my feed</strong>Use my tastes, likes, and saved reviews for recommendations.</span></label><label className="toggle"><input type="checkbox" disabled={!personalizationEnabled} checked={assistantEnabled} onChange={(event) => setAssistantEnabled(event.target.checked)} /><span><strong>Enable the food assistant</strong>Keep this off until a conversational assistant is configured.</span></label>{assistantStatus && <p className="assistant-status">{assistantStatus.configured ? "Assistant ready" : assistantStatus.message}</p>}<button className="button">Save preferences</button></form></main>;
}
