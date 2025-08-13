import { cn } from '@/libs/cn';
import React, { ComponentProps, useEffect, useRef, useState } from 'react';

/**
 *  @param value: YYYY-MM-DD
 */

interface DateInputProps extends ComponentProps<'div'> {
  onDateChange?: (date: string) => void;
  value?: string;
}

const clamp = (num: number, min: number, max: number): number =>
  Math.min(Math.max(num, min), max);

const DateInput: React.FC<DateInputProps> = ({
  onDateChange,
  value,
  className,
  ...props
}) => {
  const [day, setDay] = useState<string>('');
  const [month, setMonth] = useState<string>('');
  const [year, setYear] = useState<string>('');

  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value && /^\d{4}-\d{2}-\d{2}/.test(value)) {
      const [yearStr, monthStr, dayStr] = value.split('-');
      const day = clamp(parseInt(dayStr, 10), 0, 31);
      const month = clamp(parseInt(monthStr, 10), 0, 12);
      const year = clamp(parseInt(yearStr, 10), 0, 9999);

      setDay(day.toString().padStart(2, '0'));
      setMonth(month.toString().padStart(2, '0'));
      setYear(year.toString().padStart(4, '0'));
    }
  }, [value]);

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      num = clamp(num, 0, 31);
      value = num.toString().padStart(2, '0');
      monthRef.current?.focus();
    }

    setDay(value);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
    let value = raw;

    if (raw.length === 2) {
      let num = parseInt(raw, 10);
      if (isNaN(num)) num = 0;
      num = clamp(num, 0, 59);
      value = num.toString().padStart(2, '0');
      handleBlur(day, value, year);
    }

    setMonth(value);
  };

  const handleBlur = (day: string, month: string, year: string) => {
    let dd = parseInt(day, 10);
    let mm = parseInt(month, 10);
    let yy = parseInt(year, 10);

    if (isNaN(dd) || dd < 0 || dd > 31) {
      dd = clamp(dd || 0, 0, 31);
      setDay(dd.toString().padStart(2, '0'));
    }

    if (isNaN(mm) || mm < 0 || mm > 12) {
      mm = clamp(mm || 0, 0, 12);
      setMonth(mm.toString().padStart(2, '0'));
    }

    if (isNaN(yy) || yy < 0 || yy > 9999) {
      yy = clamp(yy || 0, 0, 9999);
      setYear(yy.toString().padStart(4, '0'));
    }

    const ddStr = dd.toString().padStart(2, '0');
    const mmStr = mm.toString().padStart(2, '0');
    const yyStr = yy.toString().padStart(4, '0');
    const fullDate = `${yyStr}-${mmStr}-${ddStr}`;

    if (onDateChange) {
      onDateChange(fullDate);
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    let value = raw;

    if (raw.length === 4) {
      value = raw;
      yearRef.current?.blur();
    }

    setYear(value);
  };

  return (
    <div
      {...props}
      className={cn(
        'flex items-center h-9 gap-0 border shadow-sx rounded-sm px-1 py-1',
        className
      )}
    >
      <input
        type="text"
        className="border-none outline-none w-[3ch] text-center text-sm"
        value={day}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.stopPropagation()}
        onChange={handleDayChange}
        onBlur={(e) => handleBlur(e.target.value, month, year)}
        placeholder="dd"
        maxLength={2}
      />
      /
      <input
        type="text"
        className="border-none outline-none w-[3ch] text-center text-sm"
        value={month}
        onChange={handleMonthChange}
        onBlur={(e) => handleBlur(day, e.target.value, year)}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.stopPropagation()}
        placeholder="mm"
        maxLength={2}
        ref={monthRef}
      />
      /
      <input
        type="text"
        className="border-none outline-none w-[5ch] text-center text-sm"
        value={year}
        onChange={handleYearChange}
        onBlur={(e) => handleBlur(day, month, e.target.value)}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.stopPropagation()}
        placeholder="yyyy"
        maxLength={4}
        ref={yearRef}
      />
    </div>
  );
};

export default DateInput;
