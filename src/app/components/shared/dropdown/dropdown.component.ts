import { Component, ChangeDetectionStrategy, input, forwardRef, signal, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full max-w-[1038px]">
      <div class="relative">
        <!-- Input Trigger: 1038px x 80px -->
        <button
          type="button"
          [id]="dropdownId()"
          [disabled]="disabled()"
          (click)="toggleOpen()"
          [attr.aria-expanded]="isOpen()"
          aria-haspopup="listbox"
          class="business-input-container w-full h-20 flex items-center justify-between px-8 font-ibm transition-all"
          [class.ring-2]="isOpen()"
          [class.ring-[#8D8FFF]]="isOpen()"
        >
          <span [class]="value() ? 'text-white text-[18px]' : 'text-[#4B5563] text-[18px]'">
            {{ selectedLabel() || placeholder() }}
          </span>
          <svg 
            class="text-[#8D8FFF] transition-transform pointer-events-none" 
            [class.rotate-180]="isOpen()" 
            width="24" 
            height="24" 
            fill="none" 
            viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/>
          </svg>
        </button>

        <!-- Dropdown Overlay: 1042px x 475px, positioned 81px from input -->
        @if (isOpen()) {
          <div class="absolute z-50 w-[calc(100%+4px)] -left-[2px] bg-[#0F172A] border border-[#323946] rounded-lg shadow-[0px_8px_32px_0px_#0000005E] backdrop-blur-md overflow-hidden"
               style="top: 81px; max-height: 475px;">
            <div class="overflow-y-auto max-h-[475px] custom-scrollbar">
              @for (option of options(); track option.value) {
                <button
                  type="button"
                  (click)="selectOption(option)"
                  [disabled]="option.disabled"
                  class="w-full h-16 px-8 py-4 text-white text-[18px] font-ibm text-left 
                         border-b border-[#323946] last:border-b-0
                         flex items-center justify-between
                         hover:bg-[#1E293B] focus:bg-[#1E293B] focus:outline-none
                         disabled:opacity-30 disabled:cursor-not-allowed 
                         transition-all duration-200"
                  [class.bg-[#1E293B]]="value() === option.value"
                  [class.text-[#8D8FFF]]="value() === option.value"
                >
                  <span>{{ option.label }}</span>
                  @if (value() === option.value) {
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13L9 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  } @else {
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M9 5L16 12L9 19" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  }
                </button>
              }
            </div>
          </div>
        }
      </div>

      @if (error()) {
        <p class="mt-2 text-sm text-red-400 font-ibm">{{ error() }}</p>
      }
      
      @if (hint() && !error()) {
        <p class="mt-2 text-sm text-[#BFC5D1] font-ibm">{{ hint() }}</p>
      }
    </div>
  `,
  styles: [`
    .custom-scrollbar {
      scrollbar-width: thin;
      scrollbar-color: #323946 transparent;
    }

    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }

    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }

    .custom-scrollbar::-webkit-scrollbar-thumb {
      background-color: #323946;
      border-radius: 3px;
    }

    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background-color: #4B5563;
    }

    .font-ibm {
      font-family: 'IBM Plex Sans', sans-serif;
    }
  `],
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
  readonly placeholder = input('Select an option');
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
