export function Header() {
  return (
    <header className="w-full bg-primary py-4 md:py-6 px-4 md:px-8 shadow-lg">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-3 md:gap-6">
        <div className="flex-1 text-center">
          <h1 className="text-white text-xl md:text-2xl lg:text-3xl font-bold leading-tight" data-testid="text-naslov">
            Centralna izborna komisija BiH
          </h1>
          <p className="text-white/90 text-base md:text-lg lg:text-xl mt-1" data-testid="text-podnaslov">
            Sistem autentifikacije glasača
          </p>
        </div>
        
        <div className="flex-shrink-0">
          <img
            src="https://www.izbori.ba/images/Cik_2021_logo_pocet.png"
            alt="Logo CIK BiH"
            className="h-16 md:h-20 w-auto object-contain"
            data-testid="img-logo-cik"
          />
        </div>
      </div>
    </header>
  );
}
