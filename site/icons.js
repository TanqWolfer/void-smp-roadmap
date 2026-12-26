/* ---------- pictures, one letter is one pixel ---------- */
const INK={k:'#1b1420',w:'#ffffff',l:'#d9dde6',g:'#8b8f9a',G:'#565a66',r:'#d8402f',R:'#8f2118',o:'#ff8a2e',O:'#b8541a',y:'#ffd44a',Y:'#c9951f',n:'#6bbf3f',N:'#3c7a2a',b:'#3f8fe0',B:'#23569c',c:'#9fe8f5',C:'#3fa9b8',p:'#b07be8',P:'#6a3fa8',m:'#f59bc0',M:'#b34a7c',t:'#a87443',T:'#6a4424',s:'#f2d2a2',S:'#c79a63',e:'#ff6a3d',E:'#7a2412'};
const ICONS={
chest:'............/..kkkkkkkk../.kttttttttk./.ktttttttTk./.kTTTTTTTTk./.kkkklykkkk./.kttklyktTk./.ktttkkttTk./.kttttttTTk./.kTTTTTTTTk./..kkkkkkkk../............',
heart:'............/..kkk..kkk../.krrrkkrrrk./.krmrrrrrrk./.krmrrrrrRk./.krrrrrrrRk./..krrrrrRk../...krrrRk.../....krRk..../.....kk...../............/............',
map:'............/.kkkkkkkkkk./.kssssssssk./.kssrrrrssk./.ksrrssrrsk./.ksssssrrsk./.kssssrrssk./.ksssrrsssk./.kssssssssk./.ksssrrsssk./.kSSSSSSSSk./.kkkkkkkkkk.',
portal:'..kkkkkkkk../.kPPPPPPPPk./.kPeoeeoePk./.kPoeeooePk./.kPeeoeeoPk./.kPoeeyoePk./.kPeyoeeoPk./.kPeoeeoePk./.kPoeoeeoPk./.kPeeoeoePk./.kPPPPPPPPk./..kkkkkkkk..',
train:'............/....kk....../....kgk.kkk./....kgk.kbk./.kkkkkkkkck./.krrrrrrkbk./.krmrrrrkbk./.krrrrrrrrk./.kRRRRRRRRk./.kkykkkkykk./..kyk..kyk../...k....k...',
anchor:'.....kk...../....kllk..../....klgk..../.kkkkggkkkk./.klggggggGk./.kkkkggkkkk./....kggk..../.kk.kggk.kk./.kgkkggkkgk./.kggkggkgGk./..kgggggGk../...kkkkkk...',
moth:'..k......k../...k....k.../....k..k..../.kkk.kk.kkk./kspskttkspsk/kssskttksssk/ksoskttksosk/.kssktTkssk./..kkkttkkk../.kssktTkssk./..kk.kk.kk../............',
sun:'.....kk...../...kkrrkk.../..krwrrwrk../.krrwrrwrrk./.krwwrrwwrk./.kkkkttkkkk./.....tt...../.....tt...../.....tT...../....ktTk..../.ssssssssss./.SsSSsSSsSS.',
bell:'............/.....kk...../....kyyk..../...kylyYk.../...kylyYk.../..kylyyyYk../..kylyyyYk../..kyyyyyYk../.kyyyyyyyYk./.kYYYYYYYYk./..kkkyYkkk../.....kk.....',
light:'....kkkk..../...krrrrk.../...kyywyk.../...kywyyk.../..kkkkkkkk../...kwwwwk.../...krrrRk.../...kwwwlk.../...krrrRk.../..kwwwwwlk../..krrrrrRk../..kkkkkkkk..',
cake:'......y...../......o...../......b...../......w...../..kkkkkkkk../.kwwwwwwwwk./.kwrwwrwwrk./.kwwwwwwwwk./.kssmssmssk./.kttttttttk./.kTTTTTTTTk./..kkkkkkkk..',
egg:'............/.....kk...../....kwwk..../...kwmmwk.../..kwmmmmmk../..kyymyymk../.kmmmmmmmMk./.kcmccmccCk./.kccmccmcCk./.kmmmmmmMMk./..kmmmmMMk../...kkkkkk...',
fish:'............/............/....kkkk..k./..kkbbbbkkbk/.kbbbbbbbbbk/kbwkbbbbbBBk/kbkkbbbbbbBk/.kbbbbbbbkBk/..kkbbbBk.kk/....kkkk..../............/............',
fire:'......k...../.....kyk..../....kyok..../...kyook.k../...kyyokkok./..kyywyookk./..kyywwyook./..koywwyok../...koyyok.../.kkTkkkkTkk./.kTttTTttTk./..kkk..kkk..',
flag:'.kk........./.ktkkkkkkkk./.ktwwkkwwkk./.ktwwkkwwkk./.ktkkwwkkwk./.ktkkwwkkwk./.ktwwkkwwkk./.ktkkkkkkkk./.kt........./.kt........./.kT........./.kk.........',
note:'............/...kkkkkkkk./...kppppppk./...kpkkkkpk./...kpk..kpk./...kpk..kpk./...kpk..kpk./.kkkpk.kkpk./kppppkkpppk./kppPPkkpPPk./.kkkk..kkk../............',
pumpkin:'.....kNk..../.....kNk..../..kkkkkkkk../.kooOooOook./kooOooooOook/koyyooooyyok/kooyyooyyook/kooOooooOook/kokyykkyykok/.kooyyyyook./..kkkkkkkk../............',
pie:'....g..g..../...g..g...../....g..g..../............/...kkkkkk.../.kkssSssSkk./ksSsSssSsSsk/kSSSSSSSSSSk/.kllllllllk./..kkkkkkkk../............/............',
backpack:'....kkkk..../...ktkktk.../..kkkkkkkk../.kttttttttk./.ktttttttTk./.kkkkyykkkk./.ktttyyttTk./.kttkkkktTk./.kttkttktTk./.kttkkkktTk./.kTTTTTTTTk./..kkkkkkkk..',
radio:'.k........../.k........../.kkkkkkkkk../.kggggggGk../.kgcccccGk../.kgcCcCcGk../.kggggggGk../.kgkgkgyGk../.kggggggGk../.kgkgkgrGk../.kGGGGGGGk../.kkkkkkkkk..',
diary:'............/..kkkkkkkk../.kttttttttk./.ktTttttttk./.ktTtyyyttk./.ktTttttttk./.ktTtyytttk./.ktTttttttk./.ktTttttttk./.kwwwwwwwwk./.kkkkkkkkk../............',
mail:'............/.........kk./..kkkkkkkrk./.kbbbbbbkrk./kbbbbbbbbkk./kbBkkkkkbBk./kbbbbbbbbBk./kbbbbbbbBBk./kkkkkkkkkkk./....ktk...../....ktk...../....ktk.....',
camera:'............/...kkkk...../..kggggkkkk./.kkkkkkkkkk./.kllllllllk./.kGGkkkkGrk./.kGkccbkGGk./.kGkcbBkGGk./.kGkbBBkGGk./.kGGkkkkGGk./..kkkkkkkk../............',
roller:'.kkkkkkkk.../.kmmmmmmkkk./.kmmmmmmk.k./.kMMMMMMk.k./.kkkkkkkk.k./.....kkkkkk./.....k....../....ktk...../....ktk...../....ktk...../....kTk...../....kkk.....',
barrow:'............/kk........../.kk........./..kkkkkkkkk./..kggggggGk./...kggggGk../...kgggGk.../..kkkkkkk.../.ktk...kk.../.ktk..kllk../.kTk..kllk../..k....kk...',
balloon:'...kkkkkk.../..krryyrrk../.krrryyrrrk./.krrryyrrRk./.krrryyrrRk./..krryyrRk../...kryyrk.../....kkkk..../....k..k..../....kkkk..../....ktTk..../....kkkk....',
pot:'....g..g..../.....g..g.../....g..g..../..kkkkkkkk../.kooyooyook./kkkkkkkkkkkk/k.kGGGGGGk.k/kkkGgGGGGkkk/..kGgGGGGk../..kGGGGGGk../...kkkkkk.../............',
hat:'............/...kkkkkk.../...kPPPPk.../...kPpPPk.../...kPpPPk.../...kPPPPk.../...kyyyyk.../...kPPPPk.../.kkkkkkkkkk./kPPPPPPPPPPk/.kkkkkkkkkk./............',
petbed:'............/..kk...kk.../.kttkkkttk../.kttttttttk./.ktkttktttk./.kttkktttttk/kkkttttttttk/krkkkkkkkkrk/krrmmmmmmrrk/krrrrrrrrRRk/.kkkkkkkkkk./............',
board:'.kkkkkkkkkk./.kttttttttk./.ktwwtyytTk./.ktwwtyytTk./.kttttttttk./.ktcctwwwTk./.ktcctwwwTk./.kTTTTTTTTk./.kkkkkkkkkk./..ktk..ktk../..ktk..ktk../..kkk..kkk..',
bag:'............/............/.kkkkkkkkkk./kwwwkbbbbbbk/kwllkbbbbbBk/kwllkybbbbBk/kwllkybbbbBk/kwllkbbbbbBk/kwwwkbbbbBBk/.kkkkkkkkkk./............/............',
zip:'k.........../kkkk......../..kkkkk...../.....kkkkk../....kkk.kkkk/....k.k...kk/....kkk...../....ksk...../...kpppk..../...kpppk..../....P.P...../....k.k.....',
chair:'..kkk......./..ktk......./..ktk......./..ktk......./..ktk......./..ktkkkkkk../..kttttttk../..kTTTTTTk../..ktkkkktk../..ktk..ktk../..kTk..kTk../..kkk..kkk..',
/* small ones, 8 by 8: what kind of thing it is */
own:'nnnnnnnn/nNnnNnnN/tNtntNtt/tttttttt/tTtttTtt/tttTtttt/tTtttttT/tttttTtt',
unknown:'kkkkkkkk/kssrrssk/ksrssrsk/kssssrsk/ksssrssk/kssssssk/ksssrssk/kkkkkkkk',
fight:'.....kkk/....kclk/...kclk./k.kclk../kkclk.../.ktk..../ktkkk.../kk......',
all:'kkkkkkkk/kbbyykkk/kbbyyrrk/kooyyrrk/koonnrrk/kkonnppk/kkknnppk/kkkkkkkk',
/* chapters: a lighthouse that is lit or dark */
lit:'..kkkk../..kyyk../.kkkkkk./..kwwk../..krrk../..kwwk../.krrrrk./.kkkkkk.',
dark:'..kkkk../..kGGk../.kkkkkk./..kGGk../..kggk../..kGGk../.kggggk./.kkkkkk.'
};
/* puts a picture on a canvas in its own size; css makes it bigger */
const icon=(cv,name)=>{const m=ICONS[name].split('/');cv.width=m[0].length;cv.height=m.length;const g=cv.getContext('2d');m.forEach((r,y)=>[...r].forEach((k,x)=>{if(INK[k]){g.fillStyle=INK[k];g.fillRect(x,y,1,1)}}))};
