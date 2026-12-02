import * as CONST from '../constants.js';

export function determineSettlementType(index) {
    if (index < 3) return CONST.SETTLEMENT.TYPE.CITY;
    if (index < 10) return CONST.SETTLEMENT.TYPE.TOWN;
    return CONST.SETTLEMENT.TYPE.VILLAGE;
}

export function _makeSettlement(id, x, y, owner, type) {
    const popRanges = {
      [CONST.SETTLEMENT.TYPE.CITY]:    [8000, 30000],
      [CONST.SETTLEMENT.TYPE.FORT]:    [200,  1200],
      [CONST.SETTLEMENT.TYPE.VILLAGE]: [50,   600],
      [CONST.SETTLEMENT.TYPE.TOWN]:    [1000, 5000],
    };
    const garRanges = {
      [CONST.SETTLEMENT.TYPE.CITY]:    [150, 400],
      [CONST.SETTLEMENT.TYPE.FORT]:    [40,  150],
      [CONST.SETTLEMENT.TYPE.VILLAGE]: [5,   25],
      [CONST.SETTLEMENT.TYPE.TOWN]:    [50,  120],
    };
    const [pMin, pMax] = popRanges[type] || [100, 1000];
    const [gMin, gMax] = garRanges[type] || [20, 80];
    return {
      id,
      x,
      y,
      name: this.generateSettlementName(owner, type),
      type,
      owner,
      population: this.randInt(pMin, pMax),
      garrison:   this.randInt(gMin, gMax),
      buildings:  [],
      taxRate:    CONST.SETTLEMENT.BASE_TAX_RATE,
      loyalty:    100,
    };
}

