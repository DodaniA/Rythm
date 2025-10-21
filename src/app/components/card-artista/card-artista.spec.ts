import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardArtista } from './card-artista';

describe('CardArtista', () => {
  let component: CardArtista;
  let fixture: ComponentFixture<CardArtista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardArtista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardArtista);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
