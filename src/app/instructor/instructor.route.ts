import { Routes } from "@angular/router";
import { Layout } from "./layout/layout";
import { Profile } from "./layout/container/profile/profile";
import { Cours } from "./layout/container/cours/cours";
import { Sertif } from "./layout/container/sertif/sertif";
import { Students } from "./layout/container/students/students";

export const instructorRoute: Routes = [ 
    {
        path:'',component:Layout,
        children:[
          {path:'',component:Profile},
          {path:'Cours',component:Cours},
          {path:'Sertif',component:Sertif},
          {path:'Students',component:Students}
          // {path:'**',component:HomeComponent}
        ]
      } 
];