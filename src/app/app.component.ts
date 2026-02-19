import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  studentName: string = "Mark Lloyd Yadao";
  section: string = "";
  score: number = 75;
  gradeColor: string = "#2E75B6";
  colSpan: number = 2;

  // Auto current date
  currentDate: string = new Date().toLocaleDateString();

  getLetterGrade(): string {
    if (this.score >= 90) return "A";
    else if (this.score >= 80) return "B";
    else if (this.score >= 70) return "C";
    else if (this.score >= 60) return "D";
    else return "F";
  }

  onScoreInput(event: Event): void {
    this.score = (event.target as HTMLInputElement).valueAsNumber;
    this.gradeColor = this.score >= 60 ? "green" : "red";
  }
}