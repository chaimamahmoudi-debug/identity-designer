import { Component, ChangeDetectionStrategy, input, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  template: `
    <div class="w-full">
      @if (label()) {
        <label [for]="inputId()" class="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
          @if (iconType()) {
            @switch (iconType()) {
              @case ('building') {
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              }
              @case ('location') {
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              }
            }
          }
          {{ label() }}
          @if (required()) {
            <span class="text-red-500">*</span>
          }
        </label>
      }
      
      <div class="relative">
        <input
          [id]="inputId()"
          [type]="type()"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [readonly]="readonly()"
          [value]="value()"
          (input)="onInput($event)"
          (blur)="onBlur()"
          [class]="inputClasses()"
        />
        
        @if (icon()) {
          <div class="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none">
            <ng-content select="[icon]" />
          </div>
        }
      </div>

      @if (error()) {
        <p class="mt-1 text-sm text-red-600">{{ error() }}</p>
      }
      
      @if (hint() && !error()) {
        <p class="mt-1 text-sm text-gray-500">{{ hint() }}</p>
      }
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent implements ControlValueAccessor {
  readonly inputId = input.required<string>();
  readonly label = input<string>('');
  readonly type = input<'text' | 'email' | 'password' | 'number' | 'tel'>('text');
  readonly placeholder = input('');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly error = input<string>('');
  readonly hint = input<string>('');
  readonly icon = input(false);
  readonly iconType = input<'building' | 'location' | ''>('');

  readonly value = signal('');
  
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected inputClasses(): string {
    const base = 'block w-full rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0';
    const padding = this.icon() ? 'ps-10 pe-4 py-3' : 'px-4 py-3';
    const state = this.error() 
      ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
      : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-primary-500 focus:border-primary-500';
    const disabledState = this.disabled() ? 'bg-gray-100 cursor-not-allowed' : 'bg-white';
    
    return `${base} ${padding} ${state} ${disabledState}`;
  }

  protected onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value.set(input.value);
    this.onChange(input.value);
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
