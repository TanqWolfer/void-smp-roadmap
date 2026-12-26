/* ---------- THE PLAN ----------
   This is the only file you need for changing the roadmap. Open it on GitHub, click the pencil,
   change a text between the quotes and press "Commit changes". The page follows about a minute later.

   for: 'own'   = our normal world, no new dimension needed
        'calm'  = The Drift, new but nobody fights
        'fight' = The Hollow
   "lead" is the big thing of a month, "more" is everything else.
   If someone hides the lead of a month, the first thing under "more" takes its place.
   A link looks like this: [the words people see](https://the-address) */
const YEAR=[
{id:'jan',name:'January',title:'Getting ready',icon:'chest',bg:'#dfe9f5',ink:'#1c2740',pop:'#2456a6',
 lead:{for:'own',name:'Two votes.',text:"The Hollow comes first, then The Drift. If you say yes, we start building. If you say no, our normal world gets that time instead."},
 more:[
  {for:'own',name:'Time capsule',when:'January 31',text:"Put in one item and a letter to yourself. We bury it together, and nobody opens it before December."},
  {for:'own',name:'Graves',asked:1,text:"When you die, your stuff waits for you in a grave."},
  {for:'own',name:'Fewer false alarms',text:"A new version of our anti-cheat that stays calm when your internet doesn't."},
  {for:'own',name:'Ideas with votes',text:"Type /suggest in Discord to post an idea, and everyone can vote on it."}]},

{id:'feb',name:'February',title:'Small things first',icon:'heart',bg:'#f6cdd3',ink:'#3b1826',pop:'#a3214a',
 lead:{for:'own',name:'Your three favourites.',text:"We take the three ideas with the most votes from [the list below](#ideas) and put them in the game."},
 more:[
  {for:'own',name:'Duo week',when:'February 8 to 14',text:"Find a partner. Every day there's one small challenge for two."},
  {for:'own',name:'Market street',text:"A street at spawn with a plot for every shop. You still pay with diamonds, netherite and ores."},
  {for:'fight',name:'The first test',text:"A few of you try The Hollow before it opens and tell us what's broken."}]},

{id:'mar',name:'March',title:'The Hollow opens',icon:'portal',bg:'#2b1d22',ink:'#f6e9df',pop:'#ff8a5e',own:{bg:'#e2efad',ink:'#22330f',pop:'#96265c'},
 dim:['The Hollow',1,5],
 lead:{for:'fight',name:'The Awakening.',text:"It's our Overworld, after it died. Walk through the portal into the Ashen Forest, The Long Grass and the Glowroot Caverns, and find the first boss before it finds you."},
 more:[
  {for:'own',icon:'egg',name:'Egg hunt',when:'March 27 and 28',text:"Eggs are hidden all around spawn. Whoever finds the most wins."},
  {for:'fight',name:'Opening night',text:"Nobody has to go in alone. We all walk through the portal together."}]},

{id:'apr',name:'April',title:'All aboard',icon:'train',bg:'#bfe38c',ink:'#1d3310',pop:'#96265c',
 lead:{for:'own',name:'The server railway.',text:"One line from spawn to every base that wants a stop. You build your own station, as big or as silly as you like."},
 more:[
  {for:'own',name:'Something strange',when:'April 1',text:"Something will be different that day. We're not saying what."},
  {for:'own',name:'Build contest',text:"One theme, two weeks, and everyone votes. The winner picks the next theme."}]},

{id:'may',name:'May',title:'Where the sea was',icon:'anchor',bg:'#1c2b2f',ink:'#e4ede6',pop:'#f0c35a',own:{bg:'#9fd8f2',ink:'#0c2c44',pop:'#8f2c10'},
 dim:['The Hollow',2,5],
 lead:{for:'fight',name:'The Drowned World.',text:"Walk across the bottom of the Drained Ocean, between wrecks and bones. When you hear the bell, climb, because the tide is coming back."},
 more:[
  {for:'own',icon:'fish',name:'Fishing week',text:"Our own sea still has water in it. The biggest catch wins, and so does the strangest."},
  {for:'own',name:'Station tour',text:"We ride the whole railway together and vote for the best station."}]},

{id:'jun',name:'June',title:'The Drift opens',icon:'kite',bg:'#a9dcfa',ink:'#0d2a47',pop:'#a8231a',own:{bg:'#f9b98a',ink:'#3a1a12',pop:'#7a1f5c'},
 dim:['The Drift',1,2],
 lead:{for:'calm',name:'Up into the sky.',text:"Bright islands that move every week, so it's never the same place twice. Nothing up there attacks you, and if you fall, the wind carries you home with all your stuff."},
 more:[
  {for:'calm',name:'Kites for everyone',text:"That's how you get around. Pick your colours and jump."},
  {for:'own',icon:'fire',name:'The longest day',when:'June 21',text:"We sit around a campfire until the sun is gone and tell stories in voice chat."},
  {for:'own',name:'Half-time',text:"What's good, what's annoying, what's missing? You can still change the second half of the year."}]},

{id:'jul',name:'July',title:"Don't leave the light on",icon:'moth',bg:'#2d2142',ink:'#f3e8f4',pop:'#ffd36e',own:{bg:'#9ad882',ink:'#12300f',pop:'#6d240d'},
 dim:['The Hollow',3,5],
 lead:{for:'fight',name:'The Swarm.',text:"The mountains broke apart, and now they float. Mother Moth lives up there and flies at the brightest light she sees. That's probably your lantern."},
 more:[
  {for:'own',icon:'flag',name:'Summer games',text:"Boat race, parkour, elytra race and spleef, one evening each."},
  {for:'own',name:'Base swap',text:"Live in someone else's base for a week. Feed their cat."}]},

{id:'aug',name:'August',title:'Summer break',icon:'sun',bg:'#ffe09a',ink:'#3b2707',pop:'#0b628f',
 lead:{for:'own',name:'Nothing new, on purpose.',text:"No big update this month. We fix bugs, you finish your builds, and nobody falls behind."},
 more:[
  {for:'own',name:'Beach town',text:"We build one together by the sea. Everyone gets a house on the sand."},
  {for:'own',name:'Photo of the summer',text:"Post your best screenshot. The winner hangs at spawn."}]},

{id:'sep',name:'September',title:'Shhh',icon:'bell',bg:'#25333d',ink:'#e8f2f3',pop:'#8fe6ea',own:{bg:'#ecc96a',ink:'#35240a',pop:'#86290f'},
 dim:['The Hollow',4,5],
 lead:{for:'fight',name:'The Long Silence.',text:"In Frozen Silence every sound carries, and the things that live there listen to your mic. Behind it lies the Glass Desert, where you can't trust your own reflection."},
 more:[
  {for:'own',icon:'note',name:'Loud night',text:"After all that whispering, we play note-block music at spawn. Bring a song."},
  {for:'own',name:'The museum',text:"One thing from everyone: your first sword, a weird find, a model of your base."}]},

{id:'oct',name:'October',title:'The last lighthouse',icon:'light',bg:'#1b0f12',ink:'#fde8d8',pop:'#ff8a3c',own:{bg:'#f0964a',ink:'#35130a',pop:'#5a1230'},
 dim:['The Hollow',5,5],
 lead:{for:'fight',name:'The Last Light.',text:"The Rift opens on Halloween. The Last Keeper puts out every light you own, one by one, so win before the last one goes. When all 12 lighthouses are lit, something answers."},
 more:[
  {for:'own',icon:'pumpkin',name:'Trick or treat',when:'October 31',text:"Put a pumpkin at your door and a full chest behind it. We go from base to base."},
  {for:'fight',name:'Catch-up weekend',text:"Late to The Hollow? We help you through the first four chapters."}]},

{id:'nov',name:'November',title:'A piece of sky for everyone',icon:'isle',bg:'#1c2466',ink:'#eef0ff',pop:'#9ff0cb',own:{bg:'#d9c6a6',ink:'#2f2212',pop:'#7c2d12'},
 dim:['The Drift',2,2],
 lead:{for:'calm',name:'Your own island.',text:"The Hanging Orchard and the Star Reef join The Drift, and everyone gets a small island to build on. It's yours, and it never floats away."},
 more:[
  {for:'calm',name:'Open islands',text:"One evening when everybody can land on everybody's island."},
  {for:'own',icon:'pie',name:'The big dinner',text:"Everyone brings one dish to spawn. We eat, and we look at everything we built this year."}]},

{id:'dec',name:'December',title:'One year old',icon:'cake',bg:'#8f1c2c',ink:'#fff0e2',pop:'#ffd76a',
 lead:{for:'own',name:'Happy birthday.',when:'December 1',text:"The server opened on December 1, 2026. We celebrate with fireworks and a cake you can walk on."},
 more:[
  {for:'own',name:'The capsule opens',when:'December 1',text:"Everything we buried in January comes back up. Read your letter out loud, if you dare."},
  {for:'own',name:'Secret Santa',when:'December 18 to 24',text:"You draw a name and leave a present at their base without getting caught."},
  {for:'own',name:'Christmas video',text:"The second one, with everything you built in 2027."},
  {for:'own',name:'What about 2028?',text:"You vote on it before New Year's Eve."}]}
];

