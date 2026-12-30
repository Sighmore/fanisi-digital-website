/// <reference types="vite/client" />
import './maintenance/site.css';
import './maintenance/reference-style.css';
import {wireMaintenance} from './maintenance/client';
if(import.meta.env.DEV){
 Promise.all([import('react'),import('react-dom/client'),import('./maintenance/Site')]).then(([React,{createRoot},{Page}])=>{
  createRoot(document.getElementById('root')!).render(React.createElement(Page,{path:location.pathname}));
  requestAnimationFrame(()=>requestAnimationFrame(wireMaintenance));
 });
}else wireMaintenance();
