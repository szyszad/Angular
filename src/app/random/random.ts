import { Component, Input } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class Random {
  @Input() max: number = 10;
  currentNumber: number | null = null;

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.currentNumber = this.randomService.getRandomNumber(this.max);
  }

  isLowerOrEqualHalf(): boolean {
    return this.currentNumber !== null && this.currentNumber <= 0.5 * this.max;
  }
}