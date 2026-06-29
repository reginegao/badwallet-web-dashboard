import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { roleGuard } from './role-guard';

describe('roleGuard', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Router,
          useValue: {
            createUrlTree: jasmine.createSpy('createUrlTree').and.returnValue({})
          }
        }
      ]
    });

    router = TestBed.inject(Router);
    localStorage.clear();
  });

  it('allows access to client routes when the current role is client', () => {
    localStorage.setItem('badwallet-role', 'client');

    const result = TestBed.runInInjectionContext(() => roleGuard({ data: { role: 'client' } } as any, {} as any));

    expect(result).toBe(true);
  });

  it('redirects to the dashboard when an agent route is accessed without the agent role', () => {
    localStorage.setItem('badwallet-role', 'client');

    TestBed.runInInjectionContext(() => roleGuard({ data: { role: 'agent' } } as any, {} as any));

    expect(router.createUrlTree).toHaveBeenCalledWith(['/dashboard']);
  });
});
