'use strict';
// Idiomas. El español es el texto original y la clave; {0}, {1}… son partes que cambian.
// Los nombres, mensajes y descripciones de la gente nunca pasan por aquí.
const LANG = (() => {
  const ok = ['es', 'en', 'pt'];
  const asked = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try {
    if (ok.includes(asked)) localStorage.setItem('lang', asked);
    saved = localStorage.getItem('lang');
  } catch { /* modo privado */ }
  if (ok.includes(saved)) return saved;
  const l = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return ok.includes(l) ? l : 'en';
})();
document.documentElement.lang = LANG;
const TEXTS = `
NVDSVEQZZ: tus clips de NVIDIA en el celular|NVDSVEQZZ: your NVIDIA clips on your phone|NVDSVEQZZ: seus clipes da NVIDIA no celular
Cómo se usa|How it works|Como usar
Novedades|What's new|Novidades
Preguntas|Questions|Perguntas
Idioma|Language|Idioma
Guardas el clip en la PC. Ya está en tu celular.|Save the clip on your PC. It's already on your phone.|Você salva o clipe no PC. Já está no celular.
NVDSVEQZZ pasa solo a tu galería cada clip que grabas con NVIDIA, con la misma calidad. Después lo editas o se lo mandas a tus amigos.|NVDSVEQZZ puts every clip you record with NVIDIA in your phone's gallery, in the same quality. Then edit it or send it to friends.|O NVDSVEQZZ leva sozinho para a galeria cada clipe que você grava com a NVIDIA, com a mesma qualidade. Depois você edita ou envia aos amigos.
Descargar para Windows|Download for Windows|Baixar para Windows
Windows 10 y 11|Windows 10 and 11|Windows 10 e 11
Descargar para Android|Download for Android|Baixar para Android
Android 10 o más nuevo|Android 10 or newer|Android 10 ou mais novo
Gratis. Versión|Free. Version|Grátis. Versão
. Instala los dos: uno en la PC y otro en el celular.|. Install both: one on the PC, one on the phone.|. Instale os dois: um no PC e outro no celular.
Llega con la app cerrada|Arrives with the app closed|Chega com o app fechado
Sigues jugando y el clip baja por tu WiFi a la galería. No tienes que buscar archivos ni conectar cables.|Keep playing while the clip downloads over your Wi-Fi. No hunting for files, no cables.|Continue jogando enquanto o clipe baixa pelo Wi-Fi. Sem procurar arquivos nem usar cabos.
Tú eliges la calidad|You choose the quality|Você escolhe a qualidade
El original, idéntico al de la PC, o una copia en 1080p o 720p que pesa mucho menos.|The original, identical to the one on your PC, or a much smaller 1080p or 720p copy.|O original, idêntico ao do PC, ou uma cópia em 1080p ou 720p bem menor.
También los viejos|Older clips too|Os antigos também
Encuentra los clips de NVIDIA que moviste a otro disco. Nunca cambia ni borra los originales.|It finds NVIDIA clips you moved to another drive. It never changes or deletes the originals.|Encontra os clipes da NVIDIA que você moveu para outro disco. Nunca altera nem apaga os originais.
Amigos y chat|Friends and chat|Amigos e chat
Agrega a tus amigos por su nombre, mira sus perfiles y mándales varios clips a la vez. Solo te escribe quien tú aceptes.|Add friends by username, see their profiles and send several clips at once. Only people you accept can message you.|Adicione amigos pelo nome, veja os perfis e envie vários clipes de uma vez. Só escreve para você quem você aceitar.
Instálala en la PC|Install it on your PC|Instale no PC
Abre el instalador y toca Instalar. Si Windows dice que protegió tu PC, toca|Open the installer and click Install. If Windows says it protected your PC, click|Abra o instalador e clique em Instalar. Se o Windows disser que protegeu o PC, clique em
Más información|More info|Mais informações
y|and|e
Ejecutar de todas formas|Run anyway|Executar assim mesmo
: pasa con los programas nuevos que no pagan un certificado. Si pregunta por la red, permite el acceso.|: this happens with new programs that don't pay for a certificate. If it asks about the network, allow access.|: isso acontece com programas novos que não pagam um certificado. Se perguntar sobre a rede, permita o acesso.
Instálala en el celular|Install it on your phone|Instale no celular
Descarga la app desde esta misma página. Android te pedirá permiso para instalarla desde el navegador, porque todavía no está en la Play Store.|Download the app from this page. Android will ask permission to install it from the browser, because it isn't on the Play Store yet.|Baixe o app nesta mesma página. O Android vai pedir permissão para instalar pelo navegador, porque ainda não está na Play Store.
Conéctalas una vez|Connect them once|Conecte uma vez
Con los dos en el mismo WiFi, escribe en el celular el código que sale en la PC. Después activa la descarga automática en Ajustes.|With both on the same Wi-Fi, enter the PC's code on your phone. Then turn on automatic saving in Settings.|Com os dois no mesmo Wi-Fi, digite no celular o código do PC. Depois ative o salvamento automático nos Ajustes.
La app y el programa avisan cuando hay una versión nueva y se actualizan con un toque.|Both apps tell you when there's a new version and update in one tap.|O app e o programa avisam quando há versão nova e atualizam com um toque.
No se pudieron cargar las novedades. Revisa tu internet y recarga la página.|Couldn't load what's new. Check your internet and reload the page.|Não foi possível carregar as novidades. Verifique a internet e recarregue a página.
¿Necesito mi cuenta de NVIDIA?|Do I need my NVIDIA account?|Preciso da minha conta NVIDIA?
No. La app lee los clips que ya están guardados en tu PC. Nunca le des tu contraseña de NVIDIA a ninguna app.|No. It reads clips already saved on your PC. Never give your NVIDIA password to any app.|Não. O app lê os clipes já salvos no PC. Nunca dê sua senha da NVIDIA a nenhum app.
¿Mis clips se suben a internet?|Are my clips uploaded?|Meus clipes vão para a internet?
No, van directo de tu PC a tu celular por el WiFi. Solo se sube el clip que decides mandarle a un amigo. Se guarda 3 días, y quien administra el servidor podría verlo, igual que los mensajes del chat.|No, they go straight from your PC to your phone over Wi-Fi. Only clips you choose to send a friend are uploaded. They're kept for 3 days, and whoever runs the server could see them, as well as chat messages.|Não, vão direto do PC para o celular pelo Wi-Fi. Só é enviado o clipe que você decide mandar a um amigo. Fica guardado por 3 dias, e quem administra o servidor poderia vê-lo, assim como as mensagens do chat.
¿Funciona fuera de casa?|Does it work away from home?|Funciona fora de casa?
El chat sí. Los clips de tu PC bajan cuando el celular vuelve a tu WiFi y la PC está encendida.|Chat does. Clips from your PC download when your phone is back on your Wi-Fi and the PC is on.|O chat sim. Os clipes do PC baixam quando o celular volta ao seu Wi-Fi e o PC está ligado.
¿Y en iPhone?|What about iPhone?|E no iPhone?
Todavía no hay app. En tu WiFi puedes abrir en Safari la dirección que sale en la PC y descargar los clips desde ahí.|There's no app yet. On your Wi-Fi you can open the address shown on the PC in Safari and download clips there.|Ainda não há app. No seu Wi-Fi você pode abrir no Safari o endereço que aparece no PC e baixar os clipes por ali.
¿Solo sirve para celular si tengo PC?|Is the phone app useful without a PC?|O app do celular serve sem PC?
Sin PC puedes chatear y recibir los clips que te manden.|Without a PC you can chat and receive clips people send you.|Sem PC você pode conversar e receber os clipes que enviarem.
¿Cómo la quito?|How do I remove it?|Como removo?
En Windows, desde Configuración, Aplicaciones, NVDSVEQZZ. En Android, como cualquier otra app. Tus clips se quedan donde están.|On Windows: Settings, Apps, NVDSVEQZZ. On Android, like any other app. Your clips stay where they are.|No Windows: Configurações, Aplicativos, NVDSVEQZZ. No Android, como qualquer app. Seus clipes ficam onde estão.
Creado por|Created by|Criado por
App independiente, sin relación oficial con NVIDIA. NVIDIA y ShadowPlay son marcas de NVIDIA Corporation. El programa de Windows usa Node.js y FFmpeg.|Independent app, not affiliated with NVIDIA. NVIDIA and ShadowPlay are trademarks of NVIDIA Corporation. The Windows program uses Node.js and FFmpeg.|App independente, sem relação oficial com a NVIDIA. NVIDIA e ShadowPlay são marcas da NVIDIA Corporation. O programa para Windows usa Node.js e FFmpeg.
Clip nuevo guardado|New clip saved|Clipe novo salvo
`.split('\n').slice(1, -1).map((l) => l.split('|'));

