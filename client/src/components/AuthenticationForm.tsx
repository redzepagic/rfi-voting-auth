import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CreditCard, Fingerprint, CheckCircle, XCircle, Circle, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

type AuthStep = 'id-card' | 'fingerprint' | 'voting' | 'completed';
type ErrorType = 
  | 'id-failed'
  | 'already-voted-id'
  | 'fingerprint-failed'
  | 'mismatch'
  | 'already-voted-fingerprint'
  | null;

interface AuthenticationFormProps {
  currentStep: AuthStep;
  error: ErrorType;
  brojLicneKarte: string;
  onBrojLicneKarteChange: (value: string) => void;
  onSkenirajLicnuKartu: () => void;
  idCardStatus: "none" | "scanning" | "success" | "error";
  otiskStatus: "none" | "scanning" | "success" | "error";
  onSkenirajOtisak: () => void;
  scanProgress: number;
  isScanning: boolean;
  idScanProgress: number;
  onRetry: () => void;
  onCancel: () => void;
}

export function AuthenticationForm({
  currentStep,
  error,
  brojLicneKarte,
  onBrojLicneKarteChange,
  onSkenirajLicnuKartu,
  idCardStatus,
  otiskStatus,
  onSkenirajOtisak,
  scanProgress,
  isScanning,
  idScanProgress,
  onRetry,
  onCancel,
}: AuthenticationFormProps) {
  
  const getErrorMessage = () => {
    switch (error) {
      case 'id-failed':
        return {
          title: "Greška pri skeniranju lične karte",
          description: "Nije moguće pročitati ličnu kartu. Provjerite je i pokušajte ponovo."
        };
      case 'already-voted-id':
        return {
          title: "Glasač je već glasao",
          description: "Ovaj glasač je već iskoristio svoje pravo glasa danas."
        };
      case 'fingerprint-failed':
        return {
          title: "Greška pri skeniranju otiska prsta",
          description: "Otisak prsta nije prepoznat. Pokušajte ponovo."
        };
      case 'mismatch':
        return {
          title: "Nepodudaranje podataka",
          description: "Otisak prsta ne odgovara podatcima sa lične karte."
        };
      case 'already-voted-fingerprint':
        return {
          title: "Glasač je već glasao",
          description: "Otisak prsta potvrđuje da je ovaj glasač već glasao."
        };
      default:
        return null;
    }
  };

  const errorMessage = getErrorMessage();

  // STEP 1: ID CARD
  if (currentStep === 'id-card') {
    const getIdCardStatusDisplay = () => {
      switch (idCardStatus) {
        case "scanning":
          return (
            <div className="flex items-center gap-3">
              <Circle className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-base text-foreground">Skeniranje u toku...</span>
            </div>
          );
        case "success":
          return (
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-base text-success font-semibold">Lična karta učitana</span>
            </div>
          );
        case "error":
          return (
            <div className="flex items-center gap-3">
              <XCircle className="h-5 w-5 text-error" />
              <span className="text-base text-error font-semibold">Greška pri skeniranju</span>
            </div>
          );
        default:
          return (
            <div className="flex items-center gap-3">
              <Circle className="h-5 w-5 text-muted-foreground" />
              <span className="text-base text-muted-foreground">Nije skenirano</span>
            </div>
          );
      }
    };

    return (
      <Card className="h-full flex flex-col" data-testid="card-authentication-form">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold text-center text-primary" data-testid="text-form-naslov">
            KORAK 1: LIČNA KARTA
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col gap-6 p-8">
          {errorMessage && (
            <Alert variant="destructive" className="bg-error/10 border-error" data-testid="alert-error">
              <AlertTriangle className="h-5 w-5" />
              <AlertDescription className="ml-2">
                <div className="font-semibold">{errorMessage.title}</div>
                <div className="text-sm mt-1">{errorMessage.description}</div>
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <CreditCard className="h-8 w-8 text-primary" />
              </div>
              <label htmlFor="broj-licne-karte" className="text-lg font-semibold text-foreground">
                Broj lične karte:
              </label>
            </div>
            
            <Input
              id="broj-licne-karte"
              type="text"
              value={brojLicneKarte}
              onChange={(e) => onBrojLicneKarteChange(e.target.value)}
              placeholder="Unesite broj lične karte"
              className="text-lg h-14"
              data-testid="input-broj-licne-karte"
              disabled={isScanning || idCardStatus === "success"}
            />
            
            <div className="p-4 rounded-lg bg-muted/50" data-testid="status-licne-karte">
              {getIdCardStatusDisplay()}
            </div>
            
            {isScanning && (
              <Progress value={idScanProgress} className="h-2" data-testid="progress-skeniranje-licna-karta" />
            )}
          </div>

          <div className="space-y-3">
            {error ? (
              <div className="flex gap-3">
                <Button
                  onClick={onRetry}
                  size="lg"
                  className="flex-1 h-14 text-base font-semibold"
                  data-testid="button-pokusaj-ponovo"
                >
                  Pokušaj ponovo
                </Button>
                <Button
                  onClick={onCancel}
                  variant="outline"
                  size="lg"
                  className="flex-1 h-14 text-base font-semibold"
                  data-testid="button-otkazi"
                >
                  Otkaži
                </Button>
              </div>
            ) : (
              <Button
                onClick={onSkenirajLicnuKartu}
                size="lg"
                className="w-full h-14 text-base font-semibold"
                disabled={isScanning}
                data-testid="button-skeniraj-licnu-kartu"
              >
                <CreditCard className="mr-2 h-5 w-5" />
                {isScanning ? "Skeniranje u toku..." : "Skeniraj ličnu kartu"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // STEP 2: FINGERPRINT
  if (currentStep === 'fingerprint') {
    const getOtiskStatusDisplay = () => {
      switch (otiskStatus) {
        case "scanning":
          return (
            <div className="flex items-center gap-3">
              <Circle className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-base text-foreground">Skeniranje u toku...</span>
            </div>
          );
        case "success":
          return (
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-base text-success font-semibold">Otisak verificiran</span>
            </div>
          );
        case "error":
          return (
            <div className="flex items-center gap-3">
              <XCircle className="h-5 w-5 text-error" />
              <span className="text-base text-error font-semibold">Greška pri skeniranju</span>
            </div>
          );
        default:
          return (
            <div className="flex items-center gap-3">
              <Circle className="h-5 w-5 text-muted-foreground" />
              <span className="text-base text-muted-foreground">Nije skenirano</span>
            </div>
          );
      }
    };

    return (
      <Card className="h-full flex flex-col" data-testid="card-authentication-form">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold text-center text-primary" data-testid="text-form-naslov">
            KORAK 2: OTISAK PRSTA
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col gap-6 p-8">
          {errorMessage && (
            <Alert variant="destructive" className="bg-error/10 border-error" data-testid="alert-error">
              <AlertTriangle className="h-5 w-5" />
              <AlertDescription className="ml-2">
                <div className="font-semibold">{errorMessage.title}</div>
                <div className="text-sm mt-1">{errorMessage.description}</div>
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Fingerprint className="h-8 w-8 text-primary" />
              </div>
              <label className="text-lg font-semibold text-foreground">
                Status otiska prsta:
              </label>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50" data-testid="status-otiska">
              {getOtiskStatusDisplay()}
            </div>
            
            {otiskStatus === "scanning" && (
              <Progress value={scanProgress} className="h-2" data-testid="progress-skeniranje" />
            )}

            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm text-foreground">
                Postavite prst na skener i čekajte potvrdu.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {error ? (
              <div className="flex gap-3">
                <Button
                  onClick={onRetry}
                  size="lg"
                  className="flex-1 h-14 text-base font-semibold"
                  data-testid="button-pokusaj-ponovo"
                >
                  Pokušaj ponovo
                </Button>
                <Button
                  onClick={onCancel}
                  variant="outline"
                  size="lg"
                  className="flex-1 h-14 text-base font-semibold"
                  data-testid="button-otkazi"
                >
                  Otkaži
                </Button>
              </div>
            ) : (
              <Button
                onClick={onSkenirajOtisak}
                size="lg"
                className="w-full h-14 text-base font-semibold"
                disabled={otiskStatus === "scanning"}
                data-testid="button-skeniraj-otisak"
              >
                <Fingerprint className="mr-2 h-5 w-5" />
                {otiskStatus === "scanning" ? "Skeniranje u toku..." : "Skeniraj otisak prsta"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // STEP 3 & COMPLETED: VOTING/COMPLETED STATE
  return (
    <Card className="h-full flex flex-col" data-testid="card-authentication-form">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-center text-primary" data-testid="text-form-naslov">
          {currentStep === 'voting' ? 'KORAK 3: GLASANJE' : 'GLASANJE ZAVRŠENO'}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col items-center justify-center gap-6 p-8">
        <div className="p-6 rounded-full bg-success/10">
          <CheckCircle className="h-20 w-20 text-success" />
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-foreground">
            {currentStep === 'voting' ? 'Autentifikacija uspješna' : 'Hvala na glasanju'}
          </h3>
          <p className="text-base text-muted-foreground">
            {currentStep === 'voting' 
              ? 'Možete pristupiti glasanju' 
              : 'Sistem će se automatski resetovati'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
