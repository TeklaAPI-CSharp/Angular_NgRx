import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { count } from 'rxjs';
import { Counter } from './counter/counter';

const routes: Routes = [{path:'',component:Home},
                        {path:'courses',component:Courses},
                        {path:'counter',component:Counter},
                        {path:'header',component:Headers}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
