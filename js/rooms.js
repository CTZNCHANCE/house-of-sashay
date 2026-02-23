/* ═══════════════════════════════════════════════════════
   HOUSE OF SASHAY — Room Data
   The 10 rooms of the brownstone
   ═══════════════════════════════════════════════════════ */

export const ROOMS = [
    {
        id: 'the-kitchen',
        name: 'The Kitchen',
        numeral: 'I',
        theme: 'Nourishment, Recipes, Organic Food',
        cssClass: 'room--kitchen',
        colorAccent: '#D4A06A',
        tagline: 'Where nourishment begins',
        image: '/images/kitchen-painting.png',
        description: 'Dutch Golden Age feast scenes meet modern organic living. Recipes, curated food products, and the rituals that feed body and soul.',
        artReference: 'Pieter Claesz still lifes, Vermeer domestic light',
        contentTypes: ['Articles', 'Curated food products', 'Rituals'],
        sampleContent: [
            { type: 'article', title: 'The Art of Bone Broth', tag: 'RITUAL', excerpt: 'An ancient practice restored — the slow, sacred act of nourishment.' },
            { type: 'product', title: 'Himalayan Pink Salt Set', tag: 'HOS APPROVED', brand: 'Sacred Harvest Co.' },
            { type: 'article', title: 'Sunday Morning Elixirs', tag: 'RECIPE', excerpt: 'Golden turmeric lattes and adaptogenic tonics for intentional mornings.' },
        ]
    },
    {
        id: 'the-bathroom',
        name: 'The Bathroom',
        numeral: 'II',
        theme: 'Self-Care, Beauty, Chemical-Free',
        cssClass: 'room--bathroom',
        colorAccent: '#8E6AA0',
        tagline: 'Where ritual meets reflection',
        description: 'Pre-Raphaelite water scenes and Ophelia energy. Self-care as sacred ritual — chemical-free beauty, hair care research, and wellness practices vetted for the people you love.',
        artReference: 'Waterhouse, Klimt\'s gold-leaf intimacy',
        contentTypes: ['Product reviews', 'Hair care research', 'Wellness'],
        sampleContent: [
            { type: 'article', title: 'The Chemical-Free Hair Journey', tag: 'INVESTIGATION', excerpt: 'Why truly clean hair care is harder to find than you think.' },
            { type: 'product', title: 'Rose & Frankincense Body Oil', tag: 'ORGANIC', brand: 'Anointed Botanicals' },
            { type: 'article', title: 'Bath Ritual Guide', tag: 'WELLNESS', excerpt: 'Transform your bathroom into a Pre-Raphaelite sanctuary.' },
        ]
    },
    {
        id: 'the-study',
        name: 'The Study',
        numeral: 'III',
        theme: 'Knowledge, Learning, Thought Leadership',
        cssClass: 'room--study',
        colorAccent: '#8B6914',
        tagline: 'Where minds gather',
        description: 'Old library atmosphere — leather, parchment, and candlelight on books. Book recommendations, prose, poetry, thought leadership, and the kind of knowledge that comes from living it.',
        artReference: 'Rembrandt\'s scholars, Vermeer\'s letter readers',
        contentTypes: ['Book recommendations', 'Prose', 'Poetry', 'Reports'],
        sampleContent: [
            { type: 'article', title: 'Required Reading: February', tag: 'BOOK LIST', excerpt: 'Five books that shaped how we see fabulousness, ritual, and resistance.' },
            { type: 'article', title: 'On Building a House', tag: 'ESSAY', excerpt: 'The founder\'s meditation on brownstones, heritage, and creating space.' },
        ]
    },
    {
        id: 'the-closet',
        name: 'The Closet',
        numeral: 'IV',
        theme: 'Fashion, Style, Self-Expression',
        cssClass: 'room--closet',
        colorAccent: '#D4A574',
        tagline: 'Where style becomes armor',
        description: 'Fashion editorial at its most dramatic. Runway as altar, closet as arsenal. Outfit curation, sustainable fashion, and the power of dressing as an act of identity.',
        artReference: 'Helmut Newton meets LaChapelle',
        contentTypes: ['Outfit curation', 'Sustainable fashion'],
        sampleContent: [
            { type: 'article', title: 'The Capsule Wardrobe Myth', tag: 'OPINION', excerpt: 'Why maximalism might be the most sustainable fashion statement.' },
            { type: 'product', title: 'Handwoven Kente Wrap', tag: 'HOS APPROVED', brand: 'Diaspora Threads' },
        ]
    },
    {
        id: 'the-studio',
        name: 'The Studio',
        numeral: 'V',
        theme: 'Art, Creativity, Entrepreneurship',
        cssClass: 'room--studio',
        colorAccent: '#E8654A',
        tagline: 'Where creation happens',
        description: 'The artist\'s workshop in full creative chaos. Paint splashes, works in progress, maker spotlights. Micro-documentaries, artist features, and the messy, beautiful process of making.',
        artReference: 'Frida Kahlo\'s maximalism, Basquiat\'s energy',
        contentTypes: ['Micro-documentaries', 'Artist spotlights'],
        sampleContent: [
            { type: 'article', title: 'Maker Spotlight: Nia Ceramics', tag: 'DOCUMENTARY', excerpt: 'Inside the Atlanta studio where ancestral clay techniques meet contemporary form.' },
            { type: 'article', title: 'The Entrepreneur\'s Altar', tag: 'BUSINESS', excerpt: 'Building a brand when the brand is your life.' },
        ]
    },
    {
        id: 'the-ballroom',
        name: 'The Ballroom',
        numeral: 'VI',
        theme: 'LGBTQ+ Community, Vogue, Dance',
        cssClass: 'room--ballroom',
        colorAccent: '#FF1493',
        tagline: 'Where fabulousness reigns supreme',
        image: '/images/ballroom-painting.png',
        description: 'Maximum fabulousness. The parlor floor of the House — dedicated to celebrating LGBTQ+ community through the lens of vogue, dance, ballroom culture, and unapologetic self-expression.',
        artReference: 'Ballroom culture photography, LaChapelle, Lil Nas X visuals',
        contentTypes: ['Dance culture', 'Ballroom spotlights', 'Fabulousness'],
        sampleContent: [
            { type: 'article', title: 'Category Is: Legendary', tag: 'CULTURE', excerpt: 'The houses, the walks, the scores — ballroom as America\'s most fabulous art form.' },
            { type: 'article', title: 'Vogue as Vocabulary', tag: 'MOVEMENT', excerpt: 'How ballroom dance speaks what words cannot.' },
        ]
    },
    {
        id: 'the-living-room',
        name: 'The Living Room',
        numeral: 'VII',
        theme: 'Gathering, Conversation, Community',
        cssClass: 'room--living-room',
        colorAccent: '#D4956C',
        tagline: 'Where community lives',
        description: 'The warmest room in the house. Intimate salon gatherings, facilitated conversations, and the art of communion. This is where the House comes alive with voices.',
        artReference: 'Mary Cassatt\'s interiors, Renoir\'s gatherings',
        contentTypes: ['Live chats', 'Discussions', 'Community hub'],
        sampleContent: [
            { type: 'article', title: 'Jubilee: On Raising Children', tag: 'DISCUSSION', excerpt: 'A multi-voice conversation on modern parenthood, identity, and joy.' },
            { type: 'article', title: 'Community Spotlight: March', tag: 'COMMUNITY', excerpt: 'Voices from the House — member stories and shared moments.' },
        ]
    },
    {
        id: 'the-garden',
        name: 'The Garden',
        numeral: 'VIII',
        theme: 'Growth, Nature, Sustainability',
        cssClass: 'room--garden',
        colorAccent: '#7A9E7E',
        tagline: 'Where growth takes root',
        description: 'The secret garden — overgrown beauty where nature reclaims architecture. Plant care, sustainable living, eco-conscious products, and the patience that growth requires.',
        artReference: 'Monet\'s gardens, Pre-Raphaelite pastoral',
        contentTypes: ['Plant care', 'Sustainable living', 'Eco-products'],
        sampleContent: [
            { type: 'product', title: 'Indoor Herb Garden Kit', tag: 'BIODEGRADABLE', brand: 'Rooftop Roots' },
            { type: 'article', title: 'The Brownstone Garden', tag: 'GROWING', excerpt: 'Turning concrete and brick into something that blooms.' },
        ]
    },
    {
        id: 'the-gym',
        name: 'The Gym',
        numeral: 'IX',
        theme: 'Fitness, Movement, Active Living',
        cssClass: 'room--gym',
        colorAccent: '#7A9E7E',
        tagline: 'Where bodies move as art',
        description: 'Classical athletic sculpture meets modern movement. Bodies in motion as art form — wellness routines, movement content, and the Mother Trucker line for mothers on the move.',
        artReference: 'Greek/Roman athletics, sculptural form',
        contentTypes: ['Wellness routines', 'Movement content', 'Mother Trucker'],
        sampleContent: [
            { type: 'product', title: 'Mother Trucker CBD Relief Cream', tag: 'MOM SAFE', brand: 'Mother Trucker' },
            { type: 'article', title: 'Movement as Medicine', tag: 'WELLNESS', excerpt: 'Redefining fitness as self-care, not punishment.' },
        ]
    },
    {
        id: 'the-store',
        name: 'The Store',
        numeral: 'X',
        theme: 'Shopping, Curated Products',
        cssClass: 'room--store',
        colorAccent: '#C8956C',
        tagline: 'Where curation becomes art',
        description: 'Not a storefront — a gallery. Every product is a sacred object, vetted and presented with the story of the maker behind it. Products are meta-tagged by room, so your discoveries connect back to the rest of the House.',
        artReference: 'Dutch Golden Age still life, gallery exhibition',
        contentTypes: ['Curated products', 'Story-driven product pages'],
        sampleContent: [
            { type: 'product', title: 'Shea & Lavender Body Butter', tag: 'HOS APPROVED', brand: 'Melanin Rituals' },
            { type: 'product', title: 'Hand-Poured Soy Candle Set', tag: 'ORGANIC', brand: 'Harlem Wick Co.' },
            { type: 'product', title: 'Ancestral Spice Collection', tag: 'CHEMICAL-FREE', brand: 'Root & Bloom' },
        ]
    }
];
