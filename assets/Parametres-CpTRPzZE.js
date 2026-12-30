import{$ as e,$a as t,Ba as n,Br as r,Gr as i,Gt as a,Ha as o,J as s,Jn as c,Ka as l,Kr as u,L as d,Ln as f,Mn as p,Nn as ee,Pn as te,Qa as m,Qi as h,R as g,Ra as _,Rn as ne,Rr as v,Va as y,Wa as re,Wr as ie,Ya as ae,Za as b,_t as x,aa as oe,b as se,br as ce,gt as S,ia as C,ii as w,mt as T,oa as le,qt as E,ra as D,ri as ue,sn as de,ta as fe,to as O,ui as k,vi as pe,vt as A,wr as me,x as he,xi as j,xr as ge,xt as M,z as N,zr as P}from"./index-D0G-NJI1.js";import{t as _e}from"./Carte-CINgW3-w.js";import{i as ve}from"./geocodage-BrhzAgmF.js";import{a as F,c as I,i as L,l as R,n as z,o as B,r as V,t as H,u as U}from"./synchro-jE6gF4sl.js";import{d as W,i as ye,n as be,t as xe}from"./navigation-_yoRawzk.js";import{ouvrirNavigation as Se,usePilote as Ce}from"./navigation-DCp0WqE4.js";import{x as G}from"./EchelleCarte-WYsbB9gV.js";import{p as K}from"./radars-BHRso_gZ.js";var q=O(),J=()=>/iPhone/.test(navigator.userAgent)?`iPhone`:/iPad|Macintosh/.test(navigator.userAgent)?`iPad`:b(`Téléphone`);function Y({b:e}){let t=!e.recus&&!e.supprimes&&!e.doubles.length&&!e.reportes.length;return o(n,{children:[(!t||!e.illisibles.length)&&o(S,{type:`succes`,children:[t?b(`Tout est à jour sur cet appareil.`):[e.recus>0&&C(e.recus,b(`élément reçu`),b(`éléments reçus`)),e.supprimes>0&&C(e.supprimes,b(`élément retiré`),b(`éléments retirés`))].filter(Boolean).join(`, `)||b(`Échange terminé`),!t&&`.`]}),e.doubles.length>0&&o(S,{type:`alerte`,children:[m(``,` `,`Modifié sur deux appareils à la fois :`),e.doubles.map(e=>b(`« {0} »`,e)).join(`, `),b(`. Les deux versions sont gardées dans Mes créations ; la plus ancienne porte la mention « (autre version) ».`)]}),e.reportes.length>0&&o(S,{type:`info`,children:[e.reportes.map(e=>b(`« {0} »`,e)).join(`, `),m(` `,``,`: une autre version est arrivée. Elle sera prise quand vous aurez fermé cette création.`)]}),e.illisibles.map(e=>y(S,{type:`alerte`,children:e},e))]})}function we(){let[e,t]=(0,q.useState)(!1),[n,r]=(0,q.useState)(J),[i,a]=(0,q.useState)(``),[s,c]=(0,q.useState)(``);return o(`div`,{className:`synchro`,children:[y(`p`,{children:b(`Retrouvez vos créations, vos résultats, vos lieux favoris et vos réglages sur tous vos appareils. Aucun compte à créer\xA0: vos appareils s’échangent un fichier chiffré, que seul votre code peut ouvrir.`)}),o(`label`,{className:`synchro-champ`,children:[b(`Nom de cet appareil`),y(`input`,{className:`entree`,value:n,maxLength:40,onChange:e=>r(e.target.value)})]}),e&&o(`label`,{className:`synchro-champ`,children:[b(`Code affiché sur l’autre appareil`),y(`input`,{className:`entree synchro-code`,value:i,autoCapitalize:`characters`,autoComplete:`off`,spellCheck:!1,placeholder:`XXXX-XXXX-XXXX-XXXX-XXXX`,onChange:e=>(a(e.target.value),c(``))})]}),s&&y(S,{type:`danger`,children:s}),o(`div`,{className:`synchro-boutons`,children:[y(`button`,{className:`bouton principal`,onClick:()=>H(n,e?i||`?`:``).catch(e=>c(e.message)),children:b(e?`Rejoindre`:`Commencer sur cet appareil`)}),y(`button`,{className:`bouton`,onClick:()=>(t(!e),c(``)),children:b(e?`Annuler`:`J’ai déjà un code`)})]})]})}function Te(){let e=R(),[t,i]=(0,q.useState)(!1),[a,s]=(0,q.useState)(!1);if((0,q.useEffect)(()=>{e.pret||F()},[e.pret]),!e.pret)return y(`span`,{className:`chargement`});if(!e.active)return y(we,{});let{active:c,dossier:l}=e,u=async()=>{let e=await r(``);e.length&&await B(await Promise.all(e.map(async e=>({nom:e.name,octets:new Uint8Array(await e.arrayBuffer())}))))};return o(`div`,{className:`synchro`,children:[o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[c.nom,m(` `,``,`(cet appareil)`),y(`small`,{children:c.derniere?b(`Dernier échange {0}`,M(c.derniere)):b(`Aucun échange pour le moment`)})]}),e.enCours&&y(`span`,{className:`chargement`})]}),c.autres.map(e=>y(`div`,{className:`ligne-reglage`,children:o(`div`,{className:`texte`,children:[e.nom,o(`small`,{children:[m(``,` `,`Dernier contenu reçu :`),M(e.le)]})]})},e.nom+e.le)),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Code de synchronisation`),y(`small`,{children:b(`À recopier une seule fois sur chaque autre appareil. Ne le donnez à personne : il ouvre toutes vos créations.`)}),t&&y(`strong`,{className:`synchro-code`,children:U(c.code)})]}),y(`button`,{className:`bouton`,"aria-expanded":t,onClick:()=>i(!t),children:b(t?`Cacher`:`Afficher`)})]}),v?.synchro&&o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[l?.choisi?b(`Dossier partagé : {0}`,l.nom):b(`Échange automatique`),y(`small`,{children:l?.choisi?l.present?b(`L’échange se fait tout seul, à l’ouverture puis après chaque changement.`):b(`Ce dossier est introuvable pour le moment.`):b(`Choisissez un dossier que vos appareils partagent déjà : iCloud Drive, Google Drive, OneDrive, Dropbox ou une clé USB.`)})]}),l?.choisi&&y(`button`,{className:`bouton principal`,disabled:e.enCours,onClick:()=>void I(),children:b(`Synchroniser maintenant`)}),y(`button`,{className:`bouton ${l?.choisi?``:`principal`}`,disabled:e.enCours,onClick:()=>void V(),children:l?.choisi?b(`Changer…`):b(`Choisir le dossier…`)})]}),!l?.choisi&&o(`div`,{className:`ligne-reglage synchro-manuel`,children:[o(`div`,{className:`texte`,children:[v?.synchro?b(`Sans dossier partagé`):b(`Échanger avec un autre appareil`),y(`small`,{children:v?.synchro?b(`Enregistrez le fichier de cet appareil, puis ouvrez-le sur l’autre.`):b(`1. Recevez le fichier de l’ordinateur, dans le dossier partagé. 2. Envoyez celui de cet appareil dans le même dossier, en remplaçant l’ancien.`)})]}),o(`button`,{className:`bouton`,disabled:e.enCours,onClick:()=>void u(),children:[y(_,{nom:`telecharger`,taille:16}),m(` `,``,`Recevoir`)]}),o(`button`,{className:`bouton`,disabled:e.enCours,onClick:()=>void L().then(e=>e&&E(b(e===`telecharge`?`Fichier enregistré dans Téléchargements : déposez-le dans votre dossier partagé.`:`Fichier de synchronisation prêt.`),`succes`,6e3)),children:[y(_,{nom:`partager`,taille:16}),m(` `,``,`Envoyer`)]})]}),e.erreur&&y(S,{type:`danger`,children:e.erreur}),e.bilan&&!e.enCours&&y(Y,{b:e.bilan}),y(`button`,{className:`bouton discret`,onClick:()=>s(!0),children:b(`Arrêter sur cet appareil…`)}),a&&y(x,{titre:b(`Arrêter la synchronisation ?`),onFermer:()=>s(!1),pied:o(n,{children:[y(`button`,{className:`bouton`,onClick:()=>s(!1),children:b(`Annuler`)}),y(`button`,{className:`bouton danger`,onClick:()=>void z().then(()=>s(!1)),children:b(`Arrêter`)})]}),children:y(`p`,{children:b(`Vos créations restent sur cet appareil et sur les autres. Notez votre code avant, si vous voulez reprendre plus tard.`)})})]})}var Ee={get manuelle(){return b(`À la demande`)},get"avant-mise-a-jour"(){return b(`Avant une mise à jour`)},get"avant-retour-arriere"(){return b(`Avant un retour à une version précédente`)},get"avant-restauration"(){return b(`Avant une restauration`)}},X=e=>e>=1048576?b(`{0} Mo`,(e/1048576).toFixed(1).replace(`.`,t())):b(`{0} Ko`,Math.max(1,Math.round(e/1024)));function Z(e){let t=e.magasins;return b(`{0} · {1} d’historique · {2} dans la corbeille · {3} · {4} · {5}`,C(t.projets??0,b(`projet`),b(`projets`)),C(t.versions??0,b(`version`),b(`versions`)),t.corbeille??0,C(t.resultats??0,b(`résultat`),b(`résultats`)),C(t.modeles??0,b(`modèle perso`),b(`modèles perso`)),C(e.reglages,b(`réglage`),b(`réglages`)))}function Q(){let[e,t]=(0,q.useState)([]),[n,r]=(0,q.useState)(null),[i,a]=(0,q.useState)(null),[s,c]=(0,q.useState)(null),l=()=>void v?.listerSauvegardesCompletes?.().then(t).catch(()=>t([]));if((0,q.useEffect)(l,[]),!v?.sauvegardeComplete)return null;let u=async()=>{r(b(`Sauvegarde et vérification en cours…`)),a(null);let e=await g(`manuelle`);r(null),e.ok?a({type:`succes`,texte:e.doublon?b(`Rien n’a changé depuis la dernière sauvegarde vérifiée : elle reste valable (aucun doublon créé).`):b(`Sauvegarde complète écrite et vérifiée par relecture ({0}).`,X(e.taille??0))}):a({type:`danger`,texte:b(`Sauvegarde impossible : {0}`,e.raison)}),l()},f=async(e,t)=>{let n=await N(t);if(!n.ok)return a({type:`danger`,texte:n.raison});c({titre:e,contenu:n.contenu})},p=async e=>{let t=await v.lireSauvegardeComplete(e.nom);if(!t.ok)return a({type:`danger`,texte:t.raison??b(`Lecture impossible.`)});await f(b(`la sauvegarde du {0}`,D(e.date)),t.contenu)};return o(`div`,{className:`ligne-reglage`,style:{flexDirection:`column`,alignItems:`stretch`,gap:10},children:[o(`div`,{style:{display:`flex`,gap:10,alignItems:`center`,flexWrap:`wrap`},children:[o(`div`,{className:`texte`,style:{flex:1,minWidth:260},children:[b(`Sauvegarde complète vérifiée`),y(`small`,{children:b(`Toutes vos créations et tous vos réglages, relus sur le disque. Faite d’elle-même avant chaque mise à jour. Les 5 dernières sont gardées.`)})]}),o(`button`,{className:`bouton principal`,disabled:!!n,onClick:u,children:[y(_,{nom:`sauvegarder`,taille:16}),m(` `,``,`Sauvegarder maintenant`)]}),y(`button`,{className:`bouton`,disabled:!!n,onClick:async()=>{let e=await P(`.gpsstudio-sauvegarde`);e&&await f(b(`le fichier « {0} »`,e.name),await e.text())},children:b(`Restaurer un fichier…`)}),y(`button`,{className:`bouton`,onClick:()=>void v.ouvrirDossierSauvegardesCompletes?.(),children:b(`Voir mes sauvegardes`)})]}),n&&o(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[y(`span`,{className:`chargement`}),` `,n]}),i&&y(S,{type:i.type===`succes`?`succes`:i.type===`danger`?`danger`:`info`,children:i.texte}),s&&o(S,{type:`alerte`,children:[o(`strong`,{children:[m(``,` `,`Remplacer toutes vos données actuelles par`),s.titre,` ?`]}),y(`br`,{}),m(``,` `,`Elle contient :`),Z(s.contenu.comptes),m(` `,` `,`(créée le`),D(s.contenu.creeLe),m(` `,` `,`par GPS STUDIO`),s.contenu.application.version,`).`,y(`br`,{}),b(`Une sauvegarde de sécurité de vos données actuelles sera faite d’abord : vous pourrez revenir en arrière.`),o(`div`,{style:{display:`flex`,gap:8,marginTop:8},children:[y(`button`,{className:`bouton danger`,onClick:async()=>{if(!s)return;r(b(`Sauvegarde de sécurité, puis restauration…`));let e=await d(s.contenu);r(null),c(null),e.ok?(E(b(`Restauration terminée : le logiciel redémarre l’affichage avec les données restaurées.`),`succes`,6e3),setTimeout(()=>window.location.reload(),1200)):(a({type:`danger`,texte:e.raison??b(`Restauration impossible.`)}),l())},disabled:!!n,children:b(`Oui, restaurer`)}),y(`button`,{className:`bouton`,onClick:()=>c(null),disabled:!!n,children:b(`Annuler`)})]})]}),e.length>0&&y(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:e.map(e=>o(`div`,{style:{display:`flex`,gap:10,alignItems:`center`,fontSize:13,padding:`6px 10px`,borderRadius:10,background:`var(--fond-3)`},children:[o(`div`,{style:{flex:1},children:[y(`strong`,{children:D(e.date)}),` · `,Ee[e.motif]??e.motif,` · `,X(e.taille),e.version?m(` `,``,`· version {0}`,e.version):``,y(`div`,{style:{color:`var(--texte-2)`,fontSize:12},children:Z(e.comptes)})]}),y(`button`,{className:`bouton`,style:{padding:`4px 10px`},disabled:!!n,onClick:()=>void p(e),children:b(`Restaurer…`)})]},e.nom))})]})}function De(e){let t=[],n=!1;for(let r of e.replace(/^\uFEFF/,``).split(/\r?\n/)){let e=r.trim();e?/^\d+\. [A-ZÀ-Ý]/.test(e)&&!r.startsWith(` `)?(t.push({genre:`titre`,texte:e}),n=!1):!n&&/^[A-ZÀ-Ý' ]{4,}(\(.*\))?$/.test(e)?(t.push({genre:`sousTitre`,texte:e}),n=!1):/^\s*- /.test(r)?(t.push({genre:`point`,texte:e.slice(2)}),n=!0):n&&(r.startsWith(`    `)||t[t.length-1].genre===`texte`)?t[t.length-1].texte+=` ${e}`:(t.push({genre:`texte`,texte:e}),n=!0):n=!1}return t}var Oe=`﻿GPS STUDIO — LICENCE D'UTILISATION GRATUITE
Version 5 — 27 décembre 2026
© 2026 D-L FLY 360. Tous droits réservés, sauf ce qui est permis ci-dessous.

En installant ou en utilisant GPS STUDIO, vous acceptez cette licence. Elle s'applique au
logiciel pour Mac et Windows, à l'application de téléphone et à toutes leurs mises à jour.


1. GRATUIT
GPS STUDIO est offert gratuitement. Vous pouvez l'installer et l'utiliser sur autant
d'appareils que vous voulez, pour un usage personnel ou professionnel.


2. PARTAGE
Vous pouvez donner des copies du logiciel à d'autres personnes, à condition de :
  - le donner tel quel, sans le modifier ;
  - le donner gratuitement ;
  - conserver cette licence avec le logiciel.


3. CE QUI EST INTERDIT
  - Vendre, louer ou faire payer GPS STUDIO, même en partie ou inclus dans un autre produit
    ou service.
  - Modifier le logiciel, le décompiler, le désassembler, en extraire le code ou chercher à
    en retrouver le code source.
  - Réutiliser son code ou ses textes dans un autre logiciel ou service.
  - Retirer ou modifier cette licence, les mentions de droits d'auteur ou les noms.


4. NOMS ET LOGOS
« GPS STUDIO » et « D-L FLY 360 » sont des noms qui appartiennent à D-L FLY 360. Le logo des
Courailleurs de Saint-Jean-sur-Richelieu est utilisé avec l'accord du club et lui appartient.
Cette licence ne donne aucun droit d'utiliser ces noms ou ces logos ailleurs.


