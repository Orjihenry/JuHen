<?php

namespace App\Services;

use DateTimeImmutable;

/**
 * Server-side copy of src/estimatePricing.ts and src/cleaningRates.ts.
 * Admin emails use this quote. Never trust a total posted by the browser.
 */
final class QuoteEstimator
{
    private const ROOM_COUNT_MAX = 30;

    private const HOURLY_RATE = 40;

    private const ROUND_TO = 1;

    private const MINIMUM_CHARGE = 0;

    private const EVENING_FEE = 20;

    private const BIWEEKLY_DISCOUNT = 0.15;

    /** @var array<string, float> */
    private const CLEANING_TYPE_RATE = [
        'standard' => 0.0,
        'deep' => 0.35,
        'construction' => 0.7,
    ];

    /** @var array<string, int> */
    private const SERVICE_EXTRA = [
        'move' => 40,
        'office' => 20,
        'commercial' => 25,
        'airbnb' => 30,
    ];

    /** @var array<string, int> */
    private const PET_FEE = [
        'cats' => 15,
        'dogs' => 15,
        'multiple' => 25,
        'other' => 15,
    ];

    /** @var array<string, array{label: string, multiplier: ?float}> */
    private const CONDITIONS = [
        'light' => ['label' => 'Pretty tidy', 'multiplier' => 0.85],
        'average' => ['label' => 'About average', 'multiplier' => 1.0],
        'moderate' => ['label' => 'A bit messy', 'multiplier' => 1.2],
        'heavy' => ['label' => 'Quite dirty', 'multiplier' => 1.5],
        'extreme' => ['label' => 'Some shockin’ neglected, b’y', 'multiplier' => null],
    ];

    /** @var array<string, array{standard: int, deep: int, moveInOut: int}> */
    private const SPACE_MINUTES = [
        'bedroom' => ['standard' => 20, 'deep' => 40, 'moveInOut' => 40],
        'primaryBedroom' => ['standard' => 30, 'deep' => 50, 'moveInOut' => 50],
        'fullBathroom' => ['standard' => 40, 'deep' => 65, 'moveInOut' => 75],
        'halfBathroom' => ['standard' => 20, 'deep' => 35, 'moveInOut' => 40],
        'ensuiteBathroom' => ['standard' => 40, 'deep' => 65, 'moveInOut' => 75],
        'livingRoom' => ['standard' => 30, 'deep' => 50, 'moveInOut' => 45],
        'familyRoom' => ['standard' => 30, 'deep' => 50, 'moveInOut' => 45],
        'diningRoom' => ['standard' => 20, 'deep' => 35, 'moveInOut' => 35],
        'homeOffice' => ['standard' => 25, 'deep' => 45, 'moveInOut' => 40],
        'nursery' => ['standard' => 30, 'deep' => 50, 'moveInOut' => 45],
        'guestBedroom' => ['standard' => 20, 'deep' => 40, 'moveInOut' => 40],
        'kitchen' => ['standard' => 50, 'deep' => 100, 'moveInOut' => 120],
        'largeKitchen' => ['standard' => 70, 'deep' => 130, 'moveInOut' => 150],
        'kitchenette' => ['standard' => 25, 'deep' => 50, 'moveInOut' => 60],
        'pantry' => ['standard' => 15, 'deep' => 35, 'moveInOut' => 40],
        'laundryRoom' => ['standard' => 20, 'deep' => 35, 'moveInOut' => 40],
        'walkInCloset' => ['standard' => 15, 'deep' => 30, 'moveInOut' => 35],
        'regularCloset' => ['standard' => 10, 'deep' => 20, 'moveInOut' => 25],
        'storageRoom' => ['standard' => 20, 'deep' => 45, 'moveInOut' => 50],
        'mudroom' => ['standard' => 15, 'deep' => 30, 'moveInOut' => 35],
        'utilityRoom' => ['standard' => 15, 'deep' => 30, 'moveInOut' => 35],
        'recreationRoom' => ['standard' => 35, 'deep' => 65, 'moveInOut' => 60],
        'finishedBasement' => ['standard' => 45, 'deep' => 85, 'moveInOut' => 80],
        'basementBedroom' => ['standard' => 20, 'deep' => 40, 'moveInOut' => 40],
        'basementBathroom' => ['standard' => 40, 'deep' => 65, 'moveInOut' => 75],
        'homeGym' => ['standard' => 30, 'deep' => 55, 'moveInOut' => 50],
        'sunroom' => ['standard' => 25, 'deep' => 45, 'moveInOut' => 45],
        'enclosedPorch' => ['standard' => 20, 'deep' => 40, 'moveInOut' => 40],
        'entryway' => ['standard' => 15, 'deep' => 25, 'moveInOut' => 30],
        'hallway' => ['standard' => 15, 'deep' => 25, 'moveInOut' => 25],
        'staircase' => ['standard' => 15, 'deep' => 30, 'moveInOut' => 30],
        'attachedGarage' => ['standard' => 30, 'deep' => 60, 'moveInOut' => 70],
        'balconyPatio' => ['standard' => 25, 'deep' => 45, 'moveInOut' => 50],
    ];

