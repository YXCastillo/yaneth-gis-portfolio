"use client";

import {useEffect,useId,useRef,useState,type ReactNode} from "react";
import {createPortal} from "react-dom";

export default function PreviewLink({href,title,tag,summary,image,diagram,children}:{href:string;title:string;tag:string;summary:string;image?:string;diagram?:string;children:ReactNode}){
  const link=useRef<HTMLAnchorElement>(null);
  const timer=useRef<number|null>(null);
  const id=useId();
  const [box,setBox]=useState<{left:number;top:number;above:boolean}|null>(null);
  const close=()=>{
    if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null;}
    setBox(null);
  };
  const show=()=>{
    if(timer.current!==null)window.clearTimeout(timer.current);
    timer.current=window.setTimeout(()=>{
      timer.current=null;
      const r=link.current?.getBoundingClientRect();
      if(!r)return;
      const above=(href.startsWith("#")&&r.top>=275)||(window.innerHeight-r.bottom<275&&r.top>window.innerHeight-r.bottom);
      setBox({left:Math.max(12,Math.min(r.left,window.innerWidth-312)),top:above?r.top-8:r.bottom+8,above});
    },135);
  };
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape")close();};
    window.addEventListener("keydown",key);
    window.addEventListener("scroll",close,{passive:true});
    window.addEventListener("resize",close);
    return ()=>{
      if(timer.current!==null)window.clearTimeout(timer.current);
      window.removeEventListener("keydown",key);
      window.removeEventListener("scroll",close);
      window.removeEventListener("resize",close);
    };
  },[]);
  return <><a ref={link} className={href.startsWith("#")?"resume-preview-link resume-preview-local":"resume-preview-link"} href={href} aria-describedby={box?id:undefined}
    onPointerEnter={e=>{if(e.pointerType==="mouse"&&window.matchMedia("(hover: hover)").matches)show();}}
    onPointerLeave={close} onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))show();}} onBlur={close}>{children}</a>
    {box&&createPortal(<span className="resume-preview-card" id={id} role="tooltip" style={{left:box.left,top:box.top,transform:box.above?"translateY(-100%)":undefined}}>{image?<img src={image} alt=""/>:<span className="resume-preview-diagram">{diagram}</span>}<span className="resume-preview-body"><small>{tag}</small><strong>{title}</strong><span>{summary}</span><small>{href.startsWith("#")?"View project details →":"View case study →"}</small></span></span>,document.body)}</>;
}