5. VOS CRÉATIONS VOUS APPARTIENNENT
Les dessins, parcours, images, vidéos et résultats que vous créez avec GPS STUDIO vous
appartiennent. Les parcours et les fonds de carte viennent des données OpenStreetMap : si vous
publiez des cartes ou des parcours, mentionnez « © contributeurs OpenStreetMap ». Les images et
vidéos sur fond de carte portent déjà cette mention : laissez-la visible.


6. SÉCURITÉ ET SANTÉ — VOUS RESTEZ RESPONSABLE

PARTOUT
  - Les parcours sont calculés automatiquement à partir de données publiques qui peuvent être
    incomplètes ou dépassées (travaux, terrains privés, sentiers fermés, circulation).
    Vérifiez toujours le parcours avant de partir.
  - Respectez le Code de la sécurité routière, les propriétés privées et les consignes
    locales.
  - Un appareil GPS peut se tromper de plusieurs mètres ou perdre le signal (tunnel, forêt,
    grands immeubles) : fiez-vous aussi aux panneaux, au terrain et à votre jugement.
  - Les distances, durées, heures d'arrivée, dénivelés, calories et autres chiffres sont des
    estimations, pas des conseils médicaux. Consultez un professionnel de la santé avant de
    commencer un programme d'exercice ou un effort inhabituel.

EN ROUTE (Navigation : auto, moto, vélo, à pied)
  - Le guidage est une aide. Le conducteur, le cycliste ou le piéton décide toujours. Les
    panneaux, les feux, les policiers et les signaleurs passent avant le logiciel, même quand
    il dit le contraire.
  - Réglez le trajet avant de partir. Au volant ou au guidon, ne tenez pas l'appareil et ne
    touchez pas l'écran : fixez-le sur un support, écoutez la voix, et arrêtez-vous dans un
    endroit sûr pour changer quelque chose. Respectez la loi sur l'usage du téléphone. À pied,
    ne regardez pas l'écran en traversant une rue.
  - Une rue, un sens unique, une interdiction de tourner, un péage ou une limite de vitesse
    peut manquer ou être inexact.
  - Le calcul ne tient compte ni de la hauteur, ni du poids, ni de la longueur du véhicule. Ne
    vous y fiez pas pour un camion, un autobus, un véhicule récréatif ou une remorque.
  - Les fermetures et les travaux annoncés viennent des services officiels du Québec et de la
    Colombie-Britannique seulement. Ils peuvent arriver en retard ou manquer. Une route sans
    annonce n'est pas forcément ouverte. Les bouchons ne sont pas indiqués.
  - Le guidage peut s'arrêter : pile vide, écran verrouillé, position perdue, données
    absentes. Ne comptez pas sur lui seul, et ne l'utilisez pas pour un transport d'urgence.

