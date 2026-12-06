"use client";

import {useRef,useState} from "react";

export default function HomeMark({href="/"}:{href?:string}){
  const [coords,setCoords]=useState("32.78° N, 96.80° W");
  const requested=useRef(false);
  const locate=()=>{
    if(requested.current||!window.isSecureContext||!navigator.geolocation)return;
    requested.current=true;
    navigator.geolocation.getCurrentPosition(({coords:{latitude,longitude}})=>{
      setCoords(`${Math.abs(latitude).toFixed(2)}° ${latitude>=0?"N":"S"}, ${Math.abs(longitude).toFixed(2)}° ${longitude>=0?"E":"W"}`);
    },()=>{}, {enableHighAccuracy:false,timeout:4500,maximumAge:600000});
  };
  return <span className="yc-brand"><a className="mark" href={href} aria-label="Home">YC<span aria-hidden="true">°</span></a><button type="button" className="yc-coords" onClick={locate} aria-label="Use my location to show approximate coordinates"><span role="status">{coords}</span></button></span>;
}