/* ideas without a date: the three with the most votes come in February */
const IDEAS=[
['backpack','Backpack',"A few extra slots on your back, and everyone can see it."],
['radio','Radio',"Voice chat with someone on the other side of the map."],
['diary','Diary',"Writes down where you've been. Asked for in mod-requests."],
['mail','Mailbox',"Send a letter or a package to someone who's offline."],
['camera','Camera',"Take a photo in the game and hang it on your wall."],
['roller','Paint roller',"Change the colour of blocks you already placed."],
['barrow','Wheelbarrow',"Move a full chest without emptying it first."],
['balloon','Hot-air balloon',"Slow, quiet, and it seats four."],
['pot','Kitchen',"Soup, pie and pizza, with real recipes."],
['fish','New fish',"Twenty of them, and a board at spawn for the biggest."],
['hat','Hats',"Only for looks. No armour, no powers."],
['petbed','Pet bed',"Your dog or cat wakes up there instead of dying."],
['board','Job board',"Need three stacks of quartz? Write down what you pay."],
['bag','Sleeping bag',"Sleep anywhere and keep your old spawn point."],
['zip','Zipline',"One rope, two towers, no walking."],
['chair','Chairs',"Sit on stairs and slabs. That's the whole idea."]
];

/* The Hollow | question | The Drift */
const VERSUS=[
["What is it?","Our Overworld, after it died","Islands in the sky that move every week"],
["Does anything attack you?","Yes, almost everything","No, nothing"],
["What if you die?","Your stuff waits in a grave only you can open","You can't. If you fall, the wind carries you home"],
["What do you do there?","Hunt bosses, search ruins, relight lighthouses","Fly kites, follow animals, build on your own island"],
["How big is it?","10 biomes, 24 mobs and 16 bosses","4 kinds of islands, 12 animals and no bosses"],
["What can you take home?","18 hidden items, blocks and decorations","Plants, blocks and decorations"],
["When?","March to October, in 5 chapters","June and November, in 2 parts"],
["Is it decided?","You're voting on it now","Not yet. You vote on it in January"]
];

