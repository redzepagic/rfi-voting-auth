import { type Glasac } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getGlasac(id: number): Promise<Glasac | undefined>;
  getGlasacByBrojLicneKarte(brojLicneKarte: string): Promise<Glasac | undefined>;
}

export class MemStorage implements IStorage {
  private glasaci: Map<number, Glasac>;

  constructor() {
    this.glasaci = new Map();
  }

  async getGlasac(id: number): Promise<Glasac | undefined> {
    return this.glasaci.get(id);
  }

  async getGlasacByBrojLicneKarte(brojLicneKarte: string): Promise<Glasac | undefined> {
    return Array.from(this.glasaci.values()).find(
      (glasac) => glasac.brojLicneKarte === brojLicneKarte,
    );
  }
}

export const storage = new MemStorage();
