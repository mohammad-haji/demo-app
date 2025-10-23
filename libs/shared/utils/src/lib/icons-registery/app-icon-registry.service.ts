import {inject, Injectable} from "@angular/core";
import {AppIconsConst} from "./app-icons.const";
import {MatIconRegistry} from "@angular/material/icon";
import {DomSanitizer} from "@angular/platform-browser";

@Injectable({providedIn: 'root'})
export class AppIconRegistryService {
  public static registerIcons() {
    const iconRegistry = inject(MatIconRegistry);
    const domSanitizer = inject(DomSanitizer)
    AppIconsConst.forEach(icon => {
      const {name, path} = icon
      iconRegistry.addSvgIcon(name, domSanitizer.bypassSecurityTrustResourceUrl(path));
    })
  }
}

