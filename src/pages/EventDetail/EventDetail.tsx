import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; 
import { AppEvent } from "../../interfaces/interfaces";
import { getMockEventsByID } from "../../service/eventService";
import SharedPageLayout from "../../components/shared/SharedComponent";

export default function EventDetail() {
  const { id } = useParams<{ id: string }>(); 
  const [event, setEvent] = useState<AppEvent | undefined>(undefined);

  useEffect(() => {
    const fetchEvent = async () => {
      const eventID = parseInt(id!, 10);
      const data = await getMockEventsByID(eventID);
      if (data) {
        setEvent(data);
      }
    };
    fetchEvent();
  }, [id]);

  if (!event) {
    return (
      <SharedPageLayout 
        title="Loading..." 
        showBackButton={true}
        cssClass="event-detail-page"
      >
        <div className="loading-container">
          <p>Loading event details...</p>
        </div>
      </SharedPageLayout>
    );
  }

  return (
    <SharedPageLayout 
      title={event.title} 
      showBackButton={true}
      backButtonText=""
      defaultHref="/events"
      cssClass="event-detail-page"
    >
      <div className="event-detail-content">
        <h1>{event.title}</h1>
        <p>{event.description}</p>
        {/* Aggiungi altri dettagli dell'evento qui */}
      </div>
    </SharedPageLayout>
  );
}