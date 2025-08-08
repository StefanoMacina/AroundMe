import { useEffect, useState } from 'react';
import SharedPageLayout from '../../components/shared/SharedComponent';
import './Favourites.css';
import { AppEvent } from '../../interfaces/interfaces';
import EventCard from '../../components/eventCard/EventCard';
import { getFavouriteEvents } from '../../service/eventService';
import { useIonViewWillEnter } from '@ionic/react';

const Favourites: React.FC = () => {
  const [events, setEvents] = useState<AppEvent[]>([]);

  useIonViewWillEnter(() => {
    fetchEvents();
  });

   const fetchEvents = async () => {
        const data = await getFavouriteEvents();
        console.log(data)
        if (data) {
          setEvents(data);
        }
      };

  useEffect(() => {
    fetchEvents();
  },[])

  return (
    <SharedPageLayout title="Favourites" cssClass="favourites-page">
      {events.map((event) => (
        <EventCard event={event} showAddToFav={false} key={event.id} />
      ))}
    </SharedPageLayout>
  );
};

export default Favourites;
