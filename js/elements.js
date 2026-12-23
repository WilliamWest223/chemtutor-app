/* ChemTutor — periodic table data (all 118 elements)
   Row format:
   [Z, sym, name, atomicMass, group, period, category, config, EN, radius_pm, IE1_kJmol, state]
   category codes:
     am = alkali metal        ae = alkaline earth      tm = transition metal
     pt = post-transition     ml = metalloid           nm = reactive nonmetal
     ng = noble gas           ln = lanthanide          an = actinide
     un = unknown / predicted
   EN = Pauling electronegativity (null if none)
   radius = empirical/calculated atomic radius in pm
   IE1 = first ionization energy in kJ/mol
   state at 25 degC: s / l / g
*/
(function(){
'use strict';

const RAW = [
[1,'H','Hydrogen',1.008,1,1,'nm','1s1',2.20,53,1312,'g'],
[2,'He','Helium',4.0026,18,1,'ng','1s2',null,31,2372,'g'],
[3,'Li','Lithium',6.94,1,2,'am','[He]2s1',0.98,167,520,'s'],
[4,'Be','Beryllium',9.0122,2,2,'ae','[He]2s2',1.57,112,899,'s'],
[5,'B','Boron',10.81,13,2,'ml','[He]2s2 2p1',2.04,87,801,'s'],
[6,'C','Carbon',12.011,14,2,'nm','[He]2s2 2p2',2.55,67,1086,'s'],
[7,'N','Nitrogen',14.007,15,2,'nm','[He]2s2 2p3',3.04,56,1402,'g'],
[8,'O','Oxygen',15.999,16,2,'nm','[He]2s2 2p4',3.44,48,1314,'g'],
[9,'F','Fluorine',18.998,17,2,'nm','[He]2s2 2p5',3.98,42,1681,'g'],
[10,'Ne','Neon',20.180,18,2,'ng','[He]2s2 2p6',null,38,2081,'g'],
[11,'Na','Sodium',22.990,1,3,'am','[Ne]3s1',0.93,190,496,'s'],
[12,'Mg','Magnesium',24.305,2,3,'ae','[Ne]3s2',1.31,145,738,'s'],
[13,'Al','Aluminium',26.982,13,3,'pt','[Ne]3s2 3p1',1.61,118,578,'s'],
[14,'Si','Silicon',28.085,14,3,'ml','[Ne]3s2 3p2',1.90,111,787,'s'],
[15,'P','Phosphorus',30.974,15,3,'nm','[Ne]3s2 3p3',2.19,98,1012,'s'],
[16,'S','Sulfur',32.06,16,3,'nm','[Ne]3s2 3p4',2.58,88,1000,'s'],
[17,'Cl','Chlorine',35.45,17,3,'nm','[Ne]3s2 3p5',3.16,79,1251,'g'],
[18,'Ar','Argon',39.948,18,3,'ng','[Ne]3s2 3p6',null,71,1521,'g'],
[19,'K','Potassium',39.098,1,4,'am','[Ar]4s1',0.82,243,419,'s'],
[20,'Ca','Calcium',40.078,2,4,'ae','[Ar]4s2',1.00,194,590,'s'],
[21,'Sc','Scandium',44.956,3,4,'tm','[Ar]3d1 4s2',1.36,184,633,'s'],
[22,'Ti','Titanium',47.867,4,4,'tm','[Ar]3d2 4s2',1.54,176,659,'s'],
[23,'V','Vanadium',50.942,5,4,'tm','[Ar]3d3 4s2',1.63,171,651,'s'],
[24,'Cr','Chromium',51.996,6,4,'tm','[Ar]3d5 4s1',1.66,166,653,'s'],
[25,'Mn','Manganese',54.938,7,4,'tm','[Ar]3d5 4s2',1.55,161,717,'s'],
[26,'Fe','Iron',55.845,8,4,'tm','[Ar]3d6 4s2',1.83,156,762,'s'],
[27,'Co','Cobalt',58.933,9,4,'tm','[Ar]3d7 4s2',1.88,152,760,'s'],
[28,'Ni','Nickel',58.693,10,4,'tm','[Ar]3d8 4s2',1.91,149,737,'s'],
[29,'Cu','Copper',63.546,11,4,'tm','[Ar]3d10 4s1',1.90,145,745,'s'],
[30,'Zn','Zinc',65.38,12,4,'tm','[Ar]3d10 4s2',1.65,142,906,'s'],
[31,'Ga','Gallium',69.723,13,4,'pt','[Ar]3d10 4s2 4p1',1.81,136,579,'s'],
[32,'Ge','Germanium',72.630,14,4,'ml','[Ar]3d10 4s2 4p2',2.01,125,762,'s'],
[33,'As','Arsenic',74.922,15,4,'ml','[Ar]3d10 4s2 4p3',2.18,114,947,'s'],
[34,'Se','Selenium',78.971,16,4,'nm','[Ar]3d10 4s2 4p4',2.55,103,941,'s'],
[35,'Br','Bromine',79.904,17,4,'nm','[Ar]3d10 4s2 4p5',2.96,94,1140,'l'],
[36,'Kr','Krypton',83.798,18,4,'ng','[Ar]3d10 4s2 4p6',3.00,88,1351,'g'],
[37,'Rb','Rubidium',85.468,1,5,'am','[Kr]5s1',0.82,265,403,'s'],
[38,'Sr','Strontium',87.62,2,5,'ae','[Kr]5s2',0.95,219,549,'s'],
[39,'Y','Yttrium',88.906,3,5,'tm','[Kr]4d1 5s2',1.22,212,600,'s'],
[40,'Zr','Zirconium',91.224,4,5,'tm','[Kr]4d2 5s2',1.33,206,640,'s'],
[41,'Nb','Niobium',92.906,5,5,'tm','[Kr]4d4 5s1',1.60,198,652,'s'],
[42,'Mo','Molybdenum',95.95,6,5,'tm','[Kr]4d5 5s1',2.16,190,684,'s'],
[43,'Tc','Technetium',98,7,5,'tm','[Kr]4d5 5s2',1.90,183,702,'s'],
[44,'Ru','Ruthenium',101.07,8,5,'tm','[Kr]4d7 5s1',2.20,178,710,'s'],
[45,'Rh','Rhodium',102.91,9,5,'tm','[Kr]4d8 5s1',2.28,173,720,'s'],
[46,'Pd','Palladium',106.42,10,5,'tm','[Kr]4d10',2.20,169,804,'s'],
[47,'Ag','Silver',107.87,11,5,'tm','[Kr]4d10 5s1',1.93,165,731,'s'],
[48,'Cd','Cadmium',112.41,12,5,'tm','[Kr]4d10 5s2',1.69,161,868,'s'],
[49,'In','Indium',114.82,13,5,'pt','[Kr]4d10 5s2 5p1',1.78,156,558,'s'],
[50,'Sn','Tin',118.71,14,5,'pt','[Kr]4d10 5s2 5p2',1.96,145,709,'s'],
[51,'Sb','Antimony',121.76,15,5,'ml','[Kr]4d10 5s2 5p3',2.05,133,834,'s'],
[52,'Te','Tellurium',127.60,16,5,'ml','[Kr]4d10 5s2 5p4',2.10,123,869,'s'],
[53,'I','Iodine',126.90,17,5,'nm','[Kr]4d10 5s2 5p5',2.66,115,1008,'s'],
[54,'Xe','Xenon',131.29,18,5,'ng','[Kr]4d10 5s2 5p6',2.60,108,1170,'g'],
[55,'Cs','Caesium',132.91,1,6,'am','[Xe]6s1',0.79,298,376,'s'],
[56,'Ba','Barium',137.33,2,6,'ae','[Xe]6s2',0.89,253,503,'s'],
[57,'La','Lanthanum',138.91,3,6,'ln','[Xe]5d1 6s2',1.10,240,538,'s'],
[58,'Ce','Cerium',140.12,3,6,'ln','[Xe]4f1 5d1 6s2',1.12,235,534,'s'],
[59,'Pr','Praseodymium',140.91,3,6,'ln','[Xe]4f3 6s2',1.13,239,527,'s'],
[60,'Nd','Neodymium',144.24,3,6,'ln','[Xe]4f4 6s2',1.14,229,533,'s'],
[61,'Pm','Promethium',145,3,6,'ln','[Xe]4f5 6s2',1.13,236,540,'s'],
[62,'Sm','Samarium',150.36,3,6,'ln','[Xe]4f6 6s2',1.17,229,545,'s'],
[63,'Eu','Europium',151.96,3,6,'ln','[Xe]4f7 6s2',1.20,233,547,'s'],
[64,'Gd','Gadolinium',157.25,3,6,'ln','[Xe]4f7 5d1 6s2',1.20,237,593,'s'],
[65,'Tb','Terbium',158.93,3,6,'ln','[Xe]4f9 6s2',1.20,221,566,'s'],
[66,'Dy','Dysprosium',162.50,3,6,'ln','[Xe]4f10 6s2',1.22,229,573,'s'],
[67,'Ho','Holmium',164.93,3,6,'ln','[Xe]4f11 6s2',1.23,216,581,'s'],
[68,'Er','Erbium',167.26,3,6,'ln','[Xe]4f12 6s2',1.24,235,589,'s'],
[69,'Tm','Thulium',168.93,3,6,'ln','[Xe]4f13 6s2',1.25,227,597,'s'],
[70,'Yb','Ytterbium',173.05,3,6,'ln','[Xe]4f14 6s2',1.10,242,603,'s'],
[71,'Lu','Lutetium',174.97,3,6,'ln','[Xe]4f14 5d1 6s2',1.27,221,524,'s'],
[72,'Hf','Hafnium',178.49,4,6,'tm','[Xe]4f14 5d2 6s2',1.30,212,659,'s'],
[73,'Ta','Tantalum',180.95,5,6,'tm','[Xe]4f14 5d3 6s2',1.50,200,761,'s'],
[74,'W','Tungsten',183.84,6,6,'tm','[Xe]4f14 5d4 6s2',2.36,193,770,'s'],
[75,'Re','Rhenium',186.21,7,6,'tm','[Xe]4f14 5d5 6s2',1.90,188,760,'s'],
[76,'Os','Osmium',190.23,8,6,'tm','[Xe]4f14 5d6 6s2',2.20,185,840,'s'],
[77,'Ir','Iridium',192.22,9,6,'tm','[Xe]4f14 5d7 6s2',2.20,180,880,'s'],
[78,'Pt','Platinum',195.08,10,6,'tm','[Xe]4f14 5d9 6s1',2.28,177,870,'s'],
[79,'Au','Gold',196.97,11,6,'tm','[Xe]4f14 5d10 6s1',2.54,174,890,'s'],
[80,'Hg','Mercury',200.59,12,6,'tm','[Xe]4f14 5d10 6s2',2.00,171,1007,'l'],
[81,'Tl','Thallium',204.38,13,6,'pt','[Xe]4f14 5d10 6s2 6p1',1.62,156,589,'s'],
[82,'Pb','Lead',207.2,14,6,'pt','[Xe]4f14 5d10 6s2 6p2',2.33,154,716,'s'],
[83,'Bi','Bismuth',208.98,15,6,'pt','[Xe]4f14 5d10 6s2 6p3',2.02,143,703,'s'],
[84,'Po','Polonium',209,16,6,'pt','[Xe]4f14 5d10 6s2 6p4',2.00,135,812,'s'],
[85,'At','Astatine',210,17,6,'ml','[Xe]4f14 5d10 6s2 6p5',2.20,127,890,'s'],
[86,'Rn','Radon',222,18,6,'ng','[Xe]4f14 5d10 6s2 6p6',2.20,120,1037,'g'],
[87,'Fr','Francium',223,1,7,'am','[Rn]7s1',0.70,348,393,'s'],
[88,'Ra','Radium',226,2,7,'ae','[Rn]7s2',0.90,283,509,'s'],
[89,'Ac','Actinium',227,3,7,'an','[Rn]6d1 7s2',1.10,260,499,'s'],
[90,'Th','Thorium',232.04,3,7,'an','[Rn]6d2 7s2',1.30,237,587,'s'],
[91,'Pa','Protactinium',231.04,3,7,'an','[Rn]5f2 6d1 7s2',1.50,243,568,'s'],
[92,'U','Uranium',238.03,3,7,'an','[Rn]5f3 6d1 7s2',1.38,240,598,'s'],
[93,'Np','Neptunium',237,3,7,'an','[Rn]5f4 6d1 7s2',1.36,221,605,'s'],
[94,'Pu','Plutonium',244,3,7,'an','[Rn]5f6 7s2',1.28,243,585,'s'],
[95,'Am','Americium',243,3,7,'an','[Rn]5f7 7s2',1.30,244,578,'s'],
[96,'Cm','Curium',247,3,7,'an','[Rn]5f7 6d1 7s2',1.30,245,581,'s'],
[97,'Bk','Berkelium',247,3,7,'an','[Rn]5f9 7s2',1.30,244,601,'s'],
[98,'Cf','Californium',251,3,7,'an','[Rn]5f10 7s2',1.30,245,608,'s'],
[99,'Es','Einsteinium',252,3,7,'an','[Rn]5f11 7s2',1.30,245,619,'s'],
[100,'Fm','Fermium',257,3,7,'an','[Rn]5f12 7s2',1.30,null,627,'s'],
[101,'Md','Mendelevium',258,3,7,'an','[Rn]5f13 7s2',1.30,null,635,'s'],
[102,'No','Nobelium',259,3,7,'an','[Rn]5f14 7s2',1.30,null,642,'s'],
[103,'Lr','Lawrencium',266,3,7,'an','[Rn]5f14 7s2 7p1',1.30,null,470,'s'],
[104,'Rf','Rutherfordium',267,4,7,'tm','[Rn]5f14 6d2 7s2',null,null,580,'s'],
[105,'Db','Dubnium',268,5,7,'tm','[Rn]5f14 6d3 7s2',null,null,665,'s'],
[106,'Sg','Seaborgium',269,6,7,'tm','[Rn]5f14 6d4 7s2',null,null,757,'s'],
[107,'Bh','Bohrium',270,7,7,'tm','[Rn]5f14 6d5 7s2',null,null,740,'s'],
[108,'Hs','Hassium',269,8,7,'tm','[Rn]5f14 6d6 7s2',null,null,750,'s'],
[109,'Mt','Meitnerium',278,9,7,'un','[Rn]5f14 6d7 7s2',null,null,840,'s'],
[110,'Ds','Darmstadtium',281,10,7,'un','[Rn]5f14 6d9 7s1',null,null,955,'s'],
[111,'Rg','Roentgenium',282,11,7,'un','[Rn]5f14 6d10 7s1',null,null,1020,'s'],
[112,'Cn','Copernicium',285,12,7,'un','[Rn]5f14 6d10 7s2',null,null,1155,'s'],
[113,'Nh','Nihonium',286,13,7,'un','[Rn]5f14 6d10 7s2 7p1',null,null,707,'s'],
[114,'Fl','Flerovium',289,14,7,'un','[Rn]5f14 6d10 7s2 7p2',null,null,832,'s'],
[115,'Mc','Moscovium',290,15,7,'un','[Rn]5f14 6d10 7s2 7p3',null,null,538,'s'],
[116,'Lv','Livermorium',293,16,7,'un','[Rn]5f14 6d10 7s2 7p4',null,null,663,'s'],
[117,'Ts','Tennessine',294,17,7,'un','[Rn]5f14 6d10 7s2 7p5',null,null,737,'s'],
[118,'Og','Oganesson',294,18,7,'un','[Rn]5f14 6d10 7s2 7p6',null,null,860,'s']
];

const CATS = {
  am:{ name:'Alkali metal',        c:'#e8734a' },
  ae:{ name:'Alkaline earth',      c:'#e8a33d' },
  tm:{ name:'Transition metal',    c:'#c76b98' },
  pt:{ name:'Post-transition',     c:'#6fa8a0' },
  ml:{ name:'Metalloid',           c:'#5b9bd5' },
  nm:{ name:'Reactive nonmetal',   c:'#4faf7c' },
  ng:{ name:'Noble gas',           c:'#8c78d4' },
  ln:{ name:'Lanthanide',          c:'#d4899b' },
  an:{ name:'Actinide',            c:'#a3799e' },
  un:{ name:'Unknown properties',  c:'#9a9a9a' }
};

const ELEMENTS = RAW.map(function(r){
  return {
    z:r[0], sym:r[1], name:r[2], mass:r[3], group:r[4], period:r[5],
    cat:r[6], config:r[7], en:r[8], radius:r[9], ie1:r[10], state:r[11],
    catName: CATS[r[6]].name, color: CATS[r[6]].c,
    block: (function(g,z){
      if (z>=57 && z<=71) return 'f'; if (z>=89 && z<=103) return 'f';
      if (g===1 || g===2) return 's'; if (g>=3 && g<=12) return 'd'; return 'p';
    })(r[4], r[0])
  };
});

const BY_SYM = {}, BY_Z = {}, BY_NAME = {};
ELEMENTS.forEach(function(e){
  BY_SYM[e.sym] = e; BY_Z[e.z] = e; BY_NAME[e.name.toLowerCase()] = e;
});

/* grid position: [row, col] in an 18-wide layout, f-block on rows 9/10 */
function gridPos(e){
  if (e.z >= 57 && e.z <= 71) return [9, e.z - 57 + 3];
  if (e.z >= 89 && e.z <= 103) return [10, e.z - 89 + 3];
  return [e.period, e.group];
}

window.PT = {
  elements: ELEMENTS,
  bySym: BY_SYM,
  byZ: BY_Z,
  byName: BY_NAME,
  cats: CATS,
  gridPos: gridPos,
  get: function(k){
    if (typeof k === 'number') return BY_Z[k];
    return BY_SYM[k] || BY_NAME[String(k).toLowerCase()] || null;
  }
};
})();
