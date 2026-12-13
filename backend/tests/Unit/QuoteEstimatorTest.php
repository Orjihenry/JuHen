<?php

namespace Tests\Unit;

use App\Services\QuoteEstimator;
use Tests\TestCase;

class QuoteEstimatorTest extends TestCase
{
    public function test_three_bed_standard_large_home_matches_live_total(): void
    {
        $quote = (new QuoteEstimator)->quote([
            'service' => 'residential',
            'cleaningType' => 'standard',
            'bedrooms' => '3',
            'bathrooms' => '2',
            'propertyCondition' => 'average',
            'squareFootage' => '2001-3000',
            'pets' => 'no',
            'addons' => [],
            'timeWindow' => 'morning',
        ]);

        $this->assertFalse($quote['needsQuote']);
        $this->assertSame(258, $quote['total']);
        $this->assertSame(213, $quote['lines'][0]['amount']);
        $this->assertSame(45, $quote['lines'][1]['amount']);
    }

    public function test_office_jobs_are_custom_quotes(): void
    {
        $quote = (new QuoteEstimator)->quote([
            'service' => 'office',
            'cleaningType' => 'standard',
            'officeSpace' => '3-5',
            'bathrooms' => '2',
            'squareFootage' => '2001-3000',
            'addons' => [],
        ]);

        $this->assertTrue($quote['needsQuote']);
        $this->assertSame(0, $quote['total']);
    }

    public function test_extreme_condition_is_a_custom_quote(): void
    {
        $quote = (new QuoteEstimator)->quote([
            'service' => 'residential',
            'cleaningType' => 'standard',
            'bedrooms' => '3',
            'bathrooms' => '2',
            'propertyCondition' => 'extreme',
            'squareFootage' => '1001-2000',
            'addons' => [],
        ]);

        $this->assertTrue($quote['needsQuote']);
        $this->assertSame(0, $quote['total']);
    }
}
