import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Glasac } from "@shared/schema";

type AuthStep = 'id-card' | 'fingerprint' | 'voting' | 'completed';
type ErrorType = 
  | 'id-failed'
  | 'already-voted-id'
  | 'fingerprint-failed'
  | 'mismatch'
  | 'already-voted-fingerprint'
  | null;

interface StatusPanelProps {
  currentStep: AuthStep;
  error: ErrorType;
  selectedGlasac: Glasac | null;
  autoResetTimer: number | null;
}

export function StatusPanel({ 
  currentStep, 
  error, 
  selectedGlasac, 
  autoResetTimer 
}: StatusPanelProps) {
  
  const getStepBadge = () => {
    switch (currentStep) {
      case "id-card":
        return (
          <Badge variant="secondary" className="text-base px-4 py-2" data-testid="badge-korak">
            Korak 1: Lična karta
          </Badge>
        );
      case "fingerprint":
        return (
          <Badge className="text-base px-4 py-2 bg-primary" data-testid="badge-korak">
            Korak 2: Otisak prsta
          </Badge>
        );
      case "voting":
        return (
          <Badge className="text-base px-4 py-2 bg-success text-white" data-testid="badge-korak">
            Korak 3: Glasanje
          </Badge>
        );
      case "completed":
        return (
          <Badge className="text-base px-4 py-2 bg-success text-white" data-testid="badge-korak">
            Završeno
          </Badge>
        );
    }
  };

  const getErrorAlert = () => {
    switch (error) {
      case 'id-failed':
        return (
          <Alert variant="destructive" className="bg-error/10 border-error fade-in" data-testid="alert-greska">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="ml-2">
              <div className="font-semibold">Greška pri skeniranju lične karte</div>
              <div className="text-sm mt-1">Nije moguće pročitati ličnu kartu. Pokušajte ponovo.</div>
            </AlertDescription>
          </Alert>
        );
      case 'already-voted-id':
        return (
          <Alert variant="destructive" className="bg-error/10 border-error fade-in" data-testid="alert-greska">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="ml-2">
              <div className="font-semibold">Glasač je već glasao</div>
              <div className="text-sm mt-1">Ovaj glasač je već iskoristio svoje pravo glasa danas.</div>
            </AlertDescription>
          </Alert>
        );
      case 'fingerprint-failed':
        return (
          <Alert variant="destructive" className="bg-error/10 border-error fade-in" data-testid="alert-greska">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="ml-2">
              <div className="font-semibold">Greška pri skeniranju otiska prsta</div>
              <div className="text-sm mt-1">Otisak prsta nije prepoznat. Pokušajte ponovo.</div>
            </AlertDescription>
          </Alert>
        );
      case 'mismatch':
        return (
          <Alert variant="destructive" className="bg-error/10 border-error fade-in" data-testid="alert-greska">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="ml-2">
              <div className="font-semibold">Nepodudaranje podataka</div>
              <div className="text-sm mt-1">Otisak prsta ne odgovara podatcima sa lične karte.</div>
            </AlertDescription>
          </Alert>
        );
      case 'already-voted-fingerprint':
        return (
          <Alert variant="destructive" className="bg-error/10 border-error fade-in" data-testid="alert-greska">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="ml-2">
              <div className="font-semibold">Glasač je već glasao</div>
              <div className="text-sm mt-1">Otisak prsta potvrđuje da je ovaj glasač već glasao.</div>
            </AlertDescription>
          </Alert>
        );
      default:
        return null;
    }
  };

  const getCardClassName = () => {
    if (error) {
      return "h-full flex flex-col bg-error/10 border-error";
    }
    if (currentStep === 'voting' || currentStep === 'completed') {
      return "h-full flex flex-col bg-success/10 border-success";
    }
    return "h-full flex flex-col";
  };

  const errorAlert = getErrorAlert();

  return (
    <Card className={getCardClassName()} data-testid="card-status-panel">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-center text-primary" data-testid="text-status-naslov">
          STATUS AUTENTIFIKACIJE
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col gap-6 p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="text-lg font-semibold text-foreground">Trenutni korak:</span>
          {getStepBadge()}
        </div>

        <div className="h-px bg-border" />

        {errorAlert}

        {selectedGlasac?.fotografija && (
          <div className="flex justify-center mb-4">
            <div className="relative">
              <img 
                src={selectedGlasac.fotografija} 
                alt={selectedGlasac.ime}
                className="w-32 h-32 rounded-lg border-4 border-primary object-cover"
                data-testid="img-glasac-fotografija"
              />
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-base font-semibold text-muted-foreground">Glasač:</span>
            <p className="text-lg font-bold text-foreground" data-testid="text-glasac-ime">
              {selectedGlasac?.ime || "-----------"}
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-base font-semibold text-muted-foreground">JMBG:</span>
            <p className="text-lg font-mono text-foreground" data-testid="text-glasac-jmbg">
              {selectedGlasac?.jmbg || "-------------"}
            </p>
          </div>

          {selectedGlasac?.datumRodjenja && (
            <div className="space-y-2">
              <span className="text-base font-semibold text-muted-foreground">Datum rođenja:</span>
              <p className="text-lg text-foreground" data-testid="text-glasac-datum">
                {selectedGlasac.datumRodjenja}
              </p>
            </div>
          )}

          {selectedGlasac?.pol && (
            <div className="space-y-2">
              <span className="text-base font-semibold text-muted-foreground">Pol:</span>
              <p className="text-lg text-foreground" data-testid="text-glasac-pol">
                {selectedGlasac.pol}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <span className="text-base font-semibold text-muted-foreground">Adresa:</span>
            <p className="text-lg text-foreground" data-testid="text-glasac-adresa">
              {selectedGlasac?.adresa || "-----------"}
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-base font-semibold text-muted-foreground">Općina:</span>
            <p className="text-lg text-foreground" data-testid="text-glasac-opstina">
              {selectedGlasac?.opstina || "-----------"}
            </p>
          </div>
        </div>

        {currentStep === 'voting' && !error && (
          <Alert className="border-success bg-success/10 fade-in" data-testid="alert-uspjeh">
            <CheckCircle className="h-5 w-5 text-success" />
            <AlertDescription className="text-base text-success font-semibold ml-2">
              ✓ Autentifikacija uspješna! Glasač je verificiran.
            </AlertDescription>
          </Alert>
        )}

        {currentStep === 'completed' && autoResetTimer !== null && (
          <Alert className="border-primary bg-primary/10 fade-in" data-testid="alert-auto-reset">
            <Clock className="h-5 w-5 text-primary" />
            <AlertDescription className="text-base text-foreground font-semibold ml-2">
              Automatski reset za {autoResetTimer} sekundi...
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
