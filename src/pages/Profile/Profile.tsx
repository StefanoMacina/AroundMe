import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import SharedComponent from '../../components/shared/SharedComponent';
import './Profile.css';
import SharedPageLayout from '../../components/shared/SharedComponent';

const Profile: React.FC = () => {
  return (
    <SharedPageLayout title="Profile" cssClass="profile-page">
      <div className="profile-content">
        <h2>Contenuto della pagina Profile</h2>
        {/* Metti qui il contenuto specifico del profilo */}
      </div>
    </SharedPageLayout>
  );
};

export default Profile;
