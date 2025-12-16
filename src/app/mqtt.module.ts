
import { NgModule } from '@angular/core';
import {MqttModule, IMqttServiceOptions} from 'ngx-mqtt';
export const MQTT_SERVICE_SETTINGS = {
    hostname: 'm6f4e920.ala.us-east-1.emqxsl.com',
    port: 8084,
    path: '/mqtt',
    // Authentication information
    clientId: 'id-12345',
    username: 'dan',
    password: 'DanSense1_@',
    protocol: 'wss',
};
@NgModule({
    imports: [
        MqttModule.forRoot(MQTT_SERVICE_SETTINGS as IMqttServiceOptions)
    ],
    exports: [MqttModule]
})
export class AppMqttModule {}
