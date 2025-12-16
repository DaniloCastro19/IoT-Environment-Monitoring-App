import { Component, OnInit } from '@angular/core';
import { MqttClientService } from '../../services/mqtt.service';

@Component({
  selector: 'app-mqtt-control',
  imports: [],
  templateUrl: './mqtt-control.component.html',
  styleUrl: './mqtt-control.component.css'
})
export class MqttControlComponent {
  private defaultTopic:string = "default/room1/events";

  constructor(private mqttService: MqttClientService){
  }

  sendAlert() {
    this.mqttService.publish(this.defaultTopic, 'alert');
  }

  sendServo() {
    this.mqttService.publish(this.defaultTopic, 'servo');
  }
}
