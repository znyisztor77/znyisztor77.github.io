/* CB500 szerviz segédlet – ADATOK
   Itt tudod bővíteni vagy javítani az oldalt, a többi fájlhoz nem kell nyúlni.

   Az oldalszámok a kézikönyv szkennelt oldalai (1–250), ugyanazok, mint a PDF-ek nevében.
   A megfelelő PDF-et és a benne lévő oldalt a program ebből számolja ki.

   Új ábra: másold az abrak mappába, majd vegyél fel egy sort az ABRAK listába. */

const PDF = [ // [első oldal, utolsó oldal, fájl]
  [1,1,"001-001_fooldal"],[2,4,"002-004_tartalomjegyzek"],[5,17,"005-017_altalanos_tudnivalok"],
  [18,41,"018-041_rendszeres_karbantartas_es_szerviz"],[42,96,"042-096_motor_tengelykapcsolo_es_sebessegvalto"],
  [97,105,"097-105_hutorendszer"],[106,119,"106-119_uzemanyag_es_kipufogorendszerek"],[120,124,"120-124_gyujtasrendszer"],
  [125,141,"125-141_vaz_felfuggesztes_es_veghajtas"],[142,166,"142-166_fekek_kerekek_es_gumiabroncsok"],
  [167,188,"167-188_elektromos_rendszer"],[189,189,"189-189_kapcsolasi_rajz_CB500R_UK"],
  [190,190,"190-190_kapcsolasi_rajz_CB500R_nemet"],[191,191,"191-191_kapcsolasi_rajz_CB500_T_V_W_SW_X_SX_Y_SY"],
  [192,216,"192-216_szerszamok_es_muhelytippek"],[217,225,"217-225_ellenorzesek"],[226,243,"226-243_hibakereses"],
  [244,244,"244-244_index_A-B"],[245,245,"245-245_index_C-D-E"],[246,246,"246-246_index_F-O"],
  [247,247,"247-247_index_P-R-S"],[248,248,"248-248_index_T-V-W"],[249,249,"249-249_gyujtogyertya"],[250,250,"250-250_hatso_borito"]
];

/* A könyv saját számozása (pl. 7•9): fejezet -> [eltolás, oldalak száma] */
const KONYV = {"0":[1,16],"1":[17,24],"2":[41,55],"3":[96,9],"4":[105,14],"5":[119,5],"6":[124,17],"7":[141,21],"8":[162,4],"9":[166,25],"REF":[191,57]};

