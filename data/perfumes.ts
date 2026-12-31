import type { StaticImageData } from "next/image";
import bleuDeChanelPhoto from "@/public/perfumes/bleu_de_chanel.jpg";
import bluPhoto from "@/public/perfumes/blu.jpg";
import nauticaPhoto from "@/public/perfumes/nautica_voyage.jpg";
import sauvagePhoto from "@/public/perfumes/sauvage.jpg";
import valentinoPhoto from "@/public/perfumes/valentino.jpg";
import versacePhoto from "@/public/perfumes/versace_eros.jpg";

export type Perfume = { name: string; price: number; photo: StaticImageData };

// Sample data, the same as in the mobile app, until there is a backend.
const blu: Perfume = { name: "Blu", price: 7200, photo: bluPhoto };
const valentino: Perfume = { name: "Valentino", price: 15700, photo: valentinoPhoto };
const bleuDeChanel: Perfume = { name: "Bleu de Chanel", price: 21400, photo: bleuDeChanelPhoto };
const versaceEros: Perfume = { name: "Versace Eros", price: 6800, photo: versacePhoto };
export const sauvage: Perfume = { name: "Sauvage", price: 24000, photo: sauvagePhoto };
export const nauticaVoyage: Perfume = { name: "Nautica Voyage", price: 5500, photo: nauticaPhoto };

export const bestsellers = [blu, valentino];
export const morePerfumes = [sauvage, bleuDeChanel, versaceEros, nauticaVoyage];

/** 21400 becomes "Rs 21,400". */
export const formatPrice = (price: number) => `Rs ${price.toLocaleString("en-US")}`;
