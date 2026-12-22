export const categoryPhotos:Record<string,{file:string;author:string;license:string}>={
'Filters':{file:'Kfz-oelfilter-muenze.jpg',author:'Nutzdatenbegleiter',license:'CC BY-SA 4.0'},
'Maintenance Service Parts':{file:'Kfz-oelfilter-muenze.jpg',author:'Nutzdatenbegleiter',license:'CC BY-SA 4.0'},
'Brake System':{file:'RotorParts.jpg',author:'MZhil',license:'CC BY-SA 4.0'},
'Ignition and Glowplug System':{file:'Spark plug insulator.jpeg',author:'Industry shill',license:'Public domain'},
'Lighting':{file:'Lincoln xenon headlamp.jpg',author:'Ford Motor Company',license:'CC BY 2.0'},
'Body':{file:'Wing mirror with indicator light.JPG',author:'KRoock74',license:'CC BY-SA 3.0'},
'Clutch System':{file:'Clutchdisc.jpg',author:'Sonett72',license:'Public domain'}
};
export function photoUrl(file:string){return 'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=320'}
export function creditUrl(file:string){return 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)}