EN PLEIN AIR (sentiers, montagne, vélo de montagne, hiver, motoneige, quad)
  - Les sentiers, le relief, les pentes, les heures de lever et de coucher du soleil et les
    durées sont des estimations tirées de données publiques. Un sentier peut être fermé, une
    falaise ou un obstacle peut ne pas apparaître, et un passage hors sentier peut traverser
    un terrain privé, protégé ou dangereux.
  - Le logiciel ne sait pas si un sentier est ouvert ou permis, ni si une glace est solide.
    L'absence d'alerte ne veut jamais dire « sans danger ».
  - GPS STUDIO n'est pas un appareil de secours et ne doit pas être votre seul moyen de vous
    orienter. Emportez une carte papier, une boussole et un moyen de communication, vérifiez
    la météo et les conditions, et laissez votre plan de sortie à un proche.

SUR L'EAU
  - Certains barrages, seuils, chutes et rapides connus sont signalés, mais il en manque. Le
    logiciel n'indique ni les courants, ni le niveau de l'eau, ni les règles de navigation.
  - La carte marine sert à regarder, pas à naviguer. Utilisez les cartes marines officielles
    à jour et portez un gilet de sauvetage.

MÉTÉO
  - Les prévisions et la météo en 3D peuvent se tromper. Avant de partir, consultez les
    prévisions et les alertes officielles.

Vous restez seul responsable de votre sécurité, de votre trajet et de votre façon de suivre
le parcours.


7. AUCUNE GARANTIE — LIMITE DE RESPONSABILITÉ
GPS STUDIO est fourni « tel quel », sans aucune garantie : il peut contenir des erreurs, et
l'exactitude des cartes, des adresses, des distances, des parcours et des consignes, ainsi que
la disponibilité des services en ligne, ne sont pas garanties. Dans toute la mesure permise
par la loi, D-L FLY 360 n'est pas responsable des accidents, blessures, amendes, retards,
pertes de données ou autres dommages qui pourraient résulter de l'utilisation du logiciel, du
guidage ou des parcours. Rien dans cette licence ne limite les droits que la loi vous accorde
et qui ne peuvent pas être écartés.
Conseil : faites des sauvegardes (Paramètres → « Sauvegarde complète vérifiée »).


8. VIE PRIVÉE
Aucun compte n'est demandé. Rien n'est envoyé à D-L FLY 360 : pas de publicité, pas de mesure
d'audience, aucun suivi. Vos projets, résultats et réglages, ainsi que les fichiers de votre
montre (y compris le rythme cardiaque), restent sur vos appareils.

VOTRE POSITION n'est utilisée que si vous la demandez ou si vous démarrez un guidage. Elle
vient de votre appareil (macOS, Windows, iPhone, Android). Le calcul du trajet et le guidage
se font sur l'appareil : aucun service ne reçoit votre position exacte. Le chemin parcouru
pendant un guidage est gardé seulement si vous le demandez à l'arrivée.

MES APPAREILS (facultatif) : vos créations passent d'un appareil à l'autre dans un fichier
chiffré avec votre code. Vous choisissez le dossier partagé (iCloud Drive, Google Drive,
OneDrive, Dropbox…) ; les règles de ce service s'appliquent. Gardez votre code secret.

Pour fonctionner, le logiciel se connecte à des services gratuits. Chacun reçoit seulement ce
dont il a besoin, comme lorsque vous visitez un site Web (il voit aussi l'adresse Internet de
votre connexion) :
  - fond de carte (OpenFreeMap), relief (Mapzen Terrain Tiles, hébergé par Amazon Web
    Services), photos aériennes (gouvernement du Québec ; USGS aux États-Unis) et carte marine
    (Service hydrographique du Canada) : les morceaux de carte affichés ou nécessaires au
    trajet ;
  - routes, adresses, rues, sentiers, cartes Garmin, voix du guidage et mises à jour (GitHub) :
    les fichiers ou les morceaux de fichiers demandés, qui correspondent à une région. Une
    province gardée sur l'appareil n'est plus demandée, sauf pour la mettre à jour ;
  - rues et sentiers ailleurs (serveurs publics Overpass d'OpenStreetMap, à l'étranger) : la
    zone du parcours ;
  - recherche d'adresse : la page Navigation cherche d'abord dans les données de GPS STUDIO.
    Si elle n'y trouve rien, et dans les autres pages, le texte que vous tapez est envoyé à
    Photon (Komoot), avec un endroit arrondi à une dizaine de kilomètres, ou à Nominatim
    (OpenStreetMap) ;
  - météo (Environnement et Changement climatique Canada ; Open-Meteo) : une ville, la région
    affichée, ou des endroits arrondis à une dizaine de kilomètres ;
  - fermetures, travaux et caméras de circulation (Québec 511, DriveBC) : la liste complète est
    demandée, sans votre position ni votre trajet.
Les liens que vous ouvrez vous-même (Google Maps, Mapillary, caméras de circulation, sites des
fabricants, courriel) suivent les règles de ces services.
La copie d'un trajet vers un GPS branché par câble se fait sur votre ordinateur, sans
Internet.


9. MISES À JOUR
Sur Mac et Windows, GPS STUDIO vérifie et télécharge ses mises à jour, signées par
D-L FLY 360 ; il refuse tout fichier modifié ou qui ne vient pas de son auteur. Il fait une
sauvegarde complète vérifiée de vos données avant chaque installation, et rien ne s'installe
sans votre clic. Le téléchargement automatique peut être désactivé (Paramètres → Mises à
jour). Sur téléphone, la nouvelle version vient de la page Web de l'application.
Une mise à jour peut être accompagnée d'une nouvelle version de cette licence. Vous pouvez la
lire en tout temps dans Paramètres → « Licence d'utilisation ».


