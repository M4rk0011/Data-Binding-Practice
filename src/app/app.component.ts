import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // IMPORTANT for ngClass, ngModel, etc.
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // Interpolation & property binding
  title: string = "Angular App";
  score: number = 95;
  currentYear: number = new Date().getFullYear();

  getGrade(): string {
    return this.score >= 60 ? "PASS" : "FAIL";
  }

  isDisabled: boolean = true;
  imgSrc: string = "https://th.bing.com/th?id=ORMS.b9f2882f9997663981936d926cbc97df&pid=Wdp&w=612&h=304&qlt=90&c=1&rs=1&dpr=1&p=0";
  inputMax: number = 100;

  toggleButton() {
    this.isDisabled = !this.isDisabled;
  }

  // Event binding
  count: number = 0;
  lastKey: string = "";
  typedText: string = "";

  onClick(): void { this.count++; }
  onKey(event: KeyboardEvent): void { this.lastKey = event.key; }
  onInput(event: Event): void { this.typedText = (event.target as HTMLInputElement).value; }

  // Two-way binding
  studentName: string = "Maria";
  studentScore: number = 85;

  // Attribute binding
  span: number = 2;
  ariaDesc: string = "User score input";
  userId: string = "u-042";
  isWide: boolean = true;

  // Class binding
  isActive: boolean = false;
  hasError: boolean = true;
  size: string = "medium"; // small | medium | large

  toggleActive(): void { this.isActive = !this.isActive; }

  // Style binding
  fontColor: string = "#1F3864";
  bgColor: string = "#EBF3FB";
  fontSize: number = 16;

}
