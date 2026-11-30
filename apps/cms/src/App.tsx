import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import M0 from "./modules/dashboard";
import M1 from "./modules/menus";
import M2 from "./modules/home";
import M3 from "./modules/service";
import M4 from "./modules/about-us";
import M5 from "./modules/contact";
const items = [{path:"/dashboard",label:"Dashboard",Component:M0},{path:"/menus",label:"Menus",Component:M1},{path:"/home",label:"Home",Component:M2},{path:"/service",label:"Service",Component:M3},{path:"/about-us",label:"About Us",Component:M4},{path:"/contact",label:"Contact",Component:M5}];
export default function App(){return <div className="shell"><aside><div className="brand"><img src="/logo-symbol.png" alt="Al Tasnim"/><div><strong>AL TASNIM</strong><small>CONTENT MANAGEMENT</small></div></div><nav>{items.map(i=><NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}</nav></aside><main><header>Website CMS</header><Routes><Route path="/" element={<Navigate to="/dashboard" replace/>}/>{items.map(({path,Component})=><Route key={path} path={path} element={<Component/>}/>)}<Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes></main></div>}
