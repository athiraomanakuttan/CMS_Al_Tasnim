import {useState,useEffect} from 'react';
import { NavLink, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import M0 from './modules/dashboard';
import M1 from './modules/menus';
import M2 from './modules/home';
import M3 from './modules/service';
import M4 from './modules/about-us';
import M5 from './modules/contact';
import M6 from './modules/news';
import Footer from './modules/footer';
const items=[{path:'/dashboard',label:'Dashboard',Component:M0},{path:'/menus',label:'Menus',Component:M1},{path:'/home',label:'Home',Component:M2},{path:'/about-us',label:'About Us',Component:M4},{path:'/news',label:'News',Component:M6},{path:'/contact',label:'Contact',Component:M5},{path:'/footer',label:'Footer',Component:Footer}];
export default function App(){const location=useLocation();const active=location.pathname.startsWith('/services');const [expanded,setExpanded]=useState(active);useEffect(()=>{if(active)setExpanded(true)},[active]);const open=expanded;return <div className="shell"><aside><div className="brand"><img src="/logo-symbol.png" alt="Al Tasnim"/><div><strong>AL TASNIM</strong><small>CONTENT MANAGEMENT</small></div></div><nav>{items.slice(0,3).map(i=><NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}<div className="service-nav"><button type="button" className={active?'service-toggle current':'service-toggle'} aria-expanded={open} onClick={()=>setExpanded(!open)}>Services <span aria-hidden="true">{open?'▾':'▸'}</span></button>{open&&<div className="service-links">{[1,2,3,4].map(n=><NavLink key={n} to={'/services/service-'+n}>Services {n}</NavLink>)}</div>}</div>{items.slice(3).map(i=><NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}</nav></aside><main><header>Website CMS</header><Routes><Route path="/" element={<Navigate to="/dashboard" replace/>}/>{items.map(({path,Component})=><Route key={path} path={path} element={<Component/>}/>)}<Route path="/service" element={<Navigate to="/services/service-1" replace/>}/><Route path="/services" element={<Navigate to="/services/service-1" replace/>}/><Route path="/services/:slug" element={<M3/>}/><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes></main></div>}
