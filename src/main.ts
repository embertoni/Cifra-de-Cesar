import './style.css';
import referenceImage from '../cifra-de-cesar.jpeg?url';

const image = document.querySelector<HTMLImageElement>('#reference-image');
if (image) image.src = referenceImage;
