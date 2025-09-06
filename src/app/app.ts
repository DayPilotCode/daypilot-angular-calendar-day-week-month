import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CommonModule} from '@angular/common';
import {CalendarComponent} from './calendar/calendar.component';
import {CalendarModule} from './calendar/calendar.module';

@Component({
  selector: 'app-root',
  imports: [CommonModule, CalendarModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
