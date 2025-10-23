import { AppIconRegistryService } from '../../../../libs/shared/utils/src/lib/icons-registery/app-icon-registry.service';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'demo';
  constructor() {
    AppIconRegistryService.registerIcons();
  }
}
