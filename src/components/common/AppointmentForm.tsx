import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckCircle2 } from 'lucide-react'
import { treatments } from '../../data/treatments'
import Button from './Button'

type FormValues = {
  fullName: string
  phone: string
  email: string
  treatment: string
  date: string
  message?: string
  consent: boolean
}

type Props = { defaultTreatment?: string; dark?: boolean; compact?: boolean; onDone?: () => void }

const today = () => new Date().toISOString().split('T')[0]

/**
 * PREVIEW FORM: nothing is transmitted or stored.
 * Submitting only validates locally and shows a clearly labelled demo state.
 * Connect to a secure, compliant endpoint before launch.
 */
export default function AppointmentForm({ defaultTreatment = '', dark, compact, onDone }: Props) {
  const uid = useId()
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { treatment: defaultTreatment }, mode: 'onTouched' })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500))
    reset({ treatment: defaultTreatment })
    setSubmitted(true)
  }

  const labelCls = `label ${dark ? '!text-gold-light' : ''} ${compact ? '!mb-1.5 !text-[0.72rem]' : ''}`
  const fieldCls = `field ${compact ? '!py-2.5 !text-[0.9rem]' : ''}`
  const errCls = `mt-2 text-[0.82rem] ${dark ? 'text-[#F3C7B8]' : 'text-red-800'}`
  const id = (n: string) => `${uid}-${n}`

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className={`rounded-sm border p-8 md:p-10 ${dark ? 'border-ivory/20 bg-white/5 text-ivory' : 'border-line bg-white'}`}>
        <CheckCircle2 aria-hidden className={`h-8 w-8 ${dark ? 'text-gold-light' : 'text-forest'}`} strokeWidth={1.2} />
        <p className={`mt-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] ${dark ? 'text-gold-light' : 'text-gold-deep'}`}>Demonstration only</p>
        <h3 className={`mt-3 font-serif text-3xl ${dark ? 'text-ivory' : 'text-forest'}`}>Thank you. This is a preview confirmation.</h3>
        <p className={`mt-4 max-w-md ${dark ? 'text-ivory/80' : 'text-muted'}`}>
          In this client preview no details have been sent or stored, and <strong className="font-medium">no appointment has been booked</strong>. Once live, the clinic team will contact you to arrange a convenient time.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant={dark ? 'outlineLight' : 'outline'} onClick={() => setSubmitted(false)}>Start a new request</Button>
          {onDone && <Button variant={dark ? 'textLight' : 'text'} onClick={onDone}>Close</Button>}
        </div>
      </div>
    )
  }

  const err = (k: keyof FormValues) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': id(`${k}-err`) } : {})

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className={`grid md:grid-cols-2 ${compact ? 'gap-4' : 'gap-6'}`} aria-describedby={id('note')}>
      <div className="md:col-span-2">
        <label htmlFor={id('fullName')} className={labelCls}>Full name</label>
        <input id={id('fullName')} className={fieldCls} autoComplete="name" {...err('fullName')} {...register('fullName', { required: 'Please enter your full name.', minLength: { value: 2, message: 'Please enter your full name.' } })} />
        {errors.fullName && <p id={id('fullName-err')} className={errCls}>{errors.fullName.message}</p>}
      </div>
      <div>
        <label htmlFor={id('phone')} className={labelCls}>Phone number</label>
        <input id={id('phone')} type="tel" inputMode="tel" className={fieldCls} autoComplete="tel" {...err('phone')} {...register('phone', { required: 'Please enter a phone number.', pattern: { value: /^\+?[0-9 ()-]{7,18}$/, message: 'Please enter a valid phone number.' } })} />
        {errors.phone && <p id={id('phone-err')} className={errCls}>{errors.phone.message}</p>}
      </div>
      <div>
        <label htmlFor={id('email')} className={labelCls}>Email address</label>
        <input id={id('email')} type="email" className={fieldCls} autoComplete="email" {...err('email')} {...register('email', { required: 'Please enter your email address.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Please enter a valid email address.' } })} />
        {errors.email && <p id={id('email-err')} className={errCls}>{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor={id('treatment')} className={labelCls}>Preferred treatment</label>
        <select id={id('treatment')} className={`${fieldCls} appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22 stroke=%22%23123D34%22 stroke-width=%221.3%22%3E%3Cpath d=%22M1 1l5 5 5-5%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`} {...err('treatment')} {...register('treatment', { required: 'Please choose an option.' })}>
          <option value="">Select an option</option>
          <option value="consultation">General consultation · not sure yet</option>
          {treatments.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
        </select>
        {errors.treatment && <p id={id('treatment-err')} className={errCls}>{errors.treatment.message}</p>}
      </div>
      <div>
        <label htmlFor={id('date')} className={labelCls}>Preferred date</label>
        <input id={id('date')} type="date" min={today()} className={fieldCls} {...err('date')} {...register('date', { required: 'Please choose a preferred date.', validate: (v) => v >= today() || 'Please choose a date from today onwards.' })} />
        {errors.date && <p id={id('date-err')} className={errCls}>{errors.date.message}</p>}
      </div>
      <div className="md:col-span-2">
        <label htmlFor={id('message')} className={labelCls}>Message <span className="normal-case tracking-normal opacity-70">(optional)</span></label>
        <textarea id={id('message')} rows={compact ? 2 : 3} className={`${fieldCls} resize-y`} placeholder="Anything you would like us to know. Please avoid sharing detailed medical information here." {...register('message', { maxLength: { value: 600, message: 'Please keep your message under 600 characters.' } })} {...err('message')} />
        {errors.message && <p id={id('message-err')} className={errCls}>{errors.message.message}</p>}
      </div>
      <div className="md:col-span-2">
        <label className={`flex cursor-pointer items-start gap-3 ${compact ? 'text-[0.82rem]' : 'text-[0.9rem]'} leading-relaxed ${dark ? 'text-ivory/85' : 'text-muted'}`}>
          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-forest" {...err('consent')} {...register('consent', { required: 'Please confirm you agree to be contacted.' })} />
          <span>I agree to be contacted by Weltstern Dental about my enquiry and have read the <a href="#/privacy" className="underline decoration-gold underline-offset-4">Privacy Policy</a>.</span>
        </label>
        {errors.consent && <p id={id('consent-err')} className={errCls}>{errors.consent.message}</p>}
      </div>
      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <Button type="submit" variant={dark ? 'light' : 'primary'} arrow disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Request a Consultation'}
        </Button>
        <p id={id('note')} className={`text-[0.8rem] ${dark ? 'text-ivory/60' : 'text-muted'}`}>Preview form · no data is sent or stored.</p>
      </div>
    </form>
  )
}
