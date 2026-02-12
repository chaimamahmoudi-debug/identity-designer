import { Component, ChangeDetectionStrategy, input, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  standalone: true,
  template: `
    <div class="w-full">
      @if (label()) {
        <label [for]="textareaId()" class="block text-sm font-medium text-gray-700 mb-1">
          {{ label() }}
          @if (required()) {
            <span class="text-red-500">*</span>
          }
        </label>
      }
      
      <textarea
        [id]="textareaId()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [readonly]="readonly()"
        [rows]="rows()"
        [value]="value()"
        (input)="onInput($event)"
        (blur)="onBlur()"
        [class]="textareaClasses()"
      ></textarea>

      <div class="flex justify-between mt-1">
        @if (error()) {
          <p class="text-sm text-red-600">{{ error() }}</p>
        } @else if (hint()) {
          <p class="text-sm text-gray-500">{{ hint() }}</p>
        } @else {
          <span></span>
        }
        
        @if (maxLength()) {
          <p class="text-sm text-gray-400">
            {{ value().length }} / {{ maxLength() }}
          </p>
        }
      </div>
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaComponent implements ControlValueAccessor {
  readonly textareaId = input.required<string>();
  readonly label = input<string>('');
  readonly placeholder = input('');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly error = input<string>('');
  readonly hint = input<string>('');
  readonly rows = input(4);
  readonly maxLength = input<number | null>(null);

  readonly value = signal('');
  
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected textareaClasses(): string {
    const base = 'block w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none';
    const state = this.error() 
      ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
      : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-primary-500 focus:border-primary-500';
    const disabledState = this.disabled() ? 'bg-gray-100 cursor-not-allowed' : 'bg-white';
    
    return `${base} ${state} ${disabledState}`;
  }

  protected onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    let value = textarea.value;
    
    if (this.maxLength() && value.length > this.maxLength()!) {
      value = value.substring(0, this.maxLength()!);
      textarea.value = value;
    }
    
    this.value.set(value);
    this.onChange(value);
  }

  protected onBlur(): void {
    this.onTouched();
  }

  // ControlValueAccessor implementation
  writeValue(value: string): void {
    this.value.set(value || '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // The disabled input handles this
  }
}
