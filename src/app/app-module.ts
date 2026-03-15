import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Counter } from './counter/counter';
import { Courses } from './courses/courses';
import { Header } from './header/header';
import { Home } from './home/home';
import { CounterValue } from './counter/counter-value/counter-value';
import { CounterButton } from './counter/counter-button/counter-button';

@NgModule({
  declarations: [App, Counter, Courses, Header, Home, CounterValue, CounterButton],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
