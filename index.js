import{a as p,S as g,i as m}from"./assets/vendor-C9cvWQx7.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(e){if(e.ep)return;e.ep=!0;const s=t(e);fetch(e.href,s)}})();const d="29465833-2a7a79fc7318dfcd77a5c91cc",h="https://pixabay.com/api/",b=async a=>(await p.get(h,{params:{key:d,q:a,image_type:"photo",orientation:"horizontal",safesearch:!0}})).data,c=document.querySelector(".gallery"),f=document.querySelector(".loader"),L=new g(".gallery a",{captionsData:"alt",captionDelay:250}),v=a=>{const r=a.map(({webformatURL:t,largeImageURL:o,tags:e,likes:s,views:l,comments:u,downloads:y})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${o}">
          <img class="gallery-image" src="${t}" alt="${e}" />
          <ul class="gallery-info">
            <li class="gallery-info-item">
              <span class="gallery-info-label">Likes</span>
              <span class="gallery-info-value">${s}</span>
            </li>
            <li class="gallery-info-item">
              <span class="gallery-info-label">Views</span>
              <span class="gallery-info-value">${l}</span>
            </li>
            <li class="gallery-info-item">
              <span class="gallery-info-label">Comments</span>
              <span class="gallery-info-value">${u}</span>
            </li>
            <li class="gallery-info-item">
              <span class="gallery-info-label">Downloads</span>
              <span class="gallery-info-value">${y}</span>
            </li>
          </ul>
        </a>
      </li>`).join("");c.insertAdjacentHTML("beforeend",r),L.refresh()},q=()=>{c.innerHTML=""},w=()=>{f.classList.add("is-visible")},P=()=>{f.classList.remove("is-visible")},i=document.querySelector(".form"),n=a=>m.error({message:a,position:"topRight",messageColor:"#ffffff",backgroundColor:"#ef4040",class:"custom-toast",timeout:4e3});i.addEventListener("submit",a=>{a.preventDefault();const r=a.currentTarget.elements["search-text"].value.trim();if(!r){n("Please enter a search query!");return}q(),w(),b(r).then(t=>{if(t.hits.length===0){n("Sorry, there are no images matching your search query. Please, try again!");return}v(t.hits)}).catch(()=>{n("Something went wrong. Please try again later!")}).finally(()=>{P(),i.reset()})});
//# sourceMappingURL=index.js.map
