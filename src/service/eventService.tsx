import { AppEvent } from "../interfaces/interfaces";

const FAVOURITES_KEY = "favouriteEvents";

export const getEvents = async () => {
  try {
    const response = await fetch("http://api/v1/events");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
  }
};

export const getEventByID = async (eventID: number ) => {
  try {
    const response = await fetch(`http://api/v1/events/${eventID}`);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
  }
};

export const getMockEvents = async () => {
  try {
    const data = events;
    return data;
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
  }
};

export const getMockEventsByID = async (eventID: number) => {
  try {
    const ev = events.find(e => e.id == eventID);
    return ev;
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
  }
}

export const addToFavourite = async (eventID: number) => {
  const stored = localStorage.getItem(FAVOURITES_KEY);
  const favourites: AppEvent[] = stored ? JSON.parse(stored) : [];

  const evToAdd = events.find(e => e.id === eventID);
  if (evToAdd && !favourites.some(e => e.id === eventID)) {
    favourites.push(evToAdd);
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  }
};

export const getFavouriteEvents = async (): Promise<AppEvent[]> => {
  try {
    const stored = localStorage.getItem(FAVOURITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Errore nel recupero dei preferiti:", error);
    return [];
  }
};

export const removeFromFavourite = async (eventID: number) => {
  const stored = localStorage.getItem(FAVOURITES_KEY);
  let favourites: AppEvent[] = stored ? JSON.parse(stored) : [];

  favourites = favourites.filter(e => e.id !== eventID);
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
};

export const isFavourite = (eventID: number): boolean => {
  const stored = localStorage.getItem(FAVOURITES_KEY);
  if (!stored) return false;
  const favourites: AppEvent[] = JSON.parse(stored);
  return favourites.some(e => e.id === eventID);
};

const favouriteEvents: AppEvent[] = []

const events: AppEvent[] = [
      {
        id: 1,
        title: "Concerto Jazz in Piazza",
        date: "2025-08-15",
        time: "21:00",
        location: "Piazza del Comune, Milano",
        imageUrl: "https://example.com/images/jazz-concert.jpg",
        description:
          "Una serata all'insegna del jazz con artisti internazionali.",
        eventType: "Concerto",
        price: "Gratis",
        cta: "Scopri di più",
      },
      {
        id: 2,
        title: "Mostra d’Arte Contemporanea",
        date: "2025-08-20",
        time: "10:00",
        location: "Galleria d’Arte Moderna, Roma",
        imageUrl: "https://example.com/images/arte-contemporanea.jpg",
        description: "Esposizione di opere di artisti emergenti italiani.",
        eventType: "Mostra",
        price: "",
        cta: "Acquista biglietto",
      },
      {
        id: 3,
        title: "Corso di Fotografia Base",
        date: "2025-08-22",
        time: "15:00",
        location: "Centro Culturale, Torino",
        imageUrl: "https://example.com/images/corso-fotografia.jpg",
        description: "Impara le basi della fotografia con esperti del settore.",
        eventType: "Workshop",
        price: "50€",
        cta: "Iscriviti ora",
      },
      {
        id: 4,
        title: "Partita di Calcio Amatoriale",
        date: "2025-08-18",
        time: "18:00",
        location: "Stadio Comunale, Firenze",
        imageUrl: "https://example.com/images/calcio.jpg",
        description: "Incontro amichevole tra squadre locali.",
        eventType: "Sport",
        price: "Gratis",
        cta: "Partecipa",
      },
    ];