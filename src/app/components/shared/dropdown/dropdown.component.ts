import { Component, ChangeDetectionStrategy, input, forwardRef, signal, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-dropdown',
  standalone: true,
  template: `
    <div class="w-full">
      @if (label()) {
        <label [for]="dropdownId()" class="block text-sm font-medium text-gray-700 mb-1">
          {{ label() }}
          @if (required()) {
            <span class="text-red-500">*</span>
          }
        </label>
      }
      
      <div class="relative">
        <button
          type="button"
          [id]="dropdownId()"
          [disabled]="disabled()"
          (click)="toggleOpen()"
          (blur)="onBlur()"
          [class]="selectClasses()"
          [attr.aria-expanded]="isOpen()"
          aria-haspopup="listbox"
        >
          <span [class]="value() ? 'text-gray-900' : 'text-gray-400'">
            {{ selectedLabel() || placeholder() }}
          </span>
          <svg class="w-5 h-5 text-gray-400 transition-transform" [class.rotate-180]="isOpen()" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>

        @if (isOpen()) {
          <div class="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
            @for (option of options(); track option.value) {
              <button
                type="button"
                (click)="selectOption(option)"
                [disabled]="option.disabled"
                class="w-full px-4 py-2 text-start hover:bg-gray-50 focus:bg-gray-50 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                [class.bg-primary-50]="value() === option.value"
                [class.text-primary-600]="value() === option.value"
              >
                {{ option.label }}
              </button>
            }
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
      useExisting: forwardRef(() => DropdownComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownComponent implements ControlValueAccessor {
  readonly dropdownId = input.required<string>();
  readonly options = input.required<DropdownOption[]>();
  readonly label = input<string>('');
  readonly placeholder = input('Select an option');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly error = input<string>('');
  readonly hint = input<string>('');

  readonly value = signal('');
  readonly isOpen = signal(false);

  readonly selectedLabel = computed(() => {
    const option = this.options().find(o => o.value === this.value());
    return option?.label || '';
  });
  
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected selectClasses(): string {
    const base = 'flex items-center justify-between w-full rounded-lg border px-4 py-3 text-start transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0';
    const state = this.error() 
      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
      : 'border-gray-300 focus:ring-primary-500 focus:border-primary-500';
    const disabledState = this.disabled() ? 'bg-gray-100 cursor-not-allowed' : 'bg-white cursor-pointer';
    
    return `${base} ${state} ${disabledState}`;
  }

  protected toggleOpen(): void {
    if (!this.disabled()) {
      this.isOpen.update(v => !v);
    }
  }

  protected selectOption(option: DropdownOption): void {
    if (!option.disabled) {
      this.value.set(option.value);
      this.onChange(option.value);
      this.isOpen.set(false);
    }
  }

  protected onBlur(): void {
    // Delay to allow click on option
    setTimeout(() => {
      this.isOpen.set(false);
      this.onTouched();
    }, 150);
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
