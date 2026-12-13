export function JaanProcessionArtwork() {
  return (
    <div
      role="img"
      aria-label="જાન પ્રસ્થાન અને ફૂલોથી સજાવેલી ગાડી"
      className="w-full h-44 bg-gradient-to-b from-champagne-cream via-peach/45 to-blush-pink/55 relative overflow-hidden flex items-center justify-center"
    >
      <svg
        viewBox="0 0 360 176"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Warm Morning Sun Halo */}
        <circle cx="180" cy="76" r="56" fill="#FFEFD6" />
        <circle cx="180" cy="76" r="42" fill="#F5D0B5" fillOpacity="0.55" />

        {/* Heritage Archway Silhouette */}
        <path
          d="M36 154V66C36 42 58 26 84 26H276C302 26 324 42 324 66V154"
          stroke="#C49A45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Hanging Marigold & Mango Leaf Toran */}
        <path
          d="M54 26Q96 48 138 26Q180 48 222 26Q264 48 306 26"
          stroke="#2E5A36"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {[76, 96, 116, 160, 180, 200, 244, 264, 284].map((x) => (
          <circle key={x} cx={x} cy={35} r="4.5" fill="#D99B16" />
        ))}
        {[86, 106, 170, 190, 254, 274].map((x) => (
          <circle key={`rose-${x}`} cx={x} cy={38} r="3.5" fill="#701D32" />
        ))}

        {/* Ceremonial Road */}
        <rect x="0" y="142" width="360" height="34" fill="#701D32" fillOpacity="0.12" />
        <line x1="20" y1="142" x2="340" y2="142" stroke="#C49A45" strokeWidth="1.5" />

        {/* Royal Vintage Jaan Car */}
        {/* Car Body */}
        <path
          d="M84 128C84 114 94 106 110 106H128L146 82C152 75 160 72 172 72H212C224 72 232 76 238 84L252 106H266C278 106 286 114 286 126V134H84V128Z"
          fill="#FFF9F0"
          stroke="#701D32"
          strokeWidth="2.5"
        />
        {/* Windows */}
        <path
          d="M150 84L136 104H180V80H162C156 80 153 81 150 84Z"
          fill="#F6DDE0"
          stroke="#C49A45"
          strokeWidth="1.5"
        />
        <path
          d="M188 80V104H242L230 85C227 81 223 80 216 80H188Z"
          fill="#F6DDE0"
          stroke="#C49A45"
          strokeWidth="1.5"
        />
        {/* Hood Gold Trim */}
        <line x1="90" y1="118" x2="280" y2="118" stroke="#C49A45" strokeWidth="2" />

        {/* Floral Garlands Draped Across Hood & Roof */}
        <path
          d="M92 108Q114 126 136 108"
          stroke="#D99B16"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M92 108Q114 126 136 108"
          stroke="#701D32"
          strokeWidth="1.8"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />
        <path
          d="M144 74Q192 90 236 74"
          stroke="#D99B16"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Top Floral Bouquet Crown */}
        <circle cx="190" cy="68" r="6" fill="#701D32" />
        <circle cx="182" cy="70" r="4.5" fill="#D99B16" />
        <circle cx="198" cy="70" r="4.5" fill="#D99B16" />

        {/* Wheels */}
        <circle cx="122" cy="136" r="14" fill="#3D2C2E" stroke="#C49A45" strokeWidth="2.5" />
        <circle cx="122" cy="136" r="6" fill="#FFF9F0" />
        <circle cx="246" cy="136" r="14" fill="#3D2C2E" stroke="#C49A45" strokeWidth="2.5" />
        <circle cx="246" cy="136" r="6" fill="#FFF9F0" />

        {/* Floating Flower Petals Behind Car */}
        <circle cx="52" cy="96" r="3" fill="#701D32" fillOpacity="0.45" />
        <circle cx="66" cy="112" r="2.5" fill="#D99B16" fillOpacity="0.65" />
        <circle cx="304" cy="92" r="3" fill="#701D32" fillOpacity="0.45" />
        <circle cx="316" cy="114" r="2.5" fill="#D99B16" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
