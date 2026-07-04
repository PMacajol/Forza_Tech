import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';

@Component({ standalone: true, template: '' })
class DummyComponent {}

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideRouter([
          { path: '', component: DummyComponent },
          { path: 'agendar-cita', component: DummyComponent },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have menu closed by default', () => {
    expect(component.menuAbierto).toBeFalse();
  });

  it('should toggle menu when toggleMenu is called', () => {
    component.toggleMenu();
    expect(component.menuAbierto).toBeTrue();
    component.toggleMenu();
    expect(component.menuAbierto).toBeFalse();
  });

  it('should close menu when cerrarMenu is called', () => {
    component.menuAbierto = true;
    component.cerrarMenu();
    expect(component.menuAbierto).toBeFalse();
  });

  it('should set scrolled to true when window scrolls past 50px', () => {
    window.scrollY = 100;
    component.onWindowScroll();
    expect(component.scrolled).toBeTrue();
  });

  it('should have logo with link to home', () => {
    const logo = fixture.nativeElement.querySelector('.header__logo');
    expect(logo).toBeTruthy();
    expect(logo.getAttribute('href')).toBe('/');
  });
});
