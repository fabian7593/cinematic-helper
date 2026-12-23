
/* ---------- Videos con Claude: la misma escena hecha 7 veces, con sus costos, y el paso de low poly a IA de video ----------
   Los textos van en [español, inglés, portugués] y se eligen con el idioma de la página.
   Los videos están en videos/ (versiones web livianas, 720p). */
const VL=a=>{const L=window.__LANG;return L==='en'?a[1]:L==='pt'?a[2]:a[0]};
const VID_V='videos/',VID_M='Claude Opus 5.5'; /* modelo que hizo estos videos */
const VN=x=>window.__LANG==='en'?String(x).replace(/(\d),(\d)/g,'$1.$2'):x; /* 9,5 min -> 9.5 min en inglés */
const VERS=[
 {id:'threejs_lowpoly_basico',n:['Low poly básico','Basic low poly','Low poly básico'],dim:'3D',min:10,
  sub:['Three.js · todo desde cero con primitivas','Three.js · everything from scratch with primitives','Three.js · tudo do zero com primitivas'],
  ag:'9,5 min',re:'0,5 min',tot:'10 min',tok:'~173 k',pre:null,
  tec:'Three.js 0.178 · JavaScript · Puppeteer + Chrome · ffmpeg',
  mod:['Ninguno: cajas, cilindros y conos hechos en código','None: boxes, cylinders and cones made in code','Nenhum: caixas, cilindros e cones feitos em código'],
  good:['La guía más rápida y barata para una IA de video.','The fastest, cheapest guide for an AI video tool.','O guia mais rápido e barato para uma IA de vídeo.'],
  bad:['Como video final se ve rígido: un muñeco de cajas, sin lluvia ni reflejos.','As a final video it looks stiff: a box puppet, no rain or reflections.','Como vídeo final fica rígido: um boneco de caixas, sem chuva nem reflexos.'],
  how:[['Una sola página HTML de unas 300 líneas: personaje, moto, ciudad, animación y cámaras salen de primitivas y keyframes.','A single HTML page of about 300 lines: character, bike, city, animation and cameras all come from primitives and keyframes.','Uma única página HTML de umas 300 linhas: personagem, moto, cidade, animação e câmeras saem de primitivas e keyframes.'],
   ['Render cuadro por cuadro en Chrome con Puppeteer, al doble de resolución, y ffmpeg por tubería.','Frame-by-frame render in Chrome with Puppeteer, at double resolution, piped into ffmpeg.','Render quadro a quadro no Chrome com Puppeteer, no dobro da resolução, direto para o ffmpeg.'],
   ['Saca guías por plano: primer cuadro, mapa de profundidad y clip de movimiento.','Exports guides per shot: first frame, depth map and motion clip.','Gera guias por plano: primeiro quadro, mapa de profundidade e clipe de movimento.']]},
 {id:'html2d',n:['HTML Canvas 2D','HTML Canvas 2D','HTML Canvas 2D'],dim:'2D',min:58,
  sub:['2D dibujado 100 % con código en el navegador','2D drawn 100% in code in the browser','2D desenhado 100% com código no navegador'],
  ag:'57 min',re:'0,8 min',tot:'58 min',tok:'~110 k',pre:null,
  tec:'HTML5 Canvas 2D · JavaScript · Puppeteer + Chrome · ffmpeg',
  mod:['Ninguno: personaje, moto y ciudad dibujados con código','None: character, bike and city drawn in code','Nenhum: personagem, moto e cidade desenhados com código'],
  good:['Motion graphics, textos y 2D barato. Lo que menos tokens gastó.','Motion graphics, text and cheap 2D. The fewest tokens of all.','Motion graphics, textos e 2D barato. O que menos gastou tokens.'],
  bad:['Su techo es el personaje dibujado a mano con código.','Its ceiling is a character hand-drawn in code.','O limite é o personagem desenhado à mão com código.'],
  how:[['Cada cuadro se dibuja en un Canvas 2D: personaje, moto, ciudad, lluvia y fuego.','Every frame is drawn on a 2D canvas: character, bike, city, rain and fire.','Cada quadro é desenhado num Canvas 2D: personagem, moto, cidade, chuva e fogo.'],
   ['Chrome lo dibuja y Puppeteer captura los 660 cuadros; ffmpeg arma el video.','Chrome draws it, Puppeteer captures the 660 frames and ffmpeg builds the video.','O Chrome desenha, o Puppeteer captura os 660 quadros e o ffmpeg monta o vídeo.'],
   ['Render en menos de un minuto.','Renders in under a minute.','Render em menos de um minuto.']]},
 {id:'threejs_lowpoly',n:['Low poly importado','Imported low poly','Low poly importado'],dim:'3D',min:106,
  sub:['Three.js con modelos importados','Three.js with imported models','Three.js com modelos importados'],
  ag:'1 h 44 min',re:'1,9 min',tot:'1 h 46 min',tok:'~465 k',
  pre:['Incluye la animación de Blender 3D: 57 min y ~155 k tokens (estimados).','Includes the Blender 3D animation: 57 min and ~155k tokens (estimated).','Inclui a animação do Blender 3D: 57 min e ~155 mil tokens (estimados).'],
  tec:'Three.js 0.178 · three-vrm · GLTFLoader · Puppeteer + Chrome · ffmpeg',
  mod:['VRoid propio (.vrm), MT-07 y casco (.glb); ciudad hecha con cajas en código','Own VRoid (.vrm), MT-07 and helmet (.glb); city built from boxes in code','VRoid próprio (.vrm), MT-07 e capacete (.glb); cidade feita de caixas em código'],
  good:['Una guía para IA con el personaje y la moto reales.','An AI guide with the real character and bike.','Um guia para IA com o personagem e a moto reais.'],
  bad:['No conviene: 10 veces el tiempo del básico para una guía apenas mejor.','Not worth it: 10 times the basic one\'s time for a barely better guide.','Não compensa: 10 vezes o tempo do básico para um guia só um pouco melhor.'],
  how:[['Carga el personaje VRoid, la MT-07 y el casco con three-vrm y GLTFLoader.','Loads the VRoid character, the MT-07 and the helmet with three-vrm and GLTFLoader.','Carrega o personagem VRoid, a MT-07 e o capacete com three-vrm e GLTFLoader.'],
   ['Usa la animación que hizo el agente de Blender 3D, exportada a JSON y pasada a los huesos del VRM.','Uses the animation made by the Blender 3D agent, exported to JSON and mapped to the VRM bones.','Usa a animação feita pelo agente do Blender 3D, exportada em JSON e passada para os ossos do VRM.'],
   ['Hubo que reparar ejes de la moto, huesos y escalas.','The bike axes, bones and scales had to be fixed.','Foi preciso consertar eixos da moto, ossos e escalas.']]},
 {id:'remotion2d',n:['Remotion 2D','Remotion 2D','Remotion 2D'],dim:'2D',min:112,
  sub:['2D con React y SVG','2D with React and SVG','2D com React e SVG'],
  ag:'1 h 43 min',re:'9,3 min',tot:'1 h 52 min',tok:'~127 k',pre:null,
  tec:'Remotion 4 · React + TypeScript · SVG · @remotion/noise · ffmpeg',
  mod:['Ninguno: personaje, moto y ciudad dibujados con código','None: character, bike and city drawn in code','Nenhum: personagem, moto e cidade desenhados com código'],
  good:['Plantillas: el mismo video con otros textos o datos.','Templates: the same video with other text or data.','Modelos: o mesmo vídeo com outros textos ou dados.'],
  bad:['Costó casi el doble de tiempo que Canvas para un resultado parecido.','Took almost twice as long as Canvas for a similar result.','Levou quase o dobro do tempo do Canvas para um resultado parecido.'],
  how:[['Componentes de React que dibujan en SVG; Remotion los renderiza cuadro por cuadro.','React components drawing in SVG; Remotion renders them frame by frame.','Componentes React que desenham em SVG; o Remotion renderiza quadro a quadro.'],
   ['Planos separados en componentes, con interpolaciones y ruido de @remotion/noise.','Shots split into components, with interpolations and noise from @remotion/noise.','Planos separados em componentes, com interpolações e ruído do @remotion/noise.'],
   ['El render más lento de los de navegador: 9 minutos.','The slowest of the browser renders: 9 minutes.','O render mais lento dos feitos no navegador: 9 minutos.']]},
 {id:'remotion3d',n:['Remotion 3D','Remotion 3D','Remotion 3D'],dim:'3D',min:114,
  sub:['React Three Fiber con modelos importados','React Three Fiber with imported models','React Three Fiber com modelos importados'],
  ag:'1 h 50 min',re:'4,2 min',tot:'1 h 54 min',tok:'~311 k',
  pre:['Incluye la animación de Blender 3D: 57 min y ~155 k tokens (estimados).','Includes the Blender 3D animation: 57 min and ~155k tokens (estimated).','Inclui a animação do Blender 3D: 57 min e ~155 mil tokens (estimados).'],
  tec:'Remotion 4 · React Three Fiber · Three.js · three-vrm · postprocessing · TypeScript',
  mod:['VRoid propio (.vrm), MT-07, casco y ciudad cyberpunk (.glb)','Own VRoid (.vrm), MT-07, helmet and cyberpunk city (.glb)','VRoid próprio (.vrm), MT-07, capacete e cidade cyberpunk (.glb)'],
  good:['Cambiar cámaras y efectos muchas veces sobre una animación ya hecha: cada render tarda 4 min.','Changing cameras and effects many times over an existing animation: each render takes 4 min.','Mudar câmeras e efeitos muitas vezes sobre uma animação pronta: cada render leva 4 min.'],
  bad:['No tiene sombras reales: la cara se ve plana.','No real shadows: the face looks flat.','Não tem sombras reais: o rosto fica chapado.'],
  how:[['Los mismos modelos y la animación de Blender 3D, dentro de React Three Fiber.','The same models and the Blender 3D animation, inside React Three Fiber.','Os mesmos modelos e a animação do Blender 3D, dentro do React Three Fiber.'],
   ['Desenfoque de movimiento real sumando submuestras, lluvia en GPU, asfalto mojado con reflejo y posproceso propio.','Real motion blur from accumulated subsamples, GPU rain, wet asphalt with reflections and custom post-processing.','Desfoque de movimento real somando subamostras, chuva na GPU, asfalto molhado com reflexo e pós-processamento próprio.'],
   ['Se renderiza al doble de resolución y se reduce a 720p: sin eso se veía borroso.','Rendered at double resolution and scaled down to 720p: without it, it looked blurry.','Renderizado no dobro da resolução e reduzido para 720p: sem isso ficava borrado.']]},
 {id:'blender3d',n:['Blender 3D','Blender 3D','Blender 3D'],dim:'3D',min:136,
  sub:['3D de cine con EEVEE','Cinematic 3D with EEVEE','3D de cinema com EEVEE'],
  ag:'1 h 22 min',re:'54,5 min',tot:'2 h 16 min',tok:'~369 k',pre:null,
  tec:'Blender 5.3 · EEVEE · addon VRM · Python (bpy) · IK',
  mod:['VRoid propio (.vrm), MT-07, casco y ciudad cyberpunk (descargados)','Own VRoid (.vrm), MT-07, helmet and cyberpunk city (downloaded)','VRoid próprio (.vrm), MT-07, capacete e cidade cyberpunk (baixados)'],
  good:['Un video final sin IA: luz, sombras, niebla y reflejos reales, y el archivo queda editable.','A final video without AI: real light, shadows, fog and reflections, and an editable file.','Um vídeo final sem IA: luz, sombras, névoa e reflexos reais, e o arquivo fica editável.'],
  bad:['El render es lo más pesado: casi una hora.','The heaviest render: almost an hour.','O render mais pesado: quase uma hora.'],
  how:[['Toda la escena se arma con un script de Python: moto, ciudad, VRoid, casco, IK de manos y pies, cámaras y efectos.','The whole scene is built by a Python script: bike, city, VRoid, helmet, hand and foot IK, cameras and effects.','A cena toda é montada por um script Python: moto, cidade, VRoid, capacete, IK de mãos e pés, câmeras e efeitos.'],
   ['Es la fuente: su animación la usaron otras tres versiones.','It is the source: three other versions reused its animation.','É a fonte: outras três versões usaram sua animação.'],
   ['Sombras estables y sin cuadros B al codificar, para que nada parpadee.','Stable shadows and no B-frames when encoding, so nothing flickers.','Sombras estáveis e sem quadros B na codificação, para nada piscar.']]},
 {id:'blender2d',n:['Blender 2D','Blender 2D','Blender 2D'],dim:'2D',min:227,
  sub:['Anime con contornos, sacado de la escena 3D','Anime with outlines, made from the 3D scene','Anime com contornos, feito a partir da cena 3D'],
  ag:'2 h 12 min',re:'1 h 35 min',tot:'3 h 47 min',tok:'~329 k',
  pre:['Incluye la escena de Blender 3D: 72 min y ~195 k tokens (estimados).','Includes the Blender 3D scene: 72 min and ~195k tokens (estimated).','Inclui a cena do Blender 3D: 72 min e ~195 mil tokens (estimados).'],
  tec:'Blender 5.3 · EEVEE · Grease Pencil Line Art · cel shading por nodos · Python',
  mod:['Los de Blender 3D: VRoid propio, MT-07, casco y ciudad cyberpunk','The Blender 3D ones: own VRoid, MT-07, helmet and cyberpunk city','Os do Blender 3D: VRoid próprio, MT-07, capacete e cidade cyberpunk'],
  good:['El mejor look anime con personaje, si tenés tiempo.','The best anime look with a character, if you have time.','O melhor visual anime com personagem, se você tiver tempo.'],
  bad:['Lo más lento: 3 h 47 min en total.','The slowest: 3 h 47 min in total.','O mais lento: 3 h 47 min no total.'],
  how:[['Abre la escena de Blender 3D sin tocarla y la pasa a anime.','Opens the Blender 3D scene untouched and turns it into anime.','Abre a cena do Blender 3D sem mexer e a transforma em anime.'],
   ['Cel shading en los 59 materiales con un grupo de nodos de 3 escalones.','Cel shading on all 59 materials with a 3-step node group.','Cel shading nos 59 materiais com um grupo de nós de 3 degraus.'],
   ['Contornos con Grease Pencil Line Art: silueta, pliegues e intersecciones.','Outlines with Grease Pencil Line Art: silhouette, creases and intersections.','Contornos com Grease Pencil Line Art: silhueta, dobras e interseções.']]}
];
const VSTEPS_AI=[
 [['Armá la guía en low poly con Claude','Build the low poly guide with Claude','Monte o guia low poly com o Claude'],
  ['Pedile a Claude Code una escena en Three.js hecha con primitivas, con la lista de planos y los tiempos de la voz. Acá tardó 10 minutos.','Ask Claude Code for a Three.js scene made of primitives, with the shot list and the voice timings. Here it took 10 minutes.','Peça ao Claude Code uma cena em Three.js feita de primitivas, com a lista de planos e os tempos da voz. Aqui levou 10 minutos.']],
 [['Sacá las guías de cada plano','Export the guides for each shot','Gere os guias de cada plano'],
  ['Primer cuadro, mapa de profundidad (blanco cerca, negro lejos) y clip de movimiento. Fijan cámara, encuadre y tiempos.','First frame, depth map (white is near, black is far) and motion clip. They lock camera, framing and timing.','Primeiro quadro, mapa de profundidade (branco perto, preto longe) e clipe de movimento. Fixam câmera, enquadramento e tempos.']],
 [['Hacé la imagen de estilo','Make the style frame','Faça a imagem de estilo'],
  ['Convertí el primer cuadro en un cuadro terminado con una IA de imagen, con la hoja del personaje como referencia. Las imágenes cuestan mucho menos que el video: repetí hasta que te guste.','Turn the first frame into a finished frame with an image AI, using the character sheet as reference. Images cost far less than video: iterate until you like it.','Transforme o primeiro quadro num quadro final com uma IA de imagem, usando a ficha do personagem como referência. Imagens custam bem menos que vídeo: repita até gostar.']],
 [['Pasalo a video','Turn it into video','Passe para vídeo'],
  ['Subí el clip guía y la imagen de estilo a una herramienta de video a video o de transferencia de movimiento. Si acepta profundidad, subila también. Fidelidad media en la apariencia y alta en el movimiento y la cámara.','Upload the guide clip and the style frame to a video-to-video or motion-transfer tool. If it takes depth, upload that too. Medium fidelity for appearance, high for motion and camera.','Envie o clipe guia e a imagem de estilo para uma ferramenta de vídeo para vídeo ou de transferência de movimento. Se aceitar profundidade, envie também. Fidelidade média na aparência e alta no movimento e na câmera.']],
 [['Montá con el mismo audio','Edit it with the same audio','Monte com o mesmo áudio'],
  ['Armá el video con los mismos cortes y la misma mezcla. Los tiempos calzan porque la guía se hizo sobre la voz real.','Cut the video with the same edits and the same mix. Timing matches because the guide was built on the real voice.','Monte o vídeo com os mesmos cortes e a mesma mixagem. Os tempos batem porque o guia foi feito sobre a voz real.']]
];
const VSTEPS_CL=[
 [['Un brief común y la lista de planos','A shared brief and a shot list','Um briefing comum e a lista de planos'],['12 planos con su tiempo, su cámara y su acción, iguales para las 7 versiones.','12 shots with timing, camera and action, the same for all 7 versions.','12 planos com tempo, câmera e ação, iguais para as 7 versões.']],
 [['El audio primero','Audio first','O áudio primeiro'],['Voz en ElevenLabs, canción en Suno y efectos; los tiempos de la voz mandan sobre la animación.','Voice in ElevenLabs, song in Suno, plus effects; the voice timing drives the animation.','Voz no ElevenLabs, música no Suno e efeitos; os tempos da voz mandam na animação.']],
 [['Un agente por herramienta','One agent per tool','Um agente por ferramenta'],['Cada versión la hizo un agente de Claude Code por separado, para medir su tiempo y sus tokens.','Each version was built by a separate Claude Code agent, to measure its own time and tokens.','Cada versão foi feita por um agente do Claude Code separado, para medir o próprio tempo e os tokens.']],
 [['Revisar cuadros y corregir','Review frames and fix','Revisar quadros e corrigir'],['Cada agente miró hojas de contacto de sus cuadros y corrigió lo que fallaba antes de entregar.','Each agent looked at contact sheets of its frames and fixed what was wrong before delivering.','Cada agente olhou folhas de contato dos seus quadros e corrigiu o que falhava antes de entregar.']],
 [['Control de calidad','Quality control','Controle de qualidade'],['Medición de parpadeo zona por zona, nitidez y sonoridad: −14 LUFS, con la voz al menos 10 dB sobre la música.','Zone-by-zone flicker check, sharpness and loudness: −14 LUFS, with the voice at least 10 dB above the music.','Medição de cintilação zona por zona, nitidez e loudness: −14 LUFS, com a voz pelo menos 10 dB acima da música.']],
 [['Montaje','Assembly','Montagem'],['La tarjeta de cada versión, los videos, la grilla con las 7 a la vez y los costos, todo armado con ffmpeg y Python.','Each version\'s card, the videos, the grid with all 7 at once and the costs, all assembled with ffmpeg and Python.','O cartão de cada versão, os vídeos, a grade com as 7 ao mesmo tempo e os custos, tudo montado com ffmpeg e Python.']]
];
const VTIPS=[
 ['Si Three.js o Remotion se ven borrosos, renderizá al doble de resolución y reducí a 720p.','If Three.js or Remotion look blurry, render at double resolution and scale down to 720p.','Se Three.js ou Remotion ficarem borrados, renderize no dobro da resolução e reduza para 720p.'],
 ['Codificá sin cuadros B (-bf 0) y con sombras estables: así no parpadea.','Encode without B-frames (-bf 0) and with stable shadows: that stops flicker.','Codifique sem quadros B (-bf 0) e com sombras estáveis: assim não pisca.'],
 ['Hacé el audio antes que la animación: la voz real marca los tiempos.','Make the audio before the animation: the real voice sets the timing.','Faça o áudio antes da animação: a voz real marca os tempos.'],
 ['Para una guía de IA no importes modelos: la identidad del personaje va en una imagen de referencia aparte.','For an AI guide, don\'t import models: the character\'s identity goes in a separate reference image.','Para um guia de IA não importe modelos: a identidade do personagem vai numa imagem de referência separada.'],
 ['Medí cada versión con su propio agente: tiempo, render y tokens, y sumá lo que tomó prestado de otra.','Measure each version with its own agent: time, render and tokens, and add what it borrowed from another.','Meça cada versão com o próprio agente: tempo, render e tokens, e some o que pegou emprestado de outra.']
];
const VPROMPT_EN='Restyle this video as a cinematic anime-style night scene. Low heroic wide shot: a young man with short messy silver-grey hair that does not cover his eyes, red eyes and a black hoodie with the hood down stands in front of his blue naked motorcycle, holding a black helmet and raising his fist. His right eye burns with a blue-orange anime flame. Heavy rain, pink, cyan and yellow neon signs, wet asphalt reflections. Keep the original camera, framing, motion and timing. No text, no logos.';
const VPROMPT_ES=['Cambiá el estilo de este video a una escena nocturna de cine con estilo anime. Plano general heroico desde abajo: un joven de pelo corto, despeinado y gris plateado que no le tapa los ojos, ojos rojos y sudadera negra con la capucha bajada, parado delante de su moto naked azul, con un casco negro en la mano y el puño en alto. El ojo derecho le arde con una llama anime azul y naranja. Lluvia fuerte, letreros de neón rosa, cian y amarillo, reflejos en el asfalto mojado. Conservá la cámara, el encuadre, el movimiento y los tiempos originales. Sin texto ni logos.',
 '','Mude o estilo deste vídeo para uma cena noturna de cinema em estilo anime. Plano geral heroico de baixo: um jovem de cabelo curto, bagunçado e cinza-prateado que não cobre os olhos, olhos vermelhos e moletom preto com o capuz abaixado, em pé na frente da sua moto naked azul, com um capacete preto na mão e o punho erguido. O olho direito arde com uma chama de anime azul e laranja. Chuva forte, letreiros de neon rosa, ciano e amarelo, reflexos no asfalto molhado. Mantenha a câmera, o enquadramento, o movimento e os tempos originais. Sem texto nem logos.'];
