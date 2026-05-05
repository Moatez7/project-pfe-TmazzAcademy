import { Routes } from "@angular/router";
import { Layout } from "./layout/layout";
import { Profile } from "./layout/container/profile/profile";
import { Cours } from "./layout/container/cours/cours";
import { Sertif } from "./layout/container/sertif/sertif";

export const studentRoute: Routes = [ 
    {
        path:'',component:Layout,
        children:[
          {path:'',component:Profile},
          {path:'Cours',component:Cours},
          {path:'Sertif',component:Sertif}
          // {path:'**',component:HomeComponent}
        ]
      } 
];