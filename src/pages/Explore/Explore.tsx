import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Explore.css';
import SharedComponent from '../../components/shared/SharedComponent';
import SharedPageLayout from '../../components/shared/SharedComponent';

const Explore: React.FC = () => {
  return (
    <SharedPageLayout title="Explore" cssClass="explore-page">
      <div className="explore-content">
        <h2>Contenuto della pagina Explore</h2>
        {/* Metti qui il contenuto specifico di explore */}
      </div>
    </SharedPageLayout>
  );
};

export default Explore;
