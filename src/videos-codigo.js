
/* ---------- Hecho con código: videos completos que Claude hizo programando, sin imagen ni video de IA generativa ----------
   Página aparte de "Videos con Claude" (videos.js). Para sumar un video, agregá un objeto a CODEV.
   Los textos van en [español, inglés, portugués]. Las imágenes están en videos/codigo/.
   Cada video va de una de dos formas:
   - src: un archivo de videos/codigo/. Se ve en la página y cada ejemplo salta a su momento.
   - yt: un video de YouTube. La portada y los ejemplos abren YouTube en su minuto. No se incrusta el reproductor: el de
     Interstellar lleva música de la película y YouTube bloquea ese video fuera de su sitio. */
const COD_V='videos/codigo/';
const CODEV=[
 {id:'showreel',src:'showreel.mp4',
  n:['¿Qué puedo hacer con video?','What can I make with video?','O que posso fazer com vídeo?'],
  sub:['Once estilos en dos minutos, todos hechos con código. Tocá uno para verlo en el video. La voz y los textos están en español.','Eleven styles in two minutes, all made with code. Tap one to see it in the video. Voice and text are in Spanish.','Onze estilos em dois minutos, todos feitos com código. Toque em um para ver no vídeo. A voz e os textos estão em espanhol.'],
  stats:[[['Duración','Length','Duração'],['2 min','2 min','2 min'],'t'],[['Cuadros','Frames','Quadros'],['3600','3,600','3.600'],'a'],[['Estilos','Styles','Estilos'],['11','11','11'],'r'],[['Código','Code','Código'],['~2500 líneas','~2,500 lines','~2.500 linhas'],'k']],
  caps:[
   ['tipografia',12.05,['Tipografía cinética','Kinetic type','Tipografia cinética'],['Lyric videos y anuncios.','Lyric videos and ads.','Lyric videos e anúncios.']],
   ['marca',20.05,['Intro de marca','Brand intro','Intro de marca'],['Un logo animado para abrir.','An animated logo to open with.','Um logo animado para abrir.']],
   ['infografia',28.05,['Infografía animada','Animated infographic','Infográfico animado'],['Datos que crecen y se dibujan.','Data that grows and draws itself.','Dados que crescem e se desenham.']],
   ['producto',36.05,['Demo de producto','Product demo','Demo de produto'],['Mostrar cómo funciona una app.','Showing how an app works.','Mostrar como um app funciona.']],
   ['reels',44.05,['Reels y shorts','Reels and shorts','Reels e shorts'],['Subtítulos palabra por palabra.','Word-by-word captions.','Legendas palavra por palavra.']],
   ['pixel',52.05,['Pixel art','Pixel art','Pixel art'],['Juego retro con fondo en capas.','Retro game with a layered background.','Jogo retrô com fundo em camadas.']],
   ['personaje',64.05,['Personaje 2D','2D character','Personagem 2D'],['Parpadea, saluda y habla.','Blinks, waves and talks.','Pisca, acena e fala.']],
   ['cine',72.05,['Escena de cine 2.5D','2.5D film scene','Cena de cinema 2.5D'],['Niebla, luz y cámara.','Fog, light and camera.','Névoa, luz e câmera.']],
   ['tresd',82.05,['3D real','Real 3D','3D real'],['Luces y metal. Tiene destellos.','Lights and metal. Contains flashes.','Luzes e metal. Tem flashes.']],
   ['audio',94.05,['Visuales de audio','Audio visuals','Visuais de áudio'],['Las barras siguen la música.','The bars follow the music.','As barras seguem a música.']],
   ['tecnico',102.05,['Explicación técnica','Technical explainer','Explicação técnica'],['Fórmulas y gráficas animadas.','Animated formulas and graphs.','Fórmulas e gráficos animados.']]],
  tec:['HTML · CSS · SVG · Canvas · GSAP · Three.js · HyperFrames · Python · ffmpeg','HTML · CSS · SVG · Canvas · GSAP · Three.js · HyperFrames · Python · ffmpeg','HTML · CSS · SVG · Canvas · GSAP · Three.js · HyperFrames · Python · ffmpeg'],
  ai:['Solo la voz, de Kokoro. El dibujo, el movimiento y la música salen del código.','Only the voice, from Kokoro. Drawing, motion and music come from code.','Só a voz, do Kokoro. O desenho, o movimento e a música saem do código.'],
  good:['Mostrar una app, presentar datos, abrir un canal, lyric videos y reels.','Showing an app, presenting data, channel openers, lyric videos and reels.','Mostrar um app, apresentar dados, abrir um canal, lyric videos e reels.'],
  bad:['Es animación gráfica, no realismo. Los personajes y fondos detallados llevan mucho más código.','It is motion graphics, not realism. Detailed characters and backgrounds take a lot more code.','É animação gráfica, não realismo. Personagens e fundos detalhados exigem muito mais código.'],
  how:[
   [['Una escena por estilo','One scene per style','Uma cena por estilo'],['Cada estilo es una página HTML aparte, de 8 a 12 segundos. Son 13 con la apertura y el cierre.','Each style is its own HTML page, 8 to 12 seconds long. There are 13 with the opening and the ending.','Cada estilo é uma página HTML separada, de 8 a 12 segundos. São 13 com a abertura e o encerramento.']],
   [['La música, con Python','The music, with Python','A música, com Python'],['Un programa sintetiza la pista a 120 BPM. Sus golpes mueven la tipografía y sus frecuencias, las barras.','A program synthesizes the track at 120 BPM. Its beats drive the type and its frequencies drive the bars.','Um programa sintetiza a faixa a 120 BPM. As batidas movem a tipografia e as frequências movem as barras.']],
   [['La voz mueve la boca','The voice moves the mouth','A voz move a boca'],['El volumen de la voz abre y cierra la boca del personaje, y sus tiempos colocan los subtítulos.','The volume of the voice opens and closes the character’s mouth, and its timing places the subtitles.','O volume da voz abre e fecha a boca do personagem, e os tempos dela posicionam as legendas.']],
   [['Captura cuadro por cuadro','Frame-by-frame capture','Captura quadro a quadro'],['HyperFrames convierte cada página en video y ffmpeg une las 13 escenas con el audio y los subtítulos.','HyperFrames turns each page into video and ffmpeg joins the 13 scenes with the audio and subtitles.','O HyperFrames transforma cada página em vídeo e o ffmpeg une as 13 cenas com o áudio e as legendas.']]]},
 {id:'interstellar',yt:'796_B60m0cw',
  n:['¿Interstellar es ciencia real?','Is Interstellar real science?','Interstellar é ciência de verdade?'],
  sub:['Episodio de divulgación de «Las aventuras de Ari y Orbi», en español y con subtítulos.','Science episode of "Las aventuras de Ari y Orbi", in Spanish with Spanish subtitles.','Episódio de divulgação de "Las aventuras de Ari y Orbi", em espanhol e com legendas em espanhol.'],
  stats:[[['Duración','Length','Duração'],['8 min 4 s','8 min 4 s','8 min 4 s'],'t'],[['Cuadros','Frames','Quadros'],['14 531','14,531','14.531'],'a'],[['Render final','Final render','Render final'],['61 min','61 min','61 min'],'r'],[['Código','Code','Código'],['~13 mil líneas','~13k lines','~13 mil linhas'],'k']],
  caps:[
   ['personajes',292,['Personajes que hablan','Characters that talk','Personagens que falam'],['Ari y ORBI tienen esqueleto propio y mueven los labios con la voz.','Ari and ORBI have their own rig and lip-sync to the voice.','Ari e ORBI têm esqueleto próprio e mexem os lábios com a voz.']],
   ['simulacion',19,['Simulaciones científicas','Scientific simulations','Simulações científicas'],['Un agujero negro que curva la luz, calculado con las ecuaciones de la gravedad.','A black hole bending light, computed from the equations of gravity.','Um buraco negro que curva a luz, calculado com as equações da gravidade.']],
   ['blender',116,['Tomas 3D de acción','3D action shots','Tomadas 3D de ação'],['La nave cruza un agujero de gusano, hecho en Blender con un script. Tiene destellos.','The ship crosses a wormhole, built in Blender by a script. Contains flashes.','A nave atravessa um buraco de minhoca, feito no Blender com um script. Tem flashes.']],
   ['agua',145,['Agua y paisajes','Water and landscapes','Água e paisagens'],['Un planeta de agua con olas gigantes, espuma y reflejos.','A water planet with giant waves, foam and reflections.','Um planeta de água com ondas gigantes, espuma e reflexos.']],
   ['datos',189,['Datos y fórmulas','Data and formulas','Dados e fórmulas'],['Relojes, ecuaciones y números exactos, siempre legibles.','Clocks, equations and exact numbers, always readable.','Relógios, equações e números exatos, sempre legíveis.']],
   ['conceptos',258,['Ideas abstractas','Abstract ideas','Ideias abstratas'],['La quinta dimensión explicada con una membrana en 3D.','The fifth dimension explained with a 3D membrane.','A quinta dimensão explicada com uma membrana em 3D.']],
   ['graficos',396,['Motion graphics','Motion graphics','Motion graphics'],['Un quiz con tarjetas que giran y sellos animados.','A quiz with flipping cards and animated stamps.','Um quiz com cartões que giram e carimbos animados.']],
   ['procedural',454,['Mundos procedurales','Procedural worlds','Mundos procedurais'],['De una granja a la Tierra y a la galaxia, sin una sola foto.','From a farm to the Earth and the galaxy, without a single photo.','De uma fazenda à Terra e à galáxia, sem uma única foto.']],
   ['logo',0,['Logos e intros','Logos and intros','Logos e intros'],['El logo de la serie, animado con su propio sonido.','The series logo, animated with its own sound.','O logo da série, animado com seu próprio som.']]],
  tec:['Python · Skia · NumPy · Blender 5.3 (EEVEE) · ffmpeg','Python · Skia · NumPy · Blender 5.3 (EEVEE) · ffmpeg','Python · Skia · NumPy · Blender 5.3 (EEVEE) · ffmpeg'],
  ai:['Solo las voces, de ElevenLabs. La imagen y los efectos de sonido salen del código; la música es la banda sonora de la película.','Only the voices, from ElevenLabs. Picture and sound effects come from code; the music is the film\'s soundtrack.','Só as vozes, do ElevenLabs. A imagem e os efeitos sonoros saem do código; a música é a trilha sonora do filme.'],
  good:['Divulgación, explicadores, infografías y series con personajes fijos.','Science videos, explainers, infographics and series with recurring characters.','Divulgação, vídeos explicativos, infográficos e séries com personagens fixos.'],
  bad:['El look es de animación, no realista, y un cambio en un personaje puede pedir otro render completo.','The look is animated, not realistic, and changing a character can mean a full new render.','O visual é de animação, não realista, e mudar um personagem pode exigir outro render completo.'],
  how:[
   [['Guion con datos verificados','Script with checked facts','Roteiro com dados verificados'],['8 capítulos de diálogo. Cada cifra sale de una lista de datos revisados antes de escribir.','8 chapters of dialogue. Every figure comes from a list of facts checked before writing.','8 capítulos de diálogo. Cada número sai de uma lista de dados conferidos antes de escrever.']],
   [['Las voces marcan el tiempo','The voices set the timing','As vozes marcam o tempo'],['Se grabaron 78 líneas y se midió cuándo suena cada palabra: los gráficos entran justo cuando se nombran.','78 lines were recorded and each word was timed, so graphics appear exactly when they are mentioned.','Foram gravadas 78 falas e medido quando soa cada palavra: os gráficos entram na hora em que são citados.']],
   [['Un motor de animación propio','A custom animation engine','Um motor de animação próprio'],['Claude escribió en Python la cámara, los personajes, los efectos y los subtítulos.','Claude wrote the camera, characters, effects and subtitles in Python.','O Claude escreveu em Python a câmera, os personagens, os efeitos e as legendas.']],
   [['Blender para lo más pesado','Blender for the heavy shots','Blender para o mais pesado'],['La nave, el túnel, el planeta de agua y la membrana se modelan, animan y renderizan con scripts.','The ship, the tunnel, the water planet and the membrane are modeled, animated and rendered by scripts.','A nave, o túnel, o planeta de água e a membrana são modelados, animados e renderizados com scripts.']],
   [['Aprobar antes de renderizar','Approve before rendering','Aprovar antes de renderizar'],['Primero hojas de contacto y clips cortos; el render completo va al final, en 50 bloques que se pueden rehacer por separado.','Contact sheets and short clips first; the full render comes last, in 50 blocks that can be redone one by one.','Primeiro folhas de contato e clipes curtos; o render completo fica para o fim, em 50 blocos que podem ser refeitos um a um.']]]}
];
const CODT={
 title:['Hecho con código','Made with code','Feito com código'],
 lead:['Videos completos que Claude hizo programando cada cuadro, sin imágenes ni video de IA generativa. Tocá los ejemplos para ver todo lo que se puede hacer.',
  'Full videos Claude made by programming every frame, with no generative AI images or video. Tap the examples to see what is possible.',
  'Vídeos completos que o Claude fez programando cada quadro, sem imagens nem vídeo de IA generativa. Toque nos exemplos para ver tudo o que dá para fazer.'],
 ytBtn:['Ver en YouTube','Watch on YouTube','Ver no YouTube'],
 capsH:['Qué se puede hacer','What you can make','O que dá para fazer'],
 capsP:['Todo esto sale del mismo video. Tocá un ejemplo para abrirlo en YouTube desde ese momento.','All of this comes from the same video. Tap an example to open it on YouTube at that moment.','Tudo isto sai do mesmo vídeo. Toque num exemplo para abrir no YouTube a partir desse momento.'],
 from:['Ver en YouTube desde','Watch on YouTube from','Ver no YouTube a partir de'],
 howH:['Cómo se hizo','How it was made','Como foi feito'],
 lAI:['IA generativa','Generative AI','IA generativa'],
 seeAlso:['Ver también','See also','Veja também'],
 promoP:['11 estilos en 2 minutos y un episodio de 8 minutos, programados por Claude sin imagen ni video de IA generativa.','11 styles in 2 minutes and an 8-minute episode, programmed by Claude with no generative AI images or video.','11 estilos em 2 minutos e um episódio de 8 minutos, programados pelo Claude sem imagem nem vídeo de IA generativa.']
};
const cClock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const cYT=(v,t)=>'href="https://www.youtube.com/watch?v='+v.yt+(t?'&amp;t='+t+'s':'')+'" target="_blank" rel="noopener"';
function codePromoHTML(){return '<a class="vpromo" href="#videos-codigo" data-r="videos-codigo"><img src="'+COD_V+'portada.webp" alt="" loading="lazy" width="1280" height="720"><span class="vp-b"><span class="badge">'+esc(VL(VT.promoK))+'</span><b>'+esc(VL(CODT.title))+'</b><span>'+esc(VL(CODT.promoP))+'</span></span></a>'}
/* video propio: el reproductor al lado de los ejemplos, y cada uno salta a su momento */
const cLocal=(v,info)=>'<div class="cside">'+vvid(COD_V+v.src,COD_V+v.id+'.webp','cvid',VL(v.n))+'<div class="cstyles">'+v.caps.map(c=>
  '<button type="button" class="ccap" data-ct="'+c[1]+'" aria-pressed="false"><span class="cc-i"><img src="'+COD_V+v.id+'_'+c[0]+'.webp" alt="" loading="lazy" width="480" height="270"><span class="cc-t" aria-hidden="true">'+cClock(Math.floor(c[1]))+'</span></span><span class="cc-b"><b>'+esc(VL(c[2]))+'</b><span>'+esc(VL(c[3]))+'</span></span></button>').join('')+'</div>'+info+'</div>';
