import{i as e}from"./utils-ymzhaPe5.js";import{o as t,t as n}from"./supabase-BfZuOe1M.js";import{r}from"./placa-Cz_4qyPW.js";var i={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};i.node;var a=e(i),o={soat_por_vencer:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que el SOAT de {vehiculo} {cuando}.

{rtm}

Si le parece, con mucho gusto le ayudo a renovarlo a tiempo para que no se quede ni un día sin cobertura. ¿Lo coordinamos?

{despedida}`,soat_vencido:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que el SOAT de {vehiculo} {cuando}.

{rtm}

No quisiera que tenga un contratiempo en la vía, así que con mucho gusto le ayudo a ponerlo al día. Si ya lo renovó, cuénteme y actualizo mis datos.

{despedida}`,soat_sin_fecha:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Estamos pendientes de que {vehiculo} esté protegido y no tengo registrada la fecha de vencimiento de su SOAT. ¿Me ayuda confirmando hasta cuándo lo tiene vigente?

Si necesita expedirlo, con mucho gusto le colaboro.

{despedida}`,rtm_por_vencer:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que la revisión técnico-mecánica de {vehiculo} {cuando}.

Le aviso con tiempo para que la pueda programar sin afanes. Si le puedo ayudar en algo, cuente conmigo.

{despedida}`,rtm_vencido:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que la revisión técnico-mecánica de {vehiculo} {cuando}.

Para que no tenga contratiempos en la vía, le recomiendo hacerla pronto. Si ya la hizo, cuénteme y actualizo mis datos.

{despedida}`,seguro_por_vencer:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que {seguro} {cuando}.

Aseguradora: {aseguradora}
Póliza No. {poliza}
Bien asegurado: {bien}

Quisiera acompañarle con la renovación con tiempo, para que no se quede ni un día sin protección. ¿Cuándo le queda bien que lo revisemos?

{despedida}`,seguro_vencido:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que {seguro} {cuando}.

Aseguradora: {aseguradora}
Póliza No. {poliza}
Bien asegurado: {bien}

Quiero ayudarle a recuperar la protección lo antes posible. Si ya hizo la renovación por otro medio, cuénteme y actualizo mis datos.

{despedida}`},s=2e3,c={soat_por_vencer:`SOAT por vencer`,soat_vencido:`SOAT vencido`,soat_sin_fecha:`SOAT sin fecha registrada`,rtm_por_vencer:`Técnico-mecánica por vencer`,rtm_vencido:`Técnico-mecánica vencida`,seguro_por_vencer:`Seguro por vencer`,seguro_vencido:`Seguro vencido`},l={saludo:`El saludo según la hora, con el nombre del cliente. Cambia solo entre días, tardes y noches.`,presentacion:`Dice quién escribe: la persona que tiene la sesión abierta y el nombre de la agencia.`,vehiculo:`El vehículo del cliente con su placa, ya redactado para ponerlo dentro de una frase.`,seguro:`El seguro que vence, ya redactado según su tipo: vehículo, hogar, vida, cumplimiento…`,cuando:`La frase completa del vencimiento: dice si vence o ya venció, la fecha y los días. Es la más útil.`,fecha:`Solo la fecha de vencimiento, sin más palabras.`,dias:`Solo el número de días que faltan, o que pasaron si ya venció.`,nombre:`El primer nombre del cliente. Si es una empresa, su nombre completo.`,placa:`Solo la placa, o las placas si son varios vehículos.`,aseguradora:`La compañía de seguros de la póliza. No se usa en los mensajes de SOAT.`,poliza:`El número de la póliza. No se usa en los mensajes de SOAT.`,bien:`Lo asegurado cuando no es un vehículo: una dirección, un contrato… No se usa en SOAT.`,asesor:`El primer nombre de quien tiene la sesión abierta.`,empresa:`El nombre de la agencia.`,despedida:`La despedida según la hora: excelente día, excelente tarde o feliz noche.`,rtm:`La frase de la revisión técnico-mecánica. Solo en mensajes de SOAT, y solo si el RUNT trajo la fecha.`},u={saludo:`Saludo`,presentacion:`Presentación`,vehiculo:`Vehículo`,seguro:`Seguro`,cuando:`Cuándo vence`,fecha:`Fecha`,dias:`Días`,nombre:`Nombre`,placa:`Placa`,aseguradora:`Aseguradora`,poliza:`Número de póliza`,bien:`Bien asegurado`,asesor:`Asesor`,empresa:`Agencia`,despedida:`Despedida`,rtm:`Técnico-mecánica`},d=/\{([a-záéíóúñ_]+)\}/gi,f=e=>Object.hasOwn(l,e);function p(e){return[...new Set([...e.matchAll(d)].map(e=>e[1]).filter(e=>!f(e)))]}function m(e,t){let n=[];for(let r of e.replace(/\r/g,``).split(`
`)){let e=[...r.matchAll(d)].map(e=>e[1]).filter(f);e.length&&e.every(e=>!t[e])||n.push(r.replace(d,(e,n)=>f(n)?t[n]??``:e))}return n.join(`
`).replace(/(?<!\.)\.\.(?!\.)/g,`.`).replace(/\n{3,}/g,`

`).trim()}var h=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`];function g(e){let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return`${r} de ${h[n-1]} de ${t}`}function _(e){let t=e.getHours();return t>=5&&t<12?{saludo:`Buenos días`,despedida:`¡Que tenga un excelente día!`}:t>=12&&t<19?{saludo:`Buenas tardes`,despedida:`¡Que tenga una excelente tarde!`}:{saludo:`Buenas noches`,despedida:`¡Que tenga una feliz noche!`}}var v=/^(SAS|S\.A\.S\.?|SA|S\.A\.?|LTDA\.?|E\.U\.?|HDI|SBS|AXA|BBVA|PH|P\.H\.?|IPS|ESP|E\.S\.P\.?)$/,y=new Set([`de`,`del`,`la`,`las`,`los`,`y`,`e`]);function b(e){return e.trim().split(/\s+/).map((e,t)=>{if(v.test(e.toUpperCase()))return e.toUpperCase();let n=e.toLocaleLowerCase(`es`);return t>0&&y.has(n)?n:n.charAt(0).toLocaleUpperCase(`es`)+n.slice(1)}).join(` `)}var x=/\b(S\.?\s?A\.?\s?S|S\.\s?A\b|SA$|LTDA|LIMITADA|E\.U|FUNDACI[OÓ]N|ASOCIACI[OÓ]N|COOPERATIVA|CONSORCIO|UNI[OÓ]N TEMPORAL|EDIFICIO|CONJUNTO|COLEGIO|CORPORACI[OÓ]N|INSTITUTO|IGLESIA|JUNTA|SOCIEDAD|INVERSIONES|CONSTRUCTORA|TRANSPORTES|COMERCIALIZADORA|SERVICIOS|INGENIER[IÍ]A|CL[IÍ]NICA|CENTRO)\b|S\.A\.?S?\.?$/i,S=e=>x.test(e.trim());function C(e){let t=(e??``).trim();return t?S(t)?b(t):b(t.split(/\s+/)[0]):``}function w(e,t,n){let{saludo:r,despedida:i}=_(n),a=C(e),o=t.persona?.trim()?b(t.persona.trim().split(/\s+/)[0]):``;return{saludo:a?`${r}, ${S(e)?`equipo de `:``}${a}`:r,presentacion:o?`Le saluda ${o}, de ${t.empresa}`:`Le saludamos de ${t.empresa}`,nombre:a,asesor:o,empresa:t.empresa,despedida:i}}function T(e,t){let n=g(e);return t===0?`vence hoy, ${n}`:t===1?`vence mañana, ${n}`:t>1?`vence el ${n} (faltan ${t} días)`:t===-1?`venció ayer, ${n}`:`venció el ${n} (hace ${-t} días)`}function E(e){return e.length===0?``:e.length===1?`de placa ${e[0]}`:e.length>6?`de sus ${e.length} vehículos`:`de placas ${e.slice(0,-1).join(`, `)} y ${e[e.length-1]}`}function D(e){if(!e.rtmVence||e.rtmDias==null)return``;let t=e.dias!=null&&e.rtmDias<e.dias?` Es lo primero que se le vence.`:``;return`También le cuento que la revisión técnico-mecánica ${T(e.rtmVence,e.rtmDias)}.${t}`.replace(`También le cuento que la`,`Además, la`)}function O(e,t,n,r=o){let i=!!e.vence&&e.dias!=null;return m(r[i?e.dias<0?`soat_vencido`:`soat_por_vencer`:`soat_sin_fecha`],{...w(e.cliente,t,n),vehiculo:`su vehículo ${E(e.placa?[e.placa]:[])}`.trim(),placa:e.placa,seguro:`su SOAT`,rtm:D(e),cuando:i?T(e.vence,e.dias):``,fecha:i?g(e.vence):``,dias:i?String(Math.abs(e.dias)):``})}function k(e,t,n,r=o){return m(r[e.dias<0?`rtm_vencido`:`rtm_por_vencer`],{...w(e.cliente,t,n),vehiculo:`su vehículo ${E(e.placa?[e.placa]:[])}`.trim(),placa:e.placa,cuando:T(e.vence,e.dias),fecha:g(e.vence),dias:String(Math.abs(e.dias))})}function A(e,t){let n=`${e??``} ${t??``}`.toUpperCase(),r=(e,t=!1)=>({tipo:`otro`,nombre:e,conBien:t});if(/CUMPLIMIENTO|SERIEDAD/.test(n))return r(`póliza de cumplimiento`,!0);if(/RESPONSABILIDAD|\bR\.?C\b/.test(n)&&!/LIVIANOS|PESADOS|AUTOM|MOTO/.test(n))return r(`póliza de responsabilidad civil`,!0);if(/LIVIANOS|PESADOS|AUTOM|MOTO|VEH[IÍ]CUL/.test(n))return{tipo:`vehiculo`};if(/HOGAR/.test(n))return r(`seguro de hogar`,!0);if(/COPROPIEDAD|ZONAS COMUNES/.test(n))return r(`seguro de la copropiedad`,!0);if(/ACCIDENTE/.test(n))return r(`seguro de accidentes`);if(/SALUD|M[EÉ]DIC/.test(n))return r(`seguro de salud`);if(/VIDA/.test(n))return r(`seguro de vida`);if(/ARRIEND|ARRENDAM/.test(n))return r(`seguro de arrendamiento`,!0);if(/TRANSPORTE/.test(n))return r(`seguro de transporte`,!0);let i=(e??``).trim().toLocaleLowerCase(`es`);return r(i&&!/recordatorio|general|vari/.test(i)?`seguro de ${i}`:`seguro`,!0)}var j=(e,t)=>!/T[EÉ]CNIC?O[\s-]*MEC|TECNOMEC|\bRTM\b/i.test(`${e??``} ${t??``}`);function M(e,t,n,i=o){let a=r(e.bien);if(/\bSOAT\b/i.test(`${e.ramo??``} ${e.producto??``}`))return O({cliente:e.cliente,placa:a.join(`, `),vence:e.vence,dias:e.dias,rtmVence:e.rtmVence,rtmDias:e.rtmDias},t,n,i);let s=A(e.ramo,e.producto),c=(e.bien??``).trim(),l=s.tipo===`otro`&&s.conBien&&!!c&&c.length<=90&&!/^COLECTIV/i.test(c)&&c.toUpperCase()!==(e.cliente??``).trim().toUpperCase(),u=s.tipo===`vehiculo`?`su vehículo ${E(a)}`.trim():``;return m(i[e.dias<0?`seguro_vencido`:`seguro_por_vencer`],{...w(e.cliente,t,n),seguro:s.tipo===`vehiculo`?`el seguro de ${u}`:`su ${s.nombre}`,vehiculo:u,placa:a.join(`, `),cuando:T(e.vence,e.dias),fecha:g(e.vence),dias:String(Math.abs(e.dias)),aseguradora:e.aseguradora?b(e.aseguradora):``,poliza:e.nroPoliza??``,bien:l?c:``})}function N(e){for(let t of(e??``).split(/[/,;|]|\s-\s|\sy\s|\so\s/i)){let e=t.replace(/\D/g,``);if(e.length===10&&e.startsWith(`3`))return`57${e}`;if(e.length===12&&e.startsWith(`573`))return e;if(e.length===20&&e[0]===`3`&&e[10]===`3`)return`57${e.slice(0,10)}`}return null}var P=[`plantillas-mensaje`];async function F(){let{data:e,error:t}=await n.from(`plantillas_mensaje`).select(`clave, texto`);if(t)throw t;let r={...o},i=[];for(let t of e??[])Object.hasOwn(o,t.clave)&&(r[t.clave]=t.texto,i.push(t.clave));return{textos:r,propias:i}}var I=()=>t({queryKey:P,queryFn:F,staleTime:6e4,retry:!1});async function L(e,t,r){let{error:i}=await n.from(`plantillas_mensaje`).upsert({clave:e,texto:t,usuario_id:r,factualizado:new Date().toISOString()},{onConflict:`clave`});if(i)throw i}async function R(e){let{error:t}=await n.from(`plantillas_mensaje`).delete().eq(`clave`,e);if(t)throw t}export{j as a,M as c,c as d,u as f,a as g,p as h,I as i,O as l,l as m,L as n,N as o,o as p,R as r,k as s,P as t,s as u};