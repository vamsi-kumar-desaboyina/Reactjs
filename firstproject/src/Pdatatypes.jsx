import React from 'react'

function Pdatatypes() {
    var a=10;
    let b="vamsi";
    let c=10n;
    let d=true;
    let e=null;
    let f;
    let g=Symbol("id");
  return (
    <>
    <div>Pdatatypes</div>
    <div>{a} — number — {typeof a}</div>
      <div>{b} — string — {typeof b}</div>
      <div>{c.toString()} — bigint — {typeof c}</div>
      <div>{d.toString()} — boolean — {typeof d}</div>
      <div>{String(e)} — null — {typeof e}</div>
      <div>{String(f)} — undefined — {typeof f}</div>
      <div>{g.toString()} — symbol — {typeof g}</div>
    </>
  )
}

export default Pdatatypes