import { BlurText } from './reactbits/BlurText';
const CATEGORIES = [
  {
    idx: '01',
    name: 'Fresh produce',
    copy: "From fresh vegetables and peppers to fruits and everyday food staples. A good place to start when you're stocking up for the home.",
    img: '/images/category-fresh-produce.jpg',
    alt: 'Sacks of onions and produce at a market stall',
  },
  {
    idx: '02',
    name: 'Cooked food',
    copy: "Sometimes you come to the market hungry. Find breakfast, freshly prepared meals, grills and snacks while you're here.",
    img: '/images/category-cooked-food.jpg',
    alt: 'Pots of cooked food and fried snacks at a food stall',
  },
  {
    idx: '03',
    name: 'Crafts and household',
    copy: 'The everyday things that make a house a home. Explore baskets, fabrics and useful household items.',
    img: '/images/category-crafts-household.jpg',
    alt: 'Woven baskets and fabrics stacked outside a stall',
  },
  {
    idx: '04',
    name: 'Services',
    copy: 'Need something fixed, adjusted or made? Find everyday services like tailoring and repairs while the market is open.',
    img: '/images/category-services.jpg',
    alt: 'A tailor sewing at his machine in a market shop',
  },
];

export function Categories() {
  return (
    <section id="categories">
      <div className="sec-head"><BlurText text="Categories" /></div>
      {CATEGORIES.map((cat) => (
        <article className="cat" key={cat.idx}>
          <span className="counter idx">{cat.idx}</span>
          <div>
            <h3>{cat.name}</h3>
            <p>{cat.copy}</p>
          </div>
          <div className="cat-img-wrap"><img src={cat.img} alt={cat.alt} /></div>
        </article>
      ))}
    </section>
  );
}
