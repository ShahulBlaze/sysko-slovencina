/* Sysko's Slovenčina — course content
   Based on the textbook "Krížom-krážom: Slovenčina A1" (10 lessons).
   Vocabulary comes from the book's lesson glossary; sentences are short
   practice sentences built only from that vocabulary and grammar.

   Format per lesson:
     words: [slovak, english]          new words / phrases
     sents: [slovak, english]          practice sentences
     fills: [before, answer, after, [options], english, tip]
*/
window.COURSE = [
/* ===================================================== UNIT 1 */
{ id:"u1", title:"Welcome to Slovakia", sk:"Vitajte na Slovensku", book:"Lesson 1",
  guide:{
    phrases:[
      ["Dobrý deň.","Hello. / Good day. (formal)"],
      ["Ahoj.","Hi. / Bye. (informal)"],
      ["Ďakujem.","Thank you."],
      ["Prosím.","Please. / You're welcome."],
      ["Ako sa voláš?","What's your name? (informal)"],
      ["Volám sa Johanna.","My name is Johanna."],
      ["Teší ma.","Nice to meet you."],
      ["Hovoríte po slovensky?","Do you speak Slovak? (formal)"]
    ],
    tips:[
      ["Formal and informal","Use Ahoj and Čau with friends, family and children. With strangers, teachers or at work say Dobrý deň. Many phrases have two forms: informal (Ako sa máš?) and formal or plural (Ako sa máte?)."],
      ["Slovak is read as it is written","Every letter is pronounced. An accent mark makes a vowel long, not stressed: rad vs. rád. The stress is always on the first syllable."],
      ["Special letters","ä sounds like the e in 'bed' (päť, mäso). ô sounds like 'uo' (stôl). ch is like the ch in Scottish 'loch'. ď, ť, ň, ľ are soft sounds. y and i sound the same."],
      ["Soft d, t, n, l","Before e and i, the letters d, t, n, l are usually pronounced soft: deň, ten, nie, list."]
    ]},
  lessons:[
    { id:"u1l1", title:"Hello and goodbye",
      words:[["Ahoj","Hi / Bye"],["Dobrý deň","Good day"],["Dobré ráno","Good morning"],["Dobrý večer","Good evening"],["Dobrú noc","Good night"],["Dovidenia","Goodbye"]],
      sents:[["Dobré ráno, Zuzana.","Good morning, Zuzana."],["Dobrý večer, pani Malá.","Good evening, Mrs Malá."],["Ahoj, Róbert!","Hi, Róbert!"],["Dobrú noc, mama.","Good night, mom."]],
      fills:[["Dobr","é"," ráno!",["é","ý","ú"],"Good morning!","ráno is neuter, so it is dobré ráno. deň is masculine: dobrý deň."]] },
    { id:"u1l2", title:"Please and thank you",
      words:[["Ďakujem","Thank you"],["Prosím","Please"],["Áno","Yes"],["Nie","No"],["Prepáčte","Sorry (formal)"],["Nech sa páči","Here you are"],["Nič sa nestalo","No problem"],["Na zdravie","Cheers / Bless you"]],
      sents:[["Áno, ďakujem.","Yes, thank you."],["Nie, ďakujem.","No, thank you."],["Ďakujem, Carlo.","Thank you, Carlo."],["Prepáčte, pani profesorka.","Sorry, professor."]],
      fills:[["",  "Prepáč",", Zuzana!",["Prepáč","Prepáčte","Prosím"],"Sorry, Zuzana!","Prepáč is informal (a friend). Prepáčte is formal or for more people."]] },
    { id:"u1l3", title:"Nice to meet you",
      words:[["Ako sa voláš?","What is your name?"],["Teší ma.","Nice to meet you."],["Aj mňa.","Nice to meet you too."],["Ako sa máš?","How are you?"],["Mám sa dobre.","I'm fine."],["Mám sa výborne.","I'm very well."],["Mám sa zle.","I'm not well."]],
      sents:[["Volám sa Carlo.","My name is Carlo."],["Ako sa voláte?","What is your name?"],["Ako sa máte, pán Šoltys?","How are you, Mr Šoltys?"],["Mám sa dobre, ďakujem.","I'm fine, thank you."]],
      fills:[["Ako sa ","voláš","?",["voláš","máš","volám"],"What is your name?","Ako sa voláš? asks for a name. Ako sa máš? asks how someone is."],
             ["Mám sa ","výborne",".",["výborne","voláš","teší"],"I'm very well.",null],
             ["Teší ma. – Aj ","mňa",".",["mňa","ja","ty"],"Nice to meet you. – Nice to meet you too.",null]] },
    { id:"u1l4", title:"Sounds of Slovak",
      words:[["káva","coffee"],["víno","wine"],["päť","five"],["mäso","meat"],["kľúč","key"],["študent","student (male)"],["študentka","student (female)"],["Vitajte na Slovensku!","Welcome to Slovakia!"]],
      sents:[["Hovoríš po slovensky?","Do you speak Slovak?"],["Áno, rozumiem.","Yes, I understand."],["Vitajte na Slovensku, Johanna!","Welcome to Slovakia, Johanna!"],["Dobrý deň, pán profesor.","Good day, professor."]],
      fills:[["Hovor","íte"," po slovensky?",["íte","íš","ím"],"Do you speak Slovak? (formal)","Hovoríš is informal, hovoríte is formal or plural."]] }
  ]},
/* ===================================================== UNIT 2 */
{ id:"u2", title:"Hello, I am Johanna", sk:"Ahoj, ja som Johanna", book:"Lesson 2",
  guide:{
    phrases:[
      ["Odkiaľ ste?","Where are you from? (formal)"],
      ["Som zo Slovenska.","I'm from Slovakia."],
      ["Som z Nemecka.","I'm from Germany."],
      ["Koľko máš rokov?","How old are you?"],
      ["Mám dvadsaťjeden rokov.","I'm twenty-one."],
      ["Čo robíš?","What do you do?"],
      ["Študujem slovenčinu.","I study Slovak."],
      ["Nerozumiem.","I don't understand."]
    ],
    tips:[
      ["The verb byť (to be)","ja som, ty si, on / ona / ono je, my sme, vy ste, oni / ony sú. Negative: nie som, nie si, nie je, nie sme, nie ste, nie sú."],
      ["You can drop the pronoun","The verb ending already shows who it is, so Som študent and Ja som študent both mean 'I am a student'."],
      ["Where from? z / zo + country","The country changes its ending: Slovensko → zo Slovenska, Nemecko → z Nemecka, Taliansko → z Talianska, Ukrajina → z Ukrajiny. Use zo before s, z, š, ž."],
      ["Four verb groups","volať sa: volám, voláš, volá, voláme, voláte, volajú. hovoriť: hovorím, hovoríš, hovorí, hovoríme, hovoríte, hovoria. študovať: študujem, študuješ, študuje, študujeme, študujete, študujú. rozumieť: rozumiem, rozumieš, rozumie, rozumieme, rozumiete, rozumejú."],
      ["Negation","Add ne- to the front of the verb: hovorím → nehovorím, rozumiem → nerozumiem. Only byť is different: nie som."],
      ["Noun gender","Nouns ending in a consonant are usually masculine (brat, dom), nouns in -a are usually feminine (sestra, izba), nouns in -o or -e are neuter (mesto, more)."]
    ]},
  lessons:[
    { id:"u2l1", title:"Where are you from?",
      words:[["Slovensko","Slovakia"],["Nemecko","Germany"],["Taliansko","Italy"],["Rakúsko","Austria"],["Česko","Czechia"],["Francúzsko","France"],["Odkiaľ si?","Where are you from?"]],
      sents:[["Som zo Slovenska.","I am from Slovakia."],["Johanna je z Nemecka.","Johanna is from Germany."],["Carlo je z Talianska.","Carlo is from Italy."],["Odkiaľ ste, pani Malá?","Where are you from, Mrs Malá?"]],
      fills:[["Som ","zo"," Slovenska.",["zo","z","na"],"I am from Slovakia.","Use zo (not z) before words starting with s, z, š, ž: zo Slovenska."],
             ["Eva je z ","Rakúska",".",["Rakúska","Rakúsko","Rakúsku"],"Eva is from Austria.","After z / zo the country changes its ending: Rakúsko → z Rakúska."]] },
    { id:"u2l2", title:"I am, you are",
      words:[["ja","I"],["ty","you (informal)"],["on","he"],["ona","she"],["my","we"],["vy","you (formal / plural)"],["oni","they"]],
      sents:[["Ja som študentka.","I am a student."],["Ty si Carlo?","Are you Carlo?"],["Nie, nie som Carlo.","No, I am not Carlo."],["My sme z Talianska.","We are from Italy."]],
      fills:[["Ja ","som"," z Nemecka.",["som","si","je"],"I am from Germany.","byť: ja som, ty si, on / ona je."],
             ["Vy ","ste"," pán Šoltys?",["ste","sme","sú"],"Are you Mr Šoltys?","vy ste – you are (formal or plural)."],
             ["Oni ","sú"," študenti.",["sú","sme","je"],"They are students.","oni sú – they are."],
             ["Róbert ","nie je"," z Nemecka.",["nie je","nie som","nie sú"],"Róbert is not from Germany.","Negative of byť: nie som, nie si, nie je, nie sme, nie ste, nie sú."]] },
    { id:"u2l3", title:"What do you do?",
      words:[["hovorím","I speak"],["študujem","I study"],["pracujem","I work"],["bývam","I live"],["rozumiem","I understand"],["nerozumiem","I don't understand"]],
      sents:[["Hovorím po anglicky.","I speak English."],["Študujem slovenčinu.","I study Slovak."],["Bývam na Slovensku.","I live in Slovakia."],["Nerozumiem po nemecky.","I don't understand German."]],
      fills:[["Ty ","hovoríš"," po slovensky?",["hovoríš","hovorím","hovorí"],"Do you speak Slovak?","hovoriť: hovorím, hovoríš, hovorí, hovoríme, hovoríte, hovoria."],
             ["My ","študujeme"," slovenčinu.",["študujeme","študujem","študujú"],"We study Slovak.","študovať: študujem, študuješ, študuje, študujeme, študujete, študujú."],
             ["Johanna ","nerozumie"," po španielsky.",["nerozumie","nerozumiem","nie rozumie"],"Johanna doesn't understand Spanish.","Negation: add ne- to the verb: rozumie → nerozumie."],
             ["Ako sa ","voláte","?",["voláte","voláš","volajú"],"What is your name? (formal)","volať sa: volám sa, voláš sa, volá sa, voláme sa, voláte sa, volajú sa."]] },
    { id:"u2l4", title:"Numbers and family",
      words:[["jeden","one"],["dva","two"],["tri","three"],["desať","ten"],["dvadsať","twenty"],["brat","brother"],["sestra","sister"]],
      sents:[["Koľko máš rokov?","How old are you?"],["Mám dvadsaťjeden rokov.","I am twenty-one years old."],["Moja sestra má desať rokov.","My sister is ten years old."],["Môj brat je študent.","My brother is a student."]],
      fills:[["Mám ","dvadsať"," rokov.",["dvadsať","dva","dvanásť"],"I am twenty years old.","dva = 2, dvanásť = 12, dvadsať = 20."],
             ["Koľko ","máš"," rokov?",["máš","mám","má"],"How old are you?","Age uses mať (to have): Mám 20 rokov = I am 20."],
             ["Toto je ","moja"," sestra.",["moja","môj","moje"],"This is my sister.","môj (masculine), moja (feminine), moje (neuter)."]] }
  ]},
/* ===================================================== UNIT 3 */
{ id:"u3", title:"Dormitory", sk:"Internát", book:"Lesson 3",
  guide:{
    phrases:[
      ["Kde je kuchyňa?","Where is the kitchen?"],
      ["Izba je malá.","The room is small."],
      ["Aký je byt?","What is the flat like?"],
      ["Čí je to mobil?","Whose mobile is it?"],
      ["To je môj počítač.","That's my computer."],
      ["Kúpeľňa je vľavo.","The bathroom is on the left."],
      ["Poďte ďalej.","Come in."],
      ["Naozaj?","Really?"]
    ],
    tips:[
      ["Adjectives follow the noun's gender","nový stôl (masculine), nová izba (feminine), nové okno (neuter). The question words follow too: Aký? Aká? Aké?"],
      ["Short after long","If the syllable before the ending is long, the ending is short: krásny, krásna, krásne; biely, biela, biele."],
      ["Whose? Which? What like?","Čí? Čia? Čie? = Whose? Ktorý? Ktorá? Ktoré? = Which one? Aký? Aká? Aké? = What is it like?"],
      ["My, your, our","môj / moja / moje (my), tvoj / tvoja / tvoje (your), náš / naša / naše (our), váš / vaša / vaše (your, formal). jeho (his), jej (her) and ich (their) never change."],
      ["Feminine nouns with a consonant","A few feminine nouns end in a consonant: posteľ, garáž, jedáleň, miestnosť. So: nová posteľ, moja garáž."]
    ]},
  lessons:[
    { id:"u3l1", title:"Rooms",
      words:[["byt","flat / apartment"],["izba","room"],["kuchyňa","kitchen"],["kúpeľňa","bathroom"],["spálňa","bedroom"],["okno","window"],["dvere","door"]],
      sents:[["Kde je kuchyňa?","Where is the kitchen?"],["Kúpeľňa je vľavo.","The bathroom is on the left."],["Spálňa je vpravo.","The bedroom is on the right."],["To je môj byt.","That is my flat."]],
      fills:[["Kde ","je"," kúpeľňa?",["je","sú","som"],"Where is the bathroom?",null],
             ["Dvere ","sú"," vpravo.",["sú","je","ste"],"The door is on the right.","dvere exists only in the plural, so it takes sú: Dvere sú vpravo."]] },
    { id:"u3l2", title:"Furniture",
      words:[["stôl","table"],["stolička","chair"],["posteľ","bed"],["skriňa","wardrobe"],["lampa","lamp"],["chladnička","fridge"],["počítač","computer"]],
      sents:[["Stôl je v strede.","The table is in the middle."],["Posteľ je pri okne.","The bed is next to the window."],["Toto je nová chladnička.","This is a new fridge."],["Mám nový počítač.","I have a new computer."]],
      fills:[["To je ","nová"," posteľ.",["nová","nový","nové"],"That is a new bed.","posteľ is feminine even though it ends in a consonant → nová posteľ."],
             ["Toto je ","nový"," stôl.",["nový","nová","nové"],"This is a new table.","stôl is masculine → nový."]] },
    { id:"u3l3", title:"What is it like?",
      words:[["veľký","big"],["malý","small"],["nový","new"],["starý","old"],["drahý","expensive"],["lacný","cheap"],["čistý","clean"],["špinavý","dirty"]],
      sents:[["Izba je malá, ale pekná.","The room is small but nice."],["Byt je veľký a drahý.","The flat is big and expensive."],["Aké je okno?","What is the window like?"],["Kuchyňa je čistá.","The kitchen is clean."]],
      fills:[["Izba je ","veľká",".",["veľká","veľký","veľké"],"The room is big.","izba is feminine → veľká."],
             ["Auto je ","staré",".",["staré","starý","stará"],"The car is old.","auto is neuter → staré."],
             ["","Aký"," je byt?",["Aký","Aká","Aké"],"What is the flat like?","byt is masculine → Aký?"]] },
    { id:"u3l4", title:"Whose is it?",
      words:[["môj","my"],["tvoj","your (informal)"],["náš","our"],["váš","your (formal)"],["jeho","his"],["jej","her"],["mobil","mobile phone"]],
      sents:[["Čí je to mobil?","Whose mobile is it?"],["To je jeho mobil.","That is his mobile."],["To je naša kuchyňa.","That is our kitchen."],["Moja izba je vzadu.","My room is at the back."]],
      fills:[["To je ","moja"," izba.",["moja","môj","moje"],"That is my room.",null],
             ["","Čí"," je to počítač?",["Čí","Čia","Čie"],"Whose computer is it?","Čí (masculine), Čia (feminine), Čie (neuter)."],
             ["To je ","vaše"," auto?",["vaše","váš","vaša"],"Is that your car?","auto is neuter → vaše."],
             ["Toto je ","jej"," kľúč.",["jej","jeho","ich"],"This is her key.","jeho = his, jej = her, ich = their. They never change."]] }
  ]},
/* ===================================================== UNIT 4 */
{ id:"u4", title:"Towns and places", sk:"Mestá a miesta", book:"Lesson 4",
  guide:{
    phrases:[
      ["Prepáčte, kde je pošta?","Excuse me, where is the post office?"],
      ["Choďte rovno.","Go straight on."],
      ["Choďte doprava.","Turn right."],
      ["Choďte doľava.","Turn left."],
      ["Je to blízko.","It's close."],
      ["Koľko to stojí?","How much is it?"],
      ["Vezmem si to.","I'll take it."],
      ["Za málo.","You're welcome."]
    ],
    tips:[
      ["Plural","Masculine things add -y (hrad → hrady, most → mosty). Masculine people add -i (študent → študenti). Feminine nouns end in -y or -e (banka → banky, ulica → ulice). Neuter -o becomes -á (mesto → mestá)."],
      ["2, 3, 4 + plural","dva for masculine things, dve for feminine and neuter: dva hrady, dve banky, dve mestá. For men: dvaja študenti."],
      ["Plural-only nouns","Some nouns exist only in the plural: nohavice (trousers), okuliare (glasses), noviny (newspaper), nožnice (scissors), peniaze (money), hodinky (watch), šaty (dress). Kde sú moje okuliare?"],
      ["Jobs for men and women","Many jobs add -ka for a woman: učiteľ → učiteľka, lekár → lekárka, kuchár → kuchárka."]
    ]},
  lessons:[
    { id:"u4l1", title:"In town",
      words:[["mesto","town / city"],["námestie","square"],["hrad","castle"],["most","bridge"],["kostol","church"],["múzeum","museum"],["rieka","river"]],
      sents:[["Bratislava je hlavné mesto.","Bratislava is the capital city."],["Hrad je krásny.","The castle is beautiful."],["Námestie je historické.","The square is historic."],["Kde je most?","Where is the bridge?"]],
      fills:[["Hrad je ","krásny",".",["krásny","krásna","krásne"],"The castle is beautiful.","After a long syllable (krá-) the ending is short: krásny, krásna, krásne."],
             ["Múzeum je ","zaujímavé",".",["zaujímavé","zaujímavý","zaujímavá"],"The museum is interesting.","múzeum is neuter → zaujímavé."]] },
    { id:"u4l2", title:"Asking the way",
      words:[["pošta","post office"],["banka","bank"],["stanica","station"],["nemocnica","hospital"],["kaviareň","café"],["rovno","straight on"],["blízko","close"]],
      sents:[["Prepáčte, kde je pošta?","Excuse me, where is the post office?"],["Choďte rovno.","Go straight on."],["Choďte doľava.","Turn left."],["Kaviareň je oproti.","The café is opposite."]],
      fills:[["Prepáčte, kde ","je"," stanica?",["je","sú","ste"],"Excuse me, where is the station?",null],
             ["Choďte ","doprava",".",["doprava","rovno","blízko"],"Turn right.","doprava = to the right, doľava = to the left, rovno = straight on."]] },
    { id:"u4l3", title:"Jobs",
      words:[["učiteľ","teacher"],["lekár","doctor"],["kuchár","cook"],["čašník","waiter"],["predavač","shop assistant"],["policajt","policeman"],["novinár","journalist"]],
      sents:[["Kto je to?","Who is it?"],["Môj otec je lekár.","My father is a doctor."],["Carlo nie je kuchár.","Carlo is not a cook."],["Moja mama je učiteľka.","My mother is a teacher."]],
      fills:[["Môj otec ","je"," lekár.",["je","sú","si"],"My father is a doctor.",null],
             ["Ona je ","učiteľka",".",["učiteľka","učiteľ","učitelia"],"She is a teacher.","Many jobs add -ka for women: učiteľ → učiteľka."]] },
    { id:"u4l4", title:"One, two, many",
      words:[["dve","two (feminine / neuter)"],["okuliare","glasses"],["nohavice","trousers"],["noviny","newspaper"],["peniaze","money"],["hodinky","watch"]],
      sents:[["Mám dve sestry.","I have two sisters."],["Kde sú moje okuliare?","Where are my glasses?"],["To sú tvoje peniaze?","Is that your money?"],["Toto sú študenti.","These are students."]],
      fills:[["Mám ","dve"," sestry.",["dve","dva","dvaja"],"I have two sisters.","dva + masculine things, dve + feminine or neuter: dva hrady, dve banky."],
             ["Kde ","sú"," moje okuliare?",["sú","je","som"],"Where are my glasses?","okuliare is always plural → sú."],
             ["Jeden hrad, dva ","hrady",".",["hrady","hradi","hradá"],"One castle, two castles.","Masculine things: plural -y: hrad → hrady, most → mosty."],
             ["Jedno mesto, dve ","mestá",".",["mestá","mesty","mesta"],"One town, two towns.","Neuter -o → plural -á: mesto → mestá."]] }
  ]},
/* ===================================================== UNIT 5 */
{ id:"u5", title:"We're having a party", sk:"Dnes máme oslavu", book:"Lesson 5",
  guide:{
    phrases:[
      ["Dnes máme oslavu.","Today we're having a party."],
      ["Čo potrebujeme?","What do we need?"],
      ["Kúpim chlieb a syr.","I'll buy bread and cheese."],
      ["Ešte niečo?","Anything else?"],
      ["Platím kartou.","I'm paying by card."],
      ["Mám rád kávu.","I like coffee. (said by a man)"],
      ["Všetko najlepšie!","Happy birthday! / All the best!"],
      ["Na zdravie!","Cheers!"]
    ],
    tips:[
      ["The accusative (the object)","Feminine -a becomes -u: káva → Pijem kávu. Masculine things and neuter nouns don't change: Kúpim chlieb, mlieko. Masculine people add -a: Mám brata."],
      ["Adjectives in the accusative","Feminine adjectives change too: Mám zelenú košeľu (zelená → zelenú)."],
      ["ísť (to go)","idem, ideš, ide, ideme, idete, idú. After ísť you can use an infinitive: Idem nakupovať."],
      ["Modal verbs + infinitive","chcieť (chcem) want, môcť (môžem) can / may, musieť (musím) must, smieť (smiem) be allowed, vedieť (viem) know how. Musím ísť. Nesmiem piť. Viem plávať."],
      ["mať rád = to like","A man says Mám rád kávu, a woman says Mám rada kávu."]
    ]},
  lessons:[
    { id:"u5l1", title:"Groceries",
      words:[["chlieb","bread"],["mlieko","milk"],["maslo","butter"],["syr","cheese"],["vajce","egg"],["jablko","apple"],["paradajka","tomato"]],
      sents:[["Potrebujeme chlieb a maslo.","We need bread and butter."],["Kúpim mlieko a syr.","I'll buy milk and cheese."],["Pijem kávu.","I drink coffee."],["Mám rád jablká.","I like apples."]],
      fills:[["Pijem ","kávu",".",["kávu","káva","kávy"],"I drink coffee.","Accusative: feminine -a becomes -u: káva → kávu."],
             ["Potrebujeme ","chlieb",".",["chlieb","chleba","chlebu"],"We need bread.","Masculine things don't change in the accusative: chlieb → chlieb."],
             ["Kúpim ","paradajku",".",["paradajku","paradajka","paradajky"],"I'll buy a tomato.",null]] },
    { id:"u5l2", title:"Shopping",
      words:[["potraviny","grocery store"],["pokladňa","cash register"],["kartou","by card"],["v hotovosti","in cash"],["Ešte niečo?","Anything else?"],["Všetko?","Is that all?"]],
      sents:[["Platím kartou.","I'm paying by card."],["Môžem platiť v hotovosti?","Can I pay in cash?"],["Koľko stojí chlieb?","How much is the bread?"],["Idem nakupovať.","I'm going shopping."]],
      fills:[["Idem ","nakupovať",".",["nakupovať","nakupujem","nakupuje"],"I'm going shopping.","After ísť or a modal verb use the infinitive (-ť)."],
             ["Koľko ","stojí"," syr?",["stojí","stoja","stojím"],"How much is the cheese?",null]] },
    { id:"u5l3", title:"Colours and clothes",
      words:[["červený","red"],["modrý","blue"],["zelený","green"],["biely","white"],["čierny","black"],["tričko","T-shirt"],["košeľa","shirt"],["šaty","dress"]],
      sents:[["Mám červené tričko.","I have a red T-shirt."],["Košeľa je biela.","The shirt is white."],["Kupujem modré šaty.","I'm buying a blue dress."],["Akú farbu máš rád?","What colour do you like?"]],
      fills:[["Mám ","zelenú"," košeľu.",["zelenú","zelená","zelený"],"I have a green shirt.","In the accusative the feminine adjective also changes: zelená → zelenú."],
             ["Tričko je ","čierne",".",["čierne","čierny","čierna"],"The T-shirt is black.","tričko is neuter → čierne."]] },
    { id:"u5l4", title:"I want, I can, I must",
      words:[["chcem","I want"],["môžem","I can / I may"],["musím","I must"],["viem","I know how"],["nesmiem","I must not"],["idem","I'm going"],["Všetko najlepšie!","Happy birthday!"]],
      sents:[["Chceš kávu alebo čaj?","Do you want coffee or tea?"],["Musím ísť domov.","I must go home."],["Nesmiem piť, šoférujem.","I must not drink, I'm driving."],["Viem tancovať.","I can dance."]],
      fills:[["My ","ideme"," na oslavu.",["ideme","idem","idú"],"We are going to the party.","ísť: idem, ideš, ide, ideme, idete, idú."],
             ["Ty ","musíš"," ísť domov?",["musíš","musím","musí"],"Do you have to go home?","musieť: musím, musíš, musí, musíme, musíte, musia."],
             ["","Môžeš"," prísť zajtra?",["Môžeš","Môžem","Môžu"],"Can you come tomorrow?","môcť: môžem, môžeš, môže, môžeme, môžete, môžu."],
             ["Carlo ","nevie"," tancovať.",["nevie","nemôže","nesmie"],"Carlo can't dance.","vedieť = know how (a skill), môcť = be able, smieť = be allowed."]] }
  ]},
/* ===================================================== UNIT 6 */
{ id:"u6", title:"At the restaurant", sk:"V reštaurácii", book:"Lesson 6",
  guide:{
    phrases:[
      ["Čo si dáte?","What would you like?"],
      ["Dám si polievku.","I'll have the soup."],
      ["Niečo na pitie?","Something to drink?"],
      ["Dobrú chuť!","Enjoy your meal!"],
      ["Chutí vám?","Do you like it? (the food)"],
      ["Účet, prosím.","The bill, please."],
      ["Spolu alebo osobitne?","Together or separately?"],
      ["Ďakujeme za pozvanie.","Thank you for the invitation."]
    ],
    tips:[
      ["dať si = to have (food or drink)","dám si, dáš si, dá si, dáme si, dáte si, dajú si. Dám si kávu. = I'll have a coffee."],
      ["The instrumental: with","s / so + instrumental. Masculine and neuter add -om (citrón → s citrónom, mlieko → s mliekom), feminine -a becomes -ou (ryža → s ryžou)."],
      ["Travelling by…","Transport uses the instrumental without a preposition: autobusom, vlakom, autom, metrom, električkou. Čím cestuješ? – Cestujem vlakom."],
      ["jesť and piť","jesť: jem, ješ, je, jeme, jete, jedia. piť: pijem, piješ, pije, pijeme, pijete, pijú."],
      ["chutiť","The food is the subject: Polievka mi chutí. Hranolky mi chutia."]
    ]},
  lessons:[
    { id:"u6l1", title:"On the menu",
      words:[["polievka","soup"],["šalát","salad"],["ryba","fish"],["ryža","rice"],["hranolky","French fries"],["rezeň","schnitzel"],["jedálny lístok","menu"]],
      sents:[["Dám si polievku.","I'll have the soup."],["Rezeň je výborný.","The schnitzel is excellent."],["Máte jedálny lístok?","Do you have a menu?"],["Som vegetarián.","I am a vegetarian."]],
      fills:[["Dám si ","polievku",".",["polievku","polievka","polievky"],"I'll have the soup.","dať si + accusative: polievka → polievku."],
             ["Dám si ","rezeň"," a šalát.",["rezeň","rezňa","rezne"],"I'll have a schnitzel and a salad.","Masculine things stay the same in the accusative."]] },
    { id:"u6l2", title:"Ordering",
      words:[["Čo si dáte?","What would you like?"],["účet","bill"],["Chutí vám?","Do you like it?"],["Dobrú chuť!","Enjoy your meal!"],["spolu","together"],["osobitne","separately"]],
      sents:[["Prosím si účet.","The bill, please."],["Spolu alebo osobitne?","Together or separately?"],["Zaplatíme osobitne.","We'll pay separately."],["Chutí vám polievka?","Do you like the soup?"]],
      fills:[["Čo si ","dáte","?",["dáte","dám","dá"],"What would you like?","dať si: dám si, dáš si, dá si, dáme si, dáte si, dajú si."],
             ["","Chutí"," ti pizza?",["Chutí","Chutia","Chutím"],"Do you like the pizza?","chutiť agrees with the food: pizza chutí, hranolky chutia."]] },
    { id:"u6l3", title:"With and by",
      words:[["s mliekom","with milk"],["s citrónom","with lemon"],["autobusom","by bus"],["električkou","by tram"],["vlakom","by train"],["autom","by car"],["metrom","by underground"]],
      sents:[["Kávu s mliekom, prosím.","Coffee with milk, please."],["Čaj s citrónom.","Tea with lemon."],["Cestujem vlakom.","I travel by train."],["Čím cestuješ?","How do you travel?"]],
      fills:[["Cestujem ","autobusom",".",["autobusom","autobus","autobusu"],"I travel by bus.","Transport: instrumental -om (masculine / neuter), -ou (feminine): vlakom, električkou."],
             ["Čaj s ","citrónom",", prosím.",["citrónom","citrón","citrónu"],"Tea with lemon, please.","s (with) + instrumental: citrón → s citrónom."],
             ["Idem ","električkou",".",["električkou","električka","električkom"],"I'm going by tram.","Feminine -a → -ou in the instrumental."]] },
    { id:"u6l4", title:"Eat, drink, invite",
      words:[["jem","I eat"],["pijem","I drink"],["pozvať","to invite"],["hladný","hungry"],["obed","lunch"],["večera","dinner"]],
      sents:[["Čo ješ na obed?","What do you eat for lunch?"],["Pijem minerálku.","I drink mineral water."],["Pozvem ťa na večeru.","I'll invite you to dinner."],["Som hladný.","I am hungry."]],
      fills:[["Oni ","jedia"," ryžu.",["jedia","jedí","jeme"],"They eat rice.","jesť: jem, ješ, je, jeme, jete, jedia."],
             ["Ty ","piješ"," pivo?",["piješ","pijem","pije"],"Do you drink beer?","piť: pijem, piješ, pije, pijeme, pijete, pijú."],
             ["Ďakujeme za ","pozvanie",".",["pozvanie","pozvať","pozvem"],"Thank you for the invitation.",null]] }
  ]},
/* ===================================================== UNIT 7 */
{ id:"u7", title:"At the university", sk:"Na univerzite", book:"Lesson 7",
  guide:{
    phrases:[
      ["Koľko je hodín?","What time is it?"],
      ["Je osem hodín.","It's eight o'clock."],
      ["O koľkej?","At what time?"],
      ["O deviatej.","At nine."],
      ["Prepáčte, že meškám.","Sorry I'm late."],
      ["Ešte to stihneš.","You can still make it."],
      ["Kam ideš?","Where are you going?"],
      ["To nevadí.","It doesn't matter."]
    ],
    tips:[
      ["Telling the time","1 → Je jedna hodina. 2, 3, 4 → Sú dve / tri / štyri hodiny. 5 and more → Je päť hodín."],
      ["Half and quarter","pol + the next hour: 7:30 = pol ôsmej. 7:15 = štvrť na osem. 7:45 = trištvrte na osem."],
      ["At what time? o + ordinal","o jednej, o druhej, o tretej, o štvrtej, o piatej, o šiestej, o siedmej, o ôsmej, o deviatej, o desiatej."],
      ["Past tense","Add -l (man), -la (woman), -li (plural) to the verb stem, plus som / si for I and you: robil som, robila som, robil si. For he / she, no extra word: on robil, ona robila. byť: bol som, bola som."],
      ["už and ešte","už = already, ešte nie = not yet. Už si raňajkoval? – Nie, ešte nie."]
    ]},
  lessons:[
    { id:"u7l1", title:"At the university",
      words:[["prednáška","lecture"],["seminár","seminar"],["knižnica","library"],["študovňa","study room"],["rozvrh hodín","timetable"],["kurz","course"],["škola","school"]],
      sents:[["Mám prednášku.","I have a lecture."],["Kde je študovňa?","Where is the study room?"],["Seminár začína o deviatej.","The seminar starts at nine."],["Mám nový rozvrh hodín.","I have a new timetable."]],
      fills:[["Dnes mám ","prednášku",".",["prednášku","prednáška","prednášky"],"Today I have a lecture.","Accusative: prednáška → prednášku."],
             ["Kurz ","začína"," o ôsmej.",["začína","začínam","začínajú"],"The course starts at eight.",null]] },
    { id:"u7l2", title:"What time is it?",
      words:[["Koľko je hodín?","What time is it?"],["hodina","hour"],["minúta","minute"],["pol","half"],["štvrť","quarter"],["O koľkej?","At what time?"]],
      sents:[["Je jedna hodina.","It is one o'clock."],["Sú tri hodiny.","It is three o'clock."],["Je osem hodín.","It is eight o'clock."],["Prednáška je o desiatej.","The lecture is at ten."]],
      fills:[["","Sú"," dve hodiny.",["Sú","Je","Som"],"It is two o'clock.","2, 3, 4 → Sú … hodiny; 5 and more → Je … hodín."],
             ["Je päť ","hodín",".",["hodín","hodiny","hodina"],"It is five o'clock.","5 and more → hodín."],
             ["Stretneme sa o ","šiestej",".",["šiestej","šesť","šiesta"],"We'll meet at six.","At a time = o + ordinal: o piatej, o šiestej, o siedmej."]] },
    { id:"u7l3", title:"My day",
      words:[["vstávam","I get up"],["raňajkujem","I have breakfast"],["obedujem","I have lunch"],["večeriam","I have dinner"],["sprchujem sa","I take a shower"],["spím","I sleep"]],
      sents:[["Vstávam o siedmej.","I get up at seven."],["Obedujem o dvanástej.","I have lunch at twelve."],["Večer čítam knihu.","In the evening I read a book."],["Ráno sa sprchujem.","In the morning I take a shower."]],
      fills:[["Ráno ","vstávam"," o šiestej.",["vstávam","vstávaš","vstáva"],"In the morning I get up at six.",null],
             ["Johanna veľa ","spí",".",["spí","spím","spia"],"Johanna sleeps a lot.","spať: spím, spíš, spí, spíme, spíte, spia."]] },
    { id:"u7l4", title:"Yesterday",
      words:[["bol som","I was (man)"],["bola som","I was (woman)"],["robil som","I did (man)"],["videl som","I saw (man)"],["už","already"],["ešte nie","not yet"]],
      sents:[["Včera som pracoval.","Yesterday I worked."],["Johanna bola unavená.","Johanna was tired."],["Už si raňajkoval?","Have you had breakfast yet?"],["Nie, ešte nie.","No, not yet."]],
      fills:[["Včera ","som"," pracoval.",["som","si","je"],"Yesterday I worked.","Past tense with I: pracoval som / pracovala som."],
             ["Zuzana ","bola"," na prednáške.",["bola","bol","boli"],"Zuzana was at the lecture.","Feminine past ends in -la: bola, robila."],
             ["Carlo včera ","videl"," film.",["videl","videla","videli"],"Carlo saw a film yesterday.","Masculine past ends in -l: videl, robil, spal."],
             ["Už si obedoval? – Nie, ","ešte"," nie.",["ešte","už","nikdy"],"Have you had lunch yet? – No, not yet.","už = already, ešte nie = not yet."]] }
  ]},
/* ===================================================== UNIT 8 */
{ id:"u8", title:"In the office", sk:"Vo firme", book:"Lesson 8",
  guide:{
    phrases:[
      ["Aký je dnes deň?","What day is it today?"],
      ["Dnes je pondelok.","Today is Monday."],
      ["Kedy máte čas?","When do you have time?"],
      ["V piatok.","On Friday."],
      ["Pracujem vo firme.","I work in a company."],
      ["Mám poradu.","I have a meeting."],
      ["Uvidíme sa.","See you."],
      ["S pozdravom","Kind regards (in an e-mail)"]
    ],
    tips:[
      ["Days: v + accusative","v pondelok, v utorok, v stredu, vo štvrtok, v piatok, v sobotu, v nedeľu."],
      ["Months and seasons","Months use v + locative: v januári, vo februári, v marci, v máji, v decembri. Seasons: na jar, v lete, na jeseň, v zime."],
      ["The locative: where? about what?","Used after v, vo, na, o, pri: vo firme, v kancelárii, na porade, o projekte. Nouns in -ia become -ii: kancelária → v kancelárii."],
      ["Double negation","Slovak uses two negatives: Nikdy nemeškám (I'm never late). Nikto tu nie je (Nobody is here). Nič nerobím (I'm doing nothing)."],
      ["How often?","vždy (always), často (often), občas (sometimes), málokedy (rarely), nikdy (never)."]
    ]},
  lessons:[
    { id:"u8l1", title:"Days of the week",
      words:[["pondelok","Monday"],["utorok","Tuesday"],["streda","Wednesday"],["štvrtok","Thursday"],["piatok","Friday"],["sobota","Saturday"],["nedeľa","Sunday"]],
      sents:[["Dnes je pondelok.","Today is Monday."],["V piatok mám poradu.","On Friday I have a meeting."],["V sobotu nepracujem.","I don't work on Saturday."],["Zajtra je streda.","Tomorrow is Wednesday."]],
      fills:[["Porada je v ","stredu",".",["stredu","streda","strede"],"The meeting is on Wednesday.","On a day = v + accusative: v stredu, v sobotu, v nedeľu."],
             ["","Vo"," štvrtok nemám čas.",["Vo","V","Na"],"I don't have time on Thursday.","Use vo before š: vo štvrtok."]] },
    { id:"u8l2", title:"Months and seasons",
      words:[["január","January"],["marec","March"],["máj","May"],["júl","July"],["september","September"],["december","December"],["leto","summer"],["zima","winter"]],
      sents:[["V lete cestujem.","In summer I travel."],["Vianoce sú v decembri.","Christmas is in December."],["Mám narodeniny v máji.","My birthday is in May."],["Na jeseň mám stáž.","In autumn I have an internship."]],
      fills:[["Vianoce sú v ","decembri",".",["decembri","december","decembra"],"Christmas is in December.","In a month = v + locative: v januári, v máji, v decembri."],
             ["","V"," lete plávam.",["V","Na","Vo"],"In summer I swim.","Seasons: na jar, v lete, na jeseň, v zime."],
             ["Mám narodeniny vo ","februári",".",["februári","február","februára"],"My birthday is in February.","Use vo before f: vo februári."]] },
    { id:"u8l3", title:"At work",
      words:[["firma","company"],["kancelária","office"],["porada","meeting"],["riaditeľ","director"],["sekretárka","secretary"],["pohovor","interview"],["životopis","CV"]],
      sents:[["Pracujem vo firme.","I work in a company."],["Riaditeľ je v kancelárii.","The director is in the office."],["Zajtra mám pohovor.","Tomorrow I have an interview."],["Mám prax a dobré vzdelanie.","I have work experience and a good education."]],
      fills:[["Pracujem vo ","firme",".",["firme","firma","firmu"],"I work in a company.","Locative after v / vo (where?): firma → vo firme."],
             ["Sekretárka je v ","kancelárii",".",["kancelárii","kancelária","kanceláriu"],"The secretary is in the office.","Nouns in -ia → -ii in the locative: kancelária → v kancelárii."],
             ["Rozprávame sa o ","projekte",".",["projekte","projekt","projektu"],"We are talking about the project.","o (about) + locative: projekt → o projekte."]] },
    { id:"u8l4", title:"Never, nobody, nothing",
      words:[["vždy","always"],["často","often"],["občas","sometimes"],["nikdy","never"],["nikto","nobody"],["nič","nothing"],["nikde","nowhere"]],
      sents:[["Nikdy nemeškám.","I am never late."],["Nikto tu nie je.","Nobody is here."],["Dnes nič nerobím.","Today I'm not doing anything."],["Často pracujem cez víkend.","I often work at the weekend."]],
      fills:[["Nikdy ","nemám"," čas.",["nemám","mám","nie mám"],"I never have time.","Slovak uses double negation: nikdy + ne- verb."],
             ["Nikto ","nevie",".",["nevie","vie","nie vie"],"Nobody knows.",null],
             ["Nemám ","nič",".",["nič","niečo","nikto"],"I have nothing.","niečo = something, nič = nothing (with a negative verb)."]] }
  ]},
/* ===================================================== UNIT 9 */
{ id:"u9", title:"At the conference", sk:"Na konferencii", book:"Lesson 9",
  guide:{
    phrases:[
      ["Môžem si to stiahnuť?","Can I download it?"],
      ["Pošli mi to mailom.","Send it to me by e-mail."],
      ["Teším sa na konferenciu.","I'm looking forward to the conference."],
      ["To je dobrý nápad.","That's a good idea."],
      ["Súhlasím.","I agree."],
      ["Ďakujem za pozornosť.","Thank you for your attention."],
      ["Nech sa ti darí!","Good luck!"],
      ["Čo sa stalo?","What happened?"]
    ],
    tips:[
      ["Reflexive verbs: sa and si","Some verbs always come with sa: smiať sa (laugh), báť sa (be afraid), páčiť sa (please). Others can take it: umývať (wash something) → umývať sa (wash yourself)."],
      ["Where does sa go?","sa usually sits in second place in the sentence: Ráno sa umývam. Páči sa mi to."],
      ["I like it = It pleases me","Páči sa mi Bratislava. = I like Bratislava. Páčia sa mi šaty. (plural)"],
      ["Six cases","Slovak has six cases. You have met them all: nominative (kto? čo?), genitive (z Talianska), dative (mi, ti), accusative (Pijem kávu), locative (o projekte), instrumental (s mliekom)."],
      ["By e-mail, by post","Use the instrumental: mailom, poštou."]
    ]},
  lessons:[
    { id:"u9l1", title:"On the computer",
      words:[["súbor","file"],["heslo","password"],["kliknúť","to click"],["uložiť","to save"],["stiahnuť","to download"],["vytlačiť","to print out"],["vymazať","to delete"]],
      sents:[["Uložím súbor.","I'll save the file."],["Zabudol som heslo.","I forgot the password."],["Môžem si to stiahnuť?","Can I download it?"],["Musím vytlačiť dokument.","I have to print the document."]],
      fills:[["Musím ","uložiť"," súbor.",["uložiť","uložím","uloží"],"I have to save the file.","After musieť use the infinitive."],
             ["Zabudol som ","heslo",".",["heslo","hesla","heslu"],"I forgot the password.","Neuter nouns don't change in the accusative."]] },
    { id:"u9l2", title:"Online",
      words:[["internet","the Internet"],["profil","profile"],["fotka","photo"],["zdieľať","to share"],["komentovať","to comment"],["mailom","by e-mail"],["sociálne siete","social media"]],
      sents:[["Pošli mi to mailom.","Send it to me by e-mail."],["Mám nový profil.","I have a new profile."],["Zdieľam fotku.","I'm sharing a photo."],["Internet berie čas.","The Internet takes time."]],
      fills:[["Pošlem to ","mailom",".",["mailom","mail","mailu"],"I'll send it by e-mail.","By e-mail / by post = instrumental: mailom, poštou."],
             ["Zuzana ","zdieľa"," fotku.",["zdieľa","zdieľam","zdieľajú"],"Zuzana is sharing a photo.",null]] },
    { id:"u9l3", title:"Personal details",
      words:[["meno","first name"],["priezvisko","surname"],["dátum narodenia","date of birth"],["národnosť","nationality"],["adresa","address"],["telefónne číslo","phone number"],["pas","passport"]],
      sents:[["Moje priezvisko je Mark.","My surname is Mark."],["Aká je vaša adresa?","What is your address?"],["Prosím, podpíšte tu.","Please sign here."],["Potrebujem váš pas.","I need your passport."]],
      fills:[["Aké je vaše telefónne ","číslo","?",["číslo","čísla","číslom"],"What is your phone number?",null],
             ["Aká je ","vaša"," adresa?",["vaša","váš","vaše"],"What is your address?","adresa is feminine → vaša."]] },
    { id:"u9l4", title:"Reflexive verbs",
      words:[["umývam sa","I wash (myself)"],["obliekam sa","I get dressed"],["smejem sa","I laugh"],["bojím sa","I'm afraid"],["páči sa mi","I like it"],["teším sa","I'm looking forward"]],
      sents:[["Ráno sa umývam a obliekam.","In the morning I wash and get dressed."],["Páči sa mi Bratislava.","I like Bratislava."],["Teším sa na víkend.","I'm looking forward to the weekend."],["Prečo sa smeješ?","Why are you laughing?"]],
      fills:[["Ráno ","sa"," sprchujem.",["sa","si","som"],"In the morning I take a shower.","Reflexive verbs need sa: sprchovať sa, umývať sa."],
             ["Johanna sa ","bojí",".",["bojí","bojím","boja"],"Johanna is afraid.","báť sa: bojím sa, bojíš sa, bojí sa, bojíme sa, bojíte sa, boja sa."],
             ["Páči ","sa"," ti to?",["sa","si","ti"],"Do you like it?","páčiť sa: Páči sa mi = I like it (literally: it pleases me)."]] }
  ]},
/* ===================================================== UNIT 10 */
{ id:"u10", title:"Newspaper", sk:"Noviny", book:"Lesson 10",
  guide:{
    phrases:[
      ["Kam cez víkend?","Where to go at the weekend?"],
      ["Je slnečno.","It's sunny."],
      ["Je oblačno.","It's cloudy."],
      ["Ráno je zápcha.","There's a traffic jam in the morning."],
      ["Kde môžeme nájsť metro?","Where can we find the underground?"],
      ["Idem pešo.","I'm going on foot."],
      ["Cítim sa tu ako doma.","I feel at home here."],
      ["Nemusíte so mnou súhlasiť.","You don't have to agree with me."]
    ],
    tips:[
      ["Getting around","nastúpiť (get on), vystúpiť (get off), prestúpiť (change). Kde mám vystúpiť? = Where should I get off?"],
      ["Weather","Weather is often described with an adverb: Je slnečno. Je oblačno. Je polooblačno."],
      ["cez + accusative","cez víkend = at / over the weekend, cez týždeň = during the week."],
      ["Review of cases","z / zo + genitive (z Talianska), na / v + locative for where (na Slovensku), s + instrumental (s mliekom), objects in the accusative (Vidím Johannu)."]
    ]},
  lessons:[
    { id:"u10l1", title:"Transport in the city",
      words:[["doprava","transport"],["zápcha","traffic jam"],["semafor","traffic lights"],["nastúpiť","to get on"],["vystúpiť","to get off"],["prestúpiť","to change (bus / tram)"],["pešo","on foot"]],
      sents:[["Ráno je v meste zápcha.","In the morning there is a traffic jam in town."],["Kde mám vystúpiť?","Where should I get off?"],["Idem do práce pešo.","I go to work on foot."],["Verejná doprava je dobrá.","Public transport is good."]],
      fills:[["Idem ","pešo",".",["pešo","autom","vlak"],"I'm going on foot.",null],
             ["Kde mám ","prestúpiť","?",["prestúpiť","prestúpim","prestúpi"],"Where do I have to change?",null]] },
    { id:"u10l2", title:"Weather and weekend",
      words:[["slnečno","sunny"],["oblačno","cloudy"],["dážď","rain"],["sneh","snow"],["víkend","weekend"],["výlet","trip"],["festival","festival"]],
      sents:[["Dnes je slnečno.","Today it is sunny."],["Cez víkend idem na výlet.","At the weekend I'm going on a trip."],["V zime je sneh.","In winter there is snow."],["Kam cez víkend?","Where to go at the weekend?"]],
      fills:[["Dnes je ","oblačno",".",["oblačno","oblačný","oblačná"],"Today it is cloudy.","Weather: Je slnečno, je oblačno."],
             ["Cez ","víkend"," idem na festival.",["víkend","víkendu","víkende"],"At the weekend I'm going to a festival.","cez + accusative: cez víkend."]] },
    { id:"u10l3", title:"Lifestyle",
      words:[["relaxovať","to relax"],["fajčiť","to smoke"],["nefajčiar","non-smoker"],["zdravý","healthy"],["životný štýl","lifestyle"],["príroda","nature"],["športovať","to do sport"]],
      sents:[["Rád relaxujem v prírode.","I like relaxing in nature."],["Som nefajčiar.","I am a non-smoker."],["Mám zdravý životný štýl.","I have a healthy lifestyle."],["Tu sa nesmie fajčiť.","Smoking is not allowed here."]],
      fills:[["Tu sa ","nesmie"," fajčiť.",["nesmie","nemusí","nevie"],"Smoking is not allowed here.","nesmieť = must not (not allowed)."],
             ["Rád ","športujem",".",["športujem","športovať","športuje"],"I like doing sport.","Rád + a conjugated verb = I like doing it."]] },
    { id:"u10l4", title:"My life in Slovakia",
      words:[["Cítim sa tu ako doma.","I feel at home here."],["dôležitý","important"],["úspešný","successful"],["jednoduchý","simple"],["komplikovaný","complicated"],["názor","opinion"]],
      sents:[["Žijem na Slovensku.","I live in Slovakia."],["Slovenčina nie je jednoduchá.","Slovak is not simple."],["Cítim sa tu ako doma.","I feel at home here."],["Včera som bola na festivale.","Yesterday I was at a festival."]],
      fills:[["Som z ","Talianska",".",["Talianska","Taliansko","Taliansku"],"I'm from Italy.","z + genitive: Taliansko → z Talianska."],
             ["Žijem na ","Slovensku",".",["Slovensku","Slovensko","Slovenska"],"I live in Slovakia.","na + locative (where?): na Slovensku."],
             ["Pijem kávu s ","mliekom",".",["mliekom","mlieko","mlieka"],"I drink coffee with milk.","s + instrumental: mlieko → s mliekom."],
             ["Vidím ","Johannu",".",["Johannu","Johanna","Johanne"],"I see Johanna.","Accusative: feminine -a → -u."]] }
  ]}
];
