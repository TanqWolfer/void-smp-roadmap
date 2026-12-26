/* ---------- THE PLAN ----------
   This is the only file you need for changing the roadmap. Open it on GitHub, click the pencil,
   change a text between the quotes and press "Commit changes". The page follows about a minute later.
   Voidwatch takes the choices for its votes from here too, so change them before a vote starts.

   vote   what people choose between. The name is also what stands on the button in Discord.
   won    empty until the vote is over. Then write the winner here, spelled like in "vote":
          won:'The server railway'     or for February     won:'Radio, Hats, Zipline'
   more   smaller things that happen anyway

   world  only for a choice in another dimension: 'hollow' is The Hollow, 'unknown' is the second one
   needs  the choice disappears if an earlier vote went another way. ['jan','Yes'] = only if January said yes
   A link looks like this: [the words people see](https://the-address) */

/* people vote on the next month from this day to that day, until this hour */
const VOTING={year:2027,from:15,to:25,hour:20};

const YEAR=[
{id:'jan',name:'January',title:'The Hollow, yes or no?',won:'',
 open:1,how:"You can vote now. The post is in our announcements channel, 🔥 means yes and ❌ means no.",
 vote:[
  {icon:'portal',name:'Yes',text:"We start building our first new dimension. A few of you test it in February, and it opens in March."},
  {icon:'grass',name:'No',text:"The Hollow disappears from this page. Our normal world gets that time, and March goes to the best idea from /suggest."}],
 more:[
  {name:'Time capsule',when:'January 31',text:"Put in one item and a letter to yourself. We bury it together, and nobody opens it before December."},
  {name:'Graves',asked:1,text:"When you die, your stuff waits for you in a grave."},
  {name:'Fewer false alarms',text:"A new version of our anti-cheat that stays calm when your internet doesn't."}]},

{id:'feb',name:'February',title:'Which three small things?',won:'',
 vote:'ideas',text:"You pick three of these, and the three with the most votes come in February. [Read what they do](#ideas)",
 more:[
  {name:'Duo week',when:'February 8 to 14',text:"Find a partner. Every day there's one small challenge for two."},
  {name:'Market street',text:"A street at spawn with a plot for every shop. You still pay with diamonds, netherite and ores."}]},

{id:'mar',name:'March',title:'Does the portal open?',won:'',
 how:"The vote in January decides this one.",
 vote:[
  {icon:'portal',world:'hollow',needs:['jan','Yes'],name:'The Hollow opens',text:"It's our Overworld, after it died. We walk through the portal together, into the Ashen Forest, and look for the first boss before it finds us."},
  {icon:'bulb',needs:['jan','No'],name:'Your best idea',text:"If The Hollow gets a no, the idea with the most votes from /suggest gets March."}],
 more:[
  {name:'Egg hunt',when:'March 27 and 28',text:"Eggs are hidden all around spawn. Whoever finds the most wins."}]},

{id:'apr',name:'April',title:'How do we get around?',won:'',
 vote:[
  {icon:'train',name:'The server railway',text:"One line from spawn to every base that wants a stop. You build your own station, as big or as silly as you like."},
  {icon:'balloon',name:'Hot-air balloons',text:"Slow, quiet, and they seat four. Every base gets a field to land on."},
  {icon:'sign',name:'Roads and inns',text:"Real roads from base to base, with bridges, lanterns and an inn halfway for a bed and some soup."}],
 more:[
  {name:'Something strange',when:'April 1',text:"Something will be different that day. We're not saying what."},
  {name:'Build contest',text:"One theme, two weeks, and everyone votes. The winner picks the next theme."}]},

{id:'may',name:'May',title:'How deep do we go?',won:'',
 vote:[
  {icon:'anchor',world:'hollow',needs:['jan','Yes'],name:'The Drowned World',text:"Walk across the bottom of the Drained Ocean, between wrecks and bones. When you hear the bell, climb, because the tide is coming back."},
  {icon:'ship',name:'Sailing ships',text:"Ships with room for your friends and all your chests, and a harbour at spawn to keep them in."},
  {icon:'dome',name:'The glass town',text:"We build a town at the bottom of the sea, under one big glass dome. Please don't break it."}],
 more:[
  {name:'Fishing week',text:"The biggest catch wins, and so does the strangest."},
  {name:'Base tour',text:"We visit every base in one evening and vote for the best front door."}]},

{id:'jun',name:'June',title:"What's off the map?",won:'',
 vote:[
  {icon:'map',world:'unknown',name:'A second portal',text:"What's on the other side is unknown. You find out when you walk through."},
  {icon:'shovel',name:'The treasure hunt',text:"One map, torn into ten pieces and hidden all over our world. You need each other to find what it leads to."},
  {icon:'tent',name:'The expedition',text:"We all walk 20,000 blocks in one direction with a bed and some bread, and build a camp where nobody has ever been."}],
 more:[
  {name:'The longest day',when:'June 21',text:"We sit around a campfire until the sun is gone and tell stories in voice chat."},
  {name:'Half-time',text:"What's good, what's annoying, what's missing? You can still change the choices for the second half of the year."}]},

{id:'jul',name:'July',title:'How high do we go?',won:'',
 vote:[
  {icon:'moth',world:'hollow',needs:['jan','Yes'],name:'The Swarm',text:"The mountains broke apart, and now they float. Mother Moth lives up there and flies at the brightest light she sees. That's probably your lantern."},
  {icon:'cloud',name:'A town in the clouds',text:"Houses at the top of the sky, with bridges in between. Don't look down."},
  {icon:'ring',name:'The sky race',text:"An elytra race through rings, all the way across the map. The best times hang on a board at spawn."}],
 more:[
  {name:'Summer games',text:"Boat race, parkour, archery and spleef, one evening each."},
  {name:'Base swap',text:"Live in someone else's base for a week. Feed their cat."}]},

{id:'aug',name:'August',title:'How do we spend the summer?',won:'',
 vote:[
  {icon:'sun',name:'Nothing at all',text:"No big update this month. We fix bugs, you finish your builds, and nobody falls behind."},
  {icon:'hut',name:'A beach town',text:"We build one together by the sea. Everyone gets a house on the sand."},
  {icon:'fair',name:'The theme park',text:"Everyone builds one ride. Roller coasters, water slides, anything that makes people scream."}],
 more:[
  {name:'Beach day',text:"One afternoon by the sea, with a swimming race and a sandcastle contest."},
  {name:'Photo of the summer',text:"Post your best screenshot. The winner hangs at spawn."}]},

{id:'sep',name:'September',title:'Who can keep quiet?',won:'',
 vote:[
  {icon:'bell',world:'hollow',needs:['jan','Yes'],name:'The Long Silence',text:"In Frozen Silence every sound carries, and the things that live there listen to your mic. Behind it lies the Glass Desert, where you can't trust your own reflection."},
  {icon:'museum',name:'The museum',text:"One thing from everyone: your first sword, a weird find, a model of your base. We build the house around it."},
  {icon:'books',name:'The great library',text:"Shelves up to the ceiling, and we write the books ourselves. Stories, maps, recipes, and who blew up what."}],
 more:[
  {name:'Loud night',text:"One evening of note-block music at spawn. Bring a song."},
  {name:'Lessons',text:"Teach one thing you're good at, like redstone or roofs, and learn one from someone else."}]},

{id:'oct',name:'October',title:'What are you afraid of?',won:'',
 vote:[
  {icon:'light',world:'hollow',needs:['jan','Yes'],name:'The Last Light',text:"The Rift opens on Halloween. The Last Keeper puts out every light you own, one by one, so win before the last one goes."},
  {icon:'ghost',name:'The haunted house',text:"One big house. Everyone builds one room, and nobody tells the others what's in it."},
  {icon:'glass',name:'Who did it?',text:"A murder mystery over three evenings. One of you did it and has to lie about it."}],
 more:[
  {name:'Trick or treat',when:'October 31',text:"Put a pumpkin at your door and a full chest behind it. We go from base to base."},
  {name:'Pumpkin contest',text:"Everyone builds one. The ugliest gets the best spot at spawn."}]},

{id:'nov',name:'November',title:'What keeps us warm?',won:'',
 vote:[
  {icon:'map',world:'unknown',needs:['jun','A second portal'],name:'More of the unknown',text:"If the second portal is open by then, the dimension behind it gets bigger."},
  {icon:'village',name:'The winter village',text:"Small houses with snow on the roofs and light in every window, ready before December."},
  {icon:'mask',name:'The theatre',text:"We build a stage and play our first year on it. Bad acting is welcome."}],
 more:[
  {name:'The big dinner',text:"Everyone brings one dish. We eat together at spawn and look at everything we built this year."}]},

{id:'dec',name:'December',title:'How do we celebrate?',won:'',
 vote:[
  {icon:'calendar',name:'The advent calendar',text:"24 doors at spawn, and each of you puts something behind one."},
  {icon:'tree',name:'The tallest tree',text:"One tree at spawn, all the way up to the build limit. Everyone hangs something on it."},
  {icon:'snowball',name:'The snowball war',text:"Two teams, two forts and a lot of snow. The losers clean up."}],
 more:[
  {name:'Happy birthday',when:'December 1',text:"The server opened on December 1, 2026. We celebrate with fireworks and a cake you can walk on."},
  {name:'The capsule opens',when:'December 1',text:"Everything we buried in January comes back up. Read your letter out loud, if you dare."},
  {name:'Secret Santa',when:'December 18 to 24',text:"You draw a name and leave a present at their base without getting caught."},
  {name:'Christmas video',text:"The second one, with everything you built in 2027."},
  {name:'What about 2028?',text:"You vote on it before New Year's Eve."}]}
];

