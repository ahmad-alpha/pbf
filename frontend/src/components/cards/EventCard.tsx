type Props = {
  id: string;
  name: string;
  date: string;
  location?: string;
  status?: string;
};

export default function EventCard({ name, date, location }: Props) {
  return (
    <article className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <div style={{fontWeight:700}}>{name}</div>
          <div style={{fontSize:13, color:'#6b7280'}}>{location}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontWeight:700}}>{date}</div>
          <div style={{fontSize:12, color:'#6b7280'}}>Registration Open</div>
        </div>
      </div>
      <div style={{marginTop:'0.75rem', display:'flex', justifyContent:'flex-end'}}>
        <a className="btn btn-primary" href="#">Register</a>
      </div>
    </article>
  );
}
