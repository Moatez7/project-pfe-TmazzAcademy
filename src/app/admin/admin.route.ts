import { Routes } from "@angular/router";
import { Layout } from "./layout/layout";
import { Profile } from "./layout/container/profile/profile";
import { Instructors } from "./layout/container/instructors/instructors";
import { Students } from "./layout/container/students/students";
import { OurInstructors } from "./layout/container/our-instructors/our-instructors";
import { VeiwInstructor } from "./layout/container/veiw-instructor/veiw-instructor";
import { Accept } from "./layout/container/accept/accept";
import { OurStudents } from "./layout/container/our-students/our-students";
import { VeiwStudents } from "./layout/container/veiw-students/veiw-students";
import { Members } from "./layout/container/members/members";

export const adminRoute: Routes = [ 
    {
        path:'',component:Layout,
        children:[
          {path:'',component:Profile},// /admin
          {path:'Instructors',component:Instructors},// /admin/instructors
          {path:'Students',component:Students}, // /admin/students 
          {path:'OurInstructors',component:OurInstructors}, // /admin/OurInstructors 
          {path:'VeiwInstructor/:id', component: VeiwInstructor },// /admin/ViewInstructor
          {path:'VeiwStudents/:id', component: VeiwStudents },// /admin/VeiwStudents 
          {path:'OurStudents', component: OurStudents },// /admin/OurStudentss 
          {path:'Accept', component: Accept },// /admin/Accept  
          {path:'Members', component: Members }// /admin/Members  
          // {path:'**',component:HomeComponent}
        ]
      } 
];
