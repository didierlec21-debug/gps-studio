import{$n as e,$r as t,Ai as n,Bt as r,Cr as i,F as a,Fi as o,Fr as s,Hr as c,I as l,Ir as u,K as d,L as f,Mi as p,Ni as m,Pi as h,Qn as g,Rt as _,Tr as ee,Xr as te,_r as v,dt as y,en as ne,fa as b,ga as x,ki as S,lt as C,ma as w,mt as T,nr as E,st as D,ut as O,v as re,vr as k,wr as ie,yr as A}from"./index-DFTHapmx.js";import{t as j}from"./Carte-Ck4gNnrk.js";import{i as M}from"./geocodage-CBMosqTp.js";import{a as N,c as P,i as F,l as I,n as L,o as R,r as z,t as B,u as V}from"./synchro-FeeuS6JK.js";import{d as H,i as ae,n as oe,t as se}from"./navigation-DJTtdSaQ.js";import{ouvrirNavigation as ce,usePilote as U}from"./navigation-L_71Ue9m.js";import{u as W}from"./radars-CaH5npy-.js";import{t as le}from"./version-Bdl8EDSQ.js";var G=x(),K=w(),q=()=>/iPhone/.test(navigator.userAgent)?`iPhone`:/iPad|Macintosh/.test(navigator.userAgent)?`iPad`:`Téléphone`;function J({b:e}){let t=!e.recus&&!e.supprimes&&!e.doubles.length&&!e.reportes.length;return(0,K.jsxs)(K.Fragment,{children:[(!t||!e.illisibles.length)&&(0,K.jsxs)(C,{type:`succes`,children:[t?`Tout est à jour sur cet appareil.`:[e.recus>0&&m(e.recus,`élément reçu`,`éléments reçus`),e.supprimes>0&&m(e.supprimes,`élément retiré`,`éléments retirés`)].filter(Boolean).join(`, `)||`Échange terminé`,!t&&`.`]}),e.doubles.length>0&&(0,K.jsxs)(C,{type:`alerte`,children:[`Modifié sur deux appareils à la fois : `,e.doubles.map(e=>`« ${e} »`).join(`, `),`. Les deux versions sont gardées dans Mes créations ; la plus ancienne porte la mention « (autre version) ».`]}),e.reportes.length>0&&(0,K.jsxs)(C,{type:`info`,children:[e.reportes.map(e=>`« ${e} »`).join(`, `),` : une autre version est arrivée. Elle sera prise quand vous aurez fermé cette création.`]}),e.illisibles.map(e=>(0,K.jsx)(C,{type:`alerte`,children:e},e))]})}function Y(){let[e,t]=(0,G.useState)(!1),[n,r]=(0,G.useState)(q),[i,a]=(0,G.useState)(``),[o,s]=(0,G.useState)(``);return(0,K.jsxs)(`div`,{className:`synchro`,children:[(0,K.jsx)(`p`,{children:`Retrouvez vos créations, vos résultats, vos lieux favoris et vos réglages sur tous vos appareils. Aucun compte à créer\xA0: vos appareils s’échangent un fichier chiffré, que seul votre code peut ouvrir.`}),(0,K.jsxs)(`label`,{className:`synchro-champ`,children:[`Nom de cet appareil`,(0,K.jsx)(`input`,{className:`entree`,value:n,maxLength:40,onChange:e=>r(e.target.value)})]}),e&&(0,K.jsxs)(`label`,{className:`synchro-champ`,children:[`Code affiché sur l’autre appareil`,(0,K.jsx)(`input`,{className:`entree synchro-code`,value:i,autoCapitalize:`characters`,autoComplete:`off`,spellCheck:!1,placeholder:`XXXX-XXXX-XXXX-XXXX-XXXX`,onChange:e=>(a(e.target.value),s(``))})]}),o&&(0,K.jsx)(C,{type:`danger`,children:o}),(0,K.jsxs)(`div`,{className:`synchro-boutons`,children:[(0,K.jsx)(`button`,{className:`bouton principal`,onClick:()=>B(n,e?i||`?`:``).catch(e=>s(e.message)),children:e?`Rejoindre`:`Commencer sur cet appareil`}),(0,K.jsx)(`button`,{className:`bouton`,onClick:()=>(t(!e),s(``)),children:e?`Annuler`:`J’ai déjà un code`})]})]})}function ue(){let e=I(),[t,n]=(0,G.useState)(!1),[i,a]=(0,G.useState)(!1);if((0,G.useEffect)(()=>{e.pret||N()},[e.pret]),!e.pret)return(0,K.jsx)(`span`,{className:`chargement`});if(!e.active)return(0,K.jsx)(Y,{});let{active:o,dossier:s}=e,c=async()=>{let e=await A(``);e.length&&await R(await Promise.all(e.map(async e=>({nom:e.name,octets:new Uint8Array(await e.arrayBuffer())}))))};return(0,K.jsxs)(`div`,{className:`synchro`,children:[(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[o.nom,` (cet appareil)`,(0,K.jsx)(`small`,{children:o.derniere?`Dernier échange ${T(o.derniere)}`:`Aucun échange pour le moment`})]}),e.enCours&&(0,K.jsx)(`span`,{className:`chargement`})]}),o.autres.map(e=>(0,K.jsx)(`div`,{className:`ligne-reglage`,children:(0,K.jsxs)(`div`,{className:`texte`,children:[e.nom,(0,K.jsxs)(`small`,{children:[`Dernier contenu reçu : `,T(e.le)]})]})},e.nom+e.le)),(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Code de synchronisation`,(0,K.jsx)(`small`,{children:`À recopier une seule fois sur chaque autre appareil. Ne le donnez à personne : il ouvre toutes vos créations.`}),t&&(0,K.jsx)(`strong`,{className:`synchro-code`,children:V(o.code)})]}),(0,K.jsx)(`button`,{className:`bouton`,"aria-expanded":t,onClick:()=>n(!t),children:t?`Cacher`:`Afficher`})]}),v?.synchro&&(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[s?.choisi?`Dossier partagé : ${s.nom}`:`Échange automatique`,(0,K.jsx)(`small`,{children:s?.choisi?s.present?`L’échange se fait tout seul, à l’ouverture puis après chaque changement.`:`Ce dossier est introuvable pour le moment.`:`Choisissez un dossier que vos appareils partagent déjà : iCloud Drive, Google Drive, OneDrive, Dropbox ou une clé USB.`})]}),s?.choisi&&(0,K.jsx)(`button`,{className:`bouton principal`,disabled:e.enCours,onClick:()=>void P(),children:`Synchroniser maintenant`}),(0,K.jsx)(`button`,{className:`bouton ${s?.choisi?``:`principal`}`,disabled:e.enCours,onClick:()=>void z(),children:s?.choisi?`Changer…`:`Choisir le dossier…`})]}),!s?.choisi&&(0,K.jsxs)(`div`,{className:`ligne-reglage synchro-manuel`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[v?.synchro?`Sans dossier partagé`:`Échanger avec un autre appareil`,(0,K.jsx)(`small`,{children:v?.synchro?`Enregistrez le fichier de cet appareil, puis ouvrez-le sur l’autre.`:`1. Recevez le fichier de l’ordinateur, dans le dossier partagé. 2. Envoyez celui de cet appareil dans le même dossier, en remplaçant l’ancien.`})]}),(0,K.jsxs)(`button`,{className:`bouton`,disabled:e.enCours,onClick:()=>void c(),children:[(0,K.jsx)(b,{nom:`telecharger`,taille:16}),` Recevoir`]}),(0,K.jsxs)(`button`,{className:`bouton`,disabled:e.enCours,onClick:()=>void F().then(e=>e&&r(e===`téléchargé`?`Fichier enregistré dans Téléchargements : déposez-le dans votre dossier partagé.`:`Fichier de synchronisation prêt.`,`succes`,6e3)),children:[(0,K.jsx)(b,{nom:`partager`,taille:16}),` Envoyer`]})]}),e.erreur&&(0,K.jsx)(C,{type:`danger`,children:e.erreur}),e.bilan&&!e.enCours&&(0,K.jsx)(J,{b:e.bilan}),(0,K.jsx)(`button`,{className:`bouton discret`,onClick:()=>a(!0),children:`Arrêter sur cet appareil…`}),i&&(0,K.jsx)(O,{titre:`Arrêter la synchronisation ?`,onFermer:()=>a(!1),pied:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`button`,{className:`bouton`,onClick:()=>a(!1),children:`Annuler`}),(0,K.jsx)(`button`,{className:`bouton danger`,onClick:()=>void L().then(()=>a(!1)),children:`Arrêter`})]}),children:(0,K.jsx)(`p`,{children:`Vos créations restent sur cet appareil et sur les autres. Notez votre code avant, si vous voulez reprendre plus tard.`})})]})}var X={manuelle:`À la demande`,"avant-mise-a-jour":`Avant une mise à jour`,"avant-retour-arriere":`Avant un retour à une version précédente`,"avant-restauration":`Avant une restauration`},Z=e=>e>=1048576?`${(e/1048576).toFixed(1).replace(`.`,`,`)} Mo`:`${Math.max(1,Math.round(e/1024))} Ko`;function Q(e){let t=e.magasins;return`${m(t.projets??0,`projet`,`projets`)} · ${m(t.versions??0,`version`,`versions`)} d’historique · ${t.corbeille??0} dans la corbeille · ${m(t.resultats??0,`résultat`,`résultats`)} · ${m(t.modeles??0,`modèle perso`,`modèles perso`)} · ${m(e.reglages,`réglage`,`réglages`)}`}function de(){let[e,t]=(0,G.useState)([]),[n,i]=(0,G.useState)(null),[o,s]=(0,G.useState)(null),[c,u]=(0,G.useState)(null),d=()=>void v?.listerSauvegardesCompletes?.().then(t).catch(()=>t([]));if((0,G.useEffect)(d,[]),!v?.sauvegardeComplete)return null;let m=async()=>{i(`Sauvegarde et vérification en cours…`),s(null);let e=await l(`manuelle`);i(null),e.ok?s({type:`succes`,texte:e.doublon?`Rien n’a changé depuis la dernière sauvegarde vérifiée : elle reste valable (aucun doublon créé).`:`Sauvegarde complète écrite et vérifiée par relecture (${Z(e.taille??0)}).`}):s({type:`danger`,texte:`Sauvegarde impossible : ${e.raison}`}),d()},h=async(e,t)=>{let n=await f(t);if(!n.ok)return s({type:`danger`,texte:n.raison});u({titre:e,contenu:n.contenu})},g=async e=>{let t=await v.lireSauvegardeComplete(e.nom);if(!t.ok)return s({type:`danger`,texte:t.raison??`Lecture impossible.`});await h(`la sauvegarde du ${p(e.date)}`,t.contenu)};return(0,K.jsxs)(`div`,{className:`ligne-reglage`,style:{flexDirection:`column`,alignItems:`stretch`,gap:10},children:[(0,K.jsxs)(`div`,{style:{display:`flex`,gap:10,alignItems:`center`,flexWrap:`wrap`},children:[(0,K.jsxs)(`div`,{className:`texte`,style:{flex:1,minWidth:260},children:[`Sauvegarde complète vérifiée`,(0,K.jsx)(`small`,{children:`Toutes vos créations et tous vos réglages, relus sur le disque. Faite d’elle-même avant chaque mise à jour. Les 5 dernières sont gardées.`})]}),(0,K.jsxs)(`button`,{className:`bouton principal`,disabled:!!n,onClick:m,children:[(0,K.jsx)(b,{nom:`sauvegarder`,taille:16}),` Sauvegarder maintenant`]}),(0,K.jsx)(`button`,{className:`bouton`,disabled:!!n,onClick:async()=>{let e=await k(`.gpsstudio-sauvegarde`);e&&await h(`le fichier « ${e.name} »`,await e.text())},children:`Restaurer un fichier…`}),(0,K.jsx)(`button`,{className:`bouton`,onClick:()=>void v.ouvrirDossierSauvegardesCompletes?.(),children:`Voir mes sauvegardes`})]}),n&&(0,K.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,K.jsx)(`span`,{className:`chargement`}),` `,n]}),o&&(0,K.jsx)(C,{type:o.type===`succes`?`succes`:o.type===`danger`?`danger`:`info`,children:o.texte}),c&&(0,K.jsxs)(C,{type:`alerte`,children:[(0,K.jsxs)(`strong`,{children:[`Remplacer toutes vos données actuelles par `,c.titre,` ?`]}),(0,K.jsx)(`br`,{}),`Elle contient : `,Q(c.contenu.comptes),` (créée le `,p(c.contenu.creeLe),` par GPS STUDIO `,c.contenu.application.version,`).`,(0,K.jsx)(`br`,{}),`Une sauvegarde de sécurité de vos données actuelles sera faite d’abord : vous pourrez revenir en arrière.`,(0,K.jsxs)(`div`,{style:{display:`flex`,gap:8,marginTop:8},children:[(0,K.jsx)(`button`,{className:`bouton danger`,onClick:async()=>{if(!c)return;i(`Sauvegarde de sécurité, puis restauration…`);let e=await a(c.contenu);i(null),u(null),e.ok?(r(`Restauration terminée : le logiciel redémarre l’affichage avec les données restaurées.`,`succes`,6e3),setTimeout(()=>window.location.reload(),1200)):(s({type:`danger`,texte:e.raison??`Restauration impossible.`}),d())},disabled:!!n,children:`Oui, restaurer`}),(0,K.jsx)(`button`,{className:`bouton`,onClick:()=>u(null),disabled:!!n,children:`Annuler`})]})]}),e.length>0&&(0,K.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:e.map(e=>(0,K.jsxs)(`div`,{style:{display:`flex`,gap:10,alignItems:`center`,fontSize:13,padding:`6px 10px`,borderRadius:10,background:`var(--fond-3)`},children:[(0,K.jsxs)(`div`,{style:{flex:1},children:[(0,K.jsx)(`strong`,{children:p(e.date)}),` · `,X[e.motif]??e.motif,` · `,Z(e.taille),e.version?` · version ${e.version}`:``,(0,K.jsx)(`div`,{style:{color:`var(--texte-2)`,fontSize:12},children:Q(e.comptes)})]}),(0,K.jsx)(`button`,{className:`bouton`,style:{padding:`4px 10px`},disabled:!!n,onClick:()=>void g(e),children:`Restaurer…`})]},e.nom))})]})}function fe(e){let t=[],n=!1;for(let r of e.replace(/^\uFEFF/,``).split(/\r?\n/)){let e=r.trim();e?/^\d+\. [A-ZÀ-Ý]/.test(e)&&!r.startsWith(` `)?(t.push({genre:`titre`,texte:e}),n=!1):!n&&/^[A-ZÀ-Ý' ]{4,}(\(.*\))?$/.test(e)?(t.push({genre:`sousTitre`,texte:e}),n=!1):/^\s*- /.test(r)?(t.push({genre:`point`,texte:e.slice(2)}),n=!0):n&&(r.startsWith(`    `)||t[t.length-1].genre===`texte`)?t[t.length-1].texte+=` ${e}`:(t.push({genre:`texte`,texte:e}),n=!0):n=!1}return t}var pe=`﻿GPS STUDIO — LICENCE D'UTILISATION GRATUITE
Version 4 — 25 décembre 2026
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
  - routes, adresses, rues, sentiers, cartes Garmin et mises à jour (GitHub) : les fichiers ou
    les morceaux de fichiers demandés, qui correspondent à une région. Une province gardée sur
    l'appareil n'est plus demandée, sauf pour la mettre à jour ;
  - rues et sentiers ailleurs (serveurs publics Overpass d'OpenStreetMap, à l'étranger) : la
    zone du parcours ;
  - recherche d'adresse : la page Navigation cherche d'abord dans les données de GPS STUDIO.
    Si elle n'y trouve rien, et dans les autres pages, le texte que vous tapez est envoyé à
    Photon (Komoot), avec un endroit arrondi à une dizaine de kilomètres, ou à Nominatim
    (OpenStreetMap) ;
  - météo (Environnement et Changement climatique Canada ; Open-Meteo) : une ville, la région
    affichée, ou des endroits arrondis à une dizaine de kilomètres ;
  - fermetures et travaux (Québec 511, DriveBC) : la liste complète est demandée, sans votre
    position ni votre trajet.
Les liens que vous ouvrez vous-même (Google Maps, Mapillary, sites des fabricants, courriel)
suivent les règles de ces services.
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
`,me=[[`Rues, routes, sentiers et lieux`,`© contributeurs OpenStreetMap, licence ODbL ; extraits préparés par Geofabrik`],[`Fond de carte`,`OpenFreeMap et OpenMapTiles`],[`Recherche d’adresses`,`Photon (komoot) et Nominatim, avec les données d’OpenStreetMap`],...Object.values(H).map(e=>[`Fermetures et travaux : ${e.nom}`,e.credit]),[W.nom,`${W.credit}, adapté`],[`Limites de vitesse au Québec`,`© Gouvernement du Québec, Référentiel québécois du réseau routier, licence CC BY 4.0, adapté ; règlement 0383 de la Ville de Saint-Jean-sur-Richelieu`],[`Motoneige et quad au Québec`,`© Gouvernement du Québec, RQTT (MRNF, FCMQ, FQCQ), licence CC BY 4.0, adaptés`],[`Photos aériennes`,`Ministère des Ressources naturelles et des Forêts du Québec (licence CC BY 4.0) ; USGS The National Map (domaine public)`],[`Carte marine`,`Service hydrographique du Canada (Licence du gouvernement ouvert – Canada). Pas pour la navigation`],[`Météo, alertes et radar`,`Source des données : Environnement et Changement climatique Canada`],[`Prévisions de la météo 3D`,`Open-Meteo.com, licence CC BY 4.0`],[`Relief`,`Mapzen Terrain Tiles (AWS Open Data)`],[`Logiciels libres`,`MapLibre GL JS, pbf, vector-tile et maplibre-contour (BSD) ; React et Electron (MIT)`]];function $({titre:e,resume:t,children:n}){return(0,K.jsxs)(`details`,{className:`carte-ui section-pliee`,children:[(0,K.jsxs)(`summary`,{children:[(0,K.jsxs)(`span`,{children:[(0,K.jsx)(`strong`,{children:e}),(0,K.jsx)(`small`,{children:t})]}),(0,K.jsx)(b,{nom:`chevron`,taille:18})]}),(0,K.jsx)(`div`,{children:n})]})}function he(){let a=ne(e=>e.reglages),l=U(e=>e.paquets?.provinces),[f,p]=(0,G.useState)([]),[m,x]=(0,G.useState)(null),[w,T]=(0,G.useState)(``),[O,k]=(0,G.useState)(2),[A,N]=(0,G.useState)(`pied`),[P,F]=(0,G.useState)(null),[I,L]=(0,G.useState)(le),[R,z]=(0,G.useState)([]),[B,V]=(0,G.useState)([]),[H,W]=(0,G.useState)([]),[q,J]=(0,G.useState)(new Set),Y=()=>{Promise.all([te(s),e().catch(()=>[])]).then(([e,t])=>{p(e.zones),W(g(e.carres,t)),J(E(t))}).catch(()=>{}),c().then(x).catch(()=>{})};(0,G.useEffect)(()=>{Y(),ce().catch(()=>{}),v?.version().then(L).catch(()=>{}),ee().then(e=>{z([...new Set(e?.villes.filter(e=>e.genre!==`region`).map(e=>u(e)))]),V(e?.villes.filter(e=>e.genre===`region`).map(e=>u(e))??[])}).catch(()=>{})},[]);let X=async()=>{try{let e=a.derniereVue?.centre??null,t=`Dernière zone affichée sur la carte`;if(w.trim()){let n=await M(w);if(!n.length)throw Error(`Lieu introuvable.`);e=n[0].position,t=n[0].nom}if(!e)throw Error(`Indiquez un lieu ou affichez d’abord une zone sur la carte.`);F(`Téléchargement des rues et sentiers…`);let n=await ie(o(e,O*1e3),A,{forcer:!0,serveur:a.serveurOverpass,message:F});r(`Zone « ${t} » enregistrée pour l’utilisation hors ligne (${n.brut.voies.length} voies).`,`succes`),Y()}catch(e){r(e.message,`danger`,9e3)}finally{F(null)}};return(0,K.jsxs)(`div`,{className:`page`,style:{maxWidth:860},children:[(0,K.jsx)(`div`,{className:`page-entete`,children:(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`h1`,{children:`Paramètres`}),(0,K.jsxs)(`p`,{children:[`GPS STUDIO `,I,` · `,v?`logiciel de bureau (${v.plateforme})`:`application de téléphone`]})]})}),(0,K.jsxs)(`section`,{className:`carte-ui`,style:{padding:`6px 18px`,marginBottom:16},children:[(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Apparence`,(0,K.jsx)(`small`,{children:`Automatique suit le réglage de votre téléphone.`})]}),(0,K.jsx)(y,{options:[{id:`auto`,nom:`Automatique`},{id:`clair`,nom:`Clair`},{id:`sombre`,nom:`Sombre`}],valeur:a.theme,onChange:e=>_({theme:e})})]}),(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Mode avancé`,(0,K.jsx)(`small`,{children:`Tous les réglages d’un dessin, et des poignées pour le placer. Même bouton dans le Studio : « Plus de réglages ».`})]}),(0,K.jsx)(D,{valeur:a.modeAvance,onChange:e=>_({modeAvance:e}),libelle:`Mode avancé`})]}),(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsx)(`div`,{className:`texte`,children:`Unités`}),(0,K.jsx)(y,{options:[{id:`km`,nom:`Kilomètres`},{id:`mi`,nom:`Milles`}],valeur:a.unites,onChange:e=>_({unites:e})})]}),(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Écriture des prénoms et nombres`,(0,K.jsx)(`small`,{children:`Carré : lettres et chiffres en blocs, qui suivent mieux les rues en grille.`})]}),(0,K.jsx)(y,{options:[{id:`carre`,nom:`Carré`},{id:`arrondi`,nom:`Arrondi`}],valeur:a.styleTexte,onChange:e=>_({styleTexte:e})})]}),(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Apparence de la carte`,(0,K.jsx)(`small`,{children:`Aussi sur la carte : bouton soleil ou lune.`})]}),(0,K.jsx)(`select`,{className:`entree`,style:{width:230},"aria-label":`Apparence de la carte`,value:a.styleCarte,onChange:e=>{let t=e.target.value;_(t===`photo`&&a.styleCarte!==`photo`?{styleCarte:t,styleCarteAvantPhoto:a.styleCarte}:{styleCarte:t})},children:j.map(e=>(0,K.jsx)(`option`,{value:e.id,children:e.nom},e.id))})]})]}),(0,K.jsx)($,{titre:`Navigation`,resume:`Voix, carte de jour et de nuit, fermetures et travaux`,children:(0,K.jsx)(ae,{})}),(0,K.jsx)($,{titre:`Naviguer sans Internet`,resume:oe(l),children:(0,K.jsx)(se,{ici:a.derniereVue?.centre??d.centre})}),(0,K.jsx)($,{titre:`Vitesses habituelles`,resume:`Pour des durées et des heures d’arrivée à votre allure`,children:[...h,{id:`motoneige`,nom:`Motoneige`},{id:`quad`,nom:`Quad (VTT à moteur)`}].map(e=>(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsx)(`div`,{className:`texte`,children:e.nom}),(0,K.jsx)(`input`,{className:`entree`,type:`number`,min:1,max:e.id===`motoneige`?70:60,step:.5,style:{width:90},"aria-label":`Vitesse habituelle en km/h : ${e.nom}`,value:a.vitesses[e.id],onChange:t=>_({vitesses:{...a.vitesses,[e.id]:Math.max(1,Number(t.target.value)||1)}})}),(0,K.jsx)(`span`,{style:{color:`var(--texte-2)`},children:`km/h`})]},e.id))}),(0,K.jsx)($,{titre:`Rues et sentiers pour dessiner`,resume:`Ce qui est gardé sur cet appareil, et une zone à télécharger d’avance`,children:(0,K.jsxs)(`div`,{className:`donnees-gardees`,children:[(0,K.jsx)(`p`,{style:{color:`var(--texte-2)`},children:`Les rues et sentiers viennent d’OpenStreetMap : préparés d’avance par GPS STUDIO dans les grandes villes, demandés à des serveurs publics gratuits ailleurs. Chaque zone utilisée est gardée sur ce téléphone : vos projets s’ouvrent, se modifient et se recalculent sans Internet dans ces zones. Pour respecter les services publics, les zones sont limitées en taille.`}),R.length>0&&(0,K.jsxs)(C,{type:`info`,children:[`Rues préparées d’avance pour les grandes villes : `,R.join(` ; `),`. Pour un dessin dans ces villes, GPS STUDIO les télécharge tout seul en quelques secondes (liste signée et vérifiée), puis les garde sur ce téléphone.`,B.length>0&&(0,K.jsxs)(K.Fragment,{children:[` Sentiers préparés aussi pour les régions de plein air : `,[...new Set(B)].join(` ; `),`.`]})]}),(0,K.jsxs)(`div`,{className:`grille-pliable`,style:{display:`grid`,gridTemplateColumns:`1fr 140px 150px auto`,gap:8,alignItems:`end`},children:[(0,K.jsxs)(`div`,{className:`champ`,children:[(0,K.jsx)(`label`,{children:`Lieu (vide : dernière zone de la carte)`}),(0,K.jsx)(`input`,{className:`entree`,value:w,onChange:e=>T(e.target.value),placeholder:`Ex. : Trois-Rivières`})]}),(0,K.jsxs)(`div`,{className:`champ`,children:[(0,K.jsxs)(`label`,{children:[`Rayon : `,O,` km`]}),(0,K.jsx)(`input`,{type:`range`,min:1,max:6,step:.5,value:O,"aria-label":`Rayon : ${O} km`,onChange:e=>k(Number(e.target.value))})]}),(0,K.jsxs)(`div`,{className:`champ`,children:[(0,K.jsx)(`label`,{children:`Pour`}),(0,K.jsx)(y,{options:[{id:`pied`,nom:`À pied`},{id:`velo`,nom:`Vélo`}],valeur:A,onChange:N})]}),(0,K.jsxs)(`button`,{className:`bouton principal`,onClick:X,disabled:!!P,children:[(0,K.jsx)(b,{nom:`telecharger`,taille:16}),` Télécharger`]})]}),P&&(0,K.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,K.jsx)(`span`,{className:`chargement`}),` `,P]}),H.length>0&&(0,K.jsx)(`div`,{children:H.map(e=>(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[e.nom,` — `,e.ids.length.toLocaleString(`fr-CA`),` carrés de 4,4 km`,(0,K.jsx)(`small`,{children:e.explication})]}),!e.protege&&(0,K.jsx)(`button`,{className:`bouton danger`,onClick:async()=>{for(let n of e.ids)await t(n).catch(()=>{});Y()},title:`Retirer ces données (elles seront retéléchargées si besoin)`,children:`Retirer`})]},e.cle))}),f.length>0&&(0,K.jsx)(`div`,{children:f.map(e=>(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[e.nom?`${e.nom} — `:`Zone `,e.famille===`velo`?`vélo`:`à pied`,` · `,e.taille,` voies`,(0,K.jsxs)(`small`,{children:[`Téléchargée le `,n(e.date),` · centre `,((e.bbox[0]+e.bbox[2])/2).toFixed(3),`, `,((e.bbox[1]+e.bbox[3])/2).toFixed(3),q.has(e.id)&&` · sentiers d’une carte sans Internet : ils se retirent avec elle, dans Carte du Canada › Cartes sans Internet`]})]}),!q.has(e.id)&&(0,K.jsx)(`button`,{className:`bouton danger`,onClick:async()=>{await t(e.id),Y()},title:`Retirer ces données (elles seront retéléchargées si besoin)`,children:`Retirer`})]},e.id))}),(0,K.jsx)(C,{type:`info`,children:`Fond de carte sans Internet : dans une sortie, « Sans Internet » télécharge la carte, le relief et les sentiers de la zone d’une sortie, et la page « Carte du Canada » propose des régions entières (Estrie, Laurentides, Charlevoix…). Les tracés, projets et calculs fonctionnent sans Internet.`}),a.modeAvance&&(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Serveur de données routières`,(0,K.jsx)(`small`,{children:`En automatique, le logiciel passe au suivant si un serveur ne répond pas.`})]}),(0,K.jsxs)(`select`,{className:`entree`,style:{width:260},"aria-label":`Serveur de données routières`,value:a.serveurOverpass,onChange:e=>_({serveurOverpass:e.target.value}),children:[(0,K.jsx)(`option`,{value:`auto`,children:`Automatique (recommandé)`}),i.map(e=>(0,K.jsx)(`option`,{value:e.url,children:e.nom},e.url))]})]}),m&&(0,K.jsxs)(`small`,{style:{color:`var(--texte-2)`},children:[`Espace utilisé par le logiciel : `,S(m.utilise/1e6),` Mo`,m.quota?` sur ${S(m.quota/1e9,0)} Go disponibles`:``,`.`]})]})}),(0,K.jsx)(`h2`,{id:`mes-appareils`,style:{margin:`24px 0 10px`},children:`Mes appareils`}),(0,K.jsx)(`section`,{className:`carte-ui`,style:{padding:`12px 18px`,marginBottom:16},children:(0,K.jsx)(ue,{})}),(0,K.jsx)(`h2`,{style:{margin:`24px 0 10px`},children:`Sauvegardes et mises à jour`}),(0,K.jsxs)(`section`,{className:`carte-ui`,style:{padding:`6px 18px`,marginBottom:16},children:[(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Sauvegarde automatique`,(0,K.jsx)(`small`,{children:`Chaque changement est enregistré aussitôt, avec ses versions précédentes (Mes créations → Historique).`})]}),(0,K.jsx)(`span`,{className:`pastille succes`,children:`Toujours active`})]}),v&&(0,K.jsxs)(`div`,{className:`ligne-reglage`,children:[(0,K.jsxs)(`div`,{className:`texte`,children:[`Copie de sécurité dans un fichier`,(0,K.jsx)(`small`,{children:`Une par jour, dans Documents › GPS STUDIO › Sauvegardes.`})]}),(0,K.jsx)(D,{valeur:a.sauvegardeFichiers,onChange:e=>_({sauvegardeFichiers:e}),libelle:`Copie de sécurité`})]}),(0,K.jsx)(de,{}),(0,K.jsx)(re,{})]}),(0,K.jsx)(`h2`,{style:{margin:`24px 0 10px`},children:`À propos`}),(0,K.jsxs)(`section`,{className:`carte-ui doc`,style:{padding:18,marginBottom:10},children:[(0,K.jsx)(`p`,{children:`GPS STUDIO est gratuit, ne demande aucun compte et n’envoie aucune donnée personnelle. Internet sert à la carte, aux photos aériennes, aux rues et sentiers, aux adresses cherchées, au relief, aux fermetures de routes et à la météo, demandée pour une ville ou une position arrondie à une dizaine de kilomètres.`}),(0,K.jsx)(`p`,{children:`Les modèles de la bibliothèque et la police d’un seul trait ont été créés pour ce logiciel.`})]}),(0,K.jsx)($,{titre:`Sources et licences`,resume:`Les cartes, les données et les logiciels libres qui rendent GPS STUDIO possible`,children:(0,K.jsx)(`dl`,{className:`sources`,children:me.map(([e,t])=>(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:e}),(0,K.jsx)(`dd`,{children:t})]},e))})}),(0,K.jsx)($,{titre:`Licence d’utilisation`,resume:`Gratuit, partage permis, sécurité en route et en plein air, vie privée`,children:(0,K.jsx)(`div`,{className:`licence`,children:fe(pe).map((e,t)=>e.genre===`titre`?(0,K.jsx)(`h3`,{children:e.texte},t):e.genre===`sousTitre`?(0,K.jsx)(`h4`,{children:e.texte},t):(0,K.jsx)(`p`,{className:e.genre,children:e.texte},t))})})]})}export{he as Parametres};