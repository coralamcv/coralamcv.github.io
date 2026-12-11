/* ACTUACIONS I CONCERTS DE LA CORAL
   Cada actuació és un bloc entre { }. Per afegir-ne una, copieu un bloc, enganxeu-lo i canvieu-ne les dades.
   - data: "AAAA-MM-DD" (si no se sap el dia: "AAAA-MM", o només "AAAA")
   - repertori: els títols tal com surten a la web, entre cometes i separats per comes
   - enllac: adreça de fotos o vídeo (opcional); deixeu "" si no n'hi ha
   L'ordre no importa: la pàgina les ordena per data i separa les previstes de les fetes. */
var ACTUACIONS = [
  { data:"2024-12-01", hora:"", lloc:"Ateneu de Cerdanyola", poblacio:"Cerdanyola del Vallès",
    motiu:"Òpera Orfeo ed Euridice", repertori:["Orfeo ed Eurídice"],
    enllac:"https://photos.app.goo.gl/a7j3vV8U9oY4X28Z9", notes:"" },
  { data:"2019-05-25", hora:"", lloc:"", poblacio:"Els Guiamets",
    motiu:"Sortida i concert als Guiamets", repertori:[],
    enllac:"https://drive.google.com/open?id=1CMFMytRKrG7jkUMDY12RAEpaAq15fIoi", notes:"Vídeo de Paco Escalante" },
  { data:"2019-04-07", hora:"", lloc:"", poblacio:"Cerdanyola del Vallès",
    motiu:"Rèquiem de Fauré", repertori:["Requiem (Fauré)"],
    enllac:"https://drive.google.com/file/d/1fly49wjtQkr3XeWrwMN-KoAKDTl09DCI/view", notes:"Àudio" },
  { data:"2018-06-29", hora:"", lloc:"", poblacio:"",
    motiu:"Un Castell Còsmic", repertori:[],
    enllac:"https://drive.google.com/open?id=1JgBgjvdEK5gck9vgJfei0PYhJsD6JZM6", notes:"Vídeo de Paco Escalante" },
  { data:"2018", hora:"", lloc:"", poblacio:"",
    motiu:"Pop i Rock de Festa Major", repertori:[],
    enllac:"https://drive.google.com/open?id=1S7t9izyqGgIO-WJULqsSlj5wNnDqg-1J", notes:"Vídeo de Paco Escalante" },
  { data:"2018", hora:"", lloc:"", poblacio:"",
    motiu:"Trobada de Corals", repertori:[], enllac:"", notes:"" },
  { data:"2017", hora:"", lloc:"", poblacio:"",
    motiu:"Concert de Cap d'Any", repertori:[],
    enllac:"https://drive.google.com/open?id=1MnjnK2a_6hELnoP1NumtMzyFGWBJQOCd", notes:"Vídeo de Paco Escalante" },
  { data:"2017", hora:"", lloc:"Sant Pau del Camp", poblacio:"Barcelona",
    motiu:"Concert a Sant Pau del Camp", repertori:[],
    enllac:"https://drive.google.com/open?id=1MKzOOHCBESda5FCTo0WQZTm8YKB5-m8c", notes:"Vídeo de Paco Escalante" },
  { data:"2017", hora:"", lloc:"", poblacio:"",
    motiu:"Concert Mary's Meal", repertori:[], enllac:"", notes:"" },
  { data:"2017-11", hora:"", lloc:"", poblacio:"",
    motiu:"Concert de Santa Cecília", repertori:[],
    enllac:"https://drive.google.com/open?id=1GAh052QvL9CQkhLAqrKbdlbHd2bDGTr7", notes:"Vídeo de Paco Escalante" },
  { data:"2016", hora:"", lloc:"", poblacio:"",
    motiu:"Concert del Castell: Orfeo ed Euridice", repertori:["Orfeo ed Eurídice"],
    enllac:"https://drive.google.com/file/d/1wUDPx4zLtoXkJ6kPW0i6kLvOP_XTdicO/view?usp=sharing", notes:"Àudio (1a part)" },
  { data:"2015-11", hora:"", lloc:"", poblacio:"",
    motiu:"Festa de Santa Cecília", repertori:[],
    enllac:"https://www.dropbox.com/sh/bbhqy2eucw2gb2n/AAAWv0Uv5LKPECRW29ijE21ca?dl=0", notes:"Fotos d'Imma Gamo" },
  { data:"2006-01", hora:"", lloc:"Centre Borja", poblacio:"",
    motiu:"Actuació al Centre Borja", repertori:[], enllac:"fotos/borja/index.html", notes:"Fotos" },
  { data:"2005-12", hora:"", lloc:"", poblacio:"",
    motiu:"Concert de Nadal", repertori:[], enllac:"fotos/nadal05/index.html", notes:"Fotos" }
];
