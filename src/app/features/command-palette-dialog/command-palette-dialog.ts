import { AfterViewInit, ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ZardCommandComponent } from '@/shared/components/command/command.component';
import { ZardCommandImports } from '@/shared/components/command/command.imports';

@Component({
  selector: 'app-command-palette-dialog',
  imports: [...ZardCommandImports],
  templateUrl: './command-palette-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPaletteDialog implements AfterViewInit {
  private readonly router = inject(Router);

  readonly command = viewChild.required('command', {
    read: ZardCommandComponent,
  });

  ngAfterViewInit(): void {
    this.command().focus();
  }

  onSelect(option: { value: unknown }): void {
    this.router.navigateByUrl(String(option.value));
  }
}
