
/* ---------- Hecho con código: videos completos que Claude hizo programando, sin imagen ni video de IA generativa ----------
   Página aparte de "Videos con Claude" (videos.js). Para sumar un video, agregá un objeto a CODEV.
   Los textos van en [español, inglés, portugués]. Las imágenes están en videos/codigo/.
   Cada video va de una de dos formas:
   - src: un archivo de videos/codigo/. Se ve en la página y cada ejemplo salta a su momento.
   - yt: un video de YouTube. La portada y los ejemplos abren YouTube en su minuto. No se incrusta el reproductor: el de
     Interstellar lleva música de la película y YouTube bloquea ese video fuera de su sitio. */
const COD_V='videos/codigo/';
const CODEV=[
 {id:'pixel',src:'un_pixel.mp4',m:'Claude Opus 5.6',isNew:1,
  n:['Un píxel: 18 estilos','One pixel: 18 styles','Um pixel: 18 estilos'],
  sub:['Un punto de luz atraviesa 18 maneras de animar, de letras que se estiran a una PC gaming que se desarma. Tocá un estilo para verlo en el video. Los textos están en español y no lleva voz.','A dot of light travels through 18 ways to animate, from stretching letters to a gaming PC that comes apart. Tap a style to see it in the video. On-screen text is in Spanish and there is no voice.','Um ponto de luz atravessa 18 maneiras de animar, de letras que se esticam a um PC gamer que se desmonta. Toque num estilo para ver no vídeo. Os textos estão em espanhol e não tem voz.'],
  stats:[[['Duración','Length','Duração'],['5 min 56 s','5 min 56 s','5 min 56 s'],'t'],[['Cuadros','Frames','Quadros'],['10 680','10,680','10.680'],'a'],[['Render','Render','Render'],['6 h 51 min','6 h 51 min','6 h 51 min'],'r'],[['Código','Code','Código'],['~21 600 líneas','~21,600 lines','~21.600 linhas'],'k']],
  caps:[
   ['tipografia',12.05,['Tipografía cinética','Kinetic typography','Tipografia cinética'],['Cada palabra hace lo que dice.','Each word does what it says.','Cada palavra faz o que diz.']],
   ['motion',28.05,['Motion design','Motion design','Motion design'],['Formas que se vuelven otras.','Shapes that become others.','Formas que viram outras.']],
   ['infografia',48.05,['Infografía','Infographic','Infográfico'],['Datos reales de este mismo video.','Real data from this very video.','Dados reais deste mesmo vídeo.']],
   ['app',64.05,['Explicativo de app','App explainer','Explicativo de app'],['Una app inventada, por fuera y por dentro.','An invented app, outside and inside.','Um app inventado, por fora e por dentro.']],
   ['reel',80.05,['Reel vertical','Vertical reel','Reel vertical'],['Reencuadre y subtítulos automáticos.','Automatic reframing and captions.','Reenquadramento e legendas automáticos.']],
   ['fourier',96.05,['Explicativo matemático','Maths explainer','Explicativo matemático'],['250 círculos dibujan Costa Rica.','250 circles draw Costa Rica.','250 círculos desenham a Costa Rica.']],
   ['pixelart',112.05,['Pixel art','Pixel art','Pixel art'],['Una linterna ilumina la selva.','A lantern lights up the jungle.','Uma lanterna ilumina a selva.']],
   ['libro',128.05,['Libro pop-up','Pop-up book','Livro pop-up'],['Papel con sombras de verdad.','Paper with real shadows.','Papel com sombras de verdade.']],
   ['serie',144.05,['Serie animada 2D','2D animated series','Série animada 2D'],['Un zorro persigue una luz.','A fox chases a light.','Uma raposa persegue uma luz.']],
   ['audio',172.05,['Audio-reactivo','Audio visualizer','Audiorreativo'],['Las barras siguen la música.','The bars follow the music.','As barras seguem a música.']],
   ['particulas',188.05,['Partículas','Particles','Partículas'],['3 millones de puntos. Tiene un destello.','3 million points. Contains a flash.','3 milhões de pontos. Tem um flash.']],
   ['fractal',204.05,['Fractal','Fractal','Fractal'],['Un vuelo dentro de una fórmula.','A flight inside a formula.','Um voo dentro de uma fórmula.']],
   ['metal',220.05,['Metal líquido','Liquid metal','Metal líquido'],['Gotas que se vuelven palabra.','Drops that become a word.','Gotas que viram palavra.']],
   ['personaje',236.05,['Personaje 3D','3D character','Personagem 3D'],['Un juguete que brinca y saluda.','A toy that hops and waves.','Um brinquedo que pula e acena.']],
   ['pc',256.05,['PC gaming','Gaming PC','PC gamer'],['Se desarma en 13 piezas con nombre.','It comes apart into 13 named parts.','Se desmonta em 13 peças com nome.']],
   ['cine',280.05,['Cine 2.5D','2.5D cinema','Cinema 2.5D'],['Un tráiler hecho con capas planas.','A trailer made of flat layers.','Um trailer feito com camadas planas.']],
   ['naturaleza',304.05,['Naturaleza','Nature','Natureza'],['Mar y nubes con fórmulas físicas.','Sea and clouds from physics formulas.','Mar e nuvens com fórmulas físicas.']],
   ['macro',324.05,['Macro fotorrealista','Photorealistic macro','Macro fotorrealista'],['La única cámara del video no existe.','The only camera in it does not exist.','A única câmera do vídeo não existe.']]],
  tec:['Canvas · HTML y CSS · Three.js · C · ISPC · Blender (Cycles) · Python · OpenCV · ffmpeg','Canvas · HTML and CSS · Three.js · C · ISPC · Blender (Cycles) · Python · OpenCV · ffmpeg','Canvas · HTML e CSS · Three.js · C · ISPC · Blender (Cycles) · Python · OpenCV · ffmpeg'],
  ai:['Nada. La imagen, los efectos y la música salen del código.','None. Picture, effects and music come from code.','Nada. A imagem, os efeitos e a música saem do código.'],
  good:['Elegir un estilo para tu video y pedirlo con su skill.','Choosing a style for your video and asking for it with its skill.','Escolher um estilo para o seu vídeo e pedir com a skill.'],
  bad:['Lo realista es lo más lento: la PC gaming tomó casi 3 horas de render para 24 segundos.','Realism is the slowest part: the gaming PC took almost 3 hours of rendering for 24 seconds.','O realismo é o mais lento: o PC gamer levou quase 3 horas de render para 24 segundos.'],
  how:[
   [['Una técnica por estilo','One technique per style','Uma técnica por estilo'],['Lo plano se dibuja en una página web, lo que se calcula por píxel va en C o ISPC y lo realista en Blender.','Flat things are drawn in a web page, per-pixel calculations go in C or ISPC and realism goes in Blender.','O plano é desenhado numa página web, o que se calcula por pixel vai em C ou ISPC e o realista no Blender.']],
   [['Mirar antes de renderizar','Look before rendering','Olhar antes de renderizar'],['Primero imágenes fijas de los momentos difíciles, después el video completo. Así no se pierden horas de render.','First stills of the hard moments, then the full video. That way no hours of rendering are wasted.','Primeiro imagens fixas dos momentos difíceis, depois o vídeo completo. Assim não se perdem horas de render.']],
   [['Calcular menos cuadros','Compute fewer frames','Calcular menos quadros'],['En la PC se trazaron 226 de 720 cuadros. Los demás se reconstruyen moviendo cada píxel a donde le toca.','For the PC, 226 of 720 frames were traced. The others are rebuilt by moving each pixel to its place.','No PC foram traçados 226 de 720 quadros. Os outros são reconstruídos movendo cada pixel para o seu lugar.']],
   [['Un hilo que une todo','One thread through it all','Um fio que une tudo'],['El punto naranja termina cada escena en el mismo lugar donde empieza la siguiente.','The orange dot ends each scene in the same place where the next one starts.','O ponto laranja termina cada cena no mesmo lugar onde começa a seguinte.']],
   [['Música a la medida','Music made to measure','Música sob medida'],['Un programa escribió la banda sonora con los mismos segundos de los cortes.','A program wrote the soundtrack using the same seconds as the cuts.','Um programa escreveu a trilha sonora com os mesmos segundos dos cortes.']]]},
 {id:'showreel',src:'showreel.mp4',m:'Claude Opus 5.5',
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
 {id:'interstellar',yt:'796_B60m0cw',m:'Claude Opus 5.5',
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
 lMod:['Modelo','Model','Modelo'],
 promoT:['Un píxel: 18 estilos de animación hechos con código','One pixel: 18 animation styles made with code','Um pixel: 18 estilos de animação feitos com código'],
 promoP:['De tipografía y dibujos animados a una PC gaming realista que se desarma. Mirá el video, cómo se hizo cada parte y el prompt para hacer la tuya.','From typography and cartoons to a realistic gaming PC that comes apart. Watch the video, see how each part was made and get the prompt to make your own.','De tipografia e desenhos animados a um PC gamer realista que se desmonta. Veja o vídeo, como cada parte foi feita e o prompt para fazer a sua.'],
 skL:['Hacé uno así con la skill de cada estilo','Make one like this with the skill for each style','Faça um assim com a skill de cada estilo'],
 teL:['Qué es cada tecnología','What each technology is','O que é cada tecnologia']
};
const cClock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const cYT=(v,t)=>'href="https://www.youtube.com/watch?v='+v.yt+(t?'&amp;t='+t+'s':'')+'" target="_blank" rel="noopener"';
function codePromoHTML(){return '<a class="vpromo wide" href="#videos-codigo" data-r="videos-codigo"><img src="'+COD_V+'pixel.webp" alt="" loading="lazy" width="1280" height="720"><span class="vp-b"><span class="bdgs"><span class="badge new">'+esc(VL(VT.promoK))+'</span><span class="badge">'+CODEV[0].m+'</span></span><b>'+esc(VL(CODT.promoT))+'</b><span>'+esc(VL(CODT.promoP))+'</span></span></a>'}
/* video propio: el reproductor al lado de los ejemplos, y cada uno salta a su momento */
const cLocal=(v,info)=>'<div class="cside'+(v.caps.length>12?' many':'')+'">'+vvid(COD_V+v.src,COD_V+v.id+'.webp','cvid',VL(v.n))+'<div class="cstyles">'+v.caps.map(c=>
  '<button type="button" class="ccap" data-ct="'+c[1]+'" aria-pressed="false"><span class="cc-i"><img src="'+COD_V+v.id+'_'+c[0]+'.webp" alt="" loading="lazy" width="480" height="270"><span class="cc-t" aria-hidden="true">'+cClock(Math.floor(c[1]))+'</span></span><span class="cc-b"><b>'+esc(VL(c[2]))+'</b><span>'+esc(VL(c[3]))+'</span></span></button>').join('')+'</div>'+info+'</div>';
const cPoster=v=>'<a class="cplay" '+cYT(v,0)+'><img src="'+COD_V+v.id+'.webp" alt="" width="1280" height="720"><span class="cp-i"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>'+esc(VL(CODT.ytBtn))+'</span></a>';
const cLinks=v=>'<h3 class="ch3">'+esc(VL(CODT.capsH))+'</h3><p>'+esc(VL(CODT.capsP))+'</p><div class="ccaps">'+v.caps.map(c=>
  '<a class="ccap" '+cYT(v,c[1])+'><span class="cc-i"><img src="'+COD_V+v.id+'_'+c[0]+'.webp" alt="" loading="lazy" width="640" height="360"><span class="cc-t" aria-hidden="true">▶ '+cClock(c[1])+'</span></span><span class="cc-b"><b>'+esc(VL(c[2]))+'</b><span>'+esc(VL(c[3]))+'</span></span><span class="sr-only">'+esc(VL(CODT.from))+' '+cClock(c[1])+'</span></a>').join('')+'</div>';
let codeBuilt=false;
function showCode(){pageMode('code');
  if(!codeBuilt){codeBuilt=true;const T=k=>esc(VL(CODT[k])),X=k=>esc(VL(VT[k])),body=$('#code-body');
    body.innerHTML='<nav class="vjump" aria-label="'+T('title')+'">'+CODEV.map(v=>'<a href="#cv-'+v.id+'" data-vj="cv-'+v.id+'">'+esc(VL(v.n))+'</a>').join('')+'</nav>'+
      CODEV.map(v=>{const st='<div class="vstats">'+v.stats.map(s=>vstat(s[0],VL(s[1]),s[2])).join('')+'</div>',
        dl='<dl class="vc-dl">'+[[T('lMod'),v.m],[X('lTec'),v.tec],[T('lAI'),v.ai],[X('lGood'),v.good],[X('lBad'),v.bad]].map(d=>'<dt>'+d[0]+'</dt><dd>'+esc(typeof d[1]==='string'?d[1]:VL(d[1]))+'</dd>').join('')+'</dl>',
        more=v.isNew?'<p class="cta vmore"><a class="btn primary" href="#skills" data-r="skills">'+T('skL')+'</a><a class="btn" href="#tecnologias" data-r="tecnologias">'+T('teL')+'</a></p>':'';
        return '<section class="gsec" id="cv-'+v.id+'"><div class="h-row"><h2>'+esc(VL(v.n))+'</h2>'+(v.isNew?'<span class="badge new">'+X('promoK')+'</span>':'')+'<span class="badge">'+v.m+'</span></div><p>'+esc(VL(v.sub))+'</p>'+(v.src?cLocal(v,st+dl):cPoster(v)+st+cLinks(v)+dl)+more+
        '<details class="acc"><summary>'+T('howH')+'</summary><div class="acc-b"><ol class="vsteps">'+v.how.map(s=>'<li><b>'+esc(VL(s[0]))+'</b><span>'+esc(VL(s[1]))+'</span></li>').join('')+'</ol></div></details></section>'}).join('')+
      '<p class="vlinks"><span>'+T('seeAlso')+':</span> <a href="#videos" data-r="videos">'+X('promoT')+'</a></p>';
    body.addEventListener('click',e=>{const a=e.target.closest('a[data-vj]'),b=e.target.closest('button[data-ct]');
      if(a){e.preventDefault();document.getElementById(a.dataset.vj).scrollIntoView({behavior:'smooth',block:'start'})}
      else if(b){const p=b.closest('.cside').querySelector('video');p.currentTime=+b.dataset.ct;p.play().catch(()=>{});const q=p.getBoundingClientRect();if(q.top<150||q.bottom>innerHeight+120)p.scrollIntoView({behavior:'smooth',block:'center'})}});
    /* marca el estilo que está sonando */
    body.querySelectorAll('.cside').forEach(d=>{const p=d.querySelector('video'),bs=[...d.querySelectorAll('button[data-ct]')];
      p.addEventListener('timeupdate',()=>{const on=bs.filter(b=>+b.dataset.ct<=p.currentTime+.05).pop();bs.forEach(b=>b.setAttribute('aria-pressed',b===on))})})}
  document.title=VL(CODT.title)+' · Cinematic Helper'}