10. COMPOSANTS LIBRES ET DONNÉES
Le logiciel utilise des composants libres soumis à leurs propres licences : MapLibre GL JS,
pbf, vector-tile et maplibre-contour (BSD) ; React, Electron et electron-updater (MIT) ;
Chromium (licences libres incluses avec le logiciel).
Les voix du guidage ont été créées par ordinateur avec Supertonic 3 (Supertone) et Pocket TTS
(Kyutai), selon leurs propres licences.
Données : routes, adresses, commerces, rues et sentiers © contributeurs OpenStreetMap, licence
ODbL ; fond de carte OpenFreeMap (OpenMapTiles) ; relief Mapzen Terrain Tiles. Les données des
gouvernements du Canada, du Québec et de la Colombie-Britannique, de l'USGS et d'Open-Meteo
sont utilisées selon leurs propres conditions. La liste complète est dans Paramètres →
« Sources et licences ». Ces organismes n'ont pas approuvé GPS STUDIO et n'en sont pas
responsables.


11. FIN DE LA LICENCE
Vous pouvez cesser d'utiliser GPS STUDIO à tout moment en le désinstallant ; vos projets et vos
sauvegardes (Documents › GPS STUDIO) ne sont pas effacés. Sur un téléphone, retirer
l'application peut effacer vos créations : envoyez-les d'abord vers un autre appareil. Si vous
ne respectez pas cette licence, vous perdez le droit d'utiliser le logiciel.


12. LOI APPLICABLE
Cette licence est régie par les lois du Québec et les lois du Canada qui s'y appliquent. Si une
partie de cette licence est jugée invalide, le reste continue de s'appliquer.
`,ke=`﻿GPS STUDIO — FREE USE LICENCE
Version 5 — December 27, 2026
© 2026 D-L FLY 360. All rights reserved, except for what is allowed below.

This is a translation of the French licence, supplied to help you understand it. If the two
differ, the French text applies.

By installing or using GPS STUDIO, you accept this licence. It applies to the app for Mac and
Windows, to the phone app and to all their updates.


1. FREE
GPS STUDIO is offered free of charge. You may install it and use it on as many devices as you
like, for personal or professional use.


2. SHARING
You may give copies of the app to other people, provided that you:
  - give it as is, without modifying it;
  - give it free of charge;
  - keep this licence with the app.


3. WHAT IS NOT ALLOWED
  - Selling, renting or charging for GPS STUDIO, even in part or included in another product
    or service.
  - Modifying the app, decompiling it, disassembling it, extracting its code or trying to
    recover its source code.
  - Reusing its code or its texts in another app or service.
  - Removing or changing this licence, the copyright notices or the names.


4. NAMES AND LOGOS
“GPS STUDIO” and “D-L FLY 360” are names that belong to D-L FLY 360. The logo of Les
Courailleurs de Saint-Jean-sur-Richelieu is used with the club's permission and belongs to it.
This licence gives no right to use these names or logos elsewhere.


5. YOUR CREATIONS BELONG TO YOU
The drawings, routes, images, videos and results you create with GPS STUDIO belong to you.
Routes and base maps come from OpenStreetMap data: if you publish maps or routes, mention
“© OpenStreetMap contributors”. Images and videos with a map background already carry this
notice: leave it visible.


6. SAFETY AND HEALTH — YOU REMAIN RESPONSIBLE

EVERYWHERE
  - Routes are calculated automatically from public data that may be incomplete or out of date
    (roadwork, private land, closed trails, traffic). Always check the route before you leave.
  - Respect the Highway Safety Code, private property and local rules.
  - A GPS device can be off by several metres or lose its signal (tunnel, forest, tall
    buildings): also rely on the signs, the terrain and your own judgment.
  - Distances, durations, arrival times, elevation gains, calories and other figures are
    estimates, not medical advice. See a health professional before starting an exercise
    program or making an unusual effort.

ON THE ROAD (Navigation: car, motorcycle, bike, on foot)
  - Guidance is an aid. The driver, cyclist or pedestrian always decides. Signs, traffic
    lights, police officers and flaggers come before the app, even when it says otherwise.
  - Set your route before you leave. At the wheel or on the handlebars, do not hold the device
    or touch the screen: attach it to a mount, listen to the voice, and stop somewhere safe to
    change anything. Obey the law on phone use. On foot, do not look at the screen while
    crossing a street.
  - A street, a one-way street, a turn restriction, a toll or a speed limit may be missing or
    inaccurate.
  - The calculation does not take the height, weight or length of the vehicle into account. Do
    not rely on it for a truck, a bus, a recreational vehicle or a trailer.
  - The closures and roadwork shown come only from the official services of Quebec and British
    Columbia. They may arrive late or be missing. A road with no notice is not necessarily
    open. Traffic jams are not shown.
  - Guidance can stop: dead battery, locked screen, lost position, missing data. Do not depend
    on it alone, and do not use it for emergency transport.

OUTDOORS (trails, mountain, mountain biking, winter, snowmobile, ATV)
  - Trails, terrain, slopes, sunrise and sunset times and durations are estimates drawn from
    public data. A trail may be closed, a cliff or an obstacle may not appear, and an off-trail
    stretch may cross private, protected or dangerous land.
  - The app does not know whether a trail is open or allowed, or whether ice is solid. The
    absence of a warning never means “no danger”.
  - GPS STUDIO is not a rescue device and must not be your only way of finding your bearings.
    Bring a paper map, a compass and a means of communication, check the weather and the
    conditions, and leave your trip plan with someone you trust.

ON THE WATER
  - Some known dams, weirs, falls and rapids are shown, but others are missing. The app does
    not show currents, water levels or navigation rules.
  - The marine chart is for viewing, not for navigating. Use up-to-date official marine charts
    and wear a lifejacket.

WEATHER
  - Forecasts and the 3D weather can be wrong. Before you leave, check the official forecasts
    and alerts.

You alone remain responsible for your safety, your route and the way you follow it.


7. NO WARRANTY — LIMIT OF LIABILITY
GPS STUDIO is supplied “as is”, without any warranty: it may contain errors, and the accuracy
of the maps, addresses, distances, routes and directions, as well as the availability of the
online services, are not guaranteed. To the full extent allowed by law, D-L FLY 360 is not
responsible for accidents, injuries, fines, delays, loss of data or other damage that may
result from using the app, the guidance or the routes. Nothing in this licence limits the
rights the law gives you and that cannot be set aside.
Advice: make backups (Settings → “Full verified backup”).


8. PRIVACY
No account is required. Nothing is sent to D-L FLY 360: no advertising, no audience
measurement, no tracking. Your projects, results and settings, as well as the files from your
watch (including heart rate), stay on your devices.

YOUR POSITION is used only if you ask for it or if you start guidance. It comes from your
device (macOS, Windows, iPhone, Android). The route calculation and the guidance happen on the
device: no service receives your exact position. The path you travelled during guidance is kept
only if you ask for it on arrival.

