(()=>{const translations={"sq": "Çdo gol.|Çdo emocion.|Shiko videon|Zbulo kategoritë|Sport live|Filma|Seriale|Dokumentarë|Muzikë|TV në botë|Mbyll|Prapa|Para", "en": "Every goal.|Every emotion.|Play trailer|Explore categories|Live sports|Movies|Series|Documentaries|Music|World TV|Close|Previous|Next", "de": "Jedes Tor.|Jedes Gefühl.|Trailer starten|Kategorien entdecken|Live-Sport|Filme|Serien|Dokus|Musik|Weltweit|Schließen|Zurück|Weiter", "it": "Ogni gol.|Ogni emozione.|Guarda il video|Esplora le categorie|Sport in diretta|Film|Serie TV|Documentari|Musica|TV dal mondo|Chiudi|Indietro|Avanti", "fr": "Chaque but.|Chaque frisson.|Voir la vidéo|Explorer les catégories|Sport en direct|Films|Séries|Documentaires|Musique|TV du monde|Fermer|Précédent|Suivant", "tr": "Her gol.|Her heyecan.|Fragmanı izle|Kategorileri keşfet|Canlı spor|Filmler|Diziler|Belgeseller|Müzik|Dünya TV|Kapat|Önceki|Sonraki"};
const q=s=>document.querySelector(s),d=q('#screen5'),v=q('#screen5 video'),a=q('#screen5 img'),rail=q('.rail'),arrows=[...document.querySelectorAll('.caption5 button')];
let labels;
window.refreshCinema=()=>{
 labels=translations[curLang].split('|');
 document.querySelectorAll('[data-cine]').forEach(n=>n.textContent=labels[n.dataset.cine]);
 [q('.exit5'),...arrows].forEach((n,i)=>n.setAttribute('aria-label',labels[i+10]))
};
refreshCinema();
function show(i){
 const movie=i<0;
 v.hidden=!movie;a.hidden=movie;
 q('#title5').textContent=movie?'EAGLES IPTV  ·  0:24  ·  SQ':labels[i+4];
 q('.detail5 p').textContent=movie?'':T[curLang][['f2_p','f3_p','c5_p','c2_p','f1_p','cov_p'][i]];
 if(!movie)a.src='/reel'+i+'.webp';
 d.showModal();
 if(movie){v.src='/preview.mp4';v.play().catch(()=>{})}
}
d.onclose=()=>{v.pause();v.removeAttribute('src');v.load()};
q('.exit5').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
q('#watch').onclick=()=>show(-1);
q('.detail5 button').onclick=()=>{d.close();openTrialModal()};
[...rail.children].forEach((n,i)=>n.onclick=()=>show(i));
arrows.forEach((n,i)=>n.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.children[1].offsetLeft-rail.children[0].offsetLeft)*2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
function edges(){arrows[0].disabled=rail.scrollLeft<2;arrows[1].disabled=rail.scrollWidth-rail.clientWidth-rail.scrollLeft<2}
rail.onscroll=edges;window.addEventListener('resize',edges);edges();
})();