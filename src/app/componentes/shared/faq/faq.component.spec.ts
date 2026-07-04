import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FaqComponent } from './faq.component';

describe('FaqComponent', () => {
  let component: FaqComponent;
  let fixture: ComponentFixture<FaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 6 preguntas', () => {
    expect(component.preguntas.length).toBe(6);
  });

  it('should toggle pregunta open/close state', () => {
    expect(component.preguntas[0].abierta).toBeFalse();
    component.togglePregunta(0);
    expect(component.preguntas[0].abierta).toBeTrue();
    component.togglePregunta(0);
    expect(component.preguntas[0].abierta).toBeFalse();
  });

  it('should render all questions in the template', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.faq__question');
    expect(buttons.length).toBe(6);
  });
});
