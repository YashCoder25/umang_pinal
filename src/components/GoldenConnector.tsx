interface GoldenConnectorProps {
  caption?: string;
}

export function GoldenConnector({ caption }: GoldenConnectorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-4 px-page-margin text-center" aria-hidden={!caption}>
      <div className="w-px h-7 bg-gradient-to-b from-transparent via-royal-gold to-royal-gold" />
      <span className="w-2.5 h-2.5 rotate-45 bg-royal-gold my-1 shadow-xs" />
      {caption ? (
        <p className="font-headline text-body-md italic text-primary/90 my-1.5 max-w-xs text-balance">
          {caption}
        </p>
      ) : null}
      <div className="w-px h-7 bg-gradient-to-b from-royal-gold via-royal-gold to-transparent" />
    </div>
  );
}
