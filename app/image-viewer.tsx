"use client";

import {useEffect, useRef} from "react";
import "./image-viewer.css";

export default function ImageViewer(){
  const dialog=useRef<HTMLDialogElement>(null);
  const picture=useRef<HTMLImageElement>(null);
  const close=useRef<HTMLButtonElement>(null);
  const zoom=useRef<HTMLButtonElement>(null);
  const stage=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const modal=dialog.current, photo=picture.current, closer=close.current, zoomer=zoom.current, viewport=stage.current;
    if(!modal||!photo||!closer||!zoomer||!viewport)return;
    const selector='main img[alt]:not([alt=""])';
    let trigger:HTMLImageElement|null=null;
    let previousOverflow="";
    const eligible=(img:HTMLImageElement)=>img.matches(selector)&&!!img.alt.trim()&&!img.closest("a, button, [aria-hidden=true], [data-no-enlarge]");
    const scan=()=>document.querySelectorAll<HTMLImageElement>(selector).forEach(img=>{
      if(!eligible(img)||img.hasAttribute("data-enlarge"))return;
      img.setAttribute("data-enlarge","");
      img.tabIndex=0;
      img.setAttribute("role","button");
      img.setAttribute("aria-label",`Enlarge image: ${img.alt}`);
      img.setAttribute("aria-haspopup","dialog");
    });
    scan();
    const observer=new MutationObserver(scan);
    observer.observe(document.body,{childList:true,subtree:true});
    const resetZoom=()=>{
      modal.classList.remove("is-zoomed");
      zoomer.textContent="Zoom in";
      zoomer.setAttribute("aria-pressed","false");
    };
    const open=(event:Event)=>{
      const img=event.target;
      if(!(img instanceof HTMLImageElement)||!eligible(img)||modal.open)return;
      if(event instanceof KeyboardEvent&&!["Enter"," "].includes(event.key))return;
      event.preventDefault();
      trigger=img;
      photo.alt=img.alt;
      photo.src=img.dataset.fullSrc||img.currentSrc||img.src;
      resetZoom();
      previousOverflow=document.body.style.overflow;
      modal.showModal();
      document.body.style.overflow="hidden";
      closer.focus();
    };
    const dismiss=()=>modal.close();
    const restore=()=>{
      document.body.style.overflow=previousOverflow;
      photo.removeAttribute("src");
      trigger?.focus({preventScroll:true});
      trigger=null;
    };
    const toggle=()=>{
      const expanded=modal.classList.toggle("is-zoomed");
      zoomer.textContent=expanded?"Fit to screen":"Zoom in";
      zoomer.setAttribute("aria-pressed",String(expanded));
      if(!expanded)viewport.scrollTo(0,0);
    };
    const backdrop=(event:MouseEvent)=>{if(event.target===viewport) dismiss()};
    document.addEventListener("click",open);
    document.addEventListener("keydown",open);
    closer.addEventListener("click",dismiss);
    zoomer.addEventListener("click",toggle);
    modal.addEventListener("close",restore);
    viewport.addEventListener("click",backdrop);
    return ()=>{
      observer.disconnect();
      document.removeEventListener("click",open);
      document.removeEventListener("keydown",open);
      closer.removeEventListener("click",dismiss);
      zoomer.removeEventListener("click",toggle);
      modal.removeEventListener("close",restore);
      viewport.removeEventListener("click",backdrop);
      if(modal.open){modal.close();restore()}
    };
  },[]);

  return <dialog ref={dialog} className="site-image-viewer" aria-label="Enlarged image">
    <div className="site-image-viewer-controls">
      <button ref={zoom} type="button" aria-pressed="false">Zoom in</button>
      <button ref={close} type="button">Close <span aria-hidden="true">×</span></button>
    </div>
    <div ref={stage} className="site-image-viewer-stage"><img ref={picture} alt=""/></div>
  </dialog>;
}