const cPoster=v=>'<a class="cplay" '+cYT(v,0)+'><img src="'+COD_V+v.id+'.webp" alt="" width="1280" height="720"><span class="cp-i"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>'+esc(VL(CODT.ytBtn))+'</span></a>';
const cLinks=v=>'<h3 class="ch3">'+esc(VL(CODT.capsH))+'</h3><p>'+esc(VL(CODT.capsP))+'</p><div class="ccaps">'+v.caps.map(c=>
  '<a class="ccap" '+cYT(v,c[1])+'><span class="cc-i"><img src="'+COD_V+v.id+'_'+c[0]+'.webp" alt="" loading="lazy" width="640" height="360"><span class="cc-t" aria-hidden="true">▶ '+cClock(c[1])+'</span></span><span class="cc-b"><b>'+esc(VL(c[2]))+'</b><span>'+esc(VL(c[3]))+'</span></span><span class="sr-only">'+esc(VL(CODT.from))+' '+cClock(c[1])+'</span></a>').join('')+'</div>';
let codeBuilt=false;
function showCode(){pageMode('code');
  if(!codeBuilt){codeBuilt=true;const T=k=>esc(VL(CODT[k])),X=k=>esc(VL(VT[k])),body=$('#code-body');
    body.innerHTML='<nav class="vjump" aria-label="'+T('title')+'">'+CODEV.map(v=>'<a href="#cv-'+v.id+'" data-vj="cv-'+v.id+'">'+esc(VL(v.n))+'</a>').join('')+'</nav>'+
      CODEV.map(v=>{const st='<div class="vstats">'+v.stats.map(s=>vstat(s[0],VL(s[1]),s[2])).join('')+'</div>',
        dl='<dl class="vc-dl">'+[[X('lTec'),v.tec],[T('lAI'),v.ai],[X('lGood'),v.good],[X('lBad'),v.bad]].map(d=>'<dt>'+d[0]+'</dt><dd>'+esc(VL(d[1]))+'</dd>').join('')+'</dl>';
        return '<section class="gsec" id="cv-'+v.id+'"><h2>'+esc(VL(v.n))+'</h2><p>'+esc(VL(v.sub))+'</p>'+(v.src?cLocal(v,st+dl):cPoster(v)+st+cLinks(v)+dl)+
        '<details class="acc"><summary>'+T('howH')+'</summary><div class="acc-b"><ol class="vsteps">'+v.how.map(s=>'<li><b>'+esc(VL(s[0]))+'</b><span>'+esc(VL(s[1]))+'</span></li>').join('')+'</ol></div></details></section>'}).join('')+
      '<p class="vlinks"><span>'+T('seeAlso')+':</span> <a href="#videos" data-r="videos">'+X('promoT')+'</a></p>';
    body.addEventListener('click',e=>{const a=e.target.closest('a[data-vj]'),b=e.target.closest('button[data-ct]');
      if(a){e.preventDefault();document.getElementById(a.dataset.vj).scrollIntoView({behavior:'smooth',block:'start'})}
      else if(b){const p=b.closest('.cside').querySelector('video');p.currentTime=+b.dataset.ct;p.play().catch(()=>{});const q=p.getBoundingClientRect();if(q.top<150||q.bottom>innerHeight+120)p.scrollIntoView({behavior:'smooth',block:'center'})}});
    /* marca el estilo que está sonando */
    body.querySelectorAll('.cside').forEach(d=>{const p=d.querySelector('video'),bs=[...d.querySelectorAll('button[data-ct]')];
      p.addEventListener('timeupdate',()=>{const on=bs.filter(b=>+b.dataset.ct<=p.currentTime+.05).pop();bs.forEach(b=>b.setAttribute('aria-pressed',b===on))})})}
  document.title=VL(CODT.title)+' · Cinematic Helper'}
