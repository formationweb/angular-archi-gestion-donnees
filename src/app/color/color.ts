import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-color',
  imports: [],
  templateUrl: './color.html',
  styleUrl: './color.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => Color)
    }
  ]
})
export class Color implements ControlValueAccessor {
  private onChangeColor: (val: string) => void = () => {}

  writeValue(str: string): void {
    this.onChangeColor(str)
  }

  registerOnChange(fn: any): void {
    this.onChangeColor = fn
  }

  registerOnTouched(fn: any): void {}
}
