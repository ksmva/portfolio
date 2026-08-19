export default function StarField({ count = 25, className = '' }) {
  return (
    <div className={`stars-container ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="star-dot"
          style={{
            top: `${(i * 19 + 7) % 94}%`,
            left: `${(i * 29 + 11) % 96}%`,
            animationDelay: `${(i % 7) * 0.4}s`,
            animationDuration: `${2 + (i % 5) * 0.6}s`,
            width: i % 4 === 0 ? '2.5px' : i % 2 === 0 ? '1.8px' : '1px',
            height: i % 4 === 0 ? '2.5px' : i % 2 === 0 ? '1.8px' : '1px',
          }}
        />
      ))}
    </div>
  )
}