    /** @var array<string, int> */
    private const TASK_MINUTES = [
        'insideOven' => 45,
        'insideRefrigerator' => 35,
        'insideMicrowave' => 15,
        'kitchenCabinetInteriors' => 60,
    ];

    /** @var array<string, string> */
    private const SERVICE_TITLES = [
        'residential' => 'Residential Cleaning',
        'move' => 'Move-in / move-out',
        'office' => 'Office Cleaning',
        'commercial' => 'Commercial Cleaning',
        'airbnb' => 'Airbnb turnover',
    ];

    /** @var array<string, string> */
    private const CLEANING_TYPE_LABELS = [
        'standard' => 'Standard cleaning',
        'deep' => 'Deep cleaning',
        'construction' => 'Post-construction',
        'biweekly' => 'Bi-weekly cleaning',
    ];

    /** @var array<string, string> */
    private const BEDROOM_LABELS = [
        '1' => '1 bedroom',
        '2' => '2 bedrooms',
        '3' => '3 bedrooms',
        '4' => '4+ bedrooms',
    ];

    /** @var array<string, string> */
    private const OFFICE_LABELS = [
        '1-2' => '1–2 rooms',
        '3-5' => '3–5 rooms',
        '6-10' => '6–10 rooms',
        '11+' => '11+ rooms',
    ];

    /** @var array<string, string> */
    private const BATHROOM_LABELS = [
        '1' => '1 bathroom',
        '1.5' => '1.5 bathrooms',
        '2' => '2 bathrooms',
        '2.5' => '2.5 bathrooms',
        '3' => '3 bathrooms',
        '3.5' => '3.5 bathrooms',
        '4' => '4+ bathrooms',
    ];

    /** @var array<string, string> */
    private const RESTROOM_LABELS = [
        '1' => '1 restroom',
        '2' => '2 restrooms',
        '3' => '3 restrooms',
        '4' => '4+ restrooms',
    ];

    /** @var array<string, string> */
    private const PET_LABELS = [
        'no' => 'No pets',
        'cats' => 'Cats',
        'dogs' => 'Dogs',
        'multiple' => 'Multiple pets',
        'other' => 'Other',
    ];

    /** @var array<string, string> */
    private const TIME_LABELS = [
        'morning' => 'Morning (9am–12pm)',
        'afternoon' => 'Afternoon (12pm–4pm)',
        'evening' => 'Evening (4pm–5pm)',
        'flexible' => 'Flexible',
    ];

    /** @var list<array{value: string, label: string, fee: int}> */
    private const SQUARE_FOOTAGE = [
        ['value' => '0-500', 'label' => '0–500 sq ft', 'fee' => 0],
        ['value' => '501-1000', 'label' => '501–1,000 sq ft', 'fee' => 0],
        ['value' => '1001-2000', 'label' => '1,001–2,000 sq ft', 'fee' => 0],
        ['value' => '2001-3000', 'label' => '2,001–3,000 sq ft', 'fee' => 45],
        ['value' => '3001-5000', 'label' => '3,001–5,000 sq ft', 'fee' => 95],
        ['value' => '5001-10000', 'label' => '5,001–10,000 sq ft', 'fee' => 175],
        ['value' => '10001+', 'label' => '10,001+ sq ft', 'fee' => 300],
    ];

    /** @var list<array{id: string, label: string, fee: int, spaceId?: string, taskId?: string, count?: int, group?: string}> */
    private const ADDONS = [
        ['id' => 'home-office', 'label' => 'Home office / study', 'fee' => 20, 'spaceId' => 'homeOffice'],
        ['id' => 'playroom', 'label' => 'Playroom / nursery', 'fee' => 30, 'spaceId' => 'nursery'],
        ['id' => 'rec-room', 'label' => 'Rec room', 'fee' => 30, 'spaceId' => 'recreationRoom'],
        ['id' => 'mudroom', 'label' => 'Mudroom', 'fee' => 20, 'spaceId' => 'mudroom'],
        ['id' => 'pantry', 'label' => 'Pantry', 'fee' => 30, 'spaceId' => 'pantry'],
        ['id' => 'gym', 'label' => 'Home gym', 'fee' => 15, 'spaceId' => 'homeGym'],
        ['id' => 'fridge', 'label' => 'Fridge', 'fee' => 35, 'taskId' => 'insideRefrigerator'],
        ['id' => 'oven', 'label' => 'Oven', 'fee' => 40, 'taskId' => 'insideOven'],
        ['id' => 'microwave', 'label' => 'Microwave', 'fee' => 15, 'taskId' => 'insideMicrowave'],
        ['id' => 'windows', 'label' => 'Interior windows', 'fee' => 45],
        ['id' => 'cabinets', 'label' => 'Cabinets', 'fee' => 50, 'taskId' => 'kitchenCabinetInteriors'],
        ['id' => 'laundry', 'label' => 'Laundry / bedding', 'fee' => 30],
        ['id' => 'detailing', 'label' => 'Detailing supplies', 'fee' => 25],
        ['id' => 'balcony', 'label' => 'Balcony / patio', 'fee' => 35, 'spaceId' => 'balconyPatio'],
        ['id' => 'dusting', 'label' => 'Post-reno dusting', 'fee' => 55],
        ['id' => 'green', 'label' => 'Green products', 'fee' => 15],
        ['id' => 'garage-single', 'label' => 'Single garage', 'fee' => 40, 'spaceId' => 'attachedGarage', 'count' => 1, 'group' => 'garage'],
        ['id' => 'garage-double', 'label' => 'Double garage', 'fee' => 65, 'spaceId' => 'attachedGarage', 'count' => 2, 'group' => 'garage'],
        ['id' => 'garage-triple', 'label' => 'Triple / large garage', 'fee' => 90, 'spaceId' => 'attachedGarage', 'count' => 3, 'group' => 'garage'],
    ];

    /**
     * @param  array<string, mixed>  $job
     * @return array{
     *     needsQuote: bool,
     *     lines: list<array{label: string, amount: int}>,
     *     total: int,
     *     estimatedTime: string,
     *     details: array<string, mixed>
     * }
     */
    public function quote(array $job): array
    {
        $job['addons'] = $this->normalizeAddons($job['addons'] ?? []);
        $priced = $this->price($job);

        return [
            'needsQuote' => $priced['needsQuote'],
            'lines' => $priced['lines'],
            'total' => $priced['total'],
            'estimatedTime' => $priced['durationLabel'],
            'details' => $this->details($job, $priced),
        ];
    }

    /**
     * @return list<string>
     */
    public static function addonIds(): array
    {
        return array_column(self::ADDONS, 'id');
    }

    /**
     * @param  array<string, mixed>  $job
     * @return array{needsQuote: bool, lines: list<array{label: string, amount: int}>, total: int, durationLabel: string}
     */
    private function price(array $job): array
    {
        $service = (string) ($job['service'] ?? '');

        if ($this->isWorkplace($service)) {
            return $this->emptyQuote($service !== '');
        }

        if (! in_array($service, ['residential', 'airbnb', 'move'], true)) {
            return $this->emptyQuote();
        }

        $condition = (string) ($job['propertyCondition'] ?? '');

        if ($condition === 'extreme') {
            return $this->emptyQuote(true);
        }

        if (! array_key_exists($condition, self::CONDITIONS)) {
            return $this->emptyQuote();
        }

        $multiplier = self::CONDITIONS[$condition]['multiplier'];

        if ($multiplier === null) {
            return $this->emptyQuote(true);
        }

        $rooms = $this->typicalHomeRooms(
            $this->parseRoomCount($job['bedrooms'] ?? 0),
            $this->parseBathroomCount($job['bathrooms'] ?? 0),
            (string) ($job['squareFootage'] ?? ''),
        );
        $standardMinutes = $this->packageMinutes($rooms, 'standard');

        if ($standardMinutes <= 0) {
            return $this->emptyQuote();
        }

        $labor = $this->laborFromStandardMinutes($standardMinutes * $multiplier);
        $lines = [
            ['label' => 'Cleaning visit', 'amount' => $labor],
        ];

        $cleaningType = (string) ($job['cleaningType'] ?? '');

        if (($rate = self::CLEANING_TYPE_RATE[$cleaningType] ?? 0) > 0) {
            $lines[] = [
                'label' => self::CLEANING_TYPE_LABELS[$cleaningType] ?? $cleaningType,
                'amount' => (int) round($labor * $rate),
            ];
        }

        if ($extra = self::SERVICE_EXTRA[$service] ?? 0) {
            $lines[] = [
                'label' => self::SERVICE_TITLES[$service],
                'amount' => $extra,
            ];
        }

        $size = $this->squareFootageOption((string) ($job['squareFootage'] ?? ''));

        if ($size && $size['fee'] > 0) {
            $lines[] = [
                'label' => 'Floor area ('.$size['label'].')',
                'amount' => $size['fee'],
            ];
        }

        $pets = (string) ($job['pets'] ?? '');

        if ($petFee = self::PET_FEE[$pets] ?? 0) {
            $lines[] = [
                'label' => 'Pet-friendly visit',
                'amount' => $petFee,
            ];
        }

        if (($job['timeWindow'] ?? '') === 'evening') {
            $lines[] = [
                'label' => 'Evening window',
                'amount' => self::EVENING_FEE,
            ];
        }

        $selectedAddons = array_values(array_filter(
            self::ADDONS,
            fn (array $addon): bool => in_array($addon['id'], $job['addons'], true),
        ));
        $addonTotal = array_sum(array_column($selectedAddons, 'fee'));

        if ($addonTotal > 0) {
            $lines[] = [
                'label' => count($selectedAddons) === 1
                    ? $selectedAddons[0]['label']
                    : 'Add-ons ('.count($selectedAddons).')',
                'amount' => $addonTotal,
            ];
        }

        $subtotal = array_sum(array_column($lines, 'amount'));

        if ($cleaningType === 'biweekly' && $subtotal > 0) {
            $lines[] = [
                'label' => 'Bi-weekly plan',
                'amount' => -(int) round($subtotal * self::BIWEEKLY_DISCOUNT),
            ];
        }

        $total = (int) array_sum(array_column($lines, 'amount'));

        return [
            'needsQuote' => false,
            'lines' => $lines,
            'total' => $total,
            'durationLabel' => $this->formatJobTime($this->estimateJobMinutes($job, $rooms, $multiplier)),
        ];
    }

    /**
     * @param  array<string, mixed>  $job
     * @param  array{needsQuote: bool, lines: list<array{label: string, amount: int}>, total: int, durationLabel: string}  $priced
     * @return array<string, mixed>
     */
    private function details(array $job, array $priced): array
    {
        $service = (string) ($job['service'] ?? '');
        $workplace = $this->isWorkplace($service);
        $rooms = $this->roomSummary($job, $workplace);

        return [
            'service' => self::SERVICE_TITLES[$service] ?? $service,
            'cleaningType' => self::CLEANING_TYPE_LABELS[(string) ($job['cleaningType'] ?? '')] ?? (string) ($job['cleaningType'] ?? ''),
            'space' => $workplace
                ? (self::OFFICE_LABELS[(string) ($job['officeSpace'] ?? '')] ?? '')
                : $rooms,
            'rooms' => $rooms,
            'bathrooms' => $workplace
                ? (self::RESTROOM_LABELS[(string) ($job['bathrooms'] ?? '')] ?? '')
                : (self::BATHROOM_LABELS[(string) ($job['bathrooms'] ?? '')] ?? ''),
            'propertyCondition' => $workplace
                ? ''
                : (self::CONDITIONS[(string) ($job['propertyCondition'] ?? '')]['label'] ?? ''),
            'squareFootage' => $this->squareFootageOption((string) ($job['squareFootage'] ?? ''))['label'] ?? '',
            'pets' => self::PET_LABELS[(string) ($job['pets'] ?? '')] ?? '',
            'addons' => implode(', ', array_map(
                fn (array $addon): string => $addon['label'],
                array_values(array_filter(
                    self::ADDONS,
                    fn (array $addon): bool => in_array($addon['id'], $job['addons'] ?? [], true),
                )),
            )),
            'additionalInfo' => (string) ($job['additionalInfo'] ?? ''),
            'preferredDate' => $this->formatVisitDate((string) ($job['preferredDate'] ?? '')),
            'timeWindow' => self::TIME_LABELS[(string) ($job['timeWindow'] ?? '')] ?? '',
            'needsQuote' => $priced['needsQuote'],
            'estimatedTime' => $priced['durationLabel'],
        ];
    }

