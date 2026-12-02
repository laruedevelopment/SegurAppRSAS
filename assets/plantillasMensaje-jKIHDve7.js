import{i as e}from"./utils-ymzhaPe5.js";import{o as t,t as n}from"./supabase-BfZuOe1M.js";import{r}from"./placa-Cz_4qyPW.js";var i={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};i.node;var a=e(i),o={soat_por_vencer:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que el SOAT de {vehiculo} {cuando}.

Si le parece, con mucho gusto le ayudo a renovarlo a tiempo para que no se quede ni un día sin cobertura. ¿Lo coordinamos?

{despedida}`,soat_vencido:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Le escribo para recordarle que el SOAT de {vehiculo} {cuando}.

No quisiera que tenga un contratiempo en la vía, así que con mucho gusto le ayudo a ponerlo al día. Si ya lo renovó, cuénteme y actualizo mis datos.

{despedida}`,soat_sin_fecha:`{saludo}. {presentacion}. Espero que se encuentre muy bien.

Estamos pendientes de que {vehiculo} esté protegido y no tengo registrada la fecha de vencimiento de su SOAT. ¿Me ayuda confirmando hasta cuándo lo tiene vigente?

Si necesita expedirlo, con mucho gusto le colaboro.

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

{despedida}`},s=2e3,c={soat_por_vencer:`SOAT por vencer`,soat_vencido:`SOAT vencido`,soat_sin_fecha:`SOAT sin fecha registrada`,seguro_por_vencer:`Seguro por vencer`,seguro_vencido:`Seguro vencido`},l={saludo:`Saludo según la hora, con el nombre: "Buenos días, Carlos"`,presentacion:`"Le saluda (usuario), de (empresa)"`,vehiculo:`"su vehículo de placa ABC123"`,seguro:`"el seguro de su vehículo de placa…", "su seguro de hogar"…`,cuando:`"vence el 8 de enero de 2027 (faltan 37 días)" o "venció…"`,fecha:`Solo la fecha: "8 de enero de 2027"`,dias:`Días que faltan o que pasaron`,nombre:`Primer nombre del cliente, o el nombre de la empresa`,placa:`La placa o placas`,aseguradora:`Nombre de la aseguradora`,poliza:`Número de la póliza`,bien:`Bien asegurado (cuando no es un vehículo)`,asesor:`Nombre de quien tiene la sesión abierta`,empresa:`Nombre de la agencia`,despedida:`"¡Que tenga un excelente día!", según la hora`},u=/\{([a-záéíóúñ_]+)\}/gi,d=e=>Object.hasOwn(l,e);function f(e){return[...new Set([...e.matchAll(u)].map(e=>e[1]).filter(e=>!d(e)))]}function p(e,t){let n=[];for(let r of e.replace(/\r/g,``).split(`
`)){let e=[...r.matchAll(u)].map(e=>e[1]).filter(d);e.length&&e.every(e=>!t[e])||n.push(r.replace(u,(e,n)=>d(n)?t[n]??``:e))}return n.join(`
`).replace(/(?<!\.)\.\.(?!\.)/g,`.`).replace(/\n{3,}/g,`

`).trim()}var m=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`];function h(e){let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return`${r} de ${m[n-1]} de ${t}`}function g(e){let t=e.getHours();return t>=5&&t<12?{saludo:`Buenos días`,despedida:`¡Que tenga un excelente día!`}:t>=12&&t<19?{saludo:`Buenas tardes`,despedida:`¡Que tenga una excelente tarde!`}:{saludo:`Buenas noches`,despedida:`¡Que tenga una feliz noche!`}}var _=/^(SAS|S\.A\.S\.?|SA|S\.A\.?|LTDA\.?|E\.U\.?|HDI|SBS|AXA|BBVA|PH|P\.H\.?|IPS|ESP|E\.S\.P\.?)$/,v=new Set([`de`,`del`,`la`,`las`,`los`,`y`,`e`]);function y(e){return e.trim().split(/\s+/).map((e,t)=>{if(_.test(e.toUpperCase()))return e.toUpperCase();let n=e.toLocaleLowerCase(`es`);return t>0&&v.has(n)?n:n.charAt(0).toLocaleUpperCase(`es`)+n.slice(1)}).join(` `)}var b=/\b(S\.?\s?A\.?\s?S|S\.\s?A\b|SA$|LTDA|LIMITADA|E\.U|FUNDACI[OÓ]N|ASOCIACI[OÓ]N|COOPERATIVA|CONSORCIO|UNI[OÓ]N TEMPORAL|EDIFICIO|CONJUNTO|COLEGIO|CORPORACI[OÓ]N|INSTITUTO|IGLESIA|JUNTA|SOCIEDAD|INVERSIONES|CONSTRUCTORA|TRANSPORTES|COMERCIALIZADORA|SERVICIOS|INGENIER[IÍ]A|CL[IÍ]NICA|CENTRO)\b|S\.A\.?S?\.?$/i,x=e=>b.test(e.trim());function S(e){let t=(e??``).trim();return t?x(t)?y(t):y(t.split(/\s+/)[0]):``}function C(e,t,n){let{saludo:r,despedida:i}=g(n),a=S(e),o=t.persona?.trim()?y(t.persona.trim().split(/\s+/)[0]):``;return{saludo:a?`${r}, ${x(e)?`equipo de `:``}${a}`:r,presentacion:o?`Le saluda ${o}, de ${t.empresa}`:`Le saludamos de ${t.empresa}`,nombre:a,asesor:o,empresa:t.empresa,despedida:i}}function w(e,t){let n=h(e);return t===0?`vence hoy, ${n}`:t===1?`vence mañana, ${n}`:t>1?`vence el ${n} (faltan ${t} días)`:t===-1?`venció ayer, ${n}`:`venció el ${n} (hace ${-t} días)`}function T(e){return e.length===0?``:e.length===1?`de placa ${e[0]}`:e.length>6?`de sus ${e.length} vehículos`:`de placas ${e.slice(0,-1).join(`, `)} y ${e[e.length-1]}`}function E(e,t,n,r=o){let i=!!e.vence&&e.dias!=null;return p(r[i?e.dias<0?`soat_vencido`:`soat_por_vencer`:`soat_sin_fecha`],{...C(e.cliente,t,n),vehiculo:`su vehículo ${T(e.placa?[e.placa]:[])}`.trim(),placa:e.placa,seguro:`su SOAT`,cuando:i?w(e.vence,e.dias):``,fecha:i?h(e.vence):``,dias:i?String(Math.abs(e.dias)):``})}function D(e,t){let n=`${e??``} ${t??``}`.toUpperCase(),r=(e,t=!1)=>({tipo:`otro`,nombre:e,conBien:t});if(/CUMPLIMIENTO|SERIEDAD/.test(n))return r(`póliza de cumplimiento`,!0);if(/RESPONSABILIDAD|\bR\.?C\b/.test(n)&&!/LIVIANOS|PESADOS|AUTOM|MOTO/.test(n))return r(`póliza de responsabilidad civil`,!0);if(/LIVIANOS|PESADOS|AUTOM|MOTO|VEH[IÍ]CUL/.test(n))return{tipo:`vehiculo`};if(/HOGAR/.test(n))return r(`seguro de hogar`,!0);if(/COPROPIEDAD|ZONAS COMUNES/.test(n))return r(`seguro de la copropiedad`,!0);if(/ACCIDENTE/.test(n))return r(`seguro de accidentes`);if(/SALUD|M[EÉ]DIC/.test(n))return r(`seguro de salud`);if(/VIDA/.test(n))return r(`seguro de vida`);if(/ARRIEND|ARRENDAM/.test(n))return r(`seguro de arrendamiento`,!0);if(/TRANSPORTE/.test(n))return r(`seguro de transporte`,!0);let i=(e??``).trim().toLocaleLowerCase(`es`);return r(i&&!/recordatorio|general|vari/.test(i)?`seguro de ${i}`:`seguro`,!0)}var O=(e,t)=>!/T[EÉ]CNIC?O[\s-]*MEC|TECNOMEC|\bRTM\b/i.test(`${e??``} ${t??``}`);function k(e,t,n,i=o){let a=r(e.bien);if(/\bSOAT\b/i.test(`${e.ramo??``} ${e.producto??``}`))return E({cliente:e.cliente,placa:a.join(`, `),vence:e.vence,dias:e.dias},t,n,i);let s=D(e.ramo,e.producto),c=(e.bien??``).trim(),l=s.tipo===`otro`&&s.conBien&&!!c&&c.length<=90&&!/^COLECTIV/i.test(c)&&c.toUpperCase()!==(e.cliente??``).trim().toUpperCase(),u=s.tipo===`vehiculo`?`su vehículo ${T(a)}`.trim():``;return p(i[e.dias<0?`seguro_vencido`:`seguro_por_vencer`],{...C(e.cliente,t,n),seguro:s.tipo===`vehiculo`?`el seguro de ${u}`:`su ${s.nombre}`,vehiculo:u,placa:a.join(`, `),cuando:w(e.vence,e.dias),fecha:h(e.vence),dias:String(Math.abs(e.dias)),aseguradora:e.aseguradora?y(e.aseguradora):``,poliza:e.nroPoliza??``,bien:l?c:``})}function A(e){for(let t of(e??``).split(/[/,;|]|\s-\s|\sy\s|\so\s/i)){let e=t.replace(/\D/g,``);if(e.length===10&&e.startsWith(`3`))return`57${e}`;if(e.length===12&&e.startsWith(`573`))return e;if(e.length===20&&e[0]===`3`&&e[10]===`3`)return`57${e.slice(0,10)}`}return null}var j=[`plantillas-mensaje`];async function M(){let{data:e,error:t}=await n.from(`plantillas_mensaje`).select(`clave, texto`);if(t)throw t;let r={...o},i=[];for(let t of e??[])Object.hasOwn(o,t.clave)&&(r[t.clave]=t.texto,i.push(t.clave));return{textos:r,propias:i}}var N=()=>t({queryKey:j,queryFn:M,staleTime:6e4,retry:!1});async function P(e,t,r){let{error:i}=await n.from(`plantillas_mensaje`).upsert({clave:e,texto:t,usuario_id:r,factualizado:new Date().toISOString()},{onConflict:`clave`});if(i)throw i}async function F(e){let{error:t}=await n.from(`plantillas_mensaje`).delete().eq(`clave`,e);if(t)throw t}export{O as a,E as c,o as d,l as f,N as i,s as l,a as m,P as n,A as o,f as p,F as r,k as s,j as t,c as u};