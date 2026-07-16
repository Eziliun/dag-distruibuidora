import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { AuthState, MockUserRecord, User } from '../models';

const STORAGE_KEY = 'dag_mock_auth_token';
const TOKEN_PREFIX = 'dag-mock-token:';

const MOCK_USERS: readonly MockUserRecord[] = [
  {
    id: 'cliente-001',
    name: 'Ana Beatriz Lima',
    email: 'cliente@dag.com.br',
    password: 'Dag@1234',
    companyName: 'Mercadinho Beira Mar Ltda.',
    cnpj: '12.345.678/0001-90',
  },
  {
    id: 'cliente-002',
    name: 'Carlos Eduardo Sousa',
    email: 'varejo@dag.com.br',
    password: 'Varejo@123',
    companyName: 'Comercial Fortaleza Ltda.',
    cnpj: '98.765.432/0001-10',
  },
] as const;

const publicUser = (record: MockUserRecord): User => ({
  id: record.id,
  name: record.name,
  email: record.email,
  companyName: record.companyName,
  cnpj: record.cnpj,
});

@Injectable({ providedIn: 'root' })
export class MockAuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly stateSignal = signal<AuthState>(this.restoreState());

  readonly state = this.stateSignal.asReadonly();
  readonly mode = computed(() => this.stateSignal().mode);
  readonly user = computed(() => this.stateSignal().user);
  readonly isAuthenticated = computed(() => this.stateSignal().mode === 'authenticated');
  readonly canSeeCommerce = this.isAuthenticated;

  async login(email: string, password: string): Promise<User> {
    await this.simulateLatency(450);
    const normalizedEmail = email.trim().toLocaleLowerCase('pt-BR');
    const record = MOCK_USERS.find(
      (candidate) => candidate.email.toLocaleLowerCase('pt-BR') === normalizedEmail && candidate.password === password,
    );

    if (!record) {
      throw new Error('E-mail ou senha inválidos. Verifique os dados e tente novamente.');
    }

    const user = publicUser(record);
    const token = `${TOKEN_PREFIX}${record.id}`;
    this.stateSignal.set({ mode: 'authenticated', user, token });
    this.writeToken(token);
    return user;
  }

  enterAsVisitor(): void {
    this.clearToken();
    this.stateSignal.set({ mode: 'visitor', user: null, token: null });
  }

  continueAsAnonymous(): void {
    this.clearToken();
    this.stateSignal.set({ mode: 'anonymous', user: null, token: null });
  }

  logout(): void {
    this.continueAsAnonymous();
  }

  private restoreState(): AuthState {
    if (!this.isBrowser) {
      return { mode: 'anonymous', user: null, token: null };
    }

    const token = localStorage.getItem(STORAGE_KEY);
    const userId = token?.startsWith(TOKEN_PREFIX) ? token.slice(TOKEN_PREFIX.length) : null;
    const record = MOCK_USERS.find((candidate) => candidate.id === userId);

    if (!token || !record) {
      return { mode: 'anonymous', user: null, token: null };
    }

    return { mode: 'authenticated', user: publicUser(record), token };
  }

  private writeToken(token: string): void {
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_KEY, token);
    }
  }

  private clearToken(): void {
    if (this.isBrowser) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  private simulateLatency(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }
}

export const MOCK_AUTH_CREDENTIALS = {
  email: 'cliente@dag.com.br',
  password: 'Dag@1234',
} as const;
