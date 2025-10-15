import { mockGlasaci, type Glasac } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, CheckCircle, XCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MockUserSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectGlasac: (glasac: Glasac) => void;
}

export function MockUserSelector({ open, onOpenChange, onSelectGlasac }: MockUserSelectorProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]" data-testid="dialog-izbor-glasaca">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">
            Izaberite glasača
          </DialogTitle>
          <DialogDescription className="text-base">
            Kliknite na glasača da ga odaberete i automatski popunite formu
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {mockGlasaci.map((glasac) => (
              <Button
                key={glasac.id}
                variant="outline"
                className="w-full h-auto p-6 justify-start hover-elevate active-elevate-2"
                onClick={() => {
                  onSelectGlasac(glasac);
                  onOpenChange(false);
                }}
                data-testid={`button-glasac-${glasac.id}`}
              >
                <div className="flex items-start gap-4 w-full">
                  <div className="p-2 rounded-full bg-primary/10 flex-shrink-0">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  
                  <div className="flex-1 text-left space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-foreground">{glasac.ime}</h3>
                      {glasac.glasao ? (
                        <Badge variant="secondary" className="bg-warning text-white">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Glasao
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-success text-white">
                          <XCircle className="h-3 w-3 mr-1" />
                          Nije glasao
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Lična karta:</span>
                        <p className="font-mono font-semibold text-foreground">{glasac.brojLicneKarte}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">JMBG:</span>
                        <p className="font-mono font-semibold text-foreground">{glasac.jmbg}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Adresa:</span>
                        <p className="font-semibold text-foreground">{glasac.adresa}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Općina:</span>
                        <p className="font-semibold text-foreground">{glasac.opstina}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
