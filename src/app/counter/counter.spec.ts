import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Counter } from './counter';
import { CounterButton } from './counter-button/counter-button';
import { CounterValue } from './counter-value/counter-value';

describe('Counter', () => {
  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Counter, CounterButton, CounterValue],
    }).compileComponents();

    fixture = TestBed.createComponent(Counter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
