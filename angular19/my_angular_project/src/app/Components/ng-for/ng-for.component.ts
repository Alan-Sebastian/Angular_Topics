import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-for',
  imports: [NgFor,CommonModule],
  templateUrl: './ng-for.component.html',
  styleUrl: './ng-for.component.css'
})
export class NgForComponent {

  colors: string[] = ['primary', 'success', 'danger', 'warning'];

  colorDetails: any[] = [
    { name: 'Blue', class: 'primary', hex: '#007bff' },
    { name: 'Green', class: 'success', hex: '#28a745' },
    { name: 'Red', class: 'danger', hex: '#dc3545' },
    { name: 'Yellow', class: 'warning', hex: '#ffc107' }
  ];




}
