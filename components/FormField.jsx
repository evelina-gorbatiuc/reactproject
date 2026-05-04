export default function FormField({ label, error, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, color: '#444' }}>
        {label}
      </label>
      {children}
      {error && (
        <span style={{ color: '#e94560', fontSize: '0.82rem' }}>{error}</span>
      )}
    </div>
  )
}