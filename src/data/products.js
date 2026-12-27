export const products = [
  {
    id: 'original-pressed',
    tag: 'Signature',
    category: 'Cold-Pressed',
    name: 'Fraisea Original Pressed',
    shortDesc:
      'Pure ruby strawberry juice pressed gently from peak-harvest berries for velvety body and bright natural sweetness.',
    fullDesc:
      'Our flagship expression captures the fleeting sweetness of sun-ripened strawberries in their purest form. Cold-pressed within hours of harvest and bottled raw with zero added sugar, every pour delivers crisp garden aromatics and a clean, refreshing finish.',
    image: '/images/product-original.jpg',
    basePrice: 8.5,
    featured: true,
    notes: ['Ripe Strawberry', 'Silky Pulp', 'Zero Added Sugar'],
    serving: 'Serve chilled at 4°C over crystal ice with a fresh mint sprig.',
    sizes: [
      { label: '250 ml', price: 6.5 },
      { label: '500 ml', price: 8.5 },
      { label: '750 ml', price: 11.5 },
    ],
  },
  {
    id: 'mint-infusion',
    tag: 'Botanical',
    category: 'Infused Elixir',
    name: 'Mint Garden Infusion',
    shortDesc:
      'Hand-crushed spearmint leaves steeped in chilled strawberry juice for a crisp, uplifting botanical refreshment.',
    fullDesc:
      'Bright, cooling, and effortlessly balanced. We pair our slow-pressed ruby strawberries with freshly picked garden mint leaves, creating a vibrant botanical infusion ideal for sunlit afternoons and table pairings.',
    image: '/images/product-mint.jpg',
    basePrice: 9.0,
    featured: false,
    notes: ['Garden Spearmint', 'Bright Acidity', 'Crisp Finish'],
    serving: 'Pour straight over large ice cubes and garnish with a strawberry half.',
    sizes: [
      { label: '250 ml', price: 7.0 },
      { label: '500 ml', price: 9.0 },
      { label: '750 ml', price: 12.0 },
    ],
  },
  {
    id: 'ruby-reserve',
    tag: 'Limited Harvest',
    category: 'Single-Orchard',
    name: 'Ruby Splash Reserve',
    shortDesc:
      'Small-batch early-summer berries pressed for intense crimson color, lush aroma, and a sparkling bright lift.',
    fullDesc:
      'Inspired by the vibrant energy of our signature splash, Ruby Splash Reserve is crafted from our rarest early-season strawberries. Rich in natural fruit nectar with a delicate refreshing sparkle, it turns any glass into a celebration.',
    image: '/images/product-sparkling.jpg',
    basePrice: 10.5,
    featured: false,
    notes: ['Early-Harvest Berry', 'Lush Aroma', 'Chilled Refreshment'],
    serving: 'Enjoy ice-cold in a tall fluted glass to preserve its lively aroma.',
    sizes: [
      { label: '250 ml', price: 8.0 },
      { label: '500 ml', price: 10.5 },
      { label: '750 ml', price: 14.0 },
    ],
  },
]
