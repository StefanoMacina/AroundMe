import React, { useState, useEffect, useRef } from "react";
import { IonItem, IonRippleEffect, IonSearchbar, IonList, IonLabel, IonButton, IonCheckbox, IonIcon } from "@ionic/react";
import './searchList.css'
import { chevronUpOutline } from "ionicons/icons";


interface SearchListProps {
  label: string;
}

export default function SearchList({ label }: SearchListProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [filteredItems, setFilteredItems] = useState<string[]>([]);

  const items = ["Elemento 1", "Elemento 2", "Elemento 3", "Elemento 4", "Elemento 5"];

  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFilteredItems(
      items.filter(i => i.toLowerCase().includes(searchText.toLowerCase()))
    );
  }, [searchText]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowPopup(false);
      }
    }
    if (showPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPopup]);

  return (
    <>
      <IonItem button onClick={() => setShowPopup(true)}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          padding: "0.2rem"
        }}>
          <p>{label}</p>
          <div style={{display: "flex", justifyContent:"center", alignItems: "center"}}><IonIcon slot="icon-only" icon={chevronUpOutline}></IonIcon></div>
        </div>
        <IonRippleEffect />
      </IonItem>

      {showPopup && (
        <>
          <div className="overlay" />
          <div className="popup" ref={popupRef}>
            <IonSearchbar 
              value={searchText} 
              onIonChange={e => setSearchText(e.detail.value!)} 
              debounce={300} 
              placeholder="Cerca..."
              
            />
            <IonList>
              {filteredItems.length > 0 ? (
                filteredItems.map((item, i) => (
                  <IonItem>
                    <IonCheckbox  key={i} onClick={() => {
                      console.log("Selezionato:", item);
                      setSearchText("");
                    }}>
                    <IonLabel>{item}</IonLabel>
                      </IonCheckbox>
                    </IonItem>
                ))
              ) : (
                <IonItem>
                  <IonLabel>Nessun risultato</IonLabel>
                </IonItem>
              )}
            </IonList>
            <IonButton onClick={() => setShowPopup(false)} expand="block" color="primary" style={{marginTop: "10px"}}>
              Applica
            </IonButton>
          </div>
        </>
      )}
    </>
  );
}
