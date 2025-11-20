import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupBtnFilterComponent } from './group-btn-filter.component';

describe('GroupBtnFilterComponent', () => {
  let component: GroupBtnFilterComponent;
  let fixture: ComponentFixture<GroupBtnFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupBtnFilterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupBtnFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
