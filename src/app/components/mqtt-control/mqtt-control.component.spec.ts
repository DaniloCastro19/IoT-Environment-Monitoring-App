import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MqttControlComponent } from './mqtt-control.component';

describe('MqttControlComponent', () => {
  let component: MqttControlComponent;
  let fixture: ComponentFixture<MqttControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MqttControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MqttControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