const VT={
 title:['Videos con Claude','Videos made with Claude','Vídeos com Claude'],
 lead:['La misma escena de 27,5 s hecha 7 veces, cada una con otra herramienta, por agentes de Claude Code. Acá están los videos, cuánto tardó y gastó cada uno, cómo se hizo y cómo usar el más barato como guía para una IA de video.',
  'The same 27.5-second scene made 7 times, each with a different tool, by Claude Code agents. Here are the videos, how long each took and what it cost, how it was made, and how to use the cheapest one as a guide for an AI video tool.',
  'A mesma cena de 27,5 s feita 7 vezes, cada uma com outra ferramenta, por agentes do Claude Code. Aqui estão os vídeos, quanto cada um levou e gastou, como foi feito e como usar o mais barato como guia para uma IA de vídeo.'],
 jFull:['Video completo','Full video','Vídeo completo'],jCmp:['Comparar','Compare','Comparar'],jAll:['Las 7 versiones','The 7 versions','As 7 versões'],jAI:['De low poly a IA','From low poly to AI','De low poly para IA'],jHow:['Cómo se hizo','How it was made','Como foi feito'],
 fullH:['El video completo','The full video','O vídeo completo'],
 fullP:['5 min 32 s: cada versión con su tarjeta de datos, las 7 a la vez en una grilla, los costos y cuál elegir.','5 min 32 s: each version with its data card, all 7 at once in a grid, the costs and which one to pick.','5 min 32 s: cada versão com seu cartão de dados, as 7 ao mesmo tempo numa grade, os custos e qual escolher.'],
 dl:['Descargar (86 MB)','Download (86 MB)','Baixar (86 MB)'],
 sceneH:['La escena','The scene','A cena'],
 sceneP:['Un motociclista en una MT-07, de noche y con lluvia en una ciudad cyberpunk. Tres escapes que tiran fuego, se quita el casco, dice «BANKAI… PLUS!» con movimiento de labios, hace la V de la victoria, se le enciende el ojo con fuego anime y cierra con «Mantén tu corazón ardiendo». 12 planos, 720p, 24 cuadros por segundo y el mismo audio para todas.',
  'A rider on an MT-07 at night, in the rain, in a cyberpunk city. Three exhausts spitting fire, he takes off his helmet, says "BANKAI… PLUS!" with lip sync, flashes a victory sign, his eye lights up with anime fire and it closes on "Keep your heart burning" (in Spanish). 12 shots, 720p, 24 frames per second and the same audio for all of them.',
  'Um motociclista numa MT-07, à noite e com chuva numa cidade cyberpunk. Três escapamentos soltando fogo, ele tira o capacete, diz "BANKAI… PLUS!" com sincronia labial, faz o V da vitória, o olho acende com fogo de anime e fecha com "Mantenha seu coração ardendo" (em espanhol). 12 planos, 720p, 24 quadros por segundo e o mesmo áudio para todas.'],
 cmpH:['Comparar las 7','Compare all 7','Comparar as 7'],
 cmpP:['Ordenadas de menor a mayor tiempo total.','Sorted from shortest to longest total time.','Ordenadas do menor para o maior tempo total.'],
 thV:['Versión','Version','Versão'],thT:['Tipo','Type','Tipo'],thA:['Agente','Agent','Agente'],thR:['Render','Render','Render'],thTot:['Total','Total','Total'],thK:['Tokens','Tokens','Tokens'],thM:['Modelos 3D','3D models','Modelos 3D'],
 star:['* Incluye lo que tomó prestado de Blender 3D.','* Includes what it borrowed from Blender 3D.','* Inclui o que pegou emprestado do Blender 3D.'],
 readH:['Cómo leer los números','How to read the numbers','Como ler os números'],
 read:[['Agente: el trabajo del agente sin el render, más lo que tomó prestado de Blender 3D.','Agent: the agent\'s work without the render, plus what it borrowed from Blender 3D.','Agente: o trabalho do agente sem o render, mais o que pegou emprestado do Blender 3D.'],
  ['Total: agente + render, el reloj completo hasta tener el video.','Total: agent + render, the full clock time until the video was done.','Total: agente + render, o relógio completo até ter o vídeo.'],
  ['Tokens: todo lo que gastó el agente. Lo prestado de Blender 3D es una estimación según el tiempo.','Tokens: everything the agent spent. What was borrowed from Blender 3D is estimated by time share.','Tokens: tudo o que o agente gastou. O emprestado do Blender 3D é estimado pela proporção de tempo.'],
  ['No está medida la base común: preparar los modelos, el audio y el armado final.','Not measured: the shared groundwork, meaning model prep, audio and final assembly.','Não medido: a base comum, ou seja, preparar os modelos, o áudio e a montagem final.']],
 allH:['Las 7 versiones','The 7 versions','As 7 versões'],
 allP:['Cada video empieza con su tarjeta de datos. Tocá «Cómo se hizo» para ver el detalle.','Each video starts with its data card. Open "How it was made" for the details.','Cada vídeo começa com seu cartão de dados. Abra "Como foi feito" para ver o detalhe.'],
 sA:['Agente','Agent','Agente'],sR:['Render','Render','Render'],sT:['Total','Total','Total'],sK:['Tokens','Tokens','Tokens'],
 lTec:['Tecnologías','Technologies','Tecnologias'],lMod:['Modelos 3D','3D models','Modelos 3D'],lGood:['Sirve para','Good for','Serve para'],lBad:['Ojo','Watch out','Atenção'],
 howBtn:['Cómo se hizo','How it was made','Como foi feito'],
 pickH:['¿Cuál elegir?','Which one to pick?','Qual escolher?'],
 pick:[[['Una guía para IA generativa','A guide for generative AI','Um guia para IA generativa'],'threejs_lowpoly_basico'],[['Un video final con luz de cine, sin IA','A final video with cinematic light, no AI','Um vídeo final com luz de cinema, sem IA'],'blender3d'],
  [['Iterar cámaras sobre una animación hecha','Iterating cameras over an existing animation','Iterar câmeras sobre uma animação pronta'],'remotion3d'],[['Motion graphics o 2D barato','Motion graphics or cheap 2D','Motion graphics ou 2D barato'],'html2d']],
 aiH:['De low poly a IA generativa: video a video','From low poly to generative AI: video to video','De low poly para IA generativa: vídeo para vídeo'],
 aiP:['La versión más barata no está pensada como video final: es la guía que le das a una IA de video para que respete la cámara, el encuadre y los tiempos. La IA pone el look; la guía pone la dirección.',
  'The cheapest version is not meant as a final video: it is the guide you give an AI video tool so it respects camera, framing and timing. The AI brings the look; the guide brings the direction.',
  'A versão mais barata não é pensada como vídeo final: é o guia que você dá a uma IA de vídeo para respeitar câmera, enquadramento e tempos. A IA traz o visual; o guia traz a direção.'],
 gClip:['Clip de movimiento (plano 2)','Motion clip (shot 2)','Clipe de movimento (plano 2)'],gFrame:['Primer cuadro (plano 12)','First frame (shot 12)','Primeiro quadro (plano 12)'],gDepth:['Profundidad (plano 12)','Depth (shot 12)','Profundidade (plano 12)'],
 aiNote:['Los 7 videos de esta página no pasaron por IA generativa: este es el flujo para hacerlo. Probá un solo plano antes de pasar todos, así ves si la herramienta respeta el movimiento sin gastar créditos de más.',
  'None of the 7 videos on this page went through generative AI: this is the workflow to do it. Try a single shot before running them all, so you see whether the tool keeps the motion without wasting credits.',
  'Nenhum dos 7 vídeos desta página passou por IA generativa: este é o fluxo para fazer isso. Teste um único plano antes de passar todos, para ver se a ferramenta respeita o movimento sem gastar créditos à toa.'],
 aiPromptH:['Prompt de ejemplo para el plano 12','Example prompt for shot 12','Prompt de exemplo para o plano 12'],
 aiLinks:['Ver también','See also','Veja também'],
 howH:['Cómo se hicieron con Claude','How they were made with Claude','Como foram feitos com o Claude'],
 tipsH:['Lo que aprendimos','What we learned','O que aprendemos'],
 credH:['Créditos','Credits','Créditos'],
 cred:['Personaje VRoid de Arcane Coder. Música: Suno. Voz y efectos: ElevenLabs. Modelos de Sketchfab (CC BY 4.0): «Motorcycle Yamaha - MT 07 2024» de Nell_A4, «Cyberpunk City» de mortalityrexotable y «Motor Helmet» de VerbeeckTom. Truenos de Freesound (CC BY 4.0): pointedjack y fastson; el resto de los sonidos de Freesound son CC0.',
  'VRoid character by Arcane Coder. Music: Suno. Voice and effects: ElevenLabs. Sketchfab models (CC BY 4.0): "Motorcycle Yamaha - MT 07 2024" by Nell_A4, "Cyberpunk City" by mortalityrexotable and "Motor Helmet" by VerbeeckTom. Thunder from Freesound (CC BY 4.0): pointedjack and fastson; the other Freesound sounds are CC0.',
  'Personagem VRoid de Arcane Coder. Música: Suno. Voz e efeitos: ElevenLabs. Modelos do Sketchfab (CC BY 4.0): "Motorcycle Yamaha - MT 07 2024" de Nell_A4, "Cyberpunk City" de mortalityrexotable e "Motor Helmet" de VerbeeckTom. Trovões do Freesound (CC BY 4.0): pointedjack e fastson; os demais sons do Freesound são CC0.'],
 promoK:['Nuevo','New','Novo'],
 promoT:['Videos con Claude: la misma escena en 7 herramientas','Videos made with Claude: the same scene in 7 tools','Vídeos com Claude: a mesma cena em 7 ferramentas'],
 promoP:['Blender, Remotion, Three.js y HTML, con lo que tardó y gastó cada uno, y cómo pasar de low poly a IA de video.','Blender, Remotion, Three.js and HTML, with what each took and cost, and how to go from low poly to AI video.','Blender, Remotion, Three.js e HTML, com o que cada um levou e gastou, e como passar de low poly para IA de vídeo.'],
 home:['Inicio','Home','Início']
};
const vbyId=Object.fromEntries(VERS.map(v=>[v.id,v]));
const vvid=(src,poster,cls,label)=>'<video class="'+(cls||'')+'" controls playsinline preload="none" poster="'+poster+'" aria-label="'+esc(label)+'"><source src="'+src+'" type="video/mp4"></video>';
const vstat=(l,v,c)=>'<div class="vstat '+c+'"><span>'+esc(VL(l))+'</span><b>'+esc(v)+'</b></div>';
function vidPromoHTML(){return '<a class="vpromo half" href="#videos" data-r="videos"><img src="'+VID_V+'completo.webp" alt="" loading="lazy" width="1280" height="720"><span class="vp-b"><span class="bdgs"><span class="badge">'+VID_M+'</span></span><b>'+esc(VL(VT.promoT))+'</b><span>'+esc(VL(VT.promoP))+'</span></span></a>'}
let vidBuilt=false;
function showVideos(anchor){pageMode('vid');
  if(!vidBuilt){vidBuilt=true;const T=k=>esc(VL(VT[k]));
    const jump=[['vid-full','jFull'],['vid-cmp','jCmp'],['vid-all','jAll'],['vid-ai','jAI'],['vid-how','jHow']].map(j=>'<a href="#'+j[0]+'" data-vj="'+j[0]+'">'+T(j[1])+'</a>').join('');
    const rows=VERS.map(v=>'<tr><td><a href="#vv-'+v.id+'" data-vj="vv-'+v.id+'">'+esc(VL(v.n))+'</a></td><td>'+v.dim+'</td><td>'+esc(VN(v.ag))+(v.pre?' *':'')+'</td><td>'+esc(VN(v.re))+'</td><td><b>'+esc(VN(v.tot))+'</b></td><td>'+esc(v.tok)+'</td><td>'+esc(VL(v.mod))+'</td></tr>').join('');
    const cards=VERS.map(v=>'<article class="vcard" id="vv-'+v.id+'">'+vvid(VID_V+v.id+'.mp4?v=2',VID_V+v.id+'.webp','',VL(v.n))+
      '<div class="vc-b"><div class="vc-h"><h3>'+esc(VL(v.n))+'</h3><span class="badge">'+v.dim+'</span></div><p class="vc-sub">'+esc(VL(v.sub))+'</p>'+
      '<div class="vstats">'+vstat(VT.sA,VN(v.ag),'a')+vstat(VT.sR,VN(v.re),'r')+vstat(VT.sT,VN(v.tot),'t')+vstat(VT.sK,v.tok,'k')+'</div>'+
      (v.pre?'<p class="vc-pre">'+esc(VL(v.pre))+'</p>':'')+
      '<dl class="vc-dl"><dt>'+T('lTec')+'</dt><dd>'+esc(v.tec)+'</dd><dt>'+T('lMod')+'</dt><dd>'+esc(VL(v.mod))+'</dd><dt>'+T('lGood')+'</dt><dd>'+esc(VL(v.good))+'</dd><dt>'+T('lBad')+'</dt><dd>'+esc(VL(v.bad))+'</dd></dl>'+
      '<details class="acc"><summary>'+T('howBtn')+'</summary><div class="acc-b"><ul class="tips">'+v.how.map(h=>'<li>'+esc(VL(h))+'</li>').join('')+'</ul></div></details></div></article>').join('');
    const pick=VT.pick.map(p=>{const v=vbyId[p[1]];return '<a class="vpick" href="#vv-'+v.id+'" data-vj="vv-'+v.id+'"><span>'+esc(VL(p[0]))+'</span><b>'+esc(VL(v.n))+'</b><small>'+esc(VN(v.tot))+' · '+esc(v.tok)+'</small></a>'}).join('');
    const steps=(L)=>'<ol class="vsteps">'+L.map(s=>'<li><b>'+esc(VL(s[0]))+'</b><span>'+esc(VL(s[1]))+'</span></li>').join('')+'</ol>';
    const links=[['f-v2v',_t('Video a video')],['f-motion',_t('Transferencia de movimiento')],['h-runway','Runway'],['h-luma','Luma'],['h-kling','Kling'],['h-higgsfield','Higgsfield']].filter(l=>l[0].indexOf('f-')===0?FEATS[l[0].slice(2)]:TBY[l[0].slice(2)]);
    const G=VID_V+'guias/';
    $('#vid-body').innerHTML=
      '<p class="bdgs"><span class="badge">'+VID_M+'</span></p><nav class="vjump" aria-label="'+T('title')+'">'+jump+'</nav>'+
      '<section class="gsec" id="vid-full"><h2>'+T('fullH')+'</h2><p>'+T('fullP')+'</p>'+vvid(VID_V+'completo.mp4?v=2',VID_V+'completo.webp','vfull',VL(VT.fullH))+'<p class="vdl"><a class="btn" href="'+VID_V+'completo.mp4?v=2" download>'+T('dl')+'</a></p></section>'+
      '<section class="gsec"><h2>'+T('sceneH')+'</h2><p>'+T('sceneP')+'</p></section>'+
      '<section class="gsec" id="vid-cmp"><h2>'+T('cmpH')+'</h2><p>'+T('cmpP')+'</p><div class="tbl vtbl"><table><thead><tr><th>'+T('thV')+'</th><th>'+T('thT')+'</th><th>'+T('thA')+'</th><th>'+T('thR')+'</th><th>'+T('thTot')+'</th><th>'+T('thK')+'</th><th>'+T('thM')+'</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="vstar">'+T('star')+'</p>'+
        '<details class="acc"><summary>'+T('readH')+'</summary><div class="acc-b"><ul class="tips">'+VT.read.map(r=>'<li>'+esc(VL(r))+'</li>').join('')+'</ul></div></details></section>'+
      '<section class="gsec" id="vid-all"><h2>'+T('allH')+'</h2><p>'+T('allP')+'</p><div class="vgrid">'+cards+'</div></section>'+
      '<section class="gsec"><h2>'+T('pickH')+'</h2><div class="vpicks">'+pick+'</div></section>'+
      '<section class="gsec" id="vid-ai"><h2>'+T('aiH')+'</h2><p>'+T('aiP')+'</p>'+
        '<div class="vguides"><figure><video autoplay muted loop playsinline preload="metadata" poster="'+G+'P02_cuadro.webp" aria-label="'+T('gClip')+'"><source src="'+G+'P02_clip.mp4" type="video/mp4"></video><figcaption>'+T('gClip')+'</figcaption></figure>'+
        '<figure><img src="'+G+'P12_cuadro.webp" alt="'+T('gFrame')+'" loading="lazy" width="960" height="540"><figcaption>'+T('gFrame')+'</figcaption></figure>'+
        '<figure><img src="'+G+'P12_profundidad.webp" alt="'+T('gDepth')+'" loading="lazy" width="960" height="540"><figcaption>'+T('gDepth')+'</figcaption></figure></div>'+
        steps(VSTEPS_AI)+'<p class="banner vnote">'+T('aiNote')+'</p>'+
        '<div><span class="lbl">'+T('aiPromptH')+'</span>'+bibox(VPROMPT_EN,window.__LANG==='en'?'':VL(VPROMPT_ES))+'</div>'+
        (links.length?'<p class="vlinks"><span>'+T('aiLinks')+':</span> '+links.map(l=>'<a href="#'+l[0]+'" data-r="'+l[0]+'">'+esc(l[1])+'</a>').join(' · ')+'</p>':'')+'</section>'+
      '<section class="gsec" id="vid-how"><h2>'+T('howH')+'</h2>'+steps(VSTEPS_CL)+
        '<details class="acc big"><summary><h2>'+T('tipsH')+'</h2></summary><div class="acc-b"><ul class="tips">'+VTIPS.map(t=>'<li>'+esc(VL(t))+'</li>').join('')+'</ul></div></details></section>'+
      '<section class="gsec vcred"><h2>'+T('credH')+'</h2><p>'+T('cred')+'</p></section>';
    const body=$('#vid-body');
    body.addEventListener('click',e=>{const a=e.target.closest('a[data-vj]');if(!a)return;e.preventDefault();const el=document.getElementById(a.dataset.vj);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})});
    /* un solo video sonando a la vez */
    body.addEventListener('play',e=>{if(!e.target.muted)body.querySelectorAll('video').forEach(x=>{if(x!==e.target&&!x.muted)x.pause()})},true)}
  document.title=VL(VT.title)+' · Cinematic Helper';
  if(anchor)requestAnimationFrame(()=>{const el=document.getElementById(anchor);if(el)el.scrollIntoView({block:'start'})})}
