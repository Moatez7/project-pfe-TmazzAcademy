import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwStudents } from './veiw-students';

describe('VeiwStudents', () => {
  let component: VeiwStudents;
  let fixture: ComponentFixture<VeiwStudents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VeiwStudents],
    }).compileComponents();

    fixture = TestBed.createComponent(VeiwStudents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
