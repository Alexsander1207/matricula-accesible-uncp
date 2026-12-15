import { z } from 'zod';
import type { OnboardingRepository } from '../../application/ports';
import { StorageAdapter } from './StorageAdapter';

const KEY = 'bienvenida';

/** Guarda en este equipo que la bienvenida ya se vio (ADR-25). Clave aparte de los ajustes. */
export class LocalOnboardingRepository implements OnboardingRepository {
  constructor(private readonly storage: StorageAdapter = StorageAdapter.local()) {}

  welcomeSeen(): boolean {
    return this.storage.read(KEY, z.boolean()) === true;
  }

  markWelcomeSeen(): void {
    this.storage.write(KEY, true);
  }
}