export function generateSettlementName(faction, type) {
    const data = {
      ottoman: {
        city:    ['İstanbul','Edirne','Bursa','Konya','Sivas','Ankara','Trabzon','Kastamonu','Erzurum','Diyarbakır'],
        fortPre: ['Ak','Kara','Rum','İnce','Büyük','Kızıl','Sultan','Göz','Taş','Demir','Sarı','Boz','Tunç','Ok','Kuş'],
        fortSuf: ['Hisar','Kale','Burcu','Kalesi','Hisarı','Burç','Kapı'],
        vilPre:  ['Kızıl','Kara','Ak','Sarı','Yeşil','Boz','Dere','Tepe','Çayır','Taş','Su','Kurt','Doğan','Yıldız','Çiçek','Bağ','Yeni','Eski','Uzun','Geniş','Kavak','Söğüt','Çam','Ardıç','Meşe'],
        vilSuf:  ['köy','pınar','bağ','alan','dere','çay','ova','tepe','yurt','dağı','lı','lar','başı','önü','altı'],
      },
      hre: {
        city:    ['Wien','Augsburg','Nürnberg','Regensburg','Salzburg','Innsbruck','Graz','Linz','Passau','Breslau'],
        fortPre: ['Hohen','Stein','Burg','Fels','Eisen','Falken','Rauen','Kron','Wald','Schwarz','Weiß','Rot','Alt','Neu','Hoch'],
        fortSuf: ['burg','stein','fels','berg','eck','thurn','au','wacht','mark','thor'],
        vilPre:  ['Klein','Groß','Alt','Neu','Ober','Unter','Mittel','Hinter','Langen','Birken','Eichen','Buchen','Weiden','Linden','Tannen','Rohr','Grün','Wald','Berg','Bach','Braun','Weißen','Roten','Guten','Alten'],
        vilSuf:  ['bach','dorf','heim','hausen','feld','berg','au','kirchen','mühle','hofen','tal','thal','reuth','rode','leben'],
      },
      polish: {
        city:    ['Kraków','Lwów','Poznań','Gdańsk','Wilno','Lublin','Bydgoszcz','Toruń','Płock','Sandomierz'],
        fortPre: ['Zamek','Góra','Ostrów','Kras','Lan','Bąk','Śniad','Oleś','Jan','Wiesz','Wiśn','Łańc','Kamień','Czar','Biał'],
        fortSuf: ['iec','ów','nica','no','sko','ek','ka','ec','owice','owiec'],
        vilPre:  ['Mało','Biał','Czerwon','Zielon','Star','Now','Kościel','Zarąb','Bor','Dębow','Lipow','Sobol','Czarn','Staw','Łąk','Sreb','Złot','Buk','Ryb','Wołk','Dąb','Grab','Olch','Wierz','Jasion'],
        vilSuf:  ['ów','owo','ice','wola','ka','ki','ina','any','ec','nica','ówka','ów','ew','owo','iny'],
      },
      spanish: {
        city:    ['Toledo','Valencia','Zaragoza','Valladolid','Sevilla','Córdoba','Salamanca','Segovia','Ávila','Burgos'],
        fortPre: ['Castillo','Torre','Alcázar','Peña','Monte','Villa','Santo','San','Santa','Fuerte'],
        fortSuf: ['Real','del Rey','Viejo','Blanca','Mayor','Nuevo','Alta','del Moro','Fuerte','Negra'],
        vilPre:  ['Aldea','San','Santa','La','Los','El','Las','Nuevo','Viejo','Villa','Vega','Cerro','Río','Fuente','Arroyo','Campo','Pino','Roble','Prado','Soto','Cañada','Collado','Molino','Llano','Puerto'],
        vilSuf:  ['nuevo','grande','chico','alto','bajo','del Rey','Real','blanca','negra','larga','bermeja','fría','dulce','honda','rasa'],
      },
      venice: {
        city:    ['Venezia','Padova','Verona','Vicenza','Treviso','Bergamo','Brescia','Belluno','Udine','Trieste'],
        fortPre: ['Fortezza','Torre','Rocca','Castel','Monte','Porto','Borgo','Forte','Motta','Pieve'],
        fortSuf: ['di Garda','Rossa','Nera','Alta','del Mare','Bianca','Vecchia','Nuova','Grande','Piccola'],
        vilPre:  ['Casale','Borgo','San','Santa','Rio','Campo','Pieve','Cascina','Mezzano','Cà','Val','Monte','Colle','Ponte','Sasso','Ronco','Villa','Riva','Forno','Corte','Selva','Pian','Costa','Dosso','Volta'],
        vilSuf:  ['nuovo','grande','piccolo','alto','basso','lungo','di Sopra','di Sotto','del Lago','antico','vecchio','piano','duro','fosco','largo'],
      },
    };

    data.russia = {
      city: ['Moskova','Kazan','Smolensk','Novgorod','Tver','Ryazan','Vladimir','Yaroslavl'],
      fortPre: ['Bel','Nov','Star','Kras','Vol','Don','Sev','Velik','Kamen','Sokol'],
      fortSuf: ['grad','gorod','sk','ovo','in','itsa','yarsk','pol'],
      vilPre: ['Belo','Novo','Staro','Krasno','Volno','Lesno','Zimno','Serebro','Kamen','Tih'],
      vilSuf: ['vo','ka','skoye','ino','itsa','ovka','grad','polye'],
    };
    data.france = {
      city: ['Paris','Lyon','Bordeaux','Rouen','Dijon','Orleans','Toulouse','Reims'],
      fortPre: ['Mont','Saint','Fort','Chateau','Roche','Belle','Clair','Pont','Val','Bois'],
      fortSuf: ['fort','mont','ville','rouge','blanc','neuf','vieux'],
      vilPre: ['Petit','Grand','Saint','Belle','Claire','Val','Bois','Roche','Font','Mont'],
      vilSuf: ['ville','court','mont','bois','pont','val','fontaine','bourg'],
    };
    data.england = {
      city: ['London','York','Norwich','Bristol','Canterbury','Oxford','Lincoln','Exeter'],
      fortPre: ['North','South','West','East','Old','New','High','Stone','Red','White'],
      fortSuf: ['castle','ford','wick','ton','bury','ham','mouth','shire'],
      vilPre: ['Ash','Oak','Green','Black','White','Stone','Long','Little','High','Low'],
      vilSuf: ['ton','ham','ford','wick','bury','field','well','worth'],
    };
    data.sweden = {
      city: ['Stockholm','Uppsala','Kalmar','Abo','Viborg','Goteborg','Linkoping','Visby'],
      fortPre: ['Norr','Soder','Gamla','Nya','Berg','Skog','Sten','Kron','Vinter','Hoga'],
      fortSuf: ['borg','holm','stad','vik','sund','nas','dal','fors'],
      vilPre: ['Norr','Soder','Lilla','Stora','Berg','Skog','Sten','Lind','Frost','Kron'],
      vilSuf: ['by','vik','dal','sund','holm','fors','nas','torp'],
    };
    data.portugal = {
      city: ['Lisboa','Porto','Coimbra','Braga','Evora','Faro'],
      fortPre: ['Castelo','Torre','Porto','Monte','Vila','Santa','Sao','Forte'],
      fortSuf: ['Real','Velho','Novo','Branco','Alto','do Mar'],
      vilPre: ['Vila','Sao','Santa','Monte','Porto','Fonte','Campo','Ribeira'],
      vilSuf: ['nova','velha','alta','baixa','do Mar','real','branca','grande'],
    };
    data.denmark = {
      city: ['Kobenhavn','Aarhus','Odense','Ribe','Bergen','Trondheim'],
      fortPre: ['Nord','Syd','Gamle','Nye','Kron','Havn','Fjord','Borg'],
      fortSuf: ['borg','havn','holm','vik','sund','gard'],
      vilPre: ['Nord','Syd','Lille','Store','Gamle','Nye','Fjord','Kron'],
      vilSuf: ['by','havn','holm','vik','sund','gard'],
    };
    data.safavid = {
      city: ['Isfahan','Tabriz','Shiraz','Qazvin','Hamadan','Kerman','Yerevan','Ganja'],
      fortPre: ['Qizil','Shah','Kara','Ak','Dar','Sari','Kuh','Narin','Kala','Gul'],
      fortSuf: ['kala','abad','hisar','dar','rud','shahr','kend','gan'],
      vilPre: ['Shah','Gul','Kara','Ak','Sari','Dar','Kuh','Bagh','Narin','Qizil'],
      vilSuf: ['abad','rud','kend','deh','shahr','zar','gan','kala'],
    };

    const d = data[faction] || data.ottoman;
    if (type === CONST.SETTLEMENT.TYPE.CITY) {
      return this.randChoice(d.city);
    } else if (type === CONST.SETTLEMENT.TYPE.FORT) {
      return `${this.randChoice(d.fortPre)}${this.randChoice(d.fortSuf)}`;
    } else {
      return `${this.randChoice(d.vilPre)}${this.randChoice(d.vilSuf)}`;
    }
}