MY DEVICES (optional): your creations move from one device to another in a file encrypted with
your code. You choose the shared folder (iCloud Drive, Google Drive, OneDrive, Dropbox…); the
rules of that service apply. Keep your code secret.

To work, the app connects to free services. Each one receives only what it needs, as when you
visit a website (it also sees the Internet address of your connection):
  - base map (OpenFreeMap), terrain (Mapzen Terrain Tiles, hosted by Amazon Web Services),
    aerial photos (Government of Quebec; USGS in the United States) and marine chart (Canadian
    Hydrographic Service): the pieces of map shown or needed for the route;
  - roads, addresses, streets, trails, Garmin maps, navigation voices and updates (GitHub): the
    files or pieces of files requested, which correspond to a region. A province saved on the
    device is no longer requested, except to update it;
  - streets and trails elsewhere (public Overpass servers of OpenStreetMap, abroad): the area
    of the route;
  - address search: the Navigation page first searches the GPS STUDIO data. If it finds
    nothing there, and on the other pages, the text you type is sent to Photon (Komoot), with a
    place rounded to about ten kilometres, or to Nominatim (OpenStreetMap);
  - weather (Environment and Climate Change Canada; Open-Meteo): a city, the region shown, or
    places rounded to about ten kilometres;
  - closures, roadwork and traffic cameras (Québec 511, DriveBC): the complete list is
    requested, without your position or your route.
The links you open yourself (Google Maps, Mapillary, traffic cameras, manufacturers' websites,
email) follow the rules of those services.
Copying a route to a GPS connected by cable happens on your computer, without Internet.


9. UPDATES
On Mac and Windows, GPS STUDIO checks for and downloads its updates, signed by D-L FLY 360; it
refuses any file that has been modified or does not come from its author. It makes a complete
verified backup of your data before each installation, and nothing is installed without your
click. Automatic downloading can be turned off (Settings → Updates). On a phone, the new
version comes from the app's web page.
An update may come with a new version of this licence. You can read it at any time in Settings
→ “Terms of use”.


10. FREE COMPONENTS AND DATA
The app uses free components subject to their own licences: MapLibre GL JS, pbf, vector-tile
and maplibre-contour (BSD); React, Electron and electron-updater (MIT); Chromium (free licences
included with the app).
The navigation voices were made by computer with Supertonic 3 (Supertone) and Pocket TTS
(Kyutai), under their own licences.
Data: roads, addresses, businesses, streets and trails © OpenStreetMap contributors, ODbL
licence; OpenFreeMap base map (OpenMapTiles); Mapzen Terrain Tiles. The data of the governments
of Canada, Quebec and British Columbia, of the USGS and of Open-Meteo is used under their own
conditions. The complete list is in Settings → “Sources and licences”. These organizations have
not approved GPS STUDIO and are not responsible for it.


11. END OF THE LICENCE
You may stop using GPS STUDIO at any time by uninstalling it; your projects and your backups
(Documents › GPS STUDIO) are not erased. On a phone, removing the app may erase your creations:
send them to another device first. If you do not respect this licence, you lose the right to
use the app.