/* [azonosító (= fájlnév), magyar név, angol cím, kategóriák, keresőszavak] – az első kategória a fő helye */
const ABRAK = [
  ["szelepfedel","Szelepfedél","Cylinder head cover",["motor","karbantartas"],"szelepfedél tömítés hengerfej fedél szelepdekni"],
  ["hengerfej","Hengerfej","Cylinder head",["motor","gyujtas","karbantartas"],"hengerfejtömítés szívócsonk gumi bilincs gyertya csapágyfedél"],
  ["vezermutengely_szelep","Vezérműtengely és szelepek","Camshaft / valve",["motor","karbantartas"],"bütykös tengely szelep szeleprugó szelepszár szimering hézagoló lapka shim himba szelepemelő"],
  ["vezermulanc_feszito","Vezérműlánc és feszítő","Cam chain / tensioner",["motor"],"láncfeszítő vezetősín csúszóléc vezérlánc"],
  ["jobb_oldali_dekni","Jobb oldali dekni","Right crankcase cover",["motor","gyujtas","karbantartas"],"kuplungdekni olajszintmérő pálca nívópálca jeladó impulzusadó kuplungkar tömítés"],
  ["kuplung","Kuplung","Clutch",["motor"],"tengelykapcsoló lamella súrlódó tárcsa acéltárcsa kuplungkosár kuplungrugó nyomólap"],
  ["indito_kuplung","Indító kuplung","Starting clutch",["motor","elektromos"],"szabadonfutó önindító fogaskerék"],
  ["bal_oldali_dekni","Bal oldali dekni","Left crankcase cover",["motor","elektromos"],"generátordekni generátorfedél tömítés vezérlésjel zárócsavar"],
  ["olajszivattyu_olajtekno","Olajszivattyú és olajteknő","Oil pump / oil pan",["motor","karbantartas"],"olajszűrő leeresztő csavar olajleeresztő karter tömítés olajszűrőkosár nyomáshatároló szelep olajpumpa"],
  ["forgattyuhaz","Forgattyúház","Crankcase",["motor","elektromos"],"blokk henger karter hengerblokk olajnyomás kapcsoló üres kapcsoló"],
  ["fotengely_dugattyu","Főtengely és dugattyú","Crankshaft / piston",["motor"],"hajtókar dugattyúgyűrű csapszeg főcsapágy csapágycsésze"],
  ["balanszer_tengely","Balanszer tengely","Balancer",["motor"],"kiegyensúlyozó tengely balancer fogaskerék csapágycsésze"],
  ["valto","Váltó","Transmission",["motor","vaz"],"sebességváltó fogaskerék tengely első lánckerék kihajtó"],
  ["valtodob","Váltódob","Gearshift drum",["motor"],"váltóvilla váltótengely váltóhenger villa"],
  ["hutorendszer","Hűtőrendszer","Radiator",["huto","karbantartas"],"hűtő radiátor ventilátor termosztát hőkapcsoló hűtősapka kiegyenlítő tartály hűtőcső hőfokjeladó"],
  ["vizcsovek","Vízcsövek","Water pipe",["huto"],"hűtőcső vízcső bilincs tömítés"],
  ["vizpumpa","Vízpumpa","Water pump",["huto","vaz"],"vízszivattyú lánckerékfedél lánckerék burkolat o-gyűrű"],
  ["uzemanyagtartaly","Üzemanyagtartály","Fuel tank",["uzemanyag","idomok"],"benzintank tank benzincsap üzemanyagszűrő benzinszűrő tanksapka benzincső hűtő oldalidom"],
  ["porlaszto_szerelt","Porlasztó (szerelt)","Carburetor (assy.)",["uzemanyag"],"karburátor karbi szivató fojtószelep benzincső"],
  ["porlaszto_alkatreszek","Porlasztó alkatrészek","Carburetor (component parts)",["uzemanyag"],"karburátor fúvóka úszó úszóház tűszelep membrán tű alapjárati csavar"],
  ["levegoszuro","Levegőszűrő","Air cleaner",["uzemanyag","karbantartas"],"légszűrő légszűrőház kartergáz szellőző segédlevegő"],
  ["kipufogo","Kipufogó","Exhaust muffler",["uzemanyag","karbantartas"],"kipufogódob hangtompító leömlő kipufogótömítés"],
  ["vaz","Váz","Frame body",["vaz"],"keret motortartó bölcső"],
  ["kormany_felso_hid","Kormány és felső híd","Handle pipe / top bridge",["vaz","elektromos"],"kormánycső gyújtáskapcsoló kulcs villahíd kormányvégsúly zárkészlet"],
  ["kormanyszar","Kormányszár","Steering stem",["vaz"],"alsó villahíd kormánycsapágy kürt"],
  ["kormanykapcsolok","Kormánykapcsolók és bowdenek","Switch / cable",["vaz","elektromos"],"bovden gázbowden kuplungbowden szivatóbowden tükör markolat kuplungkar kapcsoló"],
  ["elso_lengescsillapito","Első lengéscsillapító (villa)","Front fork",["vaz"],"teleszkóp villa szimering villaolaj rugó porvédő"],
  ["hatso_lengescsillapito","Hátsó lengéscsillapító","Rear cushion",["vaz"],"rugóstag hátsó teleszkóp szilent"],
  ["lengokar","Lengőkar","Swingarm",["vaz","karbantartas"],"lengővilla lánc láncfeszítő láncvédő lánckerék láncszett láncvezető"],
  ["sztender","Oldal- és középsztender","Stand",["vaz","elektromos"],"kitámasztó oldaltámasz sztenderkapcsoló rugó"],
  ["labtartok","Lábtartók","Step",["vaz"],"lábtartó konzol utas"],
  ["pedalok","Váltó- és fékpedál","Pedal",["vaz","fekek","elektromos"],"váltókar fékpedál féklámpakapcsoló rugó"],
  ["elso_feknyereg","Első féknyereg","Front brake caliper",["fekek"],"fékbetét brembo dugattyú fékdugattyú légtelenítő"],
  ["elso_fofekhenger","Első főfékhenger","Front brake master cylinder",["fekek"],"fékkar fékcső féktartály fékfolyadék féklámpakapcsoló"],
  ["elso_kerek","Első kerék","Front wheel",["fekek"],"féktárcsa kerékcsapágy tengely gumi abroncs felni km óra meghajtás"],
  ["hatso_feknyereg","Hátsó féknyereg","Rear brake caliper",["fekek"],"fékbetét brembo dugattyú fékdugattyú légtelenítő"],
  ["hatso_fofekhenger","Hátsó főfékhenger","Rear brake master cylinder",["fekek"],"fékcső féktartály fékfolyadék nyomórúd"],
  ["hatso_kerek","Hátsó kerék","Rear wheel",["fekek","vaz"],"féktárcsa kerékcsapágy tengely gumi abroncs felni lánckerék kerékagy rángatásgátló gumi"],
  ["elso_sarvedo","Első sárvédő","Front fender",["idomok"],"sárhányó prizma merevítő"],
  ["hatso_sarvedo","Hátsó sárvédő és középső doboz","Rear fender",["idomok"],"sárhányó rendszámtartó akkumulátortartó akkudoboz szerszámtartó"],
  ["ules_hatso_idom","Ülés és hátsó idom","Seat",["idomok"],"nyereg ülészár farokidom kapaszkodó"],
  ["oldalso_fedel","Oldalsó fedél (jobb és bal)","Side cover",["idomok"],"oldalidom oldaldekli"],
  ["akkumulator","Akkumulátor","Battery",["elektromos","karbantartas"],"akku indítórelé mágneskapcsoló saru főbiztosíték testkábel"],
  ["generator","Generátor","Generator",["elektromos","motor"],"állórész forgórész lendkerék töltés sztátor"],
  ["onindito","Önindító motor","Starting motor",["elektromos"],"indítómotor szénkefe"],
  ["kabelkoteg","Kábelköteg","Wire harness",["elektromos","gyujtas"],"biztosítéktábla gyújtótekercs trafó gyertyapipa cdi vezérlő feszültségszabályozó regler egyenirányító relé"],
  ["muszerfal","Műszerfal","Meter",["elektromos"],"kilométeróra fordulatszámmérő spirál km óra izzó hőfokmérő"],
  ["fenyszoro","Fényszóró","Headlight",["elektromos"],"első lámpa h4 izzó kürt duda"],
  ["hatso_lampa","Hátsó lámpa","Taillight",["elektromos"],"féklámpa izzó búra"],
  ["indexek","Indexek","Winker",["elektromos"],"irányjelző villogó izzó búra"],
  ["bukokeret","Bukókeret","Engine guard",["tartozekok"],"bukócső motorvédő"],
  ["hatso_csomagtarto","Hátsó csomagtartó konzol","Rear carrier",["tartozekok"],"dobozkonzol túradoboz 08L42-MY5-800"],
  ["markolatfutes","Markolatfűtés","Grip heater",["tartozekok"],"fűthető markolat"]
];

/* Szakasz: [szám, magyar cím, angol cím, oldal, ábrák, keresőszavak, jelölés]
   jelölés: "rt" = csak R és T modell (1993–96), "s" = csak idomos CB500S */
const KATEGORIAK = [
 {id:"karbantartas", nev:"Karbantartás", fejezet:"1", oldal:18, csoportok:[
  ["Indulás előtt",[
   ["","Olajszint ellenőrzése","Engine/transmission oil level check",14,["jobb_oldali_dekni"],"motorolaj nívó pálca"],
   ["","Fékfolyadékszint ellenőrzése","Brake fluid level checks",15,["elso_fofekhenger","hatso_fofekhenger"],"dot 4"],
   ["","Guminyomás és profilmélység","Tyre checks",16,["elso_kerek","hatso_kerek"],"keréknyomás abroncs bar levegő"],
   ["","Hűtőfolyadékszint, futómű, világítás","Coolant level, suspension, legal and safety checks",17,["hutorendszer"],"fagyálló"]]],
  ["Adatok és ütemterv",[
   ["","Adatok, folyadékok, nyomatékok","Specifications",19,[],"olajmennyiség liter nyomaték nm szelephézag alapjárat gyertya típus kenőanyag"],
   ["","Karbantartási ütemterv","Maintenance schedule",20,[],"intervallum km szerviz"],
   ["","Hol mit találsz a motoron","Component locations",21,[],"elhelyezkedés jobb oldal bal oldal"]]],
  ["1000 km-enként",[
   ["1","Lánc és lánckerekek: ellenőrzés, feszítés, kenés","Drive chain and sprockets",23,["lengokar","hatso_kerek"],"láncfeszítés lánckenés belógás"]]],
  ["6000 km-enként vagy félévente",[
   ["2","Alapjárat: ellenőrzés és beállítás","Idle speed",24,["porlaszto_szerelt"],"fordulatszám"],
   ["3","Fékbetétek és fékpofák kopása","Brake pads and shoe linings",24,["elso_feknyereg","hatso_feknyereg"],"betét vastagság"],
   ["4","Hátsó fékpedál helyzete és holtjátéka","Rear brake pedal position and freeplay",25,["pedalok"],"","rt"],
   ["5","Kuplung: holtjáték ellenőrzése és beállítása","Clutch",25,["kormanykapcsolok","kuplung"],"tengelykapcsoló kuplungkar"],
   ["6","Karok, sztender, bowdenek kenése","Levers, stand pivots and cables",26,["kormanykapcsolok","sztender","pedalok"],"bovden zsírzás"],
   ["7","Kartergáz-szellőző tisztítása","Crankcase breather",26,["levegoszuro"],"forgattyúház szellőző"]]],
  ["12 000 km-enként vagy évente",[
   ["8","Olaj- és olajszűrőcsere","Engine/transmission oil and oil filter change",27,["olajszivattyu_olajtekno"],"olajcsere motorolajcsere motorolaj leeresztés szűrőcsere"],
   ["9","Fékrendszer ellenőrzése","Brake system",28,["elso_feknyereg","hatso_feknyereg"],"fékcső szivárgás"],
   ["10","Hűtőrendszer ellenőrzése","Cooling system",28,["hutorendszer"],"szivárgás hűtősapka"],
   ["11","Üzemanyagrendszer ellenőrzése, szűrő tisztítása","Fuel system",29,["uzemanyagtartaly"],"benzincsap benzinszűrő benzincső"],
   ["12","Akkumulátor ellenőrzése","Battery",29,["akkumulator"],"akku saru"],
   ["13","Gyújtógyertyák: ellenőrzés és hézagállítás","Spark plugs - check and adjustment",29,["hengerfej"],"gyertya elektróda"],
   ["14","Gáz- és szivatóbowden beállítása","Throttle and choke cables",30,["kormanykapcsolok"],"bovden gázkar holtjáték"],
   ["15","Porlasztók szinkronizálása","Carburettors - synchronisation",31,["porlaszto_szerelt"],"karburátor vákuum"],
   ["16","Fényszóró beállítása","Headlight aim",32,["fenyszoro"],"lámpa magasság"],
   ["17","Közép- és oldalsztender ellenőrzése","Centre and sidestand",32,["sztender"],"kitámasztó"],
   ["18","Futómű ellenőrzése","Suspension",33,["elso_lengescsillapito","hatso_lengescsillapito","lengokar"],"villa teleszkóp felfüggesztés"],
   ["19","Kormánycsapágy: ellenőrzés és beállítás","Steering head bearings - check and adjustment",33,["kormanyszar"],"kormányfej holtjáték"],
   ["20","Kerékcsapágyak ellenőrzése","Wheel bearings",34,["elso_kerek","hatso_kerek"],""],
   ["21","Kerekek és gumik ellenőrzése","Wheels and tyres",35,["elso_kerek","hatso_kerek"],"abroncs felni"],
   ["22","Láncvezető kopása","Drive chain slider",35,["lengokar"],"csúszóléc"],
   ["23","Csavarok, anyák meghúzásának ellenőrzése","Nuts and bolts",35,[],"nyomaték"]]],
  ["18 000 km-enként vagy másfél évente",[
   ["24","Fékfolyadékcsere","Brake fluid",35,["elso_fofekhenger","hatso_fofekhenger"],"dot 4"],
   ["25","Levegőszűrő cseréje","Air filter and sub-air cleaner",35,["levegoszuro"],"légszűrő levegőszűrőcsere"]]],
  ["24 000 km-enként vagy kétévente",[
   ["26","Szelephézag: ellenőrzés és beállítás","Valve clearances",36,["vezermutengely_szelep","szelepfedel"],"hézagoló lapka shim szelepállítás"],
   ["27","Gyújtógyertyák cseréje","Spark plugs - renewal",38,["hengerfej"],"gyertyacsere"]]],
  ["36 000 km-enként vagy háromévente",[
   ["28","Hűtőfolyadék leeresztése, öblítés, feltöltés","Cooling system - draining, flushing and refilling",39,["hutorendszer","vizpumpa"],"fagyálló csere hűtővízcsere fagyállócsere"],
   ["29","Féknyereg- és főfékhenger-tömítések cseréje","Brake caliper seals and master cylinder seals",39,["elso_feknyereg","hatso_feknyereg","elso_fofekhenger","hatso_fofekhenger"],"fékdugattyú gumi"]]],
  ["Négyévente",[
   ["30","Fékcsövek cseréje","Brake hoses",40,["elso_fofekhenger","hatso_fofekhenger"],""],
   ["31","Üzemanyagcsövek cseréje","Fuel hoses",40,["uzemanyagtartaly","porlaszto_szerelt"],"benzincső"]]],
  ["Szükség szerint",[
   ["32","Kompressziómérés","Cylinder compression",40,[],"henger sűrítés"],
   ["33","Olajnyomás ellenőrzése","Engine oil pressure",40,["olajszivattyu_olajtekno"],""],
   ["34","Kormánycsapágy zsírzása","Steering head bearings - lubrication",40,["kormanyszar"],"kenés"],
   ["35","Lengőkarcsapágy zsírzása","Swingarm bearings",40,["lengokar"],"lengővilla kenés"],
   ["36","Hátsó fékkulcs kenése","Rear brake cam",40,[],"dobfék","rt"],
   ["37","Kipufogó ellenőrzése","Exhaust system",41,["kipufogo"],""],
   ["38","Villaolajcsere","Front forks - oil change",41,["elso_lengescsillapito"],"teleszkóp olaj"]]]
 ]},
 {id:"motor", nev:"Motor, kuplung, váltó", fejezet:"2", oldal:42, csoportok:[
  ["Általános",[
   ["","Adatok és nyomatékok","Specifications",43,[],"nyomaték nm tűrés kopáshatár"],
   ["1","Általános tudnivalók","General information",46,[],""],
   ["2","Beépített motoron elvégezhető munkák","Operations possible with the engine in the frame",46,[],""],
   ["3","Motorkivételt igénylő munkák","Operations requiring engine removal",46,[],""],
   ["4","Nagyobb motorjavítás, megjegyzések","Major engine repair",46,[],"generál felújítás"],
   ["5","Motor ki- és beszerelése","Engine - removal and installation",47,["vaz"],"motorkivétel blokk"],
   ["6","Szétszerelés és összeszerelés általában","Engine disassembly and reassembly",50,[],""]]],
  ["Hengerfej és vezérlés",[
   ["7","Szelepfedél le- és felszerelése","Valve cover",50,["szelepfedel"],"tömítés olajfolyás"],
   ["8","Vezérműlánc-feszítő","Camchain tensioner",51,["vezermulanc_feszito"],"láncfeszítő csörgés"],
   ["9","Vezérműtengelyek: kiszerelés, ellenőrzés, beszerelés","Camshafts",52,["vezermutengely_szelep"],"bütykös tengely vezérlés beállítás vezérlésjel"],
   ["10","Hengerfej le- és felszerelése","Cylinder head - removal and installation",56,["hengerfej"],"hengerfejtömítés"],
   ["11","Szelepek, szelepülékek, vezetők javítása","Valves/valve seats/valve guides",58,["vezermutengely_szelep"],"becsiszolás"],
   ["12","Hengerfej és szelepek szétszerelése, ellenőrzése","Cylinder head and valves",58,["hengerfej","vezermutengely_szelep"],"szelepszár szimering"],
   ["27","Vezérműlánc és vezetősínek","Camchain and guide/tensioner blades",86,["vezermulanc_feszito"],"csúszóléc"]]],
  ["Kuplung és indítás",[
   ["13","Indító kuplung és közvetítő fogaskerék","Starter clutch and idle gear",61,["indito_kuplung","generator"],"szabadonfutó"],
   ["14","Kuplungbowden cseréje","Clutch cable",63,["kormanykapcsolok"],"bovden tengelykapcsoló"],
   ["15","Kuplung: kiszerelés, ellenőrzés, beszerelés","Clutch",64,["kuplung","jobb_oldali_dekni"],"tengelykapcsoló lamella csúszik kuplungcsere"],
   ["16","Jeladótárcsa, primer hajtás, balanszer fogaskerék","Timing rotor, primary drive gear and balancer gear",69,["fotengely_dugattyu","balanszer_tengely","jobb_oldali_dekni"],""]]],
  ["Kenés",[
   ["17","Olajszivattyú","Oil pump",70,["olajszivattyu_olajtekno"],"olajpumpa olajnyomás"],
   ["18","Olajteknő, szűrőkosár, nyomáshatároló szelep","Oil sump, oil strainer and pressure relief valve",72,["olajszivattyu_olajtekno"],"karter"]]],
  ["Forgattyús hajtás",[
   ["20","Forgattyúház felek szétválasztása és összerakása","Crankcase halves - separation and reassembly",74,["forgattyuhaz"],"blokkfél"],
   ["21","Fő- és hajtókarcsapágyak, általános","Main and connecting rod bearings",77,["fotengely_dugattyu"],"csapágycsésze"],
   ["22","Hajtókarok és csapágyak","Connecting rods and bearings",77,["fotengely_dugattyu"],"hajtókarcsapágy"],
   ["23","Dugattyúk","Pistons",80,["fotengely_dugattyu"],""],
   ["24","Dugattyúgyűrűk","Piston rings",82,["fotengely_dugattyu"],""],
   ["25","Főtengely és főcsapágyak","Crankshaft and main bearings",83,["fotengely_dugattyu"],""],
   ["26","Balanszer tengely és csapágyak","Balancer shaft and bearings",85,["balanszer_tengely"],"kiegyensúlyozó"],
   ["31","Forgattyúház és hengerfuratok ellenőrzése","Crankcase halves and cylinder bores",95,["forgattyuhaz"],"henger"]]],
  ["Váltó",[
   ["19","Váltószerkezet (külső kapcsolás)","Gearchange mechanism",73,["valtodob","pedalok"],"váltótengely váltókar"],
   ["28","Váltótengelyek ki- és beszerelése","Transmission shafts and bearings",86,["valto"],"sebességváltó"],
   ["29","Váltótengelyek szétszerelése, ellenőrzése","Transmission shafts - disassembly",88,["valto"],"fogaskerék sebességváltó"],
   ["30","Váltódob és váltóvillák","Selector drum and forks",93,["valtodob"],""]]],
  ["Felújítás után",[
   ["32","Első indítás felújítás után","Initial start-up after overhaul",96,[],""],
   ["33","Bejáratás","Recommended running-in procedure",96,[],""]]]
 ]},
 {id:"huto", nev:"Hűtőrendszer", fejezet:"3", oldal:97, csoportok:[
  ["",[
   ["","Adatok és nyomatékok","Specifications",97,[],"hőfok fagyálló arány"],
   ["1","Általános tudnivalók","General information",98,[],""],
   ["2","Hűtősapka ellenőrzése","Pressure cap",98,["hutorendszer"],"nyomássapka"],
   ["3","Kiegyenlítő tartály","Coolant reservoir",98,["hutorendszer"],"tágulási tartály"],
   ["4","Ventilátor és hőkapcsoló","Cooling fan and cooling fan switch",99,["hutorendszer"],"ventilátorkapcsoló nem kapcsol be"],
   ["5","Hőfokmérő és hőfokjeladó","Coolant temperature gauge and sender",100,["hutorendszer","muszerfal"],""],
   ["6","Termosztát és termosztátház","Thermostat and thermostat housing",100,["hutorendszer"],""],
   ["7","Hűtő ki- és beszerelése","Radiator",102,["hutorendszer"],"radiátor"],
   ["8","Vízpumpa","Water pump",103,["vizpumpa"],"vízszivattyú szivárgás"],
   ["9","Hűtőcsövek","Coolant hoses",104,["vizcsovek","hutorendszer"],"vízcső"]]]
 ]},
 {id:"uzemanyag", nev:"Üzemanyag, kipufogó", fejezet:"4", oldal:106, csoportok:[
  ["Üzemanyagtartály",[
   ["","Adatok és nyomatékok","Specifications",106,[],"fúvóka méret úszószint"],
   ["1","Általános tudnivalók, óvintézkedések","General information and precautions",107,[],""],
   ["2","Tank és benzincsap le- és felszerelése","Fuel tank and fuel tap",107,["uzemanyagtartaly"],"üzemanyagtartály"],
   ["3","Tank tisztítása és javítása","Fuel tank - cleaning and repair",109,["uzemanyagtartaly"],"rozsda"]]],
  ["Porlasztó",[
   ["4","Keverék beállítása, általános","Air/fuel mixture adjustment",109,["porlaszto_alkatreszek"],"karburátor keverékcsavar"],
   ["5","Porlasztó-felújítás, általános","Carburettor overhaul",109,["porlaszto_alkatreszek"],"karburátor"],
   ["6","Porlasztók ki- és beszerelése","Carburettors - removal and installation",109,["porlaszto_szerelt"],"karburátor"],
   ["7","Szétszerelés, tisztítás, ellenőrzés","Carburettors - disassembly, cleaning and inspection",110,["porlaszto_alkatreszek"],"karburátor porlasztó fúvóka membrán"],
   ["8","Összeszerelés és úszószint","Carburettors - reassembly and float height check",113,["porlaszto_alkatreszek"],"karburátor porlasztó úszómagasság"],
   ["9","Porlasztók szétválasztása, összekapcsolása","Carburettors - separation and joining",115,["porlaszto_szerelt"],"karburátor"]]],
  ["Bowdenek, levegő, kipufogó",[
   ["10","Gázbowdenek cseréje","Throttle cables",116,["kormanykapcsolok"],"bovden"],
   ["11","Szivatóbowden cseréje","Choke cable",117,["kormanykapcsolok"],"bovden"],
   ["12","Levegőszűrőház","Air filter housing",118,["levegoszuro"],"légszűrő"],
   ["13","Kipufogó le- és felszerelése","Exhaust system",118,["kipufogo"],"leömlő hangtompító"]]]
 ]},
 {id:"gyujtas", nev:"Gyújtás", fejezet:"5", oldal:120, csoportok:[
  ["",[
   ["","Adatok","Specifications",120,[],"ellenállás ohm előgyújtás"],
   ["1","Általános tudnivalók","General information",121,[],""],
   ["2","Gyújtásrendszer ellenőrzése","Ignition system",121,["kabelkoteg"],"nincs szikra"],
   ["3","Gyújtótekercsek","Ignition HT coils",122,["kabelkoteg"],"trafó ellenállás gyertyapipa"],
   ["4","Jeladó","Pulse generator coil",122,["jobb_oldali_dekni"],"impulzusadó"],
   ["5","Gyújtásvezérlő egység","Ignition control unit",123,["kabelkoteg"],"cdi icm elektronika"],
   ["6","Gyújtásidőzítés","Ignition timing",123,["bal_oldali_dekni"],"előgyújtás stroboszkóp"],
   ["","Gyertyaállapot-ábra (színes fotók)","Spark plug condition chart",249,["hengerfej"],"gyújtógyertya kormos olajos gyertyakép"]]]
 ]},
 {id:"vaz", nev:"Váz, felfüggesztés, véghajtás", fejezet:"6", oldal:125, csoportok:[
  ["Váz és kezelőszervek",[
   ["","Adatok és nyomatékok","Specifications",125,[],"villaolaj mennyiség nyomaték"],
   ["1","Általános tudnivalók","General information",126,[],""],
   ["2","Váz ellenőrzése","Frame",126,["vaz"],"repedés"],
   ["3","Lábtartók, fékpedál, váltókar","Footrests, brake pedal and gearchange lever",126,["labtartok","pedalok"],""],
   ["4","Sztenderek","Stands",128,["sztender"],"kitámasztó"],
   ["5","Kormány és karok","Handlebars and levers",128,["kormany_felso_hid","kormanykapcsolok"],"kuplungkar fékkar"]]],
  ["Villa és kormányzás",[
   ["6","Villaszárak ki- és beszerelése","Forks - removal and installation",130,["elso_lengescsillapito"],"teleszkóp"],
   ["7","Villa szétszerelése, ellenőrzése, összerakása","Forks - disassembly",131,["elso_lengescsillapito"],"teleszkóp szimering villaolaj"],
   ["8","Kormányszár ki- és beszerelése","Steering stem",134,["kormanyszar","kormany_felso_hid"],"villahíd"],
   ["9","Kormánycsapágyak ellenőrzése, cseréje","Steering head bearings",135,["kormanyszar"],"kormányfej"]]],
  ["Hátsó felfüggesztés",[
   ["10","Hátsó lengéscsillapítók","Rear shock absorbers",136,["hatso_lengescsillapito"],"rugóstag"],
   ["11","Felfüggesztés beállítása","Suspension - adjustments",137,["hatso_lengescsillapito"],"előfeszítés"],
   ["12","Lengőkar és láncvezető ki- és beszerelése","Swingarm and drive chain slider",137,["lengokar"],"lengővilla"],
   ["13","Lengőkar ellenőrzése, csapágycsere","Swingarm - inspection and bearing renewal",139,["lengokar"],"lengővilla"]]],
  ["Véghajtás",[
   ["14","Lánc levétele, tisztítása, felszerelése","Drive chain",139,["lengokar"],"lánccsere láncszett"],
   ["15","Lánckerekek","Sprockets",140,["valto","hatso_kerek","vizpumpa"],"lánccsere láncszett első hátsó"],
   ["16","Rángatásgátló gumik","Sprocket coupling/rubber damper",141,["hatso_kerek"],"kerékagy gumibak"]]]
 ]},
 {id:"fekek", nev:"Fékek, kerekek, gumik", fejezet:"7", oldal:142, csoportok:[
  ["Első fék",[
   ["","Adatok és nyomatékok","Specifications",142,[],"tárcsavastagság nyomaték kopáshatár"],
   ["1","Általános tudnivalók","General information",144,[],""],
   ["2","Első fékbetétek cseréje","Front brake pads",144,["elso_feknyereg"],"betétcsere"],
   ["3","Első féknyereg","Front brake caliper",145,["elso_feknyereg"],"fékdugattyú szorul"],
   ["4","Első féktárcsa","Front brake disc",147,["elso_kerek"],""],
   ["5","Első főfékhenger","Front brake master cylinder",148,["elso_fofekhenger"],"fékkar"]]],
  ["Hátsó fék",[
   ["6","Hátsó fékbetétek cseréje","Rear brake pads",150,["hatso_feknyereg"],"betétcsere"],
   ["7","Hátsó féknyereg","Rear brake caliper",150,["hatso_feknyereg"],"fékdugattyú szorul"],
   ["8","Hátsó féktárcsa","Rear brake disc",152,["hatso_kerek"],""],
   ["9","Hátsó főfékhenger","Rear brake master cylinder",152,["hatso_fofekhenger"],""],
   ["12","Hátsó dobfék","Rear drum brake",155,[],"fékpofa","rt"]]],
  ["Fékcsövek, légtelenítés",[
   ["10","Fékcsövek és csatlakozók","Brake hoses and unions",154,["elso_fofekhenger","hatso_fofekhenger"],""],
   ["11","Légtelenítés és fékfolyadékcsere","Brake system - bleeding and fluid change",154,["elso_feknyereg","hatso_feknyereg"],"levegős fék dot 4"]]],
  ["Kerekek és gumik",[
   ["13","Kerekek ellenőrzése, javítása","Wheels - inspection and repair",156,["elso_kerek","hatso_kerek"],"felni nyolcas"],
   ["14","Kerekek egyvonalúsága","Wheels - alignment check",157,[],"nyomvonal beállítás"],
   ["15","Első kerék ki- és beszerelése","Front wheel",157,["elso_kerek"],"első kerék kivétele"],
   ["16","Hátsó kerék ki- és beszerelése","Rear wheel",159,["hatso_kerek"],"hátsó kerék kivétele"],
   ["17","Kerékcsapágyak cseréje","Wheel bearings",160,["elso_kerek","hatso_kerek"],"csapágycsere"],
   ["18","Gumik: tudnivalók és szerelés","Tyres",162,["elso_kerek","hatso_kerek"],"abroncs gumiméret gumicsere"]]]
 ]},
 {id:"idomok", nev:"Idomok", fejezet:"8", oldal:163, megj:"Ez a fejezet a Fékek PDF végén van, a linkek oda visznek.", csoportok:[
  ["",[
   ["1","Általános tudnivalók és nyomatékok","General information",163,[],""],
   ["2","Oldalsó fedelek","Frame side panels",164,["oldalso_fedel"],"oldalidom"],
   ["3","Ülés","Seat",164,["ules_hatso_idom"],"nyereg"],
   ["4","Hátsó idom","Seat cowling",164,["ules_hatso_idom"],"farokidom"],
   ["5","Hűtő oldalidomai","Radiator side panels",165,["uzemanyagtartaly"],""],
   ["6","Visszapillantó tükrök","Rear view mirrors",165,["kormanykapcsolok"],"tükör"],
   ["7","Fejidom","Fairing",165,[],"burkolat","s"],
   ["8","Első sárvédő","Front mudguard",166,["elso_sarvedo"],"sárhányó"]]]
 ]},
 {id:"elektromos", nev:"Elektromos rendszer", fejezet:"9", oldal:167, csoportok:[
  ["Kapcsolási rajzok",[
   ["","CB500 (T, V, W, X, Y és S modellek) – ez való az 1998-ashoz","Wiring diagram CB500 T, V, W, SW, X, SX, Y, SY",191,["kabelkoteg"],"kapcsolási rajz bekötés elektromos rajz vezeték színek"],
   ["","CB500R, brit modell","Wiring diagram CB500R UK",189,[],"kapcsolási rajz bekötés elektromos rajz","r"],
   ["","CB500R, német modell","Wiring diagram CB500R German market",190,[],"kapcsolási rajz bekötés elektromos rajz","r"]]],
  ["Áramellátás és töltés",[
   ["","Adatok és nyomatékok","Specifications",167,[],"biztosíték amper izzó watt töltés feszültség"],
   ["1","Általános tudnivalók","General information",168,[],""],
   ["2","Elektromos hibakeresés","Electrical system - fault finding",168,["kabelkoteg"],""],
   ["3","Akkumulátor: kiszerelés, ellenőrzés, karbantartás","Battery - removal, installation, inspection",168,["akkumulator"],"akku"],
   ["4","Akkumulátor töltése","Battery - charging",169,["akkumulator"],"akku"],
   ["5","Biztosítékok","Fuses",169,["kabelkoteg","akkumulator"],"bizti"],
   ["30","Töltésvizsgálat, általános tudnivalók","Charging system testing",186,["generator"],""],
   ["31","Töltés: kúszóáram és töltőáram mérése","Charging system - leakage and output tests",186,["generator","akkumulator"],"nem tölt"],
   ["32","Generátor","Alternator",187,["generator","bal_oldali_dekni"],"állórész forgórész"],
   ["33","Feszültségszabályozó / egyenirányító","Regulator/rectifier",188,["kabelkoteg"],"regler"]]],
  ["Világítás és kürt",[
   ["6","Világítás ellenőrzése","Lighting system",170,["fenyszoro","hatso_lampa"],"lámpa"],
   ["7","Fényszóró- és helyzetjelző izzó cseréje","Headlight and sidelight bulbs",170,["fenyszoro"],"h4 első lámpa izzócsere"],
   ["8","Fényszóró le- és felszerelése","Headlight assembly",172,["fenyszoro"],"első lámpa"],
   ["9","Hátsó lámpa és féklámpa izzói","Brake/tail light bulbs",173,["hatso_lampa"],""],
   ["10","Hátsó lámpa le- és felszerelése","Tail light assembly",174,["hatso_lampa"],""],
   ["11","Féklámpakapcsolók","Brake light switches",174,["elso_fofekhenger","pedalok"],""],
   ["12","Index áramkör ellenőrzése","Turn signal circuit",174,["indexek"],"irányjelző relé villogó"],
   ["13","Indexizzók","Turn signal bulbs",174,["indexek"],"irányjelző"],
   ["14","Indexek le- és felszerelése","Turn signal assemblies",175,["indexek"],"irányjelző"],
   ["26","Kürt","Horn",182,["fenyszoro","kormanyszar"],"duda"]]],
  ["Műszerek",[
   ["15","Műszeregység és kilométeróra-spirál","Instrument cluster and speedometer cable",175,["muszerfal"],"km óra"],
   ["16","Műszerek ellenőrzése, cseréje","Instruments",176,["muszerfal"],"fordulatszámmérő"],
   ["17","Műszerfal- és visszajelző izzók","Instrument and warning light bulbs",178,["muszerfal"],""]]],
  ["Kapcsolók",[
   ["18","Gyújtáskapcsoló","Ignition (main) switch",179,["kormany_felso_hid"],"kulcs"],
   ["19","Olajnyomás-kapcsoló","Oil pressure switch",179,["forgattyuhaz"],""],
   ["20","Üres kapcsoló","Neutral switch",179,["forgattyuhaz"],"üresjelző"],
   ["21","Oldalsztender-kapcsoló","Sidestand switch",180,["sztender"],"kitámasztó"],
   ["22","Kuplungkapcsoló","Clutch switch",180,["kormanykapcsolok"],""],
   ["23","Dióda","Diode",181,["kabelkoteg"],""],
   ["24","Kormánykapcsolók ellenőrzése","Handlebar switches - check",181,["kormanykapcsolok"],""],
   ["25","Kormánykapcsolók le- és felszerelése","Handlebar switches - removal and installation",181,["kormanykapcsolok"],""]]],
  ["Indítás",[
   ["27","Indítórelé","Starter relay",182,["akkumulator"],"mágneskapcsoló kattog"],
   ["28","Önindító ki- és beszerelése","Starter motor - removal and installation",183,["onindito"],"indítómotor"],
   ["29","Önindító szétszerelése, ellenőrzése","Starter motor - disassembly",183,["onindito"],"indítómotor szénkefe"]]]
 ]},
 {id:"tartozekok", nev:"Tartozékok", csoportok:[], megj:"Ezekről a kézikönyvben nincs leírás, csak ábra."},
 {id:"hibakereses", nev:"Hibakeresés", oldal:226, hiba:true, csoportok:[
  ["Mérés és ellenőrzés",[
   ["","Kompresszió és akkufeszültség mérése","Checking engine compression, battery voltage",236,[],"multiméter"],
   ["","Folytonosság vizsgálata","Continuity testing",237,[],"szakadás próbalámpa"],
   ["","Kapcsolók, vezetékek, feszültség ellenőrzése","Switch, wiring and voltage checks",238,[],"multiméter"],
   ["","Testelés és zárlat keresése","Ground check, tracing a short-circuit",239,[],"rövidzárlat föld"],
   ["","Gyertyaállapot-ábra (színes fotók)","Spark plug condition chart",249,["hengerfej"],"gyújtógyertya gyertyakép"]]],
  ["Szakszavak",[
   ["","Műszaki szakszavak magyarázata (angol)","Technical terms explained",240,[],"szótár"]]]
 ]},
 {id:"muhely", nev:"Szerszámok, műhelytippek", oldal:192, csoportok:[
  ["",[
   ["","Alap- és javítószerszámok","Maintenance and minor repair tools",193,[],"szerszámkészlet"],
   ["","Speciális szerszámok","Repair and overhaul tools, specialist tools",194,[],""],
   ["1","Műhely felszerelése, védőfelszerelés","Workshop equipment and facilities",195,[],"emelő"],
   ["2","Csavarok, anyák, alátétek","Fasteners",196,[],"kötőelem"],
   ["","Zégergyűrű, menetátmérő és -emelkedés","Circlips, thread diameter and pitch",197,[],"seeger"],
   ["","Berohadt, beletört csavar","Seized fasteners, broken fasteners",198,[],"letört besült csavar"],
   ["","Menetjavítás","Thread repair",199,[],"helicoil menetbetét"],
   ["3","Mérőeszközök: hézagmérő, mikrométer, tolómérő","Measuring tools and gauges",200,[],""],
   ["4","Nyomatékkulcs, meghúzási sorrend","Torque and leverage",204,[],"nyomaték"],
   ["5","Csapágyak ki- és beszerelése","Bearings",205,[],""],
   ["6","Szimeringek","Oil seals",207,[],"olajtömítő"],
   ["7","Tömítések, tömítőpaszták","Gaskets and sealants",208,[],""],
   ["8","Lánc bontása és szegecselése","Chains",209,[],"láncbontó patentszem"],
   ["9","Tömlők elszorítása","Hoses",210,[],""],
   ["","Lopás elleni védelem","Security",211,[],"zár riasztó"],
   ["","Kenőanyagok és folyadékok","Lubricants and fluids",214,[],"olaj zsír"]]]
 ]},
 {id:"ellenorzesek", nev:"Vizsga, téli tárolás, átváltás", oldal:217, csoportok:[
  ["",[
   ["","Mértékegységek átváltása","Conversion factors",217,[],"inch psi lbf nm"],
   ["","Műszaki vizsga pontjai (brit MOT)","MOT test checks",218,[],""],
   ["","Téli tárolás: leállítás és újraindítás","Storage",223,[],"teleltetés"]]]
 ]},
 {id:"konyv", nev:"A kézikönyvről", oldal:5, csoportok:[
  ["",[
   ["","Borító","Cover",1,[],""],
   ["","Tartalomjegyzék","Contents",2,[],""],
   ["","A Honda és a CB500 története","Introduction",5,[],""],
   ["","Váz- és motorszám, modellkódok","Identification numbers",10,[],"alvázszám évjárat"],
   ["","Műszaki adatok, méretek, teljesítmény","Bike spec and performance data",11,[],"súly gumiméret fogyasztás"],
   ["","Változások modellévenként","Model development",12,[],"évjárat"],
   ["","Biztonság","Safety first",13,[],""],
   ["","Hátsó borító","Back cover",250,[],""]]]
 ]}
];

/* Hibakeresés: [tünet, oldal, [konkrét esetek], keresőszavak] */
const TUNETEK = [
  ["Nem indul vagy nehezen indul",227,["Az önindító nem forog","Az önindító forog, a motor nem","A motor megszorult","Nem jön benzin","Befulladt","Nincs vagy gyenge a szikra","Alacsony a kompresszió"],"indítás"],
  ["Beindul, de leáll vagy egyenetlen az alapjárat",228,["Indulás után leáll","Egyenetlen alapjárat"],"lefullad"],
  ["Gyengén megy alacsony fordulaton",228,["Gyenge szikra","Rossz keverék","Alacsony kompresszió","Rossz gyorsulás"],"alapjárat rángat"],
  ["Nincs ereje magas fordulaton",229,["Gyújtáshiba","Rossz keverék","Kopogás"],"gyenge teljesítmény nem húz"],
  ["Túlmelegszik",230,["Hűtési hiba","Gyújtáshiba","Rossz keverék","Túl magas kompresszió","Elégtelen kenés"],"felforr forró hőfok"],
  ["Csúszik vagy nem old ki a kuplung",231,["Csúszik","Nem old ki teljesen"],"tengelykapcsoló"],
  ["Nehezen vált, kiugrik a sebesség",231,["Nem megy sebességbe","Kiugrik a fokozat","Átugrik fokozatot"],"váltó sebességváltó"],
  ["Zajos a motor",232,["Kopogás","Dugattyúzörgés","Szelepzaj","Egyéb zaj"],"csörög kattog"],
  ["Zajos a hajtás",232,["Kuplungzaj","Váltózaj","Lánczaj"],"véghajtás"],
  ["Zajos a váz vagy a futómű",233,["Elöl","Lengéscsillapítónál","Féknél"],"nyikorog fékcsikorgás"],
  ["Világít az olajnyomáslámpa",233,["Kenési hiba","Elektromos hiba"],"olajlámpa"],
  ["Füstöl",234,["Fehér füst","Fekete füst","Barna füst"],"kipufogó"],
  ["Bizonytalan a kormányzás",234,["Nehezen fordul","Rázkódik","Egyik oldalra húz","Rosszul rugózik"],"imbolyog szitál"],
  ["Gyenge vagy szorul a fék",235,["Szivacsos, nem fog","Pulzál a kar vagy a pedál","Szorul a fék"],"fékezés"],
  ["Lemerül vagy túltölt az akkumulátor",235,["Lemerült vagy gyenge","Túltöltött"],"akku elektromos hiba nem tölt"]
];

const INDEX = [["A–B",244],["C–E",245],["F–O",246],["P–S",247],["T–W",248]];

/* Főoldali mutatók: kategória, pont a képen (%), felirat helye (%), igazítás */
const MUTATOK = [
  ["tartozekok",13,29, 12,4,"t"],["uzemanyag",53,36, 46,4,"t"],["elektromos",78,33, 84,4,"t"],
  ["idomok",24,49, 0,46,"l"],["vaz",25,58, 0,70,"l"],
  ["gyujtas",59,54, 100,40,"r"],["fekek",85,79, 100,72,"r"],
  ["motor",49,73, 38,97,"b"],["huto",65,66, 67,97,"b"]
];
