import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwInstructor } from './veiw-instructor';

describe('VeiwInstructor', () => {
  let component: VeiwInstructor;
  let fixture: ComponentFixture<VeiwInstructor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VeiwInstructor],
    }).compileComponents();

    fixture = TestBed.createComponent(VeiwInstructor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