12. APPLICABLE LAW
This licence is governed by the laws of Quebec and the laws of Canada that apply there. If part
of this licence is found invalid, the rest continues to apply.
`,Ae=l(()=>[[b(`Rues, routes, sentiers et lieux`),b(`© contributeurs OpenStreetMap, licence ODbL ; extraits préparés par Geofabrik`)],[b(`Fond de carte`),b(`OpenFreeMap et OpenMapTiles`)],[b(`Recherche d’adresses`),b(`Photon (komoot) et Nominatim, avec les données d’OpenStreetMap`)],...Object.values(W).map(e=>[b(`Fermetures et travaux : {0}`,e.nom),e.credit]),[K.nom,b(`{0}, adapté`,K.credit)],...Object.values(G).map(e=>[e.nom,b(`{0}, adapté ; les images restent sur le site de {1}`,e.credit,e.site)]),[b(`Limites de vitesse au Québec`),b(`© Gouvernement du Québec, Référentiel québécois du réseau routier, licence CC BY 4.0, adapté ; règlements des villes nommées dans l’aide ; données ouvertes de la Ville de Québec et de la Ville de Saguenay (CC BY 4.0), adaptées`)],[b(`Voix du guidage, créées par ordinateur`),b(`Femme : Supertonic 3, de Supertone (licence OpenRAIL-M) ; Homme : Pocket TTS, de Kyutai (licence CC BY 4.0), d’après une voix offerte à tous par Hugo (CC0)`)],[b(`Motoneige et VTT au Québec`),b(`© Gouvernement du Québec, RQTT (MRNF, FCMQ, FQCQ), licence CC BY 4.0, adaptés`)],[b(`Photos aériennes`),b(`Ministère des Ressources naturelles et des Forêts du Québec (licence CC BY 4.0) ; USGS The National Map (domaine public)`)],[b(`Carte marine`),b(`Service hydrographique du Canada (Licence du gouvernement ouvert – Canada). Pas pour la navigation`)],[b(`Météo, alertes et radar`),b(`Source des données : Environnement et Changement climatique Canada`)],[b(`Prévisions de la météo 3D`),b(`Open-Meteo.com, licence CC BY 4.0`)],[b(`Relief`),`Mapzen Terrain Tiles (AWS Open Data)`],[b(`Logiciels libres`),b(`MapLibre GL JS, pbf, vector-tile et maplibre-contour (BSD) ; React et Electron (MIT)`)]]);function $({titre:e,resume:t,children:n}){return o(`details`,{className:`carte-ui section-pliee`,children:[o(`summary`,{children:[o(`span`,{children:[y(`strong`,{children:e}),y(`small`,{children:t})]}),y(_,{nom:`chevron`,taille:18})]}),y(`div`,{children:n})]})}function je(){let t=de(e=>e.reglages),r=Ce(e=>e.paquets?.provinces),[l,d]=(0,q.useState)([]),[g,x]=(0,q.useState)(null),[C,D]=(0,q.useState)(``),[O,M]=(0,q.useState)(2),[N,P]=(0,q.useState)(`pied`),[F,I]=(0,q.useState)(null),[L,R]=(0,q.useState)(se),[z,B]=(0,q.useState)([]),[V,H]=(0,q.useState)([]),[U,W]=(0,q.useState)([]),[G,K]=(0,q.useState)(new Set),J=()=>{Promise.all([pe(ue),ge().catch(()=>[])]).then(([e,t])=>{d(e.zones),W(ce(e.carres,t)),K(me(t))}).catch(()=>{}),k().then(x).catch(()=>{})};(0,q.useEffect)(()=>{J(),Se().catch(()=>{}),v?.version().then(R).catch(()=>{}),u().then(e=>{B([...new Set(e?.villes.filter(e=>e.genre!==`region`).map(e=>w(e)))]),H(e?.villes.filter(e=>e.genre===`region`).map(e=>w(e))??[])}).catch(()=>{})},[]);let Y=async()=>{try{let e=t.derniereVue?.centre??null,n=b(`Dernière zone affichée sur la carte`);if(C.trim()){let t=await ve(C);if(!t.length)throw Error(b(`Lieu introuvable.`));e=t[0].position,n=t[0].nom}if(!e)throw Error(b(`Indiquez un lieu ou affichez d’abord une zone sur la carte.`));I(b(`Téléchargement des rues et sentiers…`));let r=await i(le(e,O*1e3),N,{forcer:!0,serveur:t.serveurOverpass,message:I});E(b(`Zone « {0} » enregistrée pour l’utilisation hors ligne ({1} voies).`,n,r.brut.voies.length),`succes`),J()}catch(e){E(e.message,`danger`,9e3)}finally{I(null)}};return o(`div`,{className:`page`,style:{maxWidth:860},children:[y(`div`,{className:`page-entete`,children:o(`div`,{children:[y(`h1`,{children:b(`Paramètres`)}),o(`p`,{children:[`GPS STUDIO `,L,` · `,v?b(`logiciel de bureau ({0})`,v.plateforme):b(`application de téléphone`)]})]})}),o(`section`,{className:`carte-ui`,style:{padding:`6px 18px`,marginBottom:16},children:[o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Langue`),y(`small`,{children:b(`Tout l’écran change aussitôt, sans rien fermer. Même choix avec la pastille FR | EN, en haut.`)})]}),y(e,{})]}),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Apparence`),y(`small`,{children:b(`Automatique suit le réglage de votre téléphone.`)})]}),y(A,{options:[{id:`auto`,nom:b(`Automatique`)},{id:`clair`,nom:b(`Clair`)},{id:`sombre`,nom:b(`Sombre`)}],valeur:t.theme,onChange:e=>a({theme:e})})]}),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Mode avancé`),y(`small`,{children:b(`Tous les réglages d’un dessin, et des poignées pour le placer. Même bouton dans le Studio : « Plus de réglages ».`)})]}),y(T,{valeur:t.modeAvance,onChange:e=>a({modeAvance:e}),libelle:b(`Mode avancé`)})]}),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Unités`),y(`small`,{children:b(`Kilomètres et km/h, ou milles et mph comme aux États-Unis.`)})]}),y(A,{options:p,valeur:t.unites,onChange:e=>a({unites:e})})]}),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Écriture des prénoms et nombres`),y(`small`,{children:b(`Carré : lettres et chiffres en blocs, qui suivent mieux les rues en grille.`)})]}),y(A,{options:[{id:`carre`,nom:b(`Carré`)},{id:`arrondi`,nom:b(`Arrondi`)}],valeur:t.styleTexte,onChange:e=>a({styleTexte:e})})]}),o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Apparence de la carte`),y(`small`,{children:b(`Aussi sur la carte : bouton soleil ou lune.`)})]}),y(`select`,{className:`entree`,style:{width:230},"aria-label":b(`Apparence de la carte`),value:t.styleCarte,onChange:e=>{let n=e.target.value;a(n===`photo`&&t.styleCarte!==`photo`?{styleCarte:n,styleCarteAvantPhoto:t.styleCarte}:{styleCarte:n})},children:_e.map(e=>y(`option`,{value:e.id,children:e.nom},e.id))})]})]}),y($,{titre:b(`Navigation`),resume:b(`Voix, carte de jour et de nuit, fermetures et travaux`),children:y(ye,{})}),y($,{titre:b(`Naviguer sans Internet`),resume:be(r),children:y(xe,{ici:t.derniereVue?.centre??s.centre})}),y($,{titre:b(`Vitesses habituelles`),resume:b(`Pour des durées et des heures d’arrivée à votre allure`),children:[...oe,{id:`motoneige`,nom:b(`Motoneige`)},{id:`quad`,nom:b(`VTT (4 roues)`)}].map(e=>o(`div`,{className:`ligne-reglage`,children:[y(`div`,{className:`texte`,children:e.nom}),y(`input`,{className:`entree`,type:`number`,min:1,max:e.id===`motoneige`?70:60,step:.5,style:{width:90},"aria-label":b(`Vitesse habituelle en {0} : {1}`,f(t.unites),e.nom),value:ee(ne(t.vitesses[e.id],t.unites)),onChange:n=>a({vitesses:{...t.vitesses,[e.id]:Math.max(1,te(Number(n.target.value)||1,t.unites))}})}),y(`span`,{style:{color:`var(--texte-2)`},children:f(t.unites)})]},e.id))}),y($,{titre:b(`Rues et sentiers pour dessiner`),resume:b(`Ce qui est gardé sur cet appareil, et une zone à télécharger d’avance`),children:o(`div`,{className:`donnees-gardees`,children:[y(`p`,{style:{color:`var(--texte-2)`},children:b(`Les rues et sentiers viennent d’OpenStreetMap : préparés d’avance par GPS STUDIO dans les grandes villes, demandés à des serveurs publics gratuits ailleurs. Chaque zone utilisée est gardée sur ce téléphone : vos projets s’ouvrent, se modifient et se recalculent sans Internet dans ces zones. Pour respecter les services publics, les zones sont limitées en taille.`)}),z.length>0&&o(S,{type:`info`,children:[m(``,` `,`Rues préparées d’avance pour les grandes villes :`),z.join(` ; `),b(`. Pour un dessin dans ces villes, GPS STUDIO les télécharge tout seul en quelques secondes (liste signée et vérifiée), puis les garde sur ce téléphone.`),V.length>0&&o(n,{children:[m(` `,` `,`Sentiers préparés aussi pour les régions de plein air :`),[...new Set(V)].join(` ; `),`.`]})]}),o(`div`,{className:`grille-pliable`,style:{display:`grid`,gridTemplateColumns:`1fr 140px 150px auto`,gap:8,alignItems:`end`},children:[o(`div`,{className:`champ`,children:[y(`label`,{children:b(`Lieu (vide : dernière zone de la carte)`)}),y(`input`,{className:`entree`,value:C,onChange:e=>D(e.target.value),placeholder:b(`Ex. : Trois-Rivières`)})]}),o(`div`,{className:`champ`,children:[o(`label`,{children:[m(``,` `,`Rayon :`),O,` km`]}),y(`input`,{type:`range`,min:1,max:6,step:.5,value:O,"aria-label":b(`Rayon : {0} km`,O),onChange:e=>M(Number(e.target.value))})]}),o(`div`,{className:`champ`,children:[y(`label`,{children:b(`Pour`)}),y(A,{options:[{id:`pied`,nom:b(`À pied`)},{id:`velo`,nom:b(`Vélo`)}],valeur:N,onChange:P})]}),o(`button`,{className:`bouton principal`,onClick:Y,disabled:!!F,children:[y(_,{nom:`telecharger`,taille:16}),m(` `,``,`Télécharger`)]})]}),F&&o(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[y(`span`,{className:`chargement`}),` `,F]}),U.length>0&&y(`div`,{children:U.map(e=>o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[e.nom,` — `,e.ids.length.toLocaleString(ae()),m(` `,``,`carrés de 4,4 km`),y(`small`,{children:e.explication})]}),!e.protege&&y(`button`,{className:`bouton danger`,onClick:async()=>{for(let t of e.ids)await j(t).catch(()=>{});J()},title:b(`Retirer ces données (elles seront retéléchargées si besoin)`),children:b(`Retirer`)})]},e.cle))}),l.length>0&&y(`div`,{children:l.map(e=>o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[e.nom?`${c(e.nom)} — `:m(``,` `,`Zone`),e.famille===`velo`?b(`vélo`):b(`à pied`),` · `,e.taille,m(` `,``,`voies`),o(`small`,{children:[m(``,` `,`Téléchargée le`),fe(e.date),m(` `,` `,`· centre`),((e.bbox[0]+e.bbox[2])/2).toFixed(3),`, `,((e.bbox[1]+e.bbox[3])/2).toFixed(3),G.has(e.id)&&m(` `,``,`· sentiers d’une carte sans Internet : ils se retirent avec elle, dans Carte du Canada › Cartes sans Internet`)]})]}),!G.has(e.id)&&y(`button`,{className:`bouton danger`,onClick:async()=>{await j(e.id),J()},title:b(`Retirer ces données (elles seront retéléchargées si besoin)`),children:b(`Retirer`)})]},e.id))}),y(S,{type:`info`,children:b(`Fond de carte sans Internet : dans une sortie, « Sans Internet » télécharge la carte, le relief et les sentiers de la zone d’une sortie, et la page « Carte du Canada » propose des régions entières (Estrie, Laurentides, Charlevoix…). Les tracés, projets et calculs fonctionnent sans Internet.`)}),t.modeAvance&&o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Serveur de données routières`),y(`small`,{children:b(`En automatique, le logiciel passe au suivant si un serveur ne répond pas.`)})]}),o(`select`,{className:`entree`,style:{width:260},"aria-label":b(`Serveur de données routières`),value:t.serveurOverpass,onChange:e=>a({serveurOverpass:e.target.value}),children:[y(`option`,{value:`auto`,children:b(`Automatique (recommandé)`)}),ie.map(e=>y(`option`,{value:e.url,children:e.nom},e.url))]})]}),g&&o(`small`,{style:{color:`var(--texte-2)`},children:[m(``,` `,`Espace utilisé par le logiciel :`),h(g.utilise/1e6),m(` `,``,`Mo`),g.quota?m(` `,``,`sur {0} Go disponibles`,h(g.quota/1e9,0)):``,`.`]})]})}),y(`h2`,{id:`mes-appareils`,style:{margin:`24px 0 10px`},children:b(`Mes appareils`)}),y(`section`,{className:`carte-ui`,style:{padding:`12px 18px`,marginBottom:16},children:y(Te,{})}),y(`h2`,{style:{margin:`24px 0 10px`},children:b(`Sauvegardes et mises à jour`)}),o(`section`,{className:`carte-ui`,style:{padding:`6px 18px`,marginBottom:16},children:[o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Sauvegarde automatique`),y(`small`,{children:b(`Chaque changement est enregistré aussitôt, avec ses versions précédentes (Mes créations → Historique).`)})]}),y(`span`,{className:`pastille succes`,children:b(`Toujours active`)})]}),v&&o(`div`,{className:`ligne-reglage`,children:[o(`div`,{className:`texte`,children:[b(`Copie de sécurité dans un fichier`),y(`small`,{children:b(`Une par jour, dans Documents › GPS STUDIO › Sauvegardes.`)})]}),y(T,{valeur:t.sauvegardeFichiers,onChange:e=>a({sauvegardeFichiers:e}),libelle:b(`Copie de sécurité`)})]}),y(Q,{}),y(he,{})]}),y(`h2`,{style:{margin:`24px 0 10px`},children:b(`À propos`)}),o(`section`,{className:`carte-ui doc`,style:{padding:18,marginBottom:10},children:[y(`p`,{children:b(`GPS STUDIO est gratuit, ne demande aucun compte et n’envoie aucune donnée personnelle. Internet sert à la carte, aux photos aériennes, aux rues et sentiers, aux adresses cherchées, au relief, aux fermetures de routes et à la météo, demandée pour une ville ou une position arrondie à une dizaine de kilomètres.`)}),y(`p`,{children:b(`Les modèles de la bibliothèque et la police d’un seul trait ont été créés pour ce logiciel.`)})]}),y($,{titre:b(`Sources et licences`),resume:b(`Les cartes, les données et les logiciels libres qui rendent GPS STUDIO possible`),children:y(`dl`,{className:`sources`,children:Ae.map(([e,t])=>o(`div`,{children:[y(`dt`,{children:e}),y(`dd`,{children:t})]},e))})}),y($,{titre:b(`Licence d’utilisation`),resume:b(`Gratuit, partage permis, sécurité en route et en plein air, vie privée`),children:y(`div`,{className:`licence`,children:De(re()?ke:Oe).map((e,t)=>e.genre===`titre`?y(`h3`,{children:e.texte},t):e.genre===`sousTitre`?y(`h4`,{children:e.texte},t):y(`p`,{className:e.genre,children:e.texte},t))})})]})}export{je as Parametres};