import { cn } from '@/libs/cn';
import React, { ComponentProps, useEffect, useRef, useState } from 'react';

/**
 *  @param value: 00:00:00
 */

interface TimeInputProps extends ComponentProps<'div'> {
  onTimeChange?: (time: string) => void;
  value?: string;
}

const clamp = (num: number, min: number, max: number): number =>
  Math.min(Math.max(num, min), max);

const TimeInput: React.FC<TimeInputProps> = ({
  onTimeChange,
  value,
  className,
  ...props
}) => {
  const [hours, setHours] = useState<string>('');
  const [minutes, setMinutes] = useState<string>('');
  const minutesRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value && /^\d{2}:\d{2}:\d{2}/.test(value)) {
      const [hhStr, mmStr] = value.split(':');
      const hh = clamp(parseInt(hhStr, 10), 0, 23);
      const mm = clamp(parseInt(mmStr, 10), 0, 59);
      setHours(hh.toString().padStart(2, '0'));
      setMinutes(mm.toString().padStart(2, '0'));
    }
  }, [value]);

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 2);
    let value = raw;

    if (raw.length === 1) {
      const num = parseInt(raw, 10);

      if (!isNaN(num) && num > 2) {
        raw = `0${raw}`;
      }
    }

    if (raw.length === 2) {
      let num = parseInt(raw, 10);
      if (isNaN(num)) num = 0;
      num = clamp(num, 0, 23);
      value = num.toString().padStart(2, '0');
      minutesRef.current?.focus();
    }

    setHours(value);
  };

  const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
    let value = raw;

    if (raw.length === 2) {
      let num = parseInt(raw, 10);
      if (isNaN(num)) num = 0;
      num = clamp(num, 0, 59);
      value = num.toString().padStart(2, '0');
      handleBlur(hours, value);
    }

    setMinutes(value);
  };

  const handleBlur = (hour: string, minute: string) => {
    let hh = parseInt(hour, 10);
    let mm = parseInt(minute, 10);

    if (isNaN(hh) || hh < 0 || hh > 23) {
      hh = clamp(hh || 0, 0, 23);
      setHours(hh.toString().padStart(2, '0'));
    }

    if (isNaN(mm) || mm < 0 || mm > 59) {
      mm = clamp(mm || 0, 0, 59);
      setMinutes(mm.toString().padStart(2, '0'));
    }

    const hhStr = hh.toString().padStart(2, '0');
    const mmStr = mm.toString().padStart(2, '0');
    const fullTime = `${hhStr}:${mmStr}`;

    if (onTimeChange) {
      onTimeChange(fullTime);
    }
  };

  return (
    <div
      {...props}
      className={cn(
        'flex items-center h-9 gap-1 border w-[7ch] shadow-sx rounded-sm px-2 py-1',
        className
      )}
    >
      <input
        type="text"
        className="border-none outline-none w-[2ch] text-center text-sm"
        value={hours}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.stopPropagation()}
        onChange={handleHoursChange}
        onBlur={(e) => handleBlur(e.target.value, minutes)}
        placeholder="hh"
        maxLength={2}
      />
      :
      <input
        type="text"
        className={cn(
          'border-none outline-none  text-center text-sm',
          !minutes ? 'w-[3ch]' : 'w-[2ch]'
        )}
        value={minutes}
        onChange={handleMinutesChange}
        onBlur={(e) => handleBlur(hours, e.target.value)}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.stopPropagation()}
        placeholder="mm"
        maxLength={2}
        ref={minutesRef}
      />
    </div>
  );
};

export default TimeInput;
