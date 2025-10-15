import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Vote } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VotingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  glasacIme: string;
  onVoteComplete: () => void;
}

const candidates = [
  { id: 1, name: "Kandidat A - Stranka 1", party: "Demokratska partija" },
  { id: 2, name: "Kandidat B - Stranka 2", party: "Socijalna partija" },
  { id: 3, name: "Kandidat C - Stranka 3", party: "Liberalna partija" },
  { id: 4, name: "Kandidat D - Nezavisni", party: "Nezavisni kandidat" },
];

export function VotingModal({ open, onOpenChange, glasacIme, onVoteComplete }: VotingModalProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [voteSubmitted, setVoteSubmitted] = useState(false);

  const handleVote = () => {
    if (selectedCandidate !== null) {
      setVoteSubmitted(true);
      setTimeout(() => {
        onVoteComplete();
        setVoteSubmitted(false);
        setSelectedCandidate(null);
        onOpenChange(false);
      }, 2000);
    }
  };

  const handleClose = () => {
    setSelectedCandidate(null);
    setVoteSubmitted(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh]" data-testid="dialog-glasanje">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-primary flex items-center gap-3">
            <Vote className="h-8 w-8" />
            Glasački list
          </DialogTitle>
          <DialogDescription className="text-lg mt-2">
            Glasač: <span className="font-bold text-foreground">{glasacIme}</span>
          </DialogDescription>
        </DialogHeader>

        {!voteSubmitted ? (
          <div className="space-y-6 py-4">
            <p className="text-base text-muted-foreground">
              Molimo vas izaberite vašeg kandidata klikom na karticu:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {candidates.map((candidate) => (
                <Card
                  key={candidate.id}
                  className={`cursor-pointer transition-all hover-elevate ${
                    selectedCandidate === candidate.id
                      ? "ring-2 ring-primary bg-primary/5"
                      : ""
                  }`}
                  onClick={() => setSelectedCandidate(candidate.id)}
                  data-testid={`card-kandidat-${candidate.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground mb-2">
                          {candidate.name}
                        </h3>
                        <Badge variant="secondary" className="text-sm">
                          {candidate.party}
                        </Badge>
                      </div>
                      {selectedCandidate === candidate.id && (
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleClose}
                className="flex-1 h-14 text-base"
                data-testid="button-odustani-glasanje"
              >
                Odustani
              </Button>
              <Button
                size="lg"
                onClick={handleVote}
                disabled={selectedCandidate === null}
                className="flex-1 h-14 text-base"
                data-testid="button-potvrdi-glas"
              >
                Potvrdi glas
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center space-y-6 fade-in">
            <CheckCircle className="h-24 w-24 text-success mx-auto" />
            <div>
              <h3 className="text-2xl font-bold text-success mb-2">
                Glas uspješno zabilježen!
              </h3>
              <p className="text-lg text-muted-foreground">
                Hvala vam što ste glasali.
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
