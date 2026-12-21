/**
 * Kodera AI Lab — Verified Build-Time Bugfix Patches
 *
 * Each patch defines an exact unique anchor (`target`) in `src/core/app-base.js`
 * and its replacement. The build script verifies `count === 1` before applying.
 */

export const BUGFIX_PATCHES = [
  {
    name: "teacher-roster-add-social-column-header",
    description:
      "Add missing Sosyal|Social column header to Teacher Panel learner roster so all 4 labs align with .learnerLine columns.",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]"
  },
  {
    name: "city-3d-label-deoverlap",
    description:
      "Prevent 3D bounding-box object labels (e.g. Bisiklet & Otobüs) from overlapping by checking clamped widths and stacking colliding labels vertically.",
    target:
      "if(i.strokeStyle=m,i.lineWidth=1.4,i.strokeRect(n-p/2,a,p,f),e.length>5||e.some(([e,t])=>Math.abs(e-n)<102&&Math.abs(t-a)<22))continue;e.push([n,a]),i.font=`bold 11px system-ui`,i.textAlign=`center`;let h=G(sA[t.kind])+` · `+Math.round(t.dist)+` m`,g=i.measureText(h).width+11,_=gA(n,g/2+2,c-g/2-2);i.fillStyle=`#081c31eb`,i.fillRect(_-g/2,a-19,g,19),i.fillStyle=m,i.fillText(h,_,a-6)",
    replacement:
      "if(i.strokeStyle=m,i.lineWidth=1.4,i.strokeRect(n-p/2,a,p,f),e.length>5)continue;i.font=`bold 11px system-ui`,i.textAlign=`center`;let h=G(sA[t.kind])+` · `+Math.round(t.dist)+` m`,g=i.measureText(h).width+11,_=gA(n,g/2+2,c-g/2-2),ly=a;for(let k=0;k<4&&e.some(([px,py,pw])=>Math.abs(px-_)<(pw+g)/2+6&&Math.abs(py-ly)<21);k++)ly-=21;if(ly<21)continue;e.push([_,ly,g]),i.fillStyle=`#081c31eb`,i.fillRect(_-g/2,ly-19,g,19),i.fillStyle=m,i.fillText(h,_,ly-6)"
  },
  {
    name: "mission-pill-unique-aria-label",
    description:
      "Prefix mission step pill aria-labels with Mission number so Lab 4 mission pill 5 does not collide with the A/B test tab button.",
    target:
      "title:G(e),\"aria-label\":G(e)+(gf(n,t)?G(` tamamlandı| complete`):``)",
    replacement:
      "title:G(e),\"aria-label\":G(`Görev|Mission`)+` `+(t+1)+` · `+G(e)+(gf(n,t)?G(` tamamlandı| complete`):``)"
  },
  {
    name: "big-object-button-aria-label",
    description:
      "Add accessible aria-label to the icon-only object preview button.",
    target:
      "W.jsx(`button`,{className:`bigObject`,onClick:()=>o(h),children:W.jsx(tI,{i:h,size:111})})",
    replacement:
      "W.jsx(`button`,{className:`bigObject`,\"aria-label\":G(`Nesneyi incele|Inspect item`),onClick:()=>o(h),children:W.jsx(tI,{i:h,size:111})})"
  }
];
