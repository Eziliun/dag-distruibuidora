import { TestBed } from '@angular/core/testing';
import { MockAuthService } from './mock-auth.service';

describe('MockAuthService', () => {
  it('autentica a conta demonstrativa', async () => {
    const service = TestBed.inject(MockAuthService);
    await service.login('cliente@dag.com.br', 'Dag@1234');
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.user()?.companyName).toContain('Mercadinho');
  });

  it('rejeita credenciais inválidas', async () => {
    const service = TestBed.inject(MockAuthService);
    await expectAsync(service.login('x@x.com', 'errada')).toBeRejected();
  });
});