/* the small ideas for February: picture, name, text. The three with the most votes win. */
const IDEAS=[
['backpack','Backpack',"A few extra slots on your back, and everyone can see it."],
['radio','Radio',"Voice chat with someone on the other side of the map."],
['diary','Diary',"Writes down where you've been. Asked for in mod-requests."],
['mail','Mailbox',"Send a letter or a package to someone who's offline."],
['camera','Camera',"Take a photo in the game and hang it on your wall."],
['roller','Paint roller',"Change the colour of blocks you already placed."],
['barrow','Wheelbarrow',"Move a full chest without emptying it first."],
['label','Chest labels',"Write on a chest what's in it."],
['pot','Kitchen',"Soup, pie and pizza, with real recipes."],
['fish','New fish',"Twenty of them, and a board at spawn for the biggest."],
['hat','Hats',"Only for looks. No armour, no powers."],
['petbed','Pet bed',"Your dog or cat wakes up there instead of dying."],
['board','Job board',"Need three stacks of quartz? Write down what you pay."],
['bag','Sleeping bag',"Sleep anywhere and keep your old spawn point."],
['zip','Zipline',"One rope, two towers, no walking."],
['chair','Chairs',"Sit on stairs and slabs. That's the whole idea."]
];

/* how voting works, at the top of the page */
const HOW=[
["Three choices a month","On the 15th, Voidwatch posts the choices for next month in our Discord."],
["One vote each","Press the one you want. You can change your mind until the evening of the 25th."],
["The winner gets built","It comes in the month you voted for. After a tie there's a second round, one day long. What loses can come back in a later vote."],
["Your ideas count too","Type /suggest in Discord. An idea that a lot of people like can become one of the choices."]
];

/* question | The Hollow | the second dimension */
const VERSUS=[
["What is it?","Our Overworld, after it died","Unknown"],
["Does anything attack you?","Yes, almost everything","Unknown"],
["What if you die?","Your stuff waits in a grave only you can open","Your stuff waits for you there too"],
["What do you do there?","Hunt bosses, search ruins, relight lighthouses","Unknown"],
["How big is it?","10 biomes, 24 mobs and 16 bosses","Unknown"],
["What can you take home?","18 hidden items, blocks and decorations","Unknown"],
["When?","It opens in March, and gets bigger every time it wins a vote","June, if you pick it"],
["Is it decided?","You're voting on it now","Not yet, you vote in May"]
];

const RULES=[
["Our normal world stays normal","Nothing from the new dimensions walks into it on its own."],
["You can skip everything new","Nothing you need is locked in a dimension."],
["Nothing beats netherite","New gear does different things. It doesn't have bigger numbers."],
["You never fight for your stuff","If you die, your items wait in a grave that only you can open."],
["Diamonds stay the money","Shops use diamonds, netherite and ores. There won't be coins."],
["It all comes with the modpack","When a big update lands, everyone updates once and can join again."]
];

/* change this when you change something above */
const UPDATED="December 26, 2026";
