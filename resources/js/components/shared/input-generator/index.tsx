/* eslint-disable react-hooks/rules-of-hooks */
 
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { Calendar1Icon, Loader2 } from 'lucide-react';
import { ComboboxOption } from '../combobox-field';
import { MainComboboxField } from '../main-combobox';
import { useAsyncSearch } from './useAsyncSearch';

// -------------------------------
// Types
// -------------------------------
export type FieldType =
    | 'text'
    | 'number'
    | 'email'
    | 'password'
    | 'textarea'
    | 'select'
    | 'radio'
    | 'checkbox'
    | 'switch'
    | 'date'
    | 'file'
    | 'combobox'
    | 'datetime'
    | 'slider';

export type Option = { label: string; value: string | number };

type FieldValue = string | number | boolean | Date | FileList | undefined | null;

const isFilled = (val: FieldValue): boolean => {
    if (val === null || val === undefined) return false;
    if (typeof val === 'string') return val.trim() !== '';
    if (typeof val === 'number') return !Number.isNaN(val);
    if (typeof val === 'boolean') return true;
    if (val instanceof FileList) return val.length > 0;
    return Array.isArray(val) ? val.length > 0 : !!val;
};

export type FieldConfig = {
    name: string;
    label: string;
    type: FieldType;
    placeholder?: string;
    description?: string;
    hint?: string;
    options?: Option[];
    min?: number;
    max?: number;
    step?: number;
    required?: boolean;
    defaultValue?: FieldValue;
    disabled?: boolean;
    colSpan?: number;
    className?: string;

    email?: boolean;
    minLength?: number;
    maxLength?: number;
    regex?: string;
    endpoint?: string; // jika ada -> combobox async
    searchKey?: string; // default 'q'
    delay?: number; // debounce ms
    dependsOn?: string; // nama field yang menjadi dependensi
    dependsKey?: string; // key parameter yang dikirim ke API (default: dependsOn + '_id')
    onChange?: (value: any) => void; // custom onChange handler
};

export type InputGeneratorProps<T = Record<string, FieldValue>> = {
    fields: FieldConfig[];
    onSubmit?: (values: T) => Promise<void> | void;
    submitLabel?: string;
    columns?: 1 | 2 | 3 | 4; // grid columns
    gap?: string; // tailwind gap class e.g., "gap-4"
    className?: string;
    initialValues?: Partial<T>;
    footer?: React.ReactNode; // custom footer (e.g., extra buttons)
    isSubmitting?: boolean; // external submitting state (optional)
};

// -------------------------------
// Helpers: build Zod schema from fields
// -------------------------------
function buildSchema(fields: FieldConfig[]) {
    const shape: Record<string, z.ZodTypeAny> = {};
    for (const f of fields) {
        let base: z.ZodTypeAny;
        switch (f.type) {
            case 'number':
            case 'slider':
                base = z
                    .number({ message: `${f.label} harus berupa angka` })
                    .refine((v) => (f.min !== undefined ? v >= f.min : true), {
                        message: `${f.label} minimal ${f.min}`,
                    })
                    .refine((v) => (f.max !== undefined ? v <= f.max : true), {
                        message: `${f.label} maksimal ${f.max}`,
                    });
                break;
            case 'checkbox':
            case 'switch':
                base = z.boolean();
                break;
            case 'email':
                base = z
                    .string()
                    .email(`${f.label} harus email yang valid`)
                    .min(f.minLength ?? 0)
                    .max(f.maxLength ?? 10_000);
                break;
            case 'file':
                // accept FileList or string URL; keep simple
                base = z.any();
                break;
            case 'date':
                base = z.string(); // keep as YYYY-MM-DD for simplicity
                break;
            case 'radio':
            case 'select':
                base = z.union([z.string(), z.number()]);
                break;
            case 'textarea':
            case 'password':
            case 'text':
            default:
                base = z.string();
                break;
        }

        if (f.required)
            base = base.refine(
                (v: unknown) => {
                    if (typeof v === 'string') return v.trim().length > 0;
                    if (typeof v === 'number') return !Number.isNaN(v);
                    if (typeof v === 'boolean') return true;
                    if (v instanceof FileList) return v.length > 0;
                    return v !== undefined && v !== null;
                },
                { message: `${f.label} wajib diisi` },
            );

        if (f.regex && (f.type === 'text' || f.type === 'textarea')) {
            try {
                const re = new RegExp(f.regex);
                base = base.refine((v: any) => re.test(v), {
                    message: `${f.label} tidak sesuai format`,
                });
            } catch {
                // invalid regex
            }
        }

        if (typeof f.minLength === 'number' && (f.type === 'text' || f.type === 'textarea' || f.type === 'password')) {
            //   base = base.min(f.minLength, {
            //     message: `${f.label} minimal ${f.minLength} karakter`,
            //   });
        }
        if (typeof f.maxLength === 'number' && (f.type === 'text' || f.type === 'textarea' || f.type === 'password')) {
            //   base = base.max(f.maxLength, {
            //     message: `${f.label} maksimal ${f.maxLength} karakter`,
            //   });
        }

        shape[f.name] = base;
    }
    return z.object(shape);
}

function toDefaultValues(fields: FieldConfig[], initial?: Record<string, any>) {
    const values: Record<string, any> = { ...(initial ?? {}) };
    for (const f of fields) {
        if (values[f.name] === undefined) {
            if (f.type === 'checkbox' || f.type === 'switch') values[f.name] = Boolean(f.defaultValue ?? false);
            else if (f.type === 'number' || f.type === 'slider') values[f.name] = typeof f.defaultValue === 'number' ? f.defaultValue : undefined;
            else values[f.name] = f.defaultValue ?? '';
        }
    }
    return values;
}

// -------------------------------
// Component: InputGenerator
// -------------------------------
export function InputGenerator<T = Record<string, any>>({
    fields,
    onSubmit,
    submitLabel = 'Simpan',
    columns = 2,
    gap = 'gap-4',
    className,
    initialValues,
    footer,
    isSubmitting: externalSubmitting,
}: InputGeneratorProps<T>) {
    const schema = useMemo(() => buildSchema(fields), [fields]);
    type SchemaType = z.infer<typeof schema>;

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: toDefaultValues(fields, initialValues as any) as SchemaType,
        mode: 'onChange',
    });

    const watchedValues = useWatch({ control: form.control });

    const gridClass = useMemo(() => {
        const map: Record<number, string> = {
            1: 'grid-cols-1',
            2: 'grid-cols-1 md:grid-cols-2',
            3: 'grid-cols-1 md:grid-cols-3',
            4: 'grid-cols-1 md:grid-cols-4',
        };
        return map[columns] ?? map[2];
    }, [columns]);

    const submitting = externalSubmitting ?? form.formState.isSubmitting;
    function colSpanClass(n?: number) {
        const map: Record<number, string> = {
            1: 'md:col-span-1',
            2: 'md:col-span-2',
            3: 'md:col-span-3',
            4: 'md:col-span-4',
            5: 'md:col-span-5',
            6: 'md:col-span-6',
            7: 'md:col-span-7',
            8: 'md:col-span-8',
            9: 'md:col-span-9',
            10: 'md:col-span-10',
            11: 'md:col-span-11',
            12: 'md:col-span-12',
        };
        return n ? (map[n] ?? '') : '';
    }

    return (
        <Form {...form}>
            <form
                className={cn('w-full space-y-6', className)}
                onSubmit={form.handleSubmit(async (values) => {
                    await onSubmit?.(values as unknown as T);
                })}
            >
                <div className={cn('grid', gridClass, gap)}>
                    {fields.map((f) => {
                        return (
                            <FormField
                                key={f.name}
                                control={form.control}
                                name={f.name as any}
                                render={({ field }) => (
                                    <FormItem className={cn('min-w-0', f.className, colSpanClass(f.colSpan))}>
                                        <FormLabel>{f.label}</FormLabel>
                                        <FormControl className="truncate">{renderField(f, field, form, watchedValues)}</FormControl>
                                        {f.description ? <FormDescription>{f.description}</FormDescription> : null}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        );
                    })}
                </div>

                <Separator />
                {footer ? (
                    footer
                ) : (
                    <div className="flex items-center justify-between gap-3">
                        <div className="text-xs text-muted-foreground">
                            <Badge variant="secondary" className="mr-2">
                                Info
                            </Badge>
                            <span>
                                {(() => {
                                    const keys = Object.keys(watchedValues ?? {});
                                    const filled = keys.filter((k) => isFilled((watchedValues as any)[k])).length;
                                    const empty = keys.length - filled;

                                    return (
                                        <span>
                                            {keys.length} field • Terisi: {filled} • Belum terisi: {empty} • Valid:{' '}
                                            {form.formState.isValid ? 'Yes' : 'No'}
                                        </span>
                                    );
                                })()}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => form.reset(toDefaultValues(fields, initialValues as any))}
                            >
                                Reset
                            </Button>
                            <Button type="submit" disabled={submitting}>
                                {submitting ? (
                                    <span className="inline-flex items-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...
                                    </span>
                                ) : (
                                    submitLabel
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </form>
        </Form>
    );
}

// -------------------------------
// Renderer per type
// -------------------------------
function renderField(f: FieldConfig, field: any, form: ReturnType<typeof useForm>, watchedValues?: any): React.ReactNode {
    const common = {
        placeholder: f.placeholder,
        disabled: f.disabled,
    } as any;

    switch (f.type) {
        case 'datetime': {
            const [dateOpen, setDateOpen] = useState(false);
            const [selectedDate, setSelectedDate] = useState<Date | undefined>(field.value ? new Date(field.value) : undefined);

            return (
                <div className="flex flex-col gap-3">
                    <Popover open={dateOpen} onOpenChange={setDateOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-between font-normal" disabled={f.disabled}>
                                {selectedDate ? selectedDate.toLocaleDateString() : f.placeholder || 'Select date'}
                                <Calendar1Icon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    setSelectedDate(date);
                                    field.onChange(date ? date.toISOString().split('T')[0] : '');
                                    setDateOpen(false);
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            );
        }
        case 'combobox':
            if (f.endpoint) {
                // Handle dependency - ambil nilai field yang menjadi dependensi
                const dependsValue = f.dependsOn ? watchedValues[f.dependsOn] : null;
                const dependsKey = f.dependsKey || f.dependsOn + '_id';

                const { options, loading, hasMore, search, loadMore } = useAsyncSearch({
                    endpoint: f.endpoint,
                    searchKey: f.searchKey ?? 'q',
                    delay: f.delay ?? 300,
                    extraParams: dependsValue ? { [dependsKey]: dependsValue } : undefined,
                });

                // Gunakan ref untuk mencegah infinite loop
                const searchRef = React.useRef(search);
                const prevDependsValueRef = React.useRef(dependsValue);
                const hasInitializedRef = React.useRef(false);

                // Update ref dengan search function terbaru
                React.useEffect(() => {
                    searchRef.current = search;
                });

                // Trigger search saat dependency berubah atau saat mount
                React.useEffect(() => {
                    if (!hasInitializedRef.current || prevDependsValueRef.current !== dependsValue) {
                        searchRef.current('');
                        prevDependsValueRef.current = dependsValue;
                        hasInitializedRef.current = true;
                    }
                }, [dependsValue]);

                // Disable field jika ada dependency tapi belum diisi
                const isDisabled = !!f.disabled || (f.dependsOn && !dependsValue);

                return (
                    <MainComboboxField
                        options={
                            (options.map((opt) => ({
                                value: opt.value.toString() ?? '',
                                label: opt.label ?? '',
                            })) as ComboboxOption[]) ?? []
                        }
                        value={field.value.toString() ?? ''}
                        onChange={(v) => {
                            field.onChange(v);
                            f.onChange?.(v);
                        }}
                        placeholder={
                            isDisabled && f.dependsOn && !dependsValue ? `Pilih ${f.dependsOn} terlebih dahulu` : (f.placeholder ?? 'Pilih...')
                        }
                        disabled={isDisabled as boolean}
                        onSearch={search}
                        onLoadMore={loadMore}
                        loading={loading}
                        hasMore={hasMore}
                    />
                );
            }

            return (
                <MainComboboxField
                    options={
                        f.options?.map((opt) => ({
                            value: opt.value.toString() ?? '',
                            label: opt.label ?? '',
                        })) ?? []
                    }
                    value={field.value.toString() ?? ''}
                    onChange={(v) => {
                        field.onChange(v);
                        f.onChange?.(v);
                    }}
                    placeholder={f.placeholder ?? 'Pilih...'}
                    disabled={f.disabled}
                />
            );
        case 'textarea':
            return <Textarea {...common} {...field} />;
        case 'password':
            return <Input type="password" {...common} {...field} />;
        case 'email':
            return <Input type="email" {...common} {...field} />;
        case 'number':
            return (
                <Input
                    type="number"
                    {...common}
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))}
                    min={f.min}
                    max={f.max}
                    step={f.step ?? 1}
                />
            );
        case 'date':
            return <Input type="date" {...common} {...field} />;
        case 'file':
            return <Input type="file" {...common} onChange={(e) => field.onChange(e.target.files)} />;
        case 'select':
            return (
                <Select onValueChange={(v) => field.onChange(v)} value={field.value?.toString?.() ?? ''} disabled={f.disabled}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder={f.placeholder ?? 'Pilih...'} />
                    </SelectTrigger>
                    <SelectContent className="w-[var(--radix-select-trigger-width)]">
                        {(f.options ?? []).map((opt) => (
                            <SelectItem key={opt.value.toString()} value={opt.value.toString()}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            );
        case 'radio':
            return (
                <RadioGroup value={field.value?.toString?.() ?? ''} onValueChange={(v) => field.onChange(v)} className="flex flex-wrap gap-3">
                    {(f.options ?? []).map((opt) => (
                        <div key={opt.value.toString()} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.value.toString()} id={`${f.name}-${opt.value}`} />
                            <label
                                htmlFor={`${f.name}-${opt.value}`}
                                className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                {opt.label}
                            </label>
                        </div>
                    ))}
                </RadioGroup>
            );
        case 'checkbox':
            return (
                <div className="flex items-center space-x-2">
                    <Checkbox
                        id={f.name}
                        checked={!!field.value}
                        onCheckedChange={(v: boolean) => field.onChange(Boolean(v))}
                        disabled={f.disabled}
                    />
                    {f.hint ? (
                        <label htmlFor={f.name} className="text-sm text-muted-foreground">
                            {f.hint}
                        </label>
                    ) : null}
                </div>
            );
        case 'switch':
            return (
                <div className="flex items-center space-x-2">
                    <Switch checked={!!field.value} onCheckedChange={(v: boolean) => field.onChange(Boolean(v))} disabled={f.disabled} />
                    {f.hint ? <span className="text-sm text-muted-foreground">{f.hint}</span> : null}
                </div>
            );
        case 'slider':
            return (
                <div className="pt-5">
                    <Slider
                        value={[typeof field.value === 'number' ? field.value : (f.min ?? 0)]}
                        min={f.min ?? 0}
                        max={f.max ?? 100}
                        step={f.step ?? 1}
                        onValueChange={(v: number[]) => field.onChange(v?.[0])}
                    />
                    <div className="mt-2 text-xs text-muted-foreground">{field.value ?? f.min ?? 0}</div>
                </div>
            );
        case 'text':
        default:
            return <Input type="text" {...common} {...field} />;
    }
}
