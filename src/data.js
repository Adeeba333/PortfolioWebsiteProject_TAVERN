export const NEWS = [
    { id: 1, tag: 'Spotlight', 
        title: 'Five small studios worth following' },
    { id: 2, tag: 'Guide', 
        title: 'Build a backlog you will actually finish' },
    { id: 3, tag: 'Hardware', 
        title: 'Handheld PCs: what to check before buying' },
    { id: 4, tag: 'Co-op', 
        title: 'Co-op games for a long weekend' },
    { id: 5, tag: 'Community', 
        title: 'How to run a friendly game night' },
]
export const gameNews = (g) => [
    { id: 1, tag: 'Community', 
        title: `${g.name}: what players are talking about` },
    { id: 2, tag: 'Guide', 
        title: `Getting started in ${g.name}` },
    { id: 3, tag: 'Spotlight', 
        title: `Fan creations inspired by ${g.name}` },
]
export const merchFor = (g) => [
    ['poster', 'art poster', '$18'], 
    ['t-shirt', 't-shirt', '$28'], 
    ['mug', 'mug', '$14'], 
    ['figuruine', 'collector figure', '$45'],
].map(([k, n, price]) => ({ id: `${g.id}-${k}`, gameId: g.id, name: `${g.name} ${n}`, price }))
export const TAGS = ['Game', 'Character', 'Community', 'Fandom', 'Merch']
export const HOSTS = ['EmberKnight', 'MossyBard', 'RogueWren', 'TankardTom', 'IronMaid', 'LuteLord']
export const SEED_REVIEWS = [
    {   id: 's1', 
        uid: 'seed', 
        author: 'TankardTom', 
        tag: 'Game', 
        subject: 'Sample review', 
        rating: 5, 
        text: `I've had a great time exploring this game!
            The gameplay is engaging, the visuals are impressive, and the overall experience keeps you coming back for more.
            I especially enjoyed how the game combines fun challenges with an immersive atmosphere.
            Whether you're playing to relax or test your skills, it's definitely worth giving a try.`,
        at: 1763700000000 ,
        id: 's2', 
        uid: 'seed', 
        author: 'MossyBard', 
        tag: 'Fandom', 
        subject: 'Sample fandom note', 
        rating: 4, 
        text: 'Tags let you review games, characters, communities, fandoms and merch.', 
        at: 1763600000000 },
]