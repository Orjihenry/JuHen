<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreQuoteRequest;
use App\Mail\QuoteRequestMail;
use App\Services\QuoteEstimator;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

class QuoteRequestController extends Controller
{
    public function store(StoreQuoteRequest $request, QuoteEstimator $estimator): JsonResponse
    {
        if (filled($request->input('website'))) {
            return response()->json(['ok' => true]);
        }

        $to = config('mail.quote.to');

        if (! is_string($to) || $to === '' || filter_var($to, FILTER_VALIDATE_EMAIL) === false) {
            throw new ServiceUnavailableHttpException;
        }

        $validated = $request->validated();
        $priced = $estimator->quote($validated['job']);

        $payload = [
            'contact' => $validated['contact'],
            'details' => $priced['details'],
            'quote' => [
                'lines' => $priced['needsQuote']
                    ? [['label' => 'Custom quote needed', 'amount' => 0]]
                    : $priced['lines'],
                'total' => $priced['needsQuote'] ? 0 : $priced['total'],
            ],
        ];

        try {
            Mail::to($to)->sendNow(new QuoteRequestMail($payload));
        } catch (\Throwable $exception) {
            report($exception);
            abort(500);
        }

        return response()->json(['ok' => true]);
    }
}
