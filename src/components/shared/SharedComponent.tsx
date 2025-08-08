import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import { funnelOutline } from "ionicons/icons";
import { ReactNode } from "react";
import "./SharedComponent.css";

interface SharedPageLayoutProps {
  title: string;
  cssClass?: string;
  children?: ReactNode;
  showBackButton?: boolean;
  backButtonText?: string;
  defaultHref?: string;
  showSearchBar?: boolean;
  showToggleFavorites?: boolean;
  showTitle?: boolean;
  hasIconButton?: boolean;
  buttonSlot?: string;
  buttonSlotIcon?: string;
  onIconButtonClick?: () => void;
  
}
const SharedPageLayout: React.FC<SharedPageLayoutProps> = ({
  title,
  cssClass,
  children,
  showBackButton = false,
  backButtonText = "Back",
  defaultHref = "/events",
  showTitle = true,
  showToggleFavorites = false,
  hasIconButton = false,
  buttonSlot = "end",
  buttonSlotIcon = funnelOutline,
  onIconButtonClick,

}) => {
  return (
    <IonPage className={cssClass}>
      <IonHeader>
        <IonToolbar>
          {showBackButton && (
            <IonButtons slot="start">
              <IonBackButton text={backButtonText} defaultHref={defaultHref} />
            </IonButtons>
          )}
          
          {showTitle && (
            <IonTitle>{title}</IonTitle>
          )}
          
          {hasIconButton && (
            <IonButtons slot={buttonSlot}>
              <IonButton onClick={onIconButtonClick}>
                <IonIcon slot="icon-only" icon={buttonSlotIcon}></IonIcon>
              </IonButton>
            </IonButtons>
          )}

        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {!showBackButton && (
          <IonHeader collapse="condense">
            <IonToolbar>
              <IonTitle size="large">{title}</IonTitle>
            </IonToolbar>
          </IonHeader>
        )}
        {children}
      </IonContent>
    </IonPage>

    
  );
};

export default SharedPageLayout;
