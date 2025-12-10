import{j as e,$ as t}from"./app-C8NZe3sC.js";import{D as x,a as w,b as M,c as $,d as k,e as r}from"./dropdown-menu-ykoqW1N0.js";import{u as y}from"./has-permissions-m6zw1mWu.js";import{E as D}from"./ellipsis-CVQl7Rjc.js";import{c}from"./createLucideIcon-hErx0dvP.js";import{S as n}from"./square-pen-DH2S6pUs.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"m12 16 4-4-4-4",key:"1i9zcv"}]],C=c("CircleArrowRight",f);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}]],v=c("Trash",g);function S({withDetail:d=!1,withEdit:a=!0,withDelete:l=!0,isModal:h=!1,actionEdit:i,actionDetailHref:u="",actionEditHref:p="",actionDelete:j,permissionPrefix:s,children:m}){const o=y([`${s}.show`,`${s}.update`,`${s}.delete`]);return e.jsxs(x,{children:[e.jsx(w,{className:"focus-within:outline-none",children:e.jsx(D,{})}),e.jsxs(M,{side:"left",align:"start",children:[e.jsx($,{children:"Aksi"}),e.jsx(k,{}),m,d&&o[`${s}.show`]&&e.jsx(r,{asChild:!0,children:e.jsxs(t,{href:u,children:[e.jsx(C,{})," Detail"]})}),h?a&&o[`${s}.update`]&&e.jsxs(r,{onClick:i,children:[e.jsx(n,{})," Ubah"]}):a&&o[`${s}.update`]&&e.jsx(r,{asChild:!0,children:e.jsxs(t,{href:p,children:[e.jsx(n,{})," Ubah"]})}),l&&o[`${s}.delete`]&&e.jsxs(r,{onClick:j,children:[e.jsx(v,{})," Hapus"]})]})]})}export{S as A,v as T};
