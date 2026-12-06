import { TestBed } from '@angular/core/testing';
import { Client } from './client';
import { provideHttpClient } from '@angular/common/http';

describe('Client', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Client],
      providers: [
        provideHttpClient()
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Client);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();
  });
});