const EXACT = new Map();
const PATTERNS = [];
if (LANG !== 'es') {
  const col = LANG === 'en' ? 1 : 2;
  for (const row of TEXTS) {
    if (!row[0].includes('{0}')) EXACT.set(row[0], row[col]);
    else PATTERNS.push([new RegExp(`^${row[0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '([\\s\\S]+?)')}$`), row[col]]);
  }
  PATTERNS.sort((a, b) => b[0].source.length - a[0].source.length); // primero la más concreta
}
function T(text) {
  if (LANG === 'es' || !text || typeof text !== 'string') return text;
  const same = EXACT.get(text);
  if (same !== undefined) return same;
  for (const [re, out] of PATTERNS) {
    const m = re.exec(text);
    if (m) return out.replace(/\{(\d)\}/g, (_, i) => T(m[Number(i) + 1]));
  }
  return text;
}
/** Traduce los textos escritos en la propia página, antes de que se llene con datos. */
if (LANG !== 'es') {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (n.parentElement.closest('script, style')) continue;
    const clean = n.data.replace(/\s+/g, ' ').trim();
    if (clean) n.data = n.data.replace(/\S[\s\S]*\S|\S/, () => T(clean));
  }
  for (const a of ['aria-label', 'placeholder', 'alt', 'title']) {
    for (const e of document.querySelectorAll(`[${a}]`)) e.setAttribute(a, T(e.getAttribute(a)));
  }
}
document.title = T(document.title);
document.getElementById('lang').value = LANG;
document.getElementById('lang').onchange = (e) => { localStorage.setItem('lang', e.target.value); location.replace(location.pathname); };
