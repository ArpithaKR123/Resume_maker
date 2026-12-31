const TOP_STARS: {
  left: string;
  size: number;
  color: string;
  delay: string;
  duration: string;
  drift: string;
}[] = [
  { left: '4%', size: 11, color: '#a50065', delay: '0s', duration: '4.6s', drift: '68px' },
  { left: '10%', size: 8, color: '#ff85b3', delay: '1.1s', duration: '5.2s', drift: '54px' },
  { left: '16%', size: 13, color: '#ec1d7b', delay: '2.2s', duration: '4.8s', drift: '78px' },
  { left: '22%', size: 9, color: '#ffffff', delay: '0.6s', duration: '4.2s', drift: '62px' },
  { left: '28%', size: 12, color: '#ffb0cf', delay: '3.0s', duration: '5.4s', drift: '72px' },
  { left: '34%', size: 8, color: '#a50065', delay: '1.7s', duration: '4.5s', drift: '58px' },
  { left: '41%', size: 14, color: '#ec1d7b', delay: '0.3s', duration: '5.1s', drift: '82px' },
  { left: '47%', size: 9, color: '#ffd166', delay: '2.5s', duration: '4.4s', drift: '64px' },
  { left: '53%', size: 11, color: '#a50065', delay: '1.4s', duration: '5.0s', drift: '70px' },
  { left: '59%', size: 13, color: '#ffffff', delay: '3.4s', duration: '4.9s', drift: '76px' },
  { left: '65%', size: 9, color: '#ff85b3', delay: '0.9s', duration: '4.6s', drift: '60px' },
  { left: '71%', size: 14, color: '#65004f', delay: '2.1s', duration: '5.3s', drift: '80px' },
  { left: '77%', size: 10, color: '#ec1d7b', delay: '1.3s', duration: '4.7s', drift: '66px' },
  { left: '83%', size: 12, color: '#ffffff', delay: '2.8s', duration: '5.0s', drift: '74px' },
  { left: '89%', size: 8, color: '#ffd166', delay: '0.5s', duration: '4.3s', drift: '56px' },
  { left: '95%', size: 11, color: '#a50065', delay: '1.9s', duration: '4.8s', drift: '68px' },
];

export function HeroTopStars() {
  return (
    <span
      aria-hidden="true"
      className="no-print pointer-events-none select-none absolute inset-x-0 top-0 h-[150px] z-[12] overflow-hidden"
    >
      {TOP_STARS.map((star, idx) => (
        <svg
          key={idx}
          width={star.size}
          height={star.size}
          viewBox="0 0 24 24"
          fill={star.color}
          className="hero-top-star absolute -top-4"
          style={{
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
            ['--star-drift' as string]: star.drift,
          }}
        >
          <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
        </svg>
      ))}
    </span>
  );
}
