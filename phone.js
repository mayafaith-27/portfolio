/* Gives every light video in /web its preview picture, so it never shows as a black box while loading. */
(function(){function f(){document.querySelectorAll('video').forEach(function(v){var m=/(web\/[\w.-]+)\.mp4/.exec(v.getAttribute('src')||'');if(m&&!v.getAttribute('poster'))v.setAttribute('poster',m[1]+'.jpg');});}
new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});document.addEventListener('DOMContentLoaded',f);})();
