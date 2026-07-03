import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-no-encontrado',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  templateUrl: './no-encontrado.component.html',
  styleUrl: './no-encontrado.component.scss',
})
export class NoEncontradoComponent {}
