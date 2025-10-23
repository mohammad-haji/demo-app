import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostsFeature } from './posts-feature';

describe('PostsFeature', () => {
  let component: PostsFeature;
  let fixture: ComponentFixture<PostsFeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsFeature],
    }).compileComponents();

    fixture = TestBed.createComponent(PostsFeature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
