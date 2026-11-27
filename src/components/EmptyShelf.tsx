export function EmptyShelf() {
  return (
    <svg className="prateleira-vazia" viewBox="0 0 320 200" role="img" aria-label="Prateleira vazia">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
        <path d="M24 60h272M24 130h272M24 196h272" />
        <path d="M40 60v-28M280 60v-28M40 130v-28M280 130v-28" strokeWidth="2" />
        <rect x="70" y="30" width="46" height="30" strokeDasharray="5 5" strokeWidth="2" />
        <rect x="190" y="14" width="56" height="46" strokeDasharray="5 5" strokeWidth="2" />
        <rect x="104" y="98" width="62" height="32" strokeDasharray="5 5" strokeWidth="2" />
      </g>
      <path d="M232 130l36 0 -8 22 -28 0z" fill="#F2C200" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M250 130v-12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
