import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import Galerie from './Galerie';
import Notifications from './Notifications';
import ListeCourses from './ListeCourses';

function Accueil() {

  const courses = ["Lait", "Pain", "Fromage"];

  return (
    <div>

      <h2>Page d’accueil</h2>

      <Logo />

      <LecteurAudio />

      <Notifications />

      <Galerie />

      <ListeCourses items={courses} />

      <ListeTaches />

    </div>
  );
}

export default Accueil;