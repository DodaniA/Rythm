import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardMusica } from './card-musica';

describe('CardMusica', () => {
  let component: CardMusica;
  let fixture: ComponentFixture<CardMusica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardMusica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardMusica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
