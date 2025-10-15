import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { AuthenticationForm } from "@/components/AuthenticationForm";
import { StatusPanel } from "@/components/StatusPanel";
import { Button } from "@/components/ui/button";
import { RotateCcw, PlayCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { type Glasac, mockGlasaci } from "@shared/schema";

type AuthStep = 'id-card' | 'fingerprint' | 'voting' | 'completed';
type ErrorType = 
  | 'id-failed'
  | 'already-voted-id'
  | 'fingerprint-failed'
  | 'mismatch'
  | 'already-voted-fingerprint'
  | null;

export default function Home() {
  const { toast } = useToast();
  
  // Step-based state
  const [currentStep, setCurrentStep] = useState<AuthStep>('id-card');
  const [error, setError] = useState<ErrorType>(null);
  
  // Data state
  const [brojLicneKarte, setBrojLicneKarte] = useState("");
  const [selectedGlasac, setSelectedGlasac] = useState<Glasac | null>(null);
  const [fingerprintGlasac, setFingerprintGlasac] = useState<Glasac | null>(null);
  
  // Status state
  const [idCardStatus, setIdCardStatus] = useState<"none" | "scanning" | "success" | "error">("none");
  const [otiskStatus, setOtiskStatus] = useState<"none" | "scanning" | "success" | "error">("none");
  
  // Progress state
  const [idScanProgress, setIdScanProgress] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  
  // Other state
  const [attemptCount, setAttemptCount] = useState(0);
  const [autoResetTimer, setAutoResetTimer] = useState<number | null>(null);

  // Auto-reset after successful authentication (30 seconds)
  useEffect(() => {
    if (currentStep === 'voting' && !error && autoResetTimer === null) {
      setAutoResetTimer(30);
      
      const interval = setInterval(() => {
        setAutoResetTimer((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(interval);
            handleReset();
            return null;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [currentStep, error, autoResetTimer]);

  const handleSkenirajLicnuKartu = () => {
    setIsScanning(true);
    setIdCardStatus("scanning");
    setIdScanProgress(0);
    setError(null);
    
    const interval = setInterval(() => {
      setIdScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Look up voter by ID card number
          let foundGlasac = mockGlasaci.find(g => g.brojLicneKarte === brojLicneKarte.trim());
          
          // If not found or empty input, automatically select a random voter who hasn't voted
          if (!foundGlasac) {
            const availableGlasaci = mockGlasaci.filter(g => !g.glasao);
            if (availableGlasaci.length > 0) {
              foundGlasac = availableGlasaci[Math.floor(Math.random() * availableGlasaci.length)];
              setBrojLicneKarte(foundGlasac.brojLicneKarte);
            } else {
              // All voters have already voted
              setIdCardStatus("error");
              setError("id-failed");
              setIsScanning(false);
              toast({
                title: "Svi glasači su glasali",
                description: "Nema dostupnih glasača.",
                variant: "destructive",
              });
              return 100;
            }
          }
          
          setSelectedGlasac(foundGlasac);
          setIsScanning(false);
          
          // Check if already voted
          if (foundGlasac.glasao) {
            setIdCardStatus("error");
            setError("already-voted-id");
            toast({
              title: "Glasač je već glasao",
              description: "Ovaj glasač je već iskoristio svoje pravo glasa.",
              variant: "destructive",
            });
          } else {
            setIdCardStatus("success");
            setCurrentStep("fingerprint");
            toast({
              title: "Lična karta skenirana",
              description: `Glasač: ${foundGlasac.ime}`,
            });
          }
          
          return 100;
        }
        return prev + 100 / 20; // 2 seconds scanning
      });
    }, 100);
  };

  const handleSkenirajOtisak = () => {
    if (currentStep !== 'fingerprint') return;
    if (!selectedGlasac) return; // Safety check
    
    setOtiskStatus("scanning");
    setScanProgress(0);
    setError(null);
    
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Simulate 10% scan failure rate (hardware/technical error)
          const scanSuccess = Math.random() > 0.1;
          
          if (!scanSuccess) {
            setOtiskStatus("error");
            setError("fingerprint-failed");
            toast({
              title: "Greška pri skeniranju otiska",
              description: "Otisak prsta nije prepoznat. Pokušajte ponovo.",
              variant: "destructive",
            });
            return 100;
          }
          
          // Simulate 10% mismatch rate (fingerprint doesn't match ID)
          const fingerprintMatches = Math.random() > 0.1;
          
          if (!fingerprintMatches) {
            setOtiskStatus("error");
            setError("mismatch");
            toast({
              title: "Nepodudaranje podataka",
              description: "Otisak prsta ne odgovara podatcima sa lične karte.",
              variant: "destructive",
            });
            return 100;
          }
          
          // Use the same voter from ID card scan
          setFingerprintGlasac(selectedGlasac);
          
          // Double-check if already voted (should have been caught at ID step, but safety check)
          if (selectedGlasac.glasao) {
            setOtiskStatus("error");
            setError("already-voted-fingerprint");
            toast({
              title: "Glasač je već glasao",
              description: "Otisak prsta potvrđuje da je glasač već glasao.",
              variant: "destructive",
            });
            return 100;
          }
          
          // Success - move to voting
          setOtiskStatus("success");
          setCurrentStep("voting");
          setAttemptCount((prev) => prev + 1);
          toast({
            title: "Autentifikacija uspješna",
            description: "Glasač verificiran! Može pristupiti glasanju.",
          });
          
          return 100;
        }
        return prev + 100 / 30; // 3 seconds scanning
      });
    }, 100);
  };

  const handleRetry = () => {
    if (error === 'id-failed' || error === 'already-voted-id') {
      // Retry ID card scan - keep the same ID, just retry the scan
      setError(null);
      setIdCardStatus("none");
      // DON'T clear brojLicneKarte or selectedGlasac - keep the same ID for retry
      setCurrentStep("id-card");
      
      // Automatically start a new scan after a brief delay
      setTimeout(() => {
        handleSkenirajLicnuKartu();
      }, 300);
    } else if (error === 'fingerprint-failed' || error === 'mismatch' || error === 'already-voted-fingerprint') {
      // Retry fingerprint scan - keep the same voter, just retry the scan
      setError(null);
      setOtiskStatus("none");
      // DON'T clear fingerprintGlasac - keep for consistency
      setScanProgress(0);
      
      // Automatically start a new scan after a brief delay
      setTimeout(() => {
        handleSkenirajOtisak();
      }, 300);
    }
  };

  const handleReset = () => {
    setBrojLicneKarte("");
    setSelectedGlasac(null);
    setFingerprintGlasac(null);
    setIdCardStatus("none");
    setOtiskStatus("none");
    setIdScanProgress(0);
    setScanProgress(0);
    setIsScanning(false);
    setAttemptCount(0);
    setCurrentStep("id-card");
    setError(null);
    setAutoResetTimer(null);
    
    toast({
      title: "Sistem resetovan",
      description: "Pripremljen za novog glasača",
    });
  };

  const handleDemo = (successful: boolean = true) => {
    handleReset();
    
    setTimeout(() => {
      let demoGlasac: Glasac;
      if (successful) {
        // Use a voter who hasn't voted
        const availableGlasaci = mockGlasaci.filter(g => !g.glasao);
        demoGlasac = availableGlasaci[Math.floor(Math.random() * availableGlasaci.length)] || mockGlasaci[0];
      } else {
        // Use a voter who has already voted
        const votedGlasaci = mockGlasaci.filter(g => g.glasao);
        demoGlasac = votedGlasaci[Math.floor(Math.random() * votedGlasaci.length)] || mockGlasaci[1];
      }
      
      // Set the ID in the input field (simulating manual entry or scan)
      setBrojLicneKarte(demoGlasac.brojLicneKarte);
      setSelectedGlasac(demoGlasac);
      setFingerprintGlasac(demoGlasac);
      setIdCardStatus("success");
      setOtiskStatus("success");
      
      if (!successful && demoGlasac.glasao) {
        setError("already-voted-id");
        setCurrentStep("id-card");
      } else {
        setCurrentStep("voting");
      }
      
      toast({
        title: "Demo režim aktiviran",
        description: `Popunjena forma za: ${demoGlasac.ime}${!successful ? " (već glasao)" : ""}`,
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-6 md:py-8 max-w-screen-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 h-full min-h-[600px]">
          <AuthenticationForm
            currentStep={currentStep}
            error={error}
            brojLicneKarte={brojLicneKarte}
            onBrojLicneKarteChange={setBrojLicneKarte}
            onSkenirajLicnuKartu={handleSkenirajLicnuKartu}
            idCardStatus={idCardStatus}
            otiskStatus={otiskStatus}
            onSkenirajOtisak={handleSkenirajOtisak}
            scanProgress={scanProgress}
            isScanning={isScanning}
            idScanProgress={idScanProgress}
            onRetry={handleRetry}
            onCancel={handleReset}
          />
          
          <StatusPanel 
            currentStep={currentStep}
            error={error}
            selectedGlasac={selectedGlasac}
            autoResetTimer={autoResetTimer}
          />
        </div>

        <div className="mt-6 md:mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-base text-muted-foreground" data-testid="text-pokusaji">
            Broj pokušaja autentifikacije: <span className="font-bold text-foreground">{attemptCount}</span>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <Button
              variant="outline"
              size="lg"
              onClick={handleReset}
              className="h-12 md:h-14 text-base flex-1 md:flex-none"
              data-testid="button-reset"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Očisti podatke
            </Button>
            
            <Button
              size="lg"
              onClick={() => handleDemo(true)}
              className="h-12 md:h-14 text-base bg-secondary text-secondary-foreground hover:bg-secondary/90 flex-1 md:flex-none"
              data-testid="button-demo-uspjesno"
            >
              <PlayCircle className="mr-2 h-5 w-5" />
              Demo uspješno
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleDemo(false)}
              className="h-12 md:h-14 text-base flex-1 md:flex-none"
              data-testid="button-demo-neuspjesno"
            >
              <XCircle className="mr-2 h-5 w-5" />
              Demo neuspješno
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