const ISLES=[
['meadow','Kite Meadows','June',"Wide green islands with wind on every side. This is where you learn to fly."],
['falls','Waterfall Isles','June',"The water runs off the edge and never lands. Swim up it to reach the next island."],
['orchard','The Hanging Orchard','November',"The trees grow upside down under the islands. Pick the fruit as you fly past."],
['reef','The Star Reef','November',"At night the coral lights up, and so do the fish that swim through the air."]
];

const RULES=[
["Our normal world stays normal","Nothing from The Hollow or The Drift walks into it on its own."],
["You can skip everything new","Nothing you need is locked in a dimension."],
["Nothing beats netherite","New gear does different things. It doesn't have bigger numbers."],
["You never fight for your stuff","If you die, your items wait in a grave that only you can open."],
["Diamonds stay the money","Shops use diamonds, netherite and ores. There won't be coins."],
["It all comes with the modpack","When a big update lands, everyone updates once and can join again."]
];

const SAY=[
["Vote on The Hollow","The post is in the announcements channel. 🔥 means yes and ❌ means no."],
["Send your own idea","Write it in mod-requests. From January you can also type /suggest in Discord."],
["Tell us what you don't like","A no helps as much as a yes, and in June we ask everyone again."]
];

/* change this when you change something above */
const UPDATED="December 26, 2026";