    /**
     * @param  array<string, mixed>  $job
     */
    private function roomSummary(array $job, bool $workplace): string
    {
        if ($workplace) {
            return implode(', ', array_values(array_filter([
                self::OFFICE_LABELS[(string) ($job['officeSpace'] ?? '')] ?? '',
                self::RESTROOM_LABELS[(string) ($job['bathrooms'] ?? '')] ?? '',
            ])));
        }

        return implode(', ', array_values(array_filter([
            self::BEDROOM_LABELS[(string) ($job['bedrooms'] ?? '')] ?? '',
            self::BATHROOM_LABELS[(string) ($job['bathrooms'] ?? '')] ?? '',
        ])));
    }

    /**
     * @return array{needsQuote: bool, lines: list<array{label: string, amount: int}>, total: int, durationLabel: string}
     */
    private function emptyQuote(bool $needsQuote = false): array
    {
        return [
            'needsQuote' => $needsQuote,
            'lines' => $needsQuote ? [['label' => 'Custom quote needed', 'amount' => 0]] : [],
            'total' => 0,
            'durationLabel' => '',
        ];
    }

    private function isWorkplace(string $service): bool
    {
        return $service === 'office' || $service === 'commercial';
    }

    /**
     * @return list<string>
     */
    private function normalizeAddons(mixed $addons): array
    {
        if (! is_array($addons)) {
            return [];
        }

        $allowed = self::addonIds();
        $ids = [];

        foreach ($addons as $addon) {
            if (is_string($addon) && in_array($addon, $allowed, true) && ! in_array($addon, $ids, true)) {
                $ids[] = $addon;
            }
        }

        $garageIds = [];

        foreach (self::ADDONS as $addon) {
            if (($addon['group'] ?? null) === 'garage') {
                $garageIds[] = $addon['id'];
            }
        }

        $selectedGarages = array_values(array_intersect($garageIds, $ids));

        if (count($selectedGarages) > 1) {
            $keep = $selectedGarages[array_key_last($selectedGarages)];
            $ids = array_values(array_filter(
                $ids,
                fn (string $id): bool => ! in_array($id, $garageIds, true) || $id === $keep,
            ));
        }

        return $ids;
    }

    /**
     * @return array{value: string, label: string, fee: int}|null
     */
    private function squareFootageOption(string $value): ?array
    {
        foreach (self::SQUARE_FOOTAGE as $option) {
            if ($option['value'] === $value) {
                return $option;
            }
        }

        return null;
    }

    private function parseRoomCount(mixed $value): int
    {
        if (is_int($value) || is_float($value)) {
            $parsed = (int) $value;
        } else {
            $parsed = (int) filter_var(trim((string) $value), FILTER_VALIDATE_INT);
        }

        if ($parsed < 0) {
            return 0;
        }

        return min(self::ROOM_COUNT_MAX, $parsed);
    }

    /**
     * @return array{full: int, half: int}
     */
    private function parseBathroomCount(mixed $value): array
    {
        if (is_int($value) || is_float($value)) {
            $parsed = (float) $value;
        } else {
            $parsed = (float) filter_var(trim((string) $value), FILTER_VALIDATE_FLOAT);
        }

        if (! is_finite($parsed) || $parsed < 0) {
            return ['full' => 0, 'half' => 0];
        }

        $full = min(self::ROOM_COUNT_MAX, (int) floor($parsed));
        $fraction = $parsed - $full;

        return [
            'full' => $full,
            'half' => $fraction >= 0.5 ? 1 : 0,
        ];
    }

    /**
     * @param  array{full: int, half: int}  $bathrooms
     * @return array<string, int>
     */
    private function typicalHomeRooms(int $bedroomCount, array $bathrooms, string $squareFootage): array
    {
        $rooms = array_fill_keys(array_keys(self::SPACE_MINUTES), 0);
        $beds = $this->parseRoomCount($bedroomCount);
        $fullBaths = $this->parseRoomCount($bathrooms['full']);
        $halfBaths = $this->parseRoomCount($bathrooms['half']);
        $large = in_array($squareFootage, ['2001-3000', '3001-5000', '5001-10000', '10001+'], true);

        if ($beds >= 1) {
            $rooms['primaryBedroom'] = 1;
            $rooms['bedroom'] = max(0, $beds - 1);
            $rooms['livingRoom'] = 1;
            $rooms['entryway'] = 1;
        }

        $rooms['fullBathroom'] = $fullBaths;
        $rooms['halfBathroom'] = $halfBaths;
        $rooms[$large ? 'largeKitchen' : 'kitchen'] =
            $beds > 0 || $fullBaths > 0 || $halfBaths > 0 ? 1 : 0;

        if ($beds >= 2) {
            $rooms['diningRoom'] = 1;
            $rooms['hallway'] = 1;
        }

        if ($beds >= 3) {
            $rooms['laundryRoom'] = 1;
        }

        if ($beds >= 4 || in_array($squareFootage, ['3001-5000', '5001-10000', '10001+'], true)) {
            $rooms['familyRoom'] = 1;
        }

        return $rooms;
    }

    /**
     * @param  array<string, int>  $rooms
     */
    private function packageMinutes(array $rooms, string $column): int
    {
        $total = 0;

        foreach (self::SPACE_MINUTES as $id => $minutes) {
            $total += ($rooms[$id] ?? 0) * $minutes[$column];
        }

        return $total;
    }

    private function laborFromStandardMinutes(float $minutes): int
    {
        $hours = max(0, $minutes) / 60;
        $labor = (int) round($hours * self::HOURLY_RATE / self::ROUND_TO) * self::ROUND_TO;

        if (self::MINIMUM_CHARGE > 0) {
            return max(self::MINIMUM_CHARGE, $labor);
        }

        return $labor;
    }

    /**
     * @param  array<string, mixed>  $job
     * @param  array<string, int>  $baseRooms
     */
    private function estimateJobMinutes(array $job, array $baseRooms, float $multiplier): float
    {
        $rooms = $baseRooms;

        foreach (self::ADDONS as $addon) {
            if (! in_array($addon['id'], $job['addons'], true) || ! isset($addon['spaceId'])) {
                continue;
            }

            $rooms[$addon['spaceId']] += $addon['count'] ?? 1;
        }

        $column = 'standard';

        if (($job['service'] ?? '') === 'move') {
            $column = 'moveInOut';
        } elseif (in_array($job['cleaningType'] ?? '', ['deep', 'construction'], true)) {
            $column = 'deep';
        }

        $raw = $this->packageMinutes($rooms, $column);

        foreach (self::ADDONS as $addon) {
            if (! in_array($addon['id'], $job['addons'], true) || ! isset($addon['taskId'])) {
                continue;
            }

            $raw += self::TASK_MINUTES[$addon['taskId']] ?? 0;
        }

        if ($raw <= 0) {
            return 0;
        }

        return $raw * $multiplier;
    }

    private function formatJobTime(float $minutes): string
    {
        if ($minutes <= 0) {
            return '';
        }

        $hours = max(0.5, round($minutes / 30) / 2);

        if ($hours < 1) {
            return 'About 30 minutes';
        }

        if ($hours == 1) {
            return 'About 1 hour';
        }

        $label = fmod($hours, 1.0) === 0.0 ? (string) (int) $hours : number_format($hours, 1, '.', '');

        return 'About '.$label.' hours';
    }

    private function formatVisitDate(string $value): string
    {
        if ($value === '') {
            return '';
        }

        $date = DateTimeImmutable::createFromFormat('Y-m-d', $value);

        if (! $date instanceof DateTimeImmutable) {
            return $value;
        }

        return $date->format('D, M j');
    }
}
