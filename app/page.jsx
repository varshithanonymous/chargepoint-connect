export default function Home() {
  return (
    <div style={minHeight: '100vh', background: '#000', color: '#fff', padding: '2rem'}>
      <h1 style={fontSize: '3rem', textAlign: 'center', marginBottom: '2rem'}>ChargePoint Connect</h1>
      <p style={textAlign: 'center', fontSize: '1.2rem', marginBottom: '3rem'}>Empowering the Future of Electric Mobility</p>
      
      <form style={maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem'}>
        <input type="text" placeholder="Name" style={padding: '1rem', borderRadius: '8px', border: 'none'} />
        <input type="email" placeholder="Email" style={padding: '1rem', borderRadius: '8px', border: 'none'} />
        <textarea placeholder="Message" rows="4" style={padding: '1rem', borderRadius: '8px', border: 'none'} />
        <button type="submit" style={padding: '1rem', background: '#0E94D1', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer'}>Submit</button>
      </form>
    </div>
  );
}