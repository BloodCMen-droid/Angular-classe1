import { TestBed } from '@angular/core/testing';

import { ServiceEmployee } from './service-employee';

describe('ServiceEmployee', () => {
  let service: ServiceEmployee;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceEmployee);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
