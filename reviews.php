<?php
declare(strict_types=1);

// Live Google reviews for the Reviews section.
// Asks Google (Places API) for the business's reviews at most once a day, keeps a copy
// in private/reviews-cache.json, and returns the newest 3 as JSON for assets/script.js.
//
// Needs a settings file on the server only (never in this repository):
//   private/google-places.php
//   <?php return ['api_key' => '...', 'place_id' => 'ChIJ...'];
// place_id is required (the Surffaces listing's Google Place ID). Until it is set,
// the section shows the "Review us on Google" note and nothing from Google.

const CACHE_FILE  = __DIR__ . '/private/reviews-cache.json';
const CONFIG_FILE = __DIR__ . '/private/google-places.php';
const MANUAL_FILE = __DIR__ . '/reviews-manual.json';   // real reviews added by hand until Google lists the business
const CACHE_HOURS = 24;
const SHOW        = 3;

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: public, max-age=3600');
header('X-Content-Type-Options: nosniff');

function manual(): array {
    $m = is_file(MANUAL_FILE) ? json_decode((string)file_get_contents(MANUAL_FILE), true) : null;
    if (!is_array($m)) return ['reviews' => []];
    return ['rating' => $m['rating'] ?? null, 'count' => (int)($m['count'] ?? 0), 'url' => '',
            'reviews' => array_slice(array_map(fn($r) => $r + ['author_url' => '', 'time' => ''], (array)($m['reviews'] ?? [])), 0, SHOW)];
}

function out(array $data): never { echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

$cache = is_file(CACHE_FILE) ? json_decode((string)file_get_contents(CACHE_FILE), true) : null;
$fresh = is_array($cache) && isset($cache['fetched_at']) && (time() - (int)$cache['fetched_at']) < CACHE_HOURS * 3600;
$cfgPeek = is_file(CONFIG_FILE) ? (require CONFIG_FILE) : [];
// Reuse the saved copy only if it belongs to the listing currently configured.
if ($fresh && ($cache['place_id'] ?? '') === trim((string)($cfgPeek['place_id'] ?? ''))) out($cache['public']);

$cfg = is_file(CONFIG_FILE) ? (require CONFIG_FILE) : null;
if (!is_array($cfg) || empty($cfg['api_key']) || !function_exists('curl_init')) {
    out(manual());   // not connected to Google yet
}

function google(string $method, string $url, string $key, string $fields, ?array $body = null): ?array {
    $ch = curl_init($url);
    $headers = ['X-Goog-Api-Key: ' . $key, 'X-Goog-FieldMask: ' . $fields, 'Content-Type: application/json'];
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 15,
    ]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    $resp = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($code !== 200) { error_log("Surffaces reviews: Google $code " . substr((string)$resp, 0, 300)); return null; }
    return json_decode((string)$resp, true);
}

$key = (string)$cfg['api_key'];
// Only ever show the listing named in the settings file. Looking the business up by
// name can match a different company, so there is no name search.
$placeId = trim((string)($cfg['place_id'] ?? ''));
if ($placeId === '') out(manual());

$place = $placeId !== ''
    ? google('GET', 'https://places.googleapis.com/v1/places/' . rawurlencode($placeId), $key, 'rating,userRatingCount,reviews,googleMapsUri')
    : null;

if ($place === null) {
    // Google unreachable or misconfigured: keep showing the last good copy, and retry in an hour.
    $public = is_array($cache) ? $cache['public'] : ['reviews' => []];
    @file_put_contents(CACHE_FILE, json_encode(['fetched_at' => time() - (CACHE_HOURS - 1) * 3600, 'place_id' => $placeId, 'public' => $public]), LOCK_EX);
    out($public);
}

$reviews = [];
foreach ((array)($place['reviews'] ?? []) as $r) {
    $text = trim((string)($r['originalText']['text'] ?? $r['text']['text'] ?? ''));
    if ($text === '') continue;                        // star-only ratings have nothing to show
    $reviews[] = [
        'author'  => (string)($r['authorAttribution']['displayName'] ?? 'Google user'),
        'author_url' => (string)($r['authorAttribution']['uri'] ?? ''),
        'rating'  => (int)($r['rating'] ?? 0),
        'text'    => mb_substr($text, 0, 600),
        'when'    => (string)($r['relativePublishTimeDescription'] ?? ''),
        'time'    => (string)($r['publishTime'] ?? ''),
    ];
}
usort($reviews, fn($a, $b) => strcmp($b['time'], $a['time']));   // newest first

if (!$reviews) { $public = manual(); @file_put_contents(CACHE_FILE, json_encode(['fetched_at' => time(), 'place_id' => $placeId, 'public' => $public], JSON_UNESCAPED_UNICODE), LOCK_EX); out($public); }

$public = [
    'rating'  => isset($place['rating']) ? round((float)$place['rating'], 1) : null,
    'count'   => (int)($place['userRatingCount'] ?? 0),
    'url'     => (string)($place['googleMapsUri'] ?? ''),
    'reviews' => array_slice($reviews, 0, SHOW),
];
@file_put_contents(CACHE_FILE, json_encode(['fetched_at' => time(), 'place_id' => $placeId, 'public' => $public], JSON_UNESCAPED_UNICODE), LOCK_EX);
out($public);
