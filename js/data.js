/* StudiumGo — Latijnse woordenschat, hoofdstukken, stamtijden en grammatica.
   Eigen, vrije woordenschat: geen letterlijke lijsten uit lesboeken. */
(function () {
  "use strict";

  var CAPITULA = [
    { n: 1,  title: "Familie & mensen",   latin: "Familia et homines" },
    { n: 2,  title: "Stad & land",        latin: "Urbs et ager" },
    { n: 3,  title: "Werkwoorden 1",      latin: "Verba prima" },
    { n: 4,  title: "Werkwoorden 2",      latin: "Verba secunda" },
    { n: 5,  title: "Bijvoeglijk",        latin: "Adiectiva" },
    { n: 6,  title: "Getallen & tijd",    latin: "Numeri et tempus" },
    { n: 7,  title: "School & studie",    latin: "Schola et studium" },
    { n: 8,  title: "Oorlog & vrede",     latin: "Bellum et pax" },
    { n: 9,  title: "Natuur & dieren",    latin: "Natura et animalia" },
    { n: 10, title: "Eten & drinken",     latin: "Cibus et potus" },
    { n: 11, title: "Gevoel & gedachte",  latin: "Animus et sensus" },
    { n: 12, title: "Abstracte begrippen",latin: "Res et notiones" }
  ];

  // [Latijn, Nederlands, caput, woordsoort]
  var RAW = [
    // 1 — Familie & mensen
    ["pater","vader",1,"zn.","patris"],["māter","moeder",1,"zn.","matris"],["fīlius","zoon",1,"zn.","filii"],["fīlia","dochter",1,"zn.","filiae"],
    ["frāter","broer",1,"zn.","fratris"],["soror","zus",1,"zn.","sororis"],["avus","grootvader",1,"zn.","avi"],["avia","grootmoeder",1,"zn.","aviae"],
    ["uxor","vrouw / echtgenote",1,"zn.","uxoris"],["marītus","man / echtgenoot",1,"zn.","mariti"],["līberī","kinderen",1,"zn.","liberorum"],
    ["parens","ouder",1,"zn.","parentis"],["familia","familie / huishouden",1,"zn.","familiae"],["servus","slaaf",1,"zn.","servi"],
    ["ancilla","slavin",1,"zn.","ancillae"],["dominus","heer / meester",1,"zn.","domini"],["hospes","gast / gastheer",1,"zn.","hospitis"],
    ["vicīnus","buur",1,"zn.","vicini"],["amīcus","vriend",1,"zn.","amici"],["inimīcus","vijand",1,"zn.","inimici"],
    ["sodālis","makker / kameraad",1,"zn.","sodalis"],["comes","metgezel",1,"zn.","comitis"],["rēx","koning",1,"zn.","regis"],
    ["rēgīna","koningin",1,"zn.","reginae"],["princeps","vorst / eerste",1,"zn.","principis"],["deus","god",1,"zn.","dei"],
    ["dea","godin",1,"zn.","deae"],["sacerdōs","priester",1,"zn.","sacerdotis"],["poēta","dichter",1,"zn.","poetae"],
    ["scrīptor","schrijver",1,"zn.","scriptoris"],["pictor","schilder",1,"zn.","pictoris"],["cantor","zanger",1,"zn.","cantoris"],
    ["magister","leraar",1,"zn.","magistri"],["magistra","lerares",1,"zn.","magistrae"],["discipulus","leerling",1,"zn.","discipuli"],
    ["discipula","leerlinge",1,"zn.","discipulae"],["medicus","arts",1,"zn.","medici"],["nauta","zeeman",1,"zn.","nautae"],
    ["agricola","boer",1,"zn.","agricolae"],["faber","ambachtsman",1,"zn.","fabri"],["mercātor","koopman",1,"zn.","mercatoris"],
    ["iūdex","rechter",1,"zn.","iudicis"],["senātor","senator",1,"zn.","senatoris"],["cōnsul","consul",1,"zn.","consulis"],
    ["praetor","praetor (magistraat)",1,"zn.","praetoris"],["quaestor","quaestor (ambtenaar)",1,"zn.","quaestoris"],
    ["tribūnus","tribuun",1,"zn.","tribuni"],["lēgātus","gezant / legaat",1,"zn.","legati"],

    // 2 — Stad & land
    ["oppidum","stadje / vesting",2,"zn.","oppidi"],["urbs","stad",2,"zn.","urbis"],["vīcus","dorp / wijk",2,"zn.","vici"],
    ["castellum","kasteel / fort",2,"zn.","castelli"],["domus","huis",2,"zn.","domus"],["porta","poort",2,"zn.","portae"],
    ["mūrus","muur",2,"zn.","muri"],["via","weg / straat",2,"zn.","viae"],["sēmita","pad",2,"zn.","semitae"],
    ["platea","plein",2,"zn.","plateae"],["forum","marktplein / forum",2,"zn.","fori"],["templum","tempel",2,"zn.","templi"],
    ["cūria","raadhuis / curia",2,"zn.","curiae"],["basilica","basiliek",2,"zn.","basilicae"],["theātrum","theater",2,"zn.","theatri"],
    ["ager","akker / land",2,"zn.","agri"],["hortus","tuin",2,"zn.","horti"],["silva","bos",2,"zn.","silvae"],
    ["mōns","berg",2,"zn.","montis"],["collis","heuvel",2,"zn.","collis"],["vallis","dal",2,"zn.","vallis"],
    ["flūmen","rivier",2,"zn.","fluminis"],["rīvus","beek",2,"zn.","rivi"],["fōns","bron",2,"zn.","fontis"],
    ["lacus","meer",2,"zn.","lacus"],["mare","zee",2,"zn.","maris"],["lītus","strand / kust",2,"zn.","litoris"],
    ["īnsula","eiland",2,"zn.","insulae"],["terra","land / aarde",2,"zn.","terrae"],["caelum","hemel",2,"zn.","caeli"],
    ["sōl","zon",2,"zn.","solis"],["lūna","maan",2,"zn.","lunae"],["stella","ster",2,"zn.","stellae"],
    ["nūbēs","wolk",2,"zn.","nubis"],["ventus","wind",2,"zn.","venti"],["pluvia","regen",2,"zn.","pluviae"],
    ["nix","sneeuw",2,"zn.","nivis"],["glaciēs","ijs",2,"zn.","glaciei"],["tempestās","storm / onweer",2,"zn.","tempestatis"],

    // 3 — Werkwoorden 1
    ["sum","ik ben",3,"ww."],["habeō","ik heb",3,"ww."],["dō","ik geef",3,"ww."],
    ["accipiō","ik ontvang / neem aan",3,"ww."],["videō","ik zie",3,"ww."],["audiō","ik hoor",3,"ww."],
    ["dīcō","ik zeg / vertel",3,"ww."],["faciō","ik maak / doe",3,"ww."],["eō","ik ga",3,"ww."],
    ["veniō","ik kom",3,"ww."],["maneō","ik blijf",3,"ww."],["sedeō","ik zit",3,"ww."],
    ["stō","ik sta",3,"ww."],["ambulō","ik loop",3,"ww."],["currō","ik ren",3,"ww."],
    ["vocō","ik roep / noem",3,"ww."],["rogō","ik vraag",3,"ww."],["respondeō","ik antwoord",3,"ww."],
    ["scrībō","ik schrijf",3,"ww."],["legō","ik lees",3,"ww."],["discō","ik leer",3,"ww."],
    ["doceō","ik onderwijs / leer",3,"ww."],["intellegō","ik begrijp",3,"ww."],["sciō","ik weet",3,"ww."],
    ["nesciō","ik weet niet",3,"ww."],["volō","ik wil",3,"ww."],["nōlō","ik wil niet",3,"ww."],
    ["possum","ik kan",3,"ww."],["dēbeō","ik moet / verschuldig",3,"ww."],["cupiō","ik verlang",3,"ww."],
    ["conor","ik probeer",3,"ww."],["audeō","ik durf",3,"ww."],["soleō","ik pleeg / ben gewend",3,"ww."],

    // 4 — Werkwoorden 2
    ["amō","ik houd van / bemin",4,"ww."],["ōdī","ik haat",4,"ww."],["timeō","ik vrees",4,"ww."],
    ["spērō","ik hoop",4,"ww."],["crēdō","ik geloof",4,"ww."],["putō","ik denk / meen",4,"ww."],
    ["cōgitō","ik denk na",4,"ww."],["quaerō","ik zoek / vraag",4,"ww."],["inveniō","ik vind",4,"ww."],
    ["perdō","ik verlies / vernietig",4,"ww."],["servō","ik red / bewaar",4,"ww."],
    ["custōdiō","ik bewaak",4,"ww."],["laudō","ik prijs",4,"ww."],["vituperō","ik laak",4,"ww."],
    ["pūniō","ik straf",4,"ww."],["līberō","ik bevrijd",4,"ww."],["iuvō","ik help",4,"ww."],
    ["noceō","ik schaad",4,"ww."],["placeō","ik behaag",4,"ww."],["displaceō","ik mishaag",4,"ww."],
    ["gaudeō","ik verheug me",4,"ww."],["doleō","ik voel pijn / treur",4,"ww."],["fleō","ik huil",4,"ww."],
    ["rīdeō","ik lach",4,"ww."],["clāmō","ik roep luid",4,"ww."],["pugno","ik vecht",4,"ww."],
    ["vincō","ik win / overwinn",4,"ww."],["fugiō","ik vlucht",4,"ww."],["sequor","ik volg",4,"ww."],
    ["loquor","ik spreek",4,"ww."],["hortor","ik moedig aan",4,"ww."],["minitor","ik dreig",4,"ww."],

    // 5 — Bijvoeglijk naamwoord
    ["bonus","goed",5,"bn."],["malus","slecht",5,"bn."],["magnus","groot",5,"bn."],
    ["parvus","klein",5,"bn."],["multus","veel",5,"bn."],["paucus","weinig",5,"bn."],
    ["longus","lang",5,"bn."],["brevis","kort",5,"bn."],["altus","hoog / diep",5,"bn."],
    ["humilis","laag / nederig",5,"bn."],["lātus","breed",5,"bn."],["angustus","smal",5,"bn."],
    ["novus","nieuw",5,"bn."],["vetus","oud",5,"bn."],["iuvenis","jong",5,"bn."],
    ["senex","oud / bejaard",5,"bn."],["pulcher","mooi",5,"bn."],["turpis","lelijk / schandelijk",5,"bn."],
    ["fortis","sterk / dapper",5,"bn."],["dēbilis","zwak",5,"bn."],["celer","snel",5,"bn."],
    ["tardus","langzaam",5,"bn."],["clārus","helder / beroemd",5,"bn."],["obscūrus","donker / onduidelijk",5,"bn."],
    ["dulcis","zoet / aangenaam",5,"bn."],["amarus","bitter",5,"bn."],["facilis","makkelijk",5,"bn."],
    ["difficilis","moeilijk",5,"bn."],["vērus","waar",5,"bn."],["falsus","vals",5,"bn."],
    ["iūstus","rechtvaardig",5,"bn."],["iniūstus","onrechtvaardig",5,"bn."],["sapiens","wijs",5,"bn."],
    ["stultus","dwaas",5,"bn."],["honestus","eervol",5,"bn."],["ūtilis","nuttig",5,"bn."],

    // 6 — Getallen & tijd
    ["ūnus","één",6,"telw."],["duo","twee",6,"telw."],["trēs","drie",6,"telw."],
    ["quattuor","vier",6,"telw."],["quīnque","vijf",6,"telw."],["sex","zes",6,"telw."],
    ["septem","zeven",6,"telw."],["octō","acht",6,"telw."],["novem","negen",6,"telw."],
    ["decem","tien",6,"telw."],["ūndecim","elf",6,"telw."],["duodecim","twaalf",6,"telw."],
    ["centum","honderd",6,"telw."],["mīlle","duizend",6,"telw."],["prīmus","eerste",6,"telw."],
    ["secundus","tweede",6,"telw."],["tertius","derde",6,"telw."],["quārtus","vierde",6,"telw."],
    ["quīntus","vijfde",6,"telw."],["hodiē","vandaag",6,"bw."],["herī","gisteren",6,"bw."],
    ["crās","morgen",6,"bw."],["māne","'s ochtends",6,"bw."],["merīdiēs","middag",6,"zn.","meridiei"],
    ["vesper","avond",6,"zn.","vesperi"],["nox","nacht",6,"zn.","noctis"],["diēs","dag",6,"zn.","diei"],
    ["hebdomada","week",6,"zn.","hebdomadae"],["mēnsis","maand",6,"zn.","mensis"],["annus","jaar",6,"zn.","anni"],
    ["aetās","leeftijd / tijdperk",6,"zn.","aetatis"],["hōra","uur",6,"zn.","horae"],["mōmentum","moment / ogenblik",6,"zn.","momenti"],
    ["semper","altijd",6,"bw."],["numquam","nooit",6,"bw."],["saepe","vaak",6,"bw."],
    ["rārō","zelden",6,"bw."],["iam","al / reeds",6,"bw."],["nōndum","nog niet",6,"bw."],
    ["tandem","eindelijk",6,"bw."],["aliquandō","soms / ooit",6,"bw."],["interdum","af en toe",6,"bw."],

    // 7 — School & studie
    ["littera","letter",7,"zn.","litterae"],["litterae","brieven / literatuur",7,"zn.","litterais"],["liber","boek",7,"zn.","libri"],
    ["pāgina","bladzijde / pagina",7,"zn.","paginae"],["verbum","woord",7,"zn.","verbi"],["sententia","zin / mening",7,"zn.","sententiae"],
    ["nōmen","naam",7,"zn.","nominis"],["cāsus","naamval / casus",7,"zn.","casus"],["numerus","getal / aantal",7,"zn.","numeri"],
    ["genus","geslacht / soort",7,"zn.","generis"],["dēclinātiō","verbuiging",7,"zn.","declinatinis"],["coniugātiō","vervoeging",7,"zn.","coniugatinis"],
    ["tempus","tijd / tijdsvorm",7,"zn.","temporis"],["modus","wijze / modus",7,"zn.","modi"],["vōx","stem / woord",7,"zn.","vocis"],
    ["studium","studie / ijver",7,"zn.","studii"],["schola","school",7,"zn.","scholae"],["lūdus","school / spel",7,"zn.","ludi"],
    ["examen","examen / toets",7,"zn.","examinis"],["nota","aantekening / cijfer",7,"zn.","notae"],["scientia","kennis / wetenschap",7,"zn.","scientiae"],
    ["ars","kunst / vaardigheid",7,"zn.","artis"],["doctrīna","leer / onderwijs",7,"zn.","doctrinae"],["historia","geschiedenis",7,"zn.","historiae"],
    ["philosophia","filosofie",7,"zn.","philosophiae"],["grammatica","grammatica",7,"zn.","grammaticae"],["rhētorica","retorica / welsprekendheid",7,"zn.","rhetoricae"],
    ["poēma","gedicht",7,"zn.","poemae"],["carmen","lied / gedicht",7,"zn.","carminis"],["ōrātiō","toespraak / rede",7,"zn.","orationis"],
    ["epistula","brief",7,"zn.","epistulae"],["charta","papier",7,"zn.","chartae"],["atrāmentum","inkt",7,"zn.","atramenti"],
    ["stilus","schrijfstift / stijl",7,"zn.","stili"],["tabula","tafel / bord",7,"zn.","tabulae"],

    // 8 — Oorlog & vrede
    ["bellum","oorlog",8,"zn.","belli"],["pāx","vrede",8,"zn.","pacis"],["hostis","vijand (staat)",8,"zn.","hostis"],
    ["socius","bondgenoot / makker",8,"zn.","socii"],["foedus","verbond / verdrag",8,"zn.","foederis"],
    ["victōria","overwinning",8,"zn.","victoriae"],["clādēs","nederlaag / ramp",8,"zn.","cladis"],["exercitus","leger",8,"zn.","exercitus"],
    ["legiō","legioen",8,"zn.","legionis"],["cohors","cohort",8,"zn.","cohortis"],["mīles","soldaat",8,"zn.","militis"],
    ["eques","ruiter",8,"zn.","equitis"],["pedes","voetsoldaat",8,"zn.","peditis"],["dux","leider / aanvoerder",8,"zn.","ducis"],
    ["imperātor","keizer / opperbevelhebber",8,"zn.","imperatoris"],["arma","wapens",8,"zn.","armae"],["gladius","zwaard",8,"zn.","gladii"],
    ["scūtum","schild",8,"zn.","scuti"],["hasta","lans / speer",8,"zn.","hastae"],["sagitta","pijl",8,"zn.","sagittae"],
    ["arcus","boog",8,"zn.","arcus"],["castra","legerkamp",8,"zn.","castrae"],["vallum","wal / palissade",8,"zn.","valli"],
    ["obsidiō","belegering",8,"zn.","obsidionis"],["triumphus","triomf",8,"zn.","triumphi"],["captīvus","gevangene",8,"zn.","captivi"],
    ["vulnus","wond",8,"zn.","vulneris"],["mors","dood",8,"zn.","mortis"],["vīta","leven",8,"zn.","vitae"],
    ["pugna","gevecht / slag",8,"zn.","pugnae"],["aciēs","slagorde / legerlinie",8,"zn.","aciei"],["sīgnum","teken / vaandel",8,"zn.","signi"],
    ["tuba","trompet",8,"zn.","tubae"],["praeda","buit",8,"zn.","praedae"],["spolia","oorlogsbuit",8,"zn.","spoliae"],

    // 9 — Natuur & dieren
    ["animal","dier",9,"zn.","animalis"],["bestia","beest / wild dier",9,"zn.","bestiae"],["equus","paard",9,"zn.","equi"],
    ["bōs","koe / rund",9,"zn.","bovis"],["ovis","schaap",9,"zn.","ovis"],["caper","bok / geit",9,"zn.","caperi"],
    ["porcus","varken",9,"zn.","porci"],["canis","hond",9,"zn.","canis"],["fēlēs","kat",9,"zn.","felis"],
    ["mūs","muis",9,"zn.","mi"],["avis","vogel",9,"zn.","avis"],["piscis","vis",9,"zn.","piscis"],
    ["serpēns","slang",9,"zn.","serpentis"],["rāna","kikker",9,"zn.","ranae"],["formīca","mier",9,"zn.","formicae"],
    ["apis","bij",9,"zn.","apis"],["arānea","spin",9,"zn.","araneae"],["arbor","boom",9,"zn.","arboris"],
    ["rādīx","wortel",9,"zn.","radicis"],["rāmus","tak",9,"zn.","rami"],["folium","blad",9,"zn.","folii"],
    ["flōs","bloem",9,"zn.","flosis"],["frūctus","vrucht / opbrengst",9,"zn.","fructus"],["semen","zaad",9,"zn.","seminis"],
    ["herba","kruid / gras",9,"zn.","herbae"],["āēr","lucht",9,"zn.","aeris"],["ignis","vuur",9,"zn.","ignis"],
    ["aqua","water",9,"zn.","aquae"],["lapis","steen",9,"zn.","lapidis"],["arēna","zand",9,"zn.","arenae"],
    ["pulvis","stof",9,"zn.","pulveris"],["umbra","schaduw",9,"zn.","umbrae"],["lūx","licht",9,"zn.","lucis"],
    ["tenebrae","duisternis",9,"zn.","tenebrais"],["frīgus","koude",9,"zn.","frigoris"],["calor","warmte",9,"zn.","caloris"],

    // 10 — Eten & drinken
    ["cibus","voedsel / eten",10,"zn.","cibi"],["potus","drank",10,"zn.","poti"],["vīnum","wijn",10,"zn.","vini"],
    ["pānis","brood",10,"zn.","panis"],["cāseus","kaas",10,"zn.","casei"],["lac","melk",10,"zn.","lactis"],
    ["mel","honing",10,"zn.","mellis"],["oleum","olie",10,"zn.","olei"],["sal","zout",10,"zn.","salis"],
    ["saccharum","suiker",10,"zn.","sacchari"],["carō","vlees",10,"zn.","carnis"],["ōvum","ei",10,"zn.","ovi"],
    ["pōmum","appel / fruit",10,"zn.","pomi"],["pirum","peer",10,"zn.","piri"],["uva","druif",10,"zn.","uvae"],
    ["fīcus","vijg",10,"zn.","fici"],["nux","noot",10,"zn.","nucis"],["cēpa","ui",10,"zn.","cepae"],
    ["allium","knoflook",10,"zn.","allii"],["piper","peper",10,"zn.","piperi"],["acetum","azijn",10,"zn.","aceti"],
    ["mēnsa","tafel",10,"zn.","mensae"],["convīvium","feest / maaltijd",10,"zn.","convivii"],["cēna","avondeten",10,"zn.","cenae"],
    ["prandium","middageten",10,"zn.","prandii"],["ientāculum","ontbijt",10,"zn.","ientaculi"],["gustus","smaak",10,"zn.","gusti"],
    ["famēs","honger",10,"zn.","famis"],["sitis","dorst",10,"zn.","sitis"],["esuriō","ik heb honger",10,"ww."],
    ["sitiō","ik heb dorst",10,"ww."],["gustō","ik proef",10,"ww."],["mandūcō","ik kauw / eet",10,"ww."],
    ["bibō","ik drink",10,"ww."],["coquō","ik kook",10,"ww."],["secō","ik snijd",10,"ww."],
    ["fundō","ik giet",10,"ww."],["misceō","ik meng",10,"ww."],["appōnō","ik zet voor / dien op",10,"ww."],

    // 11 — Gevoel & gedachte
    ["amor","liefde",11,"zn.","amoris"],["odium","haat",11,"zn.","odii"],["timor","vrees / angst",11,"zn.","timoris"],
    ["spēs","hoop",11,"zn.","spei"],["fidēs","vertrouwen / geloof",11,"zn.","fidei"],["gaudium","vreugde",11,"zn.","gaudii"],
    ["dolor","pijn / verdriet",11,"zn.","doloris"],["īra","woede",11,"zn.","irae"],["invidia","afgunst / jaloezie",11,"zn.","invidiae"],
    ["misericordia","medelijden",11,"zn.","misericordiae"],["pudor","schaamte",11,"zn.","pudoris"],["glōria","roem / glorie",11,"zn.","gloriae"],
    ["honor","eer",11,"zn.","honoris"],["ignōminia","schande",11,"zn.","ignominiae"],["dēsiderium","verlangen",11,"zn.","desiderii"],
    ["cūra","zorg / bekommernis",11,"zn.","curae"],["sollicitūdō","bezorgdheid",11,"zn.","sollicitudinis"],["quiēs","rust",11,"zn.","quiei"],
    ["somnus","slaap",11,"zn.","somni"],["vigiliae","waakzaamheid / nachtwacht",11,"zn.","vigiliais"],["memoria","geheugen",11,"zn.","memoriae"],
    ["oblīviō","vergetelheid",11,"zn.","oblivionis"],["consilium","raad / plan",11,"zn.","consilii"],["opinio","mening",11,"zn.","opinionis"],
    ["dubium","twijfel",11,"zn.","dubii"],["certum","zekerheid",11,"zn.","certi"],["vēritās","waarheid",11,"zn.","veritatis"],
    ["mendācium","leugen",11,"zn.","mendacii"],["anxietās","angst / ongerustheid",11,"zn.","anxietatis"],["laetitia","blijdschap",11,"zn.","laetitiae"],
    ["tristitia","droefheid",11,"zn.","tristitiae"],["benignitās","vriendelijkheid",11,"zn.","benignitatis"],["malitia","kwaadaardigheid",11,"zn.","malitiae"],
    ["patientia","geduld",11,"zn.","patientiae"],["conscientia","geweten / bewustzijn",11,"zn.","conscientiae"],

    // 12 — Abstracte begrippen
    ["rēs","zaak / ding",12,"zn.","rei"],["causa","oorzaak / reden",12,"zn.","causae"],["ratiō","rede / verhouding",12,"zn.","rationis"],
    ["lēx","wet",12,"zn.","legis"],["iūs","recht",12,"zn.","iuris"],["iniūria","onrecht / belediging",12,"zn.","iniuriae"],
    ["lībertās","vrijheid",12,"zn.","libertatis"],["servitūs","slavernij",12,"zn.","servitutis"],["potestās","macht / vermogen",12,"zn.","potestatis"],
    ["imperium","heerschappij / rijk",12,"zn.","imperii"],["rēgnum","koninkrijk",12,"zn.","regni"],["cīvitās","burgergemeenschap / stad",12,"zn.","civitatis"],
    ["rēspublica","republiek / gemenebest",12,"zn.","respublicae"],["corpus","lichaam",12,"zn.","corporis"],["animus","geest / gemoed",12,"zn.","animi"],
    ["mēns","verstand / geest",12,"zn.","mentis"],["spīritus","geest / adem",12,"zn.","spiritus"],["virtūs","deugd / moed",12,"zn.","virtutis"],
    ["vitium","fout / ondeugd",12,"zn.","vitii"],["officium","plicht / ambt",12,"zn.","officii"],["mūnus","taak / geschenk",12,"zn.","muneris"],
    ["labor","arbeid / inspanning",12,"zn.","laboris"],["ōtium","vrije tijd / rust",12,"zn.","otii"],["negōtium","bezigheid / zaak",12,"zn.","negotii"],
    ["perīculum","gevaar",12,"zn.","periculi"],["auxilium","hulp",12,"zn.","auxilii"],["remedium","geneesmiddel / middel",12,"zn.","remedii"],
    ["exemplum","voorbeeld",12,"zn.","exempli"],["fīnis","einde / grens",12,"zn.","finis"],["initium","begin",12,"zn.","initii"],
    ["ōrdō","orde / volgorde",12,"zn.","ordinis"],["qualitās","hoedanigheid",12,"zn.","qualitatis"],["quantitās","hoeveelheid",12,"zn.","quantitatis"],
    ["substantia","zelfstandigheid / wezen",12,"zn.","substantiae"],["essentia","essentie / wezen",12,"zn.","essentiae"],
    ["ēventus","gebeurtenis / uitkomst",12,"zn.","eventi"],["fortūna","lot / geluk",12,"zn.","fortunae"],["fātum","lot / noodlot",12,"zn.","fati"]
  ];

  // Geavanceerde woordenschat voor 4e, 5e en 6de middelbaar.
  // [Latijn, Nederlands, caput, woordsoort, leerjaar]
  var ADV = [
    // ---- 4e middelbaar ----
    // 1 — Familie & mensen
    ["cōgnātus","bloedverwant",1,"zn.",4,"cognati"],["propinquus","nabestaande",1,"zn.",4,"propinqui"],
    ["hērēs","erfgenaam",1,"zn.",4,"heredis"],["vidua","weduwe",1,"zn.",4,"viduae"],
    ["pupillus","weeskind / pleegkind",1,"zn.",4,"pupilli"],["tūtēla","voogdij",1,"zn.",4,"tutelae"],
    ["adulter","overspelige",1,"zn.",4,"adulttri"],["concubīna","bijvrouw",1,"zn.",4,"concubinae"],
    // 2 — Stad & land
    ["prōvincia","provincie",2,"zn.",4,"provinciae"],["mūnīcipium","stad met burgerrechten",2,"zn.",4,"municipii"],
    ["colōnia","kolonie / nederzetting",2,"zn.",4,"coloniae"],["portus","haven",2,"zn.",4,"portus"],
    ["moenia","stadsmuren",2,"zn.",4,"moeniae"],["pōns","brug",2,"zn.",4,"pontis"],
    ["fossa","gracht / loopgraaf",2,"zn.",4,"fossae"],["agger","wal / dijk",2,"zn.",4,"agggri"],
    // 3 — Werkwoorden 1
    ["occupō","ik bezet / houd bezig",3,"ww.",4],["sollicitō","ik maak ongerust / dring aan",3,"ww.",4],
    ["īnstituō","ik stel in / richt op",3,"ww.",4],["cōnstituō","ik stel vast / besluit",3,"ww.",4],
    ["perficiō","ik voltooi",3,"ww.",4],["suscipiō","ik onderneem / aanvaard",3,"ww.",4],
    ["obtineō","ik verkrijg / houd",3,"ww.",4],["intermittō","ik onderbreek",3,"ww.",4],
    // 4 — Werkwoorden 2
    ["existimō","ik oordeel / schat",4,"ww.",4],["arbitror","ik meen / oordeel",4,"ww.",4],
    ["suspicor","ik vermoed",4,"ww.",4],["opinor","ik ben van mening",4,"ww.",4],
    ["meminī","ik herinner me",4,"ww.",4],["oblīvīscor","ik vergeet",4,"ww.",4],
    ["polliceor","ik beloof",4,"ww.",4],["spondeō","ik zeg toe / garandeer",4,"ww.",4],
    // 5 — Bijvoeglijk
    ["ēgregius","voortreffelijk",5,"bn.",4],["praestāns","uitmuntend",5,"bn.",4],
    ["īnsignis","opvallend / beroemd",5,"bn.",4],["nōbilis","adellijk / beroemd",5,"bn.",4],
    ["sublimis","verheven / hoog",5,"bn.",4],["excelsus","hoog / uitstekend",5,"bn.",4],
    ["ingēns","enorm",5,"bn.",4],["tenuis","dun / fijn",5,"bn.",4],
    // 6 — Getallen & tijd
    ["sextus","zesde",6,"telw.",4],["septimus","zevende",6,"telw.",4],
    ["octāvus","achtste",6,"telw.",4],["nōnus","negende",6,"telw.",4],
    ["decimus","tiende",6,"telw.",4],["vīcēsimus","twintigste",6,"telw.",4],
    ["saeculum","eeuw",6,"zn.",4,"saeculi"],["lūstrum","periode van vijf jaar",6,"zn.",4,"lustri"],
    // 7 — School & studie
    ["discīplina","leer / tucht / vakgebied",7,"zn.",4,"disciplinae"],["ērudītiō","geleerdheid",7,"zn.",4,"eruditinis"],
    ["exercitātiō","oefening",7,"zn.",4,"exercitatinis"],["meditātiō","overdenking",7,"zn.",4,"meditatinis"],
    ["commentārius","aantekening / commentaar",7,"zn.",4,"commentarii"],["codex","handschrift / boek",7,"zn.",4,"codicis"],
    ["volūmen","boekrol / deel",7,"zn.",4,"voluminis"],["bibliothēca","bibliotheek",7,"zn.",4,"bibliothecae"],
    // 8 — Oorlog & vrede
    ["expeditiō","veldtocht",8,"zn.",4,"expeditinis"],["proelium","gevecht / slag",8,"zn.",4,"proelii"],
    ["centuriō","centurion",8,"zn.",4,"centurionis"],["sīgnifer","vaandrig",8,"zn.",4,"signiferi"],
    ["aquilifer","adelaarsdrager",8,"zn.",4,"aquiliferi"],["veterānus","veteraan",8,"zn.",4,"veterani"],
    ["tīrō","rekruut",8,"zn.",4,"tironis"],["praesidium","bezetting / bescherming",8,"zn.",4,"praesidii"],
    // 9 — Natuur & dieren
    ["vītis","wijnstok",9,"zn.",4,"vitis"],["caulis","steel / stengel",9,"zn.",4,"caulis"],
    ["surculus","scheut / lot",9,"zn.",4,"surculi"],["frons","blad / loof",9,"zn.",4,"frontis"],
    ["germen","kiem / spruit",9,"zn.",4,"germinis"],["bacca","bes",9,"zn.",4,"baccae"],
    ["seges","staand koren / oogst",9,"zn.",4,"segis"],["spīca","aar",9,"zn.",4,"spicae"],
    // 10 — Eten & drinken
    ["esca","voedsel",10,"zn.",4,"escae"],["alimentum","voedsel / onderhoud",10,"zn.",4,"alimenti"],
    ["epulae","feestmaaltijd",10,"zn.",4,"epulais"],["epulum","feestmaal",10,"zn.",4,"epuli"],
    ["triclīnium","eetkamer",10,"zn.",4,"triclinii"],["merenda","tussenmaaltijd",10,"zn.",4,"merendae"],
    ["potiō","drank",10,"zn.",4,"potinis"],["trīticum","tarwe",10,"zn.",4,"tritici"],
    // 11 — Gevoel & gedachte
    ["metus","vrees",11,"zn.",4,"metus"],["terror","schrik / terreur",11,"zn.",4,"terroris"],
    ["angor","benauwdheid / angst",11,"zn.",4,"angoris"],["scrūpulus","twijfel / gewetensbezwaar",11,"zn.",4,"scrupuli"],
    ["exsultātiō","uitgelatenheid",11,"zn.",4,"exsultatinis"],["maeror","droefheid / verdriet",11,"zn.",4,"maeroris"],
    ["alacritās","vrolijkheid / ijver",11,"zn.",4,"alacritatis"],["tranquillitās","rust / kalmte",11,"zn.",4,"tranquillitatis"],
    // 12 — Abstracte begrippen
    ["effectus","gevolg / uitvoering",12,"zn.",4,"effecti"],["consequentia","gevolg / samenhang",12,"zn.",4,"consequentiae"],
    ["prīncipium","beginsel / begin",12,"zn.",4,"principii"],["elementum","element / beginsel",12,"zn.",4,"elementi"],
    ["accidens","toeval / eigenschap",12,"zn.",4,"accidentis"],["proprietās","eigenaardigheid",12,"zn.",4,"proprietatis"],
    ["relātiō","betrekking / verhouding",12,"zn.",4,"relatinis"],["oppositiō","tegenstelling",12,"zn.",4,"oppositinis"],

    // ---- 5de middelbaar ----
    // 1 — Familie & mensen
    ["sodālitās","kameradenkring / vereniging",1,"zn.",5,"sodalitatis"],["necessitūdō","vriendschap / verwantschap",1,"zn.",5,"necessitudinis"],
    ["affīnitās","verwantschap door huwelijk",1,"zn.",5,"affinitatis"],["nurus","schoondochter",1,"zn.",5,"nuri"],
    ["gener","schoonzoon",1,"zn.",5,"generi"],["socer","schoonvader",1,"zn.",5,"soceri"],
    ["socrus","schoonmoeder",1,"zn.",5,"socri"],["patrōnus","beschermheer / werkgever",1,"zn.",5,"patroni"],
    // 2 — Stad & land
    ["senātus","senaat",2,"zn.",5,"senatus"],["comitium","volksvergadering",2,"zn.",5,"comitii"],
    ["rōstra","sprekerstribune",2,"zn.",5,"rostrae"],["mūnītiō","versterking",2,"zn.",5,"munitinis"],
    ["iter","reis / tocht",2,"zn.",5,"itineris"],["regiō","streek / gebied",2,"zn.",5,"regionis"],
    ["terminus","grens / eindpunt",2,"zn.",5,"termini"],["compitum","kruispunt",2,"zn.",5,"compiti"],
    // 3 — Werkwoorden 1
    ["adipīscor","ik verkrijg / bereik",3,"ww.",5],["cōnsequor","ik volg / bereik",3,"ww.",5],
    ["dēsinō","ik houd op",3,"ww.",5],["recūsō","ik weiger",3,"ww.",5],
    ["dēprecōr","ik smeek / vraag dringend",3,"ww.",5],["implōrō","ik smeek hulp af",3,"ww.",5],
    ["obsecrō","ik smeek / bezweer",3,"ww.",5],["renuō","ik weiger",3,"ww.",5],
    // 4 — Werkwoorden 2
    ["cōnfīdō","ik vertrouw",4,"ww.",5],["diffīdō","ik wantrouw / twijfel",4,"ww.",5],
    ["dēspērō","ik wanhoop",4,"ww.",5],["paenitet","het berouwt me",4,"ww.",5],
    ["pudet","ik schaam me",4,"ww.",5],["piget","het spijt / verveelt me",4,"ww.",5],
    ["taedet","ik ben het beu",4,"ww.",5],["libet","het behaagt me",4,"ww.",5],
    // 5 — Bijvoeglijk
    ["eximius","buitengewoon",5,"bn.",5],["ignōbilis","onbekend / laaggeboren",5,"bn.",5],
    ["vāstus","uitgestrekt / woest",5,"bn.",5],["immēnsus","onmetelijk",5,"bn.",5],
    ["crassus","dik / grof",5,"bn.",5],["solidus","stevig / massief",5,"bn.",5],
    ["fragilis","breekbaar",5,"bn.",5],["stabilis","stabiel / standvastig",5,"bn.",5],
    // 6 — Getallen & tijd
    ["centēsimus","honderdste",6,"telw.",5],["mīllēsimus","duizendste",6,"telw.",5],
    ["dīluculum","dageraad",6,"zn.",5,"diluculi"],["aurōra","morgenrood",6,"zn.",5,"aurorae"],
    ["mātūtīnus","ochtend-",6,"bn.",5],["pōmerīdiānus","namiddag-",6,"bn.",5],
    ["antemerīdiānus","voor de middag",6,"bn.",5],["quotīdiē","dagelijks",6,"bw.",5],
    // 7 — School & studie
    ["ērudītus","geleerd / opgevoed",7,"bn.",5],["doctus","geleerd / onderwezen",7,"bn.",5],
    ["indoctus","ongeleerd",7,"bn.",5],["studiōsus","ijverig / student",7,"bn.",5],
    ["litterātus","geletterd",7,"bn.",5],["illūstris","helder / beroemd",7,"bn.",5],
    ["probātiō","bewijs / proef",7,"zn.",5,"probatinis"],["praemium","beloning / prijs",7,"zn.",5,"praemii"],
    // 8 — Oorlog & vrede
    ["incursiō","aanval / inval",8,"zn.",5,"incursionis"],["excursiō","uitval",8,"zn.",5,"excursionis"],
    ["dēditiō","overgave",8,"zn.",5,"deditinis"],["indūtiae","wapenstilstand",8,"zn.",5,"indutiais"],
    ["pactum","verdrag / afspraak",8,"zn.",5,"pacti"],["subsidium","hulp / reserve",8,"zn.",5,"subsidii"],
    ["commeātus","verlof / bevoorrading",8,"zn.",5,"commeati"],["stīpendium","soldij / tribuut",8,"zn.",5,"stipendii"],
    // 9 — Natuur & dieren
    ["frutex","struik",9,"zn.",5,"fruticis"],["grāmen","gras",9,"zn.",5,"graminis"],
    ["nemus","bos / heilig bos",9,"zn.",5,"nemoris"],["saltus","woudweide",9,"zn.",5,"saltus"],
    ["palūs","moeras",9,"zn.",5,"paludis"],["torrēns","bergstroom",9,"zn.",5,"torrentis"],
    ["fretum","zeestraat",9,"zn.",5,"freti"],["ōceanus","oceaan",9,"zn.",5,"oceani"],
    // 10 — Eten & drinken
    ["nūtrīmentum","voeding",10,"zn.",5,"nutrimenti"],["victus","levensonderhoud",10,"zn.",5,"victi"],
    ["frūstulum","kleine brok",10,"zn.",5,"frustuli"],["garum","vissaus",10,"zn.",5,"gari"],
    ["condīmentum","kruiding / saus",10,"zn.",5,"condimenti"],["crocus","saffraan",10,"zn.",5,"croci"],
    ["sapa","ingekookte druivensap",10,"zn.",5,"sapae"],["placenta","koek / gebak",10,"zn.",5,"placentae"],
    // 11 — Gevoel & gedachte
    ["rancor","wrok",11,"zn.",5,"rancoris"],["invidentia","afgunst",11,"zn.",5,"invidentiae"],
    ["aemulātiō","jaloezie / navolging",11,"zn.",5,"aemulatinis"],["suspīciō","verdenking / vermoeden",11,"zn.",5,"suspicionis"],
    ["fidūcia","vertrouwen",11,"zn.",5,"fiduciae"],["pavor","schrik / angst",11,"zn.",5,"pavoris"],
    ["horror","huivering / afschuw",11,"zn.",5,"horroris"],["īrācundia","woede / opvliegendheid",11,"zn.",5,"iracundiae"],
    // 12 — Abstracte begrippen
    ["similitūdō","gelijkenis",12,"zn.",5,"similitudinis"],["dissimilitūdō","ongelijkenis",12,"zn.",5,"dissimilitudinis"],
    ["identitās","identiteit",12,"zn.",5,"identitatis"],["diversitās","verscheidenheid",12,"zn.",5,"diversitatis"],
    ["unitās","eenheid",12,"zn.",5,"unitatis"],["multitūdō","menigte / veelheid",12,"zn.",5,"multitudinis"],
    ["universum","heelal",12,"zn.",5,"universi"],["mundus","wereld",12,"zn.",5,"mundi"],

    // ---- 6de middelbaar ----
    // 1 — Familie & mensen
    ["cōgnātiō","verwantschap",1,"zn.",6,"cognatinis"],["necessārius","nabestaande / noodzakelijk",1,"zn.",6,"necessarii"],
    ["tūtor","voogd",1,"zn.",6,"tutoris"],["cūrātor","beheerder / curator",1,"zn.",6,"curatoris"],
    ["lībertus","vrijgelatene",1,"zn.",6,"liberti"],["līberta","vrijgelatene (vrouw)",1,"zn.",6,"libertae"],
    ["patricius","patriciër",1,"zn.",6,"patricii"],["plēbēius","plebejer",1,"zn.",6,"plebeii"],
    // 2 — Stad & land
    ["mūniceps","burger / raadslid",2,"zn.",6,"municipis"],["incola","bewoner",2,"zn.",6,"incolae"],
    ["habitātor","bewoner",2,"zn.",6,"habitatoris"],["peregrīnus","vreemdeling",2,"zn.",6,"peregrini"],
    ["advena","nieuwkomer",2,"zn.",6,"advenae"],["domicilium","woonplaats",2,"zn.",6,"domicilii"],
    ["sēdēs","zetel / woonplaats",2,"zn.",6,"sedis"],["fīnitimus","buur / aangrenzend",2,"zn.",6,"finitimi"],
    // 3 — Werkwoorden 1
    ["dēliberō","ik overleg / beraad me",3,"ww.",6],["statuō","ik besluit / stel vast",3,"ww.",6],
    ["dēcernō","ik besluit / bepaal",3,"ww.",6],["mandō","ik draag op / geef last",3,"ww.",6],
    ["permittō","ik sta toe",3,"ww.",6],["vetō","ik verbied",3,"ww.",6],
    ["iubeō","ik beveel",3,"ww.",6],["ōrō","ik bid / smeek",3,"ww.",6],
    // 4 — Werkwoorden 2
    ["oportet","het betaamt / moet",4,"ww.",6],["licet","het is toegestaan",4,"ww.",6],
    ["decet","het past / betaamt",4,"ww.",6],["expedit","het is voordelig",4,"ww.",6],
    ["iuvat","het verheugt / helpt",4,"ww.",6],["fallit","het ontgaat / bedriegt",4,"ww.",6],
    ["latet","het is verborgen",4,"ww.",6],["patet","het staat open / blijkt",4,"ww.",6],
    // 5 — Bijvoeglijk
    ["aequus","gelijk / billijk",5,"bn.",6],["inīquus","onbillijk",5,"bn.",6],
    ["integer","ongeschonden / rechtschapen",5,"bn.",6],["incorruptus","onbedorven",5,"bn.",6],
    ["sincērus","oprecht / zuiver",5,"bn.",6],["candidus","helder / openhartig",5,"bn.",6],
    ["callidus","sluw / handig",5,"bn.",6],["astūtus","listig / sluw",5,"bn.",6],
    // 6 — Getallen & tijd
    ["aeternus","eeuwig",6,"bn.",6],["temporārius","tijdelijk",6,"bn.",6],
    ["perpetuus","voortdurend / levenslang",6,"bn.",6],["diūturnus","langdurig",6,"bn.",6],
    ["brevitās","kortheid / bondigheid",6,"zn.",6,"brevitatis"],["diūturnitās","langdurigheid",6,"zn.",6,"diuturnitatis"],
    ["aeternitās","eeuwigheid",6,"zn.",6,"aeternitatis"],["occāsiō","gelegenheid",6,"zn.",6,"occasionis"],
    // 7 — School & studie
    ["rhētor","redenaar / leraar welsprekendheid",7,"zn.",6,"rhetoris"],["philosophus","filosoof",7,"zn.",6,"philosophi"],
    ["sophista","sofist / geleerde",7,"zn.",6,"sophistae"],["acadēmia","academie / school",7,"zn.",6,"academiae"],
    ["gymnasium","gymnasium / sportschool",7,"zn.",6,"gymnasii"],["lycēum","lyceum / school",7,"zn.",6,"lycei"],
    ["scholasticus","schoolmeester / leerling",7,"zn.",6,"scholastici"],["dēclāmātiō","oefenrede / declamatie",7,"zn.",6,"declamatinis"],
    // 8 — Oorlog & vrede
    ["stratagēma","listig krijgsplan",8,"zn.",6,"stratagemae"],["circumvallātiō","omsingeling met wallen",8,"zn.",6,"circumvallatinis"],
    ["āmissiō","verlies",8,"zn.",6,"amissionis"],["ruīna","instorting / ondergang",8,"zn.",6,"ruinae"],
    ["excidiō","verwoesting / ondergang",8,"zn.",6,"excidionis"],["dīreptiō","plundering",8,"zn.",6,"direptinis"],
    ["captīvitās","gevangenschap",8,"zn.",6,"captivitatis"],["līberātiō","bevrijding",8,"zn.",6,"liberatinis"],
    // 9 — Natuur & dieren
    ["cicāda","cicade",9,"zn.",6,"cicadae"],["vespa","wesp",9,"zn.",6,"vespae"],
    ["musca","vlieg",9,"zn.",6,"muscae"],["anguis","slang",9,"zn.",6,"anguis"],
    ["dracō","slang / draak",9,"zn.",6,"draconis"],["bufō","pad",9,"zn.",6,"bufonis"],
    ["dēlphīnus","dolfijn",9,"zn.",6,"delphini"],["balaena","walvis",9,"zn.",6,"balaenae"],
    // 10 — Eten & drinken
    ["hordeum","gerst",10,"zn.",6,"hordei"],["faba","boon",10,"zn.",6,"fabae"],
    ["vitellus","eidooier",10,"zn.",6,"vitelli"],["dulcia","zoetigheid / nagerecht",10,"zn.",6,"dulciae"],
    ["ardor","brandende dorst / hitte",10,"zn.",6,"ardoris"],["inedia","onthouding van voedsel",10,"zn.",6,"inediae"],
    ["sapor","smaak",10,"zn.",6,"saporis"],["odor","geur",10,"zn.",6,"odoris"],
    // 11 — Gevoel & gedachte
    ["superbia","trots / hoogmoed",11,"zn.",6,"superbiae"],["arrogantia","aanmatiging",11,"zn.",6,"arrogantiae"],
    ["humilitās","nederigheid",11,"zn.",6,"humilitatis"],["modestia","bescheidenheid",11,"zn.",6,"modestiae"],
    ["temperantia","matigheid",11,"zn.",6,"temperantiae"],["continentia","zelfbeheersing",11,"zn.",6,"continentiae"],
    ["luxuria","weelde / losbandigheid",11,"zn.",6,"luxuriae"],["avaritia","hebzucht",11,"zn.",6,"avaritiae"],
    // 12 — Abstracte begrippen
    ["iūstitia","gerechtigheid",12,"zn.",6,"iustitiae"],["aequitās","billijkheid",12,"zn.",6,"aequitatis"],
    ["inīquitās","onbillijkheid",12,"zn.",6,"iniquitatis"],["meritum","verdienste",12,"zn.",6,"meriti"],
    ["culpa","schuld / fout",12,"zn.",6,"culpae"],["innocentia","onschuld",12,"zn.",6,"innocentiae"],
    ["iūdicium","oordeel / rechtszaak",12,"zn.",6,"iudicii"],["dignitās","waardigheid / aanzien",12,"zn.",6,"dignitatis"]
  ];

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  var WORDS = [];
  var seen = {};
  var ALL = RAW.concat(ADV);
  for (var i = 0; i < ALL.length; i++) {
    var row = ALL[i];
    var key_normalized = normalize(row[0]);
    if (seen[key_normalized]) continue;
    seen[key_normalized] = true;
    var gen = typeof row[4] === "string" ? row[4] : (typeof row[5] === "string" ? row[5] : "");
    var level = typeof row[4] === "number" ? row[4] : (typeof row[5] === "number" ? row[5] : 0);
    WORDS.push({
      id: key_normalized,
      latin: row[0],
      dutch: row[1],
      caput: row[2],
      pos: row[3],
      key: key_normalized,
      level: level,
      gen: gen
    });
  }

  // De basiswoorden (zonder expliciet niveau) worden over leerjaar 1–3 verdeeld.
  // De geavanceerde woorden hebben al een eigen niveau (4, 5 of 6).
  var perCaput = {};
  WORDS.forEach(function (w) {
    if (w.level) return;
    if (!perCaput[w.caput]) perCaput[w.caput] = [];
    perCaput[w.caput].push(w);
  });
  Object.keys(perCaput).forEach(function (c) {
    var list = perCaput[c];
    list.forEach(function (w, i) {
      w.level = Math.min(3, Math.floor((i * 3) / list.length) + 1);
    });
  });

  // Stamtijden: [praesens, infinitief, perfectum, supinum, Nederlands]
  var STEM_RAW = [
    ["amō","amāre","amāvī","amātum","houden van"],
    ["laudō","laudāre","laudāvī","laudātum","prijzen"],
    ["vocō","vocāre","vocāvī","vocātum","roepen"],
    ["ambulō","ambulāre","ambulāvī","ambulātum","lopen"],
    ["videō","vidēre","vīdī","vīsum","zien"],
    ["timeō","timēre","timuī","—","vrezen"],
    ["sedeō","sedēre","sēdī","sessum","zitten"],
    ["respondeō","respondēre","respondī","respōnsum","antwoorden"],
    ["legō","legere","lēgī","lēctum","lezen"],
    ["scrībō","scrībere","scrīpsī","scrīptum","schrijven"],
    ["dīcō","dīcere","dīxī","dictum","zeggen"],
    ["faciō","facere","fēcī","factum","maken / doen"],
    ["accipiō","accipere","accēpī","acceptum","ontvangen"],
    ["vincō","vincere","vīcī","victum","overwinnen"],
    ["currō","currere","cucurrī","cursum","rennen"],
    ["veniō","venīre","vēnī","ventum","komen"],
    ["audiō","audīre","audīvī","audītum","horen"],
    ["custōdiō","custōdīre","custōdīvī","custōdītum","bewaken"],
    ["pūniō","pūnīre","pūnīvī","pūnītum","straffen"],
    ["sum","esse","fuī","—","zijn"],
    ["habeō","habēre","habuī","habitum","hebben"],
    ["dō","dare","dedī","datum","geven"],
    ["eō","īre","īvī","itum","gaan"],
    ["possum","posse","potuī","—","kunnen"],
    ["volō","velle","voluī","—","willen"],
    ["ferō","ferre","tulī","lātum","dragen / brengen"],
    ["quaerō","quaerere","quaesīvī","quaesītum","zoeken"],
    ["inveniō","invenīre","invēnī","inventum","vinden"],
    ["intellego","intellegere","intellēxī","intellēctum","begrijpen"],
    ["crēdō","crēdere","crēdidī","crēditum","geloven"]
  ];

  var STEMS = STEM_RAW.map(function (r, i) {
    return {
      id: "stam-" + i,
      present: r[0],
      infinitive: r[1],
      perfect: r[2],
      supine: r[3],
      dutch: r[4]
    };
  });

  var DECLENSIONS = [
    { name: "1e verbuiging", ending: "-a", example: "puella, puellae", forms: ["puella","puellae","puellae","puellam","puellā","puellae","puellārum","puellīs","puellās","puellīs"] },
    { name: "2e verbuiging", ending: "-us", example: "amīcus, amīcī", forms: ["amīcus","amīcī","amīcō","amīcum","amīcō","amīcī","amīcōrum","amīcīs","amīcōs","amīcīs"] },
    { name: "3e verbuiging", ending: "-is (stam)", example: "rēx, rēgis", forms: ["rēx","rēgis","rēgī","rēgem","rēge","rēgēs","rēgum","rēgibus","rēgēs","rēgibus"] },
    { name: "4e verbuiging", ending: "-us", example: "domus, domūs", forms: ["domus","domūs","domuī","domum","domō","domūs","domuum","domibus","domūs","domibus"] },
    { name: "5e verbuiging", ending: "-ēs", example: "rēs, reī / diēs, diēī", forms: ["rēs","reī","reī","rem","rē","rēs","rērum","rēbus","rēs","rēbus"] }
  ];

  var CONJUGATIONS = [
    { name: "1e vervoeging", infinitive: "-āre", present: ["amō","amās","amat","amāmus","amātis","amant"], perfect: ["amāvī","amāvistī","amāvit","amāvimus","amāvistis","amāvērunt"] },
    { name: "2e vervoeging", infinitive: "-ēre", present: ["videō","vidēs","videt","vidēmus","vidētis","vident"], perfect: ["vīdī","vīdistī","vīdit","vīdimus","vīdistis","vīdērunt"] },
    { name: "3e vervoeging", infinitive: "-ere", present: ["legō","legis","legit","legimus","legitis","legunt"], perfect: ["lēgī","lēgistī","lēgit","lēgimus","lēgistis","lēgērunt"] },
    { name: "4e vervoeging", infinitive: "-īre", present: ["audiō","audīs","audit","audīmus","audītis","audiunt"], perfect: ["audīvī","audīvistī","audīvit","audīvimus","audīvistis","audīvērunt"] }
  ];

  var CASES = ["Nom.", "Gen.", "Dat.", "Acc.", "Abl."];

  // Lesboeken: zelfde structuur als verbum (boek → caput → woorden),
  // maar met vrije, eigen woordindeling — geen officiële boeklijsten.
  // Per leerjaar een eigen module-reeks: Latijn 1e–6de jaar (Module 1–12).
  var YEARS = [
    { n: 1, label: "1e middelbaar", short: "1e" },
    { n: 2, label: "2de middelbaar", short: "2de" },
    { n: 3, label: "3de middelbaar", short: "3de" },
    { n: 4, label: "4e middelbaar", short: "4e" },
    { n: 5, label: "5de middelbaar", short: "5de" },
    { n: 6, label: "6de middelbaar", short: "6de" }
  ];

  var METHODS = [
    {
      id: "pegasus", name: "Latijn modules", caputCount: 12,
      note: "Vaste methode · elk leerjaar een eigen woordniveau",
      assign: function (w) { return w.caput; }
    }
  ];

  function findMethod(id) {
    for (var i = 0; i < METHODS.length; i++) if (METHODS[i].id === id) return METHODS[i];
    return METHODS[0];
  }

  function findYear(n) {
    var year = Number(n);
    for (var i = 0; i < YEARS.length; i++) if (YEARS[i].n === year) return YEARS[i];
    return YEARS[0];
  }

  var BOOKS = [];
  YEARS.forEach(function (year) {
    METHODS.forEach(function (method) {
      BOOKS.push({
        id: method.id + "-" + year.n,
        methodId: method.id,
        methodName: method.name,
        year: year.n,
        name: method.name + " " + year.n,
        caputCount: 12,
        note: "Latijn " + year.label + " — Module 1 t/m 12",
        assign: function (w) { return method.assign(w); }
      });
    });
  });

  function findBook(id) {
    for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i];
    return BOOKS[0];
  }

  function booksForYear(year) {
    var n = Number(year) || 1;
    return BOOKS.filter(function (b) { return b.year === n; });
  }

  function byBookCaput(bookId, caput) {
    var book = findBook(bookId);
    var wantAll = !caput || caput === "all";
    var n = Number(caput);
    var out = [];
    for (var i = 0; i < WORDS.length; i++) {
      var w = WORDS[i];
      if (book.year && w.level && w.level !== book.year) continue;
      if (!wantAll && book.assign(w) !== n) continue;
      var copy = {
        id: w.id, key: w.key, latin: w.latin, dutch: w.dutch,
        caput: w.caput, pos: w.pos, gen: w.gen || "", bookCaput: book.assign(w)
      };
      copy.number = 0;
      out.push(copy);
    }
    // Woordnummer binnen caput — net als de nummering in je lesboek.
    var counters = {};
    out.forEach(function (w) {
      var key = w.bookCaput;
      counters[key] = (counters[key] || 0) + 1;
      w.number = counters[key];
    });
    return out;
  }

  // Achterwaartse compatibiliteit: methode + leerjaar → boek.
  function byMethodCaput(methodId, caput, year) {
    return byBookCaput(findMethod(methodId).id + "-" + (Number(year) || 1), caput);
  }

  window.StudiumData = {
    CAPITULA: CAPITULA,
    YEARS: YEARS,
    METHODS: METHODS,
    BOOKS: BOOKS,
    findYear: findYear,
    findMethod: findMethod,
    findBook: findBook,
    booksForYear: booksForYear,
    byBookCaput: byBookCaput,
    byMethodCaput: byMethodCaput,
    WORDS: WORDS,
    STEMS: STEMS,
    DECLENSIONS: DECLENSIONS,
    CONJUGATIONS: CONJUGATIONS,
    CASES: CASES,
    normalize: normalize,
    byCaput: function (n) {
      if (!n || n === "all") return WORDS.slice();
      return WORDS.filter(function (w) { return w.caput === Number(n); });
    }
  };
})();
