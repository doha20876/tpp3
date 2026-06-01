import image1 from './image1.jpg';
import image2 from './image2.jpg';
import image3 from './image3.jpg';

function Galerie() {

  return (

    <div>

      <img src={image1} alt="img1" width="150" />

      <img src={image2} alt="img2" width="150" />

      <img src={image3} alt="img3" width="150" />

    </div>

  );
}

export default Galerie;