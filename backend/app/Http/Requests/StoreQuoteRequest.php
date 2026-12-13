<?php

namespace App\Http\Requests;

use App\Services\QuoteEstimator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;

class StoreQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $contact = $this->input('contact');

        if (! is_array($contact)) {
            return;
        }

        foreach ($contact as $key => $value) {
            if (is_string($value)) {
                $contact[$key] = str_replace(["\r", "\n", "\0"], '', $value);
            }
        }

        $this->merge(['contact' => $contact]);

        $job = $this->input('job');

        if (! is_array($job)) {
            return;
        }

        foreach (['bedrooms', 'officeSpace', 'bathrooms', 'propertyCondition', 'pets', 'timeWindow', 'preferredDate', 'additionalInfo'] as $key) {
            if (($job[$key] ?? null) === '') {
                $job[$key] = null;
            }
        }

        $this->merge(['job' => $job]);
    }

    public function rules(): array
    {
        if (filled($this->input('website'))) {
            return [
                'website' => ['string', 'max:200'],
            ];
        }

        return [
            'website' => ['nullable', 'string', 'max:200'],
            'privacyConsent' => ['accepted'],
            'contact.firstName' => ['required', 'string', 'max:80'],
            'contact.lastName' => ['required', 'string', 'max:80'],
            'contact.email' => ['required', 'email', 'max:200'],
            'contact.phone' => ['required', 'string', 'max:40', 'regex:/^(?:\+?1[\s.\-]*)?(?:\(\d{3}\)|\d{3})[\s.\-]*\d{3}[\s.\-]*\d{4}$/'],
            'contact.address' => ['required', 'string', 'max:200'],
            'contact.city' => ['required', 'string', 'max:200'],
            'contact.postalCode' => ['required', 'string', 'max:20', 'regex:/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/'],
            'job.service' => ['required', 'string', Rule::in(['residential', 'airbnb', 'move', 'office', 'commercial'])],
            'job.cleaningType' => ['required', 'string', Rule::in(['standard', 'deep', 'construction', 'biweekly'])],
            'job.bedrooms' => ['nullable', 'string', Rule::in(['1', '2', '3', '4'])],
            'job.officeSpace' => ['nullable', 'string', Rule::in(['1-2', '3-5', '6-10', '11+'])],
            'job.bathrooms' => ['nullable', 'string', Rule::in(['1', '1.5', '2', '2.5', '3', '3.5', '4'])],
            'job.propertyCondition' => ['nullable', 'string', Rule::in(['light', 'average', 'moderate', 'heavy', 'extreme'])],
            'job.squareFootage' => ['required', 'string', Rule::in([
                '0-500',
                '501-1000',
                '1001-2000',
                '2001-3000',
                '3001-5000',
                '5001-10000',
                '10001+',
            ])],
            'job.pets' => ['nullable', 'string', Rule::in(['no', 'cats', 'dogs', 'multiple', 'other'])],
            'job.addons' => ['nullable', 'array', 'max:20'],
            'job.addons.*' => ['string', Rule::in(QuoteEstimator::addonIds())],
            'job.additionalInfo' => ['nullable', 'string', 'max:2000'],
            'job.preferredDate' => [
                'required',
                'date_format:Y-m-d',
                'after:'.Carbon::now('America/St_Johns')->toDateString(),
            ],
            'job.timeWindow' => ['nullable', 'string', Rule::in(['morning', 'afternoon', 'evening', 'flexible'])],
        ];
    }

    public function messages(): array
    {
        return [
            'contact.phone.regex' => 'Enter a 10-digit phone number, like 709-555-1234.',
            'contact.postalCode.regex' => 'Enter a Canadian postal code, like A1A 1A1.',
            'privacyConsent.accepted' => 'Please agree so we can use your details to reply.',
            'job.preferredDate.date_format' => 'Choose a preferred date from the calendar.',
            'job.preferredDate.after' => 'Same-day visits aren’t available. Pick a later date.',
        ];
    }
}
