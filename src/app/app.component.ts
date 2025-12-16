import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MqttControlComponent } from './components/mqtt-control/mqtt-control.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MqttControlComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CapstoneClient';
}
