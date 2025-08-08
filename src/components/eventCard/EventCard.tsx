import {
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { AppEvent } from "../../interfaces/interfaces";
import { heartOutline, heart } from "ionicons/icons";
import { useEffect, useState } from "react";
import { addToFavourite, isFavourite, removeFromFavourite } from "../../service/eventService";

interface EventCardProps {
  event: AppEvent;
  showAddToFav?: boolean
}

const EventCard: React.FC<EventCardProps> = ({ event, showAddToFav = true }) => {
  const [favourited, setFavourited] = useState(false);
  
  useEffect(() => {
    setFavourited(isFavourite(event.id));
  }, [event.id]);

  const handleToggleFavourite = async () => {
    if (favourited) {
      await removeFromFavourite(event.id);
      setFavourited(false);
    } else {
      await addToFavourite(event.id);
      setFavourited(true);
    }
  };

  return (
    <IonCard>
      <div style={{
        position: "relative"
      }}>
        <img
          alt="Silhouette of mountains"
          src="https://ionicframework.com/docs/img/demos/card-media.png"
          />
        <div style={{
          backgroundColor: "grey",
          padding: "0.2rem",
          borderRadius: "0.2rem",
          position: "absolute",
          top: 10,
          left: 10,
          color: "white"
        }}>
          {event.eventType}
        </div>
      </div>
      <IonCardHeader>
        <div 
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}>
          <IonCardTitle>{event.title}</IonCardTitle>
          {showAddToFav && (
          <IonButton aria-label="Favorite"  fill="clear" onClick={handleToggleFavourite}>
            <IonIcon slot="icon-only" icon={favourited ? heart : heartOutline} aria-hidden="true" />
          </IonButton>
          )}
        </div>

        <IonCardSubtitle>
          {event.date} - {event.time} | {event.location}
        </IonCardSubtitle>        
      </IonCardHeader>

      <IonCardContent>
        <p>{event.description}</p>
      </IonCardContent>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "0 16px 16px",
        }}
      >
        <p
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          {event.price}
        </p>
        <IonButton routerLink={`/eventDetails/${event.id}`} fill="solid">
          {event.cta || "SHOW MORE"} 
        </IonButton>
      </div>
    </IonCard>
  );
};

export default EventCard;
