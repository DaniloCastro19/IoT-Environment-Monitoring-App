
import { Injectable } from '@angular/core';
import {MqttService, IMqttServiceOptions } from 'ngx-mqtt';
@Injectable({
  providedIn: 'root'
})
export class MqttClientService {

  client: MqttService | undefined;
  isConnection = false;
  subscribeSuccess = false;

  constructor(private mqttService: MqttService) {
    this.client = this.mqttService;
    this.client?.onConnect.subscribe(() => {
      this.isConnection = true
      console.log('Connection succeeded!')
    })
    this.client?.onError.subscribe((error: any) => {
      this.isConnection = false
      console.log('Connection failed', error)
    })
  }

  publish(topic: string, message: string): void{
    this.mqttService.unsafePublish(topic, message, {qos: 1, retain: true});
  }
}
