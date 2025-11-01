import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { provideHttpClient } from '@angular/common/http';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { VehiclesModule } from './vehicles/vehicles-module';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule, VehiclesModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
