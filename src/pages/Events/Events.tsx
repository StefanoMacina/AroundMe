import {
  IonButton,
  IonButtons,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonItem,
  IonItemDivider,
  IonItemGroup,
  IonLabel,
  IonList,
  IonModal,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import { OverlayEventDetail } from "@ionic/react/dist/types/components/react-component-lib/interfaces";
import { useEffect, useRef, useState } from "react";
import EventCard from "../../components/eventCard/EventCard";
import SearchList from "../../components/searchList/SearchList";
import SharedPageLayout from "../../components/shared/SharedComponent";
import { AppEvent } from "../../interfaces/interfaces";
import { getMockEvents } from "../../service/eventService";
import "./Events.css";

const Events: React.FC = () => {
  const filtersConfig = [
    {
      title: "Tipo di evento",
      items: [
        { type: "checkbox", label: "Concerto" },
        { type: "checkbox", label: "Mostra" },
        { type: "checkbox", label: "Workshop" },
        { type: "checkbox", label: "Sport" },
      ],
    },
    {
      title: "Località",
      items: [{ type: "search", label: "Location" }],
    },
    {
      title: "Data",
      items: [
        { type: "checkbox", label: "Oggi" },
        { type: "checkbox", label: "Domani" },
        { type: "checkbox", label: "Dopodomani" },
        { type: "checkbox", label: "Questa settimana" },
        { type: "checkbox", label: "Questo mese" },
      ],
    },
    {
      title: "Prezzo",
      items: [{ type: "checkbox", label: "Solo eventi gratuiti" }],
    },
  ];

  const [events, setEvents] = useState<AppEvent[]>([]);
  const modal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonInputElement>(null);
  const [message, setMessage] = useState("");

  function confirm() {
    modal.current?.dismiss(input.current?.value, "confirm");
  }

  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  function onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === "confirm") {
      setMessage(`Filtro applicato: ${event.detail.data}`);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const data = await getMockEvents();
    if (data) {
      setEvents(data);
    }
  };

  return (
    <>
      <SharedPageLayout
        title="Events"
        cssClass="events-page"
        hasIconButton
        showTitle={true}
        onIconButtonClick={() => modal.current?.present()}
      >
        {events.map((event) => (
          <EventCard event={event} key={event.id} />
        ))}
      </SharedPageLayout>

      <IonModal ref={modal} onWillDismiss={onWillDismiss}>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton onClick={() => modal.current?.dismiss()}>
                Cancel
              </IonButton>
            </IonButtons>
            <IonTitle>Filtra eventi</IonTitle>
            <IonButtons slot="end">
              <IonButton strong={true} onClick={confirm}>
                Applica
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <IonList>
            {filtersConfig.map((section, idx) => (
              <IonItemGroup key={idx}>
                <IonItemDivider>
                  <IonLabel>{section.title}</IonLabel>
                </IonItemDivider>

                {section.items.map((item, i) => {
                  if (item.type === "checkbox") {
                    return (
                      <IonItem key={i}>
                        <IonCheckbox labelPlacement="end">
                          {item.label}
                        </IonCheckbox>
                      </IonItem>
                    );
                  }
                  if (item.type === "search") {
                    return <SearchList key={i} label={item.label} />;
                  }
                  return null;
                })}
              </IonItemGroup>
            ))}
          </IonList>
        </IonContent>
      </IonModal>
    </>
  );
};

export default Events;
