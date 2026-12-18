export function DrivingCar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 108 38"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke="var(--accent)" strokeWidth="2">
        <path d="M3 24h14m-6-6h12M1 30h6m6 0h11" />
        <path d="M59 6q6-5 12 0M62.5 9q2.5-2 5 0" />
      </g>
      <g stroke="currentColor" strokeWidth="2">
        <path
          d="M28 28l-2-2 1-6 5-2 4-4 15-3h17c7 0 15 6 19 8l12 2q5 2 5 7l-2 2H28Z"
          fill="var(--paper)"
        />
        <path d="M42 18.5 51 14h16q6 0 13 5H42Z" fill="var(--accent)" stroke="var(--accent)" />
        <path d="m58 13-1 6" stroke="var(--paper)" />
        <path d="M53 26h26m-50-4h5m62 2h5" strokeWidth="1.4" />
        {[42, 89].map((x) => (
          <g key={x}>
            <circle cx={x} cy="29" r="5.9" fill="var(--paper)" />
            <circle cx={x} cy="29" r="1.6" fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}
