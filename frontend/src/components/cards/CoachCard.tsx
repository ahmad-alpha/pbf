import Image from "next/image";

type Props = {
  id: string;
  name: string;
  certification?: string;
  region?: string;
  experience?: number;
};

export default function CoachCard({ name, certification, region, experience }: Props) {
  return (
    <article className="card">
      <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
        <div style={{width:72, height:72, borderRadius:8, background:'#eef2ff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, color:'#1e3a8a'}}>👨‍🏫</div>
        <div>
          <div style={{fontWeight:700}}>{name}</div>
          <div style={{fontSize:12, color:'#6b7280'}}>{certification} • {region}</div>
        </div>
      </div>
      <div style={{marginTop:'0.75rem', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontSize:14, color:'#374151'}}>Experience: <strong>{experience ?? 0} yrs</strong></div>
        <a className="btn" href="#">Book</a>
      </div>
    </article>
  );
}
