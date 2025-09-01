import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppSettingService } from '../../services/app-setting.service';
import { HeaderComponent } from '../../general/header-component/header-component';

@Component({
  selector: 'app-default-layer-component',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './default-layer-component.html',
  styleUrl: './default-layer-component.css'
})
export class DefaultLayerComponent implements OnInit{

  title: string = '';

  constructor(
    private appSettingService: AppSettingService
  ) {

  }

  ngOnInit(): void {
    this.title = this.appSettingService.getAppTitle();
  }
}
