<?php

namespace Tests\Feature;

use App\Mail\QuoteRequestMail;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class QuoteRequestTest extends TestCase
{
    private function newfoundlandNow(): Carbon
    {
        return Carbon::now('America/St_Johns');
    }

    private function futureVisitDate(): string
    {
        return $this->newfoundlandNow()->addDays(2)->toDateString();
    }

    private function nextWeekdayAfterToday(int $dayOfWeek): string
    {
        $date = $this->newfoundlandNow()->startOfDay()->addDay();

        while ($date->dayOfWeek !== $dayOfWeek) {
            $date->addDay();
        }

        return $date->toDateString();
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(array $overrides = []): array
    {
        return array_replace_recursive([
            'website' => '',
            'privacyConsent' => true,
            'contact' => [
                'firstName' => 'Ada',
                'lastName' => 'Bartlett',
                'email' => 'ada@example.com',
                'phone' => '555-120-3480',
                'address' => '12 Water St',
                'city' => "St. John's",
                'postalCode' => 'A1A 1A1',
            ],
            'job' => [
                'service' => 'residential',
                'cleaningType' => 'standard',
                'bedrooms' => '3',
                'officeSpace' => '',
                'bathrooms' => '2',
                'propertyCondition' => 'average',
                'squareFootage' => '2001-3000',
                'pets' => 'no',
                'addons' => [],
                'additionalInfo' => '',
                'preferredDate' => $this->futureVisitDate(),
                'timeWindow' => 'morning',
            ],
        ], $overrides);
    }

    public function test_it_sends_a_quote_request_email(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload())
            ->assertOk()
            ->assertJson(['ok' => true]);

        Mail::assertSent(QuoteRequestMail::class, function (QuoteRequestMail $mail) {
            return $mail->hasTo(config('mail.quote.to'))
                && $mail->hasFrom(config('mail.from.address'), 'Ada Bartlett')
                && $mail->hasReplyTo('ada@example.com', 'Ada Bartlett')
                && $mail->payload['quote']['total'] === 258
                && $mail->payload['details']['needsQuote'] === false;
        });
    }

    public function test_it_ignores_a_browser_posted_total(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'quote' => [
                'lines' => [
                    ['label' => 'Discounted visit', 'amount' => 1],
                ],
                'total' => 1,
            ],
            'details' => [
                'needsQuote' => true,
                'estimatedTime' => 'About 10 hours',
            ],
        ]))
            ->assertOk();

        Mail::assertSent(QuoteRequestMail::class, function (QuoteRequestMail $mail) {
            return $mail->payload['quote']['total'] === 258
                && $mail->payload['details']['needsQuote'] === false
                && collect($mail->payload['quote']['lines'])->contains(
                    fn (array $line): bool => $line['label'] === 'Cleaning visit' && $line['amount'] === 213,
                );
        });
    }

    public function test_it_does_not_email_a_total_for_office_jobs(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'job' => [
                'service' => 'office',
                'officeSpace' => '3-5',
                'bathrooms' => '2',
            ],
            'quote' => [
                'total' => 50,
                'lines' => [['label' => 'Office visit', 'amount' => 50]],
            ],
        ]))
            ->assertOk();

        Mail::assertSent(QuoteRequestMail::class, function (QuoteRequestMail $mail) {
            return $mail->payload['details']['needsQuote'] === true
                && $mail->payload['quote']['total'] === 0;
        });
    }

    public function test_it_ignores_honeypot_submissions(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'website' => 'https://spam.example',
        ]))
            ->assertOk()
            ->assertJson(['ok' => true]);

        Mail::assertNothingSent();
    }

    public function test_it_rejects_invalid_contact_details(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'contact' => [
                'email' => 'not-an-email',
                'phone' => 'abc',
                'postalCode' => '123',
            ],
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'contact.email',
                'contact.phone',
                'contact.postalCode',
            ]);

        Mail::assertNothingSent();
    }

    public function test_it_rejects_phones_that_are_not_a_complete_number(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'contact' => [
                'phone' => 'abc12345678901234567890',
            ],
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['contact.phone']);

        Mail::assertNothingSent();
    }

    public function test_it_rejects_missing_privacy_consent(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'privacyConsent' => false,
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['privacyConsent']);

        $this->postJson('/api/estimates', $this->payload([
            'privacyConsent' => null,
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['privacyConsent']);

        Mail::assertNothingSent();
    }

    public function test_it_rejects_same_day_and_invalid_preferred_dates(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'job' => [
                'preferredDate' => $this->newfoundlandNow()->toDateString(),
            ],
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['job.preferredDate']);

        $this->postJson('/api/estimates', $this->payload([
            'job' => [
                'preferredDate' => 'next Saturday',
            ],
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['job.preferredDate']);

        Mail::assertNothingSent();
    }

    public function test_it_accepts_saturday_and_sunday_preferred_dates(): void
    {
        Mail::fake();

        $this->postJson('/api/estimates', $this->payload([
            'job' => [
                'preferredDate' => $this->nextWeekdayAfterToday(Carbon::SATURDAY),
            ],
        ]))->assertOk();

        $this->postJson('/api/estimates', $this->payload([
            'job' => [
                'preferredDate' => $this->nextWeekdayAfterToday(Carbon::SUNDAY),
            ],
        ]))->assertOk();

        Mail::assertSent(QuoteRequestMail::class, 2);
    }
}
