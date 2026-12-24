// Google Analytics بلا كوكيز: القيم بتضل بذاكرة الصفحة وما بتنحفظ عند الزائر
{
const J={};
Object.defineProperty(document,'cookie',{configurable:true,get:()=>Object.entries(J).map(e=>e.join('=')).join('; '),set:s=>{const m=String(s).match(/^\s*([^=;]*)=([^;]*)/);if(m)J[m[1]]=m[2]}});
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments)};
gtag('js',new Date());
gtag('config','G-GB47BQZB42',{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-GB47BQZB42';document.head.append(s);
document.addEventListener('click',e=>{
const a=e.target.closest('a[href*="wa.me/"],a[href^="tel:"]');
if(a)gtag('event',a.href.startsWith('tel:')?'phone_click':'whatsapp_click',{page:location.pathname,language_version:document.documentElement.lang});
},true);
}
