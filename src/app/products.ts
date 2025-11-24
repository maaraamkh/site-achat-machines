export interface Product {
    id: number;
    name: string;
    img: string;
    desc: string;
    price: number;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Ordinateur portable', img: 'assets/images/ordinateur.jpg', desc: 'Ordinateur performant pour tous vos besoins.', price: 1200 },
  { id: 2, name: 'Imprimante multifonction', img: 'assets/images/imprimante.jpg', desc: 'Imprimante rapide et efficace.', price: 400 },
  { id: 3, name: 'Machine à laver', img: 'assets/images/machine-laver.jpg', desc: 'Machine à laver automatique.', price: 900 },
  { id: 4, name: 'Tablette', img: 'assets/images/tablette.jpg', desc: 'Tablette légère et rapide.', price: 600 },
  { id: 5, name: 'Machine à café', img: 'assets/images/machine-cafe.jpg', desc: 'Machine à café automatique.', price: 250 },
  { id: 6, name: 'Casque audio Bluetooth', img: 'assets/images/casque-bluetooth.jpg', desc: 'Casque confortable avec son cristallin.', price: 150 },
  { id: 7, name: 'Enceinte portable', img: 'assets/images/enceinte-portable.jpg', desc: 'Enceinte compacte et puissante.', price: 120 },
  { id: 8, name: 'Smartphone', img: 'assets/images/smartphone.jpg', desc: 'Smartphone dernier cri avec écran HD.', price: 1800 },
  { id: 9, name: 'Clavier mécanique', img: 'assets/images/clavier-mecanique.jpg', desc: 'Clavier pour gamers et professionnels.', price: 220 },
  { id: 10, name: 'Souris ergonomique', img: 'assets/images/souris-ergonomique.jpg', desc: 'Souris confortable pour un usage prolongé.', price: 80 },
  { id: 11, name: 'Téléviseur LED 55"', img: 'assets/images/tv-led.jpg', desc: 'TV haute définition avec smart TV intégré.', price: 2500 },
  { id: 12, name: 'Réfrigérateur', img: 'assets/images/refrigerateur.jpg', desc: 'Réfrigérateur moderne et économique.', price: 3000 },
];
