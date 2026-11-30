import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommandPaletteDialog } from './command-palette-dialog';

describe('CommandPaletteDialog', () => {
  let component: CommandPaletteDialog;
  let fixture: ComponentFixture<CommandPaletteDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandPaletteDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(CommandPaletteDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
