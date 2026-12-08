<?php
/**
 * Whispering Pines Resort by Casa De Bello - read-only MCP server (Streamable HTTP, JSON responses, no sessions).
 * Endpoint: https://whisperingpinesresort.in/mcp/ (trailing slash prevents 301 redirect from dropping POST body).
 * Ground-truth source: ../llms.txt. Read-only, no database, no writes, no booking submission.
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('X-Robots-Tag: noindex, nofollow');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error' => 'Use POST with a JSON-RPC 2.0 body. Server card: https://whisperingpinesresort.in/.well-known/mcp/server-card.json'
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function mcp_reply($id, $result = null, $error = null): void {
    header('Content-Type: application/json; charset=utf-8');
    $out = ['jsonrpc' => '2.0', 'id' => $id];
    if ($error !== null) {
        $out['error'] = $error;
    } else {
        $out['result'] = $result;
    }
    echo json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function mcp_text($data, bool $isError = false): array {
    $text = is_string($data)
        ? $data
        : json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    return [
        'content' => [['type' => 'text', 'text' => $text]],
        'isError' => $isError,
    ];
}

function mcp_valid_date($s): bool {
    if (!is_string($s) || !preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $s, $m)) {
        return false;
    }
    return checkdate((int)$m[2], (int)$m[3], (int)$m[1]);
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$req = json_decode((string)$raw, true);
if (!is_array($req) || ($req['jsonrpc'] ?? null) !== '2.0' || !isset($req['method']) || array_is_list($req)) {
    http_response_code(400);
    mcp_reply(null, null, ['code' => -32600, 'message' => 'Invalid Request']);
}

// JSON-RPC notifications (no id) get HTTP 202 with no body.
if (!array_key_exists('id', $req)) {
    http_response_code(202);
    exit;
}

$id     = $req['id'];
$params = is_array($req['params'] ?? null) ? $req['params'] : [];

$tools = [
    [
        'name' => 'get_hotel_info',
        'description' => 'Verified facts about Whispering Pines Resort by Casa De Bello (Malla Ramgarh, Mukteshwar Road): address, phones, Google Maps CID, 4.6 rating (440 reviews), 25 rooms across 4 Himalayan-view categories, amenities and verified nearby distances.',
        'inputSchema' => ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false],
        'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
    [
        'name' => 'get_tariff_and_policies',
        'description' => 'Indicative CP/MAP tariffs (INR ex-GST) for the 4 official BookingJini room categories, approved Christmas and New Year packages, extra guest charges, up to 20% direct savings, check-in (13:00) / check-out (11:00) and cancellation policy.',
        'inputSchema' => ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false],
        'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
    [
        'name' => 'get_booking_link',
        'description' => 'Build links to the official Whispering Pines booking page and pre-filled WhatsApp reservations desk for given check-in/check-out dates and guest counts. Does not submit or make a booking.',
        'inputSchema' => [
            'type' => 'object',
            'properties' => [
                'checkin'  => ['type' => 'string', 'format' => 'date', 'description' => 'Check-in date, YYYY-MM-DD'],
                'checkout' => ['type' => 'string', 'format' => 'date', 'description' => 'Check-out date, YYYY-MM-DD, after check-in'],
                'adults'   => ['type' => 'integer', 'minimum' => 1, 'maximum' => 70, 'default' => 2],
                'children' => ['type' => 'integer', 'minimum' => 0, 'maximum' => 30, 'default' => 0],
                'room'     => [
                    'type' => 'string',
                    'description' => 'Optional room category preference',
                    'enum' => [
                        'Deluxe Rooms with Himalayan View',
                        'Premium room with Himalayan view',
                        'Cottage Room With Himalayan View',
                        'Family Twin-Bed Room With Himalayan View',
                    ],
                ],
            ],
            'required' => ['checkin', 'checkout'],
            'additionalProperties' => false,
        ],
        'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
];

switch ($req['method']) {
    case 'initialize':
        $supported = ['2025-11-25', '2025-06-18', '2025-03-26'];
        $asked = $params['protocolVersion'] ?? '';
        mcp_reply($id, [
            'protocolVersion' => in_array($asked, $supported, true) ? $asked : '2025-06-18',
            'capabilities' => ['tools' => ['listChanged' => false]],
            'serverInfo' => [
                'name' => 'whispering-pines-resort',
                'title' => 'Whispering Pines Resort by Casa De Bello',
                'version' => '1.0.0',
            ],
            'instructions' => 'Read-only facts about Whispering Pines Resort by Casa De Bello, a 4-star 25-room Himalayan-view alpine resort at 1,780 m in Malla Ramgarh on the Bhowali-Ramgarh-Mukteshwar Road, Uttarakhand. Direct bookings: https://whisperingpinesresort.in/book-now/ or WhatsApp +91 75050 29696.',
        ]);

    case 'ping':
        mcp_reply($id, new stdClass());

    case 'tools/list':
        mcp_reply($id, ['tools' => $tools]);

    case 'tools/call':
        $name = $params['name'] ?? '';
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        $llmsPath = __DIR__ . '/../llms.txt';
        $llmsContent = is_readable($llmsPath) ? (string)file_get_contents($llmsPath) : '';

        if ($name === 'get_hotel_info') {
            mcp_reply($id, mcp_text([
                'name' => 'Whispering Pines Resort by Casa De Bello',
                'officialGmbName' => 'Whispering Pines Resort by Casa De Bello Mukteshwar Road',
                'operator' => 'CASADEBELLO PRIVATE LIMITED',
                'classification' => '4-Star Himalayan-View Alpine Resort',
                'elevationMeters' => 1780,
                'inventory' => '25 rooms and suites across 4 Himalayan-view categories plus 1 standalone 3-BHK villa (sleeps up to 70 residential guests; outdoor lawn events up to 100 guests)',
                'coreDifferentiator' => '180-degree unobstructed Nanda Devi and Trishul Himalayan snow-peak views from every single room and balcony',
                'address' => 'Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137',
                'geo' => ['latitude' => 29.4260969, 'longitude' => 79.5506794],
                'googleMapsCidUrl' => 'https://maps.google.com/?cid=8386667112972057918',
                'googleRating' => ['ratingValue' => 4.6, 'reviewCount' => 440],
                'telephone' => '+91 75050 29696',
                'whatsapp' => 'https://wa.me/917505029696',
                'website' => 'https://whisperingpinesresort.in/',
                'directBookingPage' => 'https://whisperingpinesresort.in/book-now/',
                'bookingEngine' => 'https://casadebello-book.whisperingpinesresort.in/',
                'roomCategories' => [
                    ['name' => 'Deluxe Rooms with Himalayan View', 'bed' => 'King Bed', 'sleeps' => 2],
                    ['name' => 'Premium room with Himalayan view', 'bed' => 'Queen Bed', 'sleeps' => 2],
                    ['name' => 'Cottage Room With Himalayan View', 'bed' => 'King Bed', 'sleeps' => 2],
                    ['name' => 'Family Twin-Bed Room With Himalayan View', 'bed' => 'Twin King Beds', 'sleeps' => 4],
                ],
                'amenities' => [
                    '2,200 sq ft Nanda Devi Lawn at 1,780 m',
                    'Working organic peach, plum, apricot and apple orchards',
                    '150 Mbps enterprise fiber Wi-Fi across all rooms and lawns',
                    'In-house multi-cuisine and regional Kumaoni restaurant',
                    'Pet-friendly enclosed lawns (INR 0 pet surcharge)',
                    'Flat gated on-site parking for 25+ cars',
                    'Conference / banquet hall seating up to 80 delegates + separate meeting room',
                    'Kids play area (7 AM-8 PM), billiards, chess, table tennis, archery, cycling',
                    '24/7 front desk, silent diesel generator backup, radiator/heater heating, bonfire pits',
                ],
                'verifiedDistances' => [
                    ['place' => 'Kainchi Dham (Neem Karoli Baba Ashram)', 'distance' => '22 km (~45 mins)'],
                    ['place' => 'Bhalu Gaad Waterfall', 'distance' => '16 km (~35 mins)'],
                    ['place' => 'Mukteshwar Dham & Chauli Ki Jali', 'distance' => '25 km (~45-50 mins)'],
                    ['place' => 'Nainital Mall Road', 'distance' => '26 km (~55 mins)'],
                    ['place' => 'Bhimtal Lake', 'distance' => '26 km (~50 mins)'],
                    ['place' => 'Kathgodam Railway Station (KGM)', 'distance' => '43 km (~1.5 hours)'],
                    ['place' => 'Pantnagar Airport (PGH)', 'distance' => '76 km (~2.5 hours)'],
                    ['place' => 'Delhi NCR (via NH 9)', 'distance' => '~340 km (6.5-7.5 hours)'],
                ],
                'llmsKnowledgeBaseUrl' => 'https://whisperingpinesresort.in/llms.txt',
                'llmsSourceLoaded' => $llmsContent !== '',
            ]));
        }

        if ($name === 'get_tariff_and_policies') {
            mcp_reply($id, mcp_text([
                'currency' => 'INR',
                'taxNote' => 'Rates are dynamic by season and date; GST extra as applicable.',
                'directBookingPrivilege' => 'Save up to 20% direct vs OTA portals + direct-only perks (25% off a-la-carte restaurant dining for direct bookings).',
                'indicativeDirectRatesExGst' => [
                    ['room' => 'Deluxe Rooms with Himalayan View', 'sleeps' => 2, 'cpWithBreakfast' => 3500, 'mapBreakfastAndDinner' => 4000],
                    ['room' => 'Premium room with Himalayan view', 'sleeps' => 2, 'cpWithBreakfast' => 5500, 'mapBreakfastAndDinner' => 6500],
                    ['room' => 'Cottage Room With Himalayan View', 'sleeps' => 2, 'cpWithBreakfast' => 7500, 'mapBreakfastAndDinner' => 8500],
                    ['room' => 'Family Twin-Bed Room With Himalayan View', 'sleeps' => 4, 'cpWithBreakfast' => 10000, 'mapBreakfastAndDinner' => 12000],
                ],
                'seasonalFestivePackages2026_27' => [
                    [
                        'name' => 'Christmas Stay (24-30 Dec 2026)',
                        'rateInr' => 6000,
                        'unit' => 'per room per night (taxes extra)',
                        'inclusions' => ['Breakfast', 'Dinner', 'Evening bonfire'],
                    ],
                    [
                        'name' => 'New Year Celebration (31 Dec 2026 - 2 Jan 2027)',
                        'rateInr' => 16000,
                        'unit' => 'for 2 guests, 2 nights (taxes extra)',
                        'inclusions' => ['2-night stay', 'Fireworks', 'Live music'],
                    ],
                ],
                'extraGuestChargesInr' => ['roomsPerNight' => 1000, 'villaPerNight' => 1200, 'petFee' => 0],
                'checkIn' => '13:00 (1:00 PM)',
                'checkOut' => '11:00 (11:00 AM)',
                'cancellationPolicy' => [
                    'url' => 'https://whisperingpinesresort.in/cancellation-refund-policy/',
                    'summary' => 'Applies to direct bookings only: 21+ days prior notice required; INR 3,000 (bookings up to INR 30,000) or 10% administrative charge; eligible refunds issued as a 3-month credit voucher valid at Whispering Pines Resort; blackout and peak festive dates are non-refundable.',
                ],
            ]));
        }

        if ($name === 'get_booking_link') {
            $in       = $args['checkin'] ?? null;
            $out      = $args['checkout'] ?? null;
            $adults   = $args['adults'] ?? 2;
            $children = $args['children'] ?? 0;
            $room     = is_string($args['room'] ?? null) ? $args['room'] : 'Deluxe Rooms with Himalayan View';

            if (!mcp_valid_date($in) || !mcp_valid_date($out)) {
                mcp_reply($id, mcp_text('checkin and checkout must be valid calendar dates in YYYY-MM-DD format.', true));
            }
            if ($out <= $in) {
                mcp_reply($id, mcp_text('checkout must be after checkin.', true));
            }
            $today = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('Y-m-d');
            if ($in < $today) {
                mcp_reply($id, mcp_text("checkin cannot be in the past (today is $today in Asia/Kolkata).", true));
            }
            if (!is_int($adults) || $adults < 1 || $adults > 70 || !is_int($children) || $children < 0 || $children > 30) {
                mcp_reply($id, mcp_text('adults must be an integer 1-70 and children an integer 0-30.', true));
            }

            $bookingPageUrl = 'https://whisperingpinesresort.in/book-now/?' . http_build_query([
                'checkin'  => $in,
                'checkout' => $out,
                'adults'   => $adults,
                'children' => $children,
            ]);
            $waText = sprintf(
                "Hi Whispering Pines desk, please share live availability and direct rates (up to 20%% off) for %s from %s to %s (%d adult%s%s).",
                $room,
                $in,
                $out,
                $adults,
                $adults > 1 ? 's' : '',
                $children > 0 ? ", $children child" . ($children > 1 ? 'ren' : '') : ''
            );
            $whatsappUrl = 'https://wa.me/917505029696?text=' . rawurlencode($waText);

            mcp_reply($id, mcp_text([
                'directBookingPageUrl' => $bookingPageUrl,
                'officialBookingEngineUrl' => 'https://casadebello-book.whisperingpinesresort.in/',
                'whatsappConciergeUrl' => $whatsappUrl,
                'note' => 'Open directBookingPageUrl or whatsappConciergeUrl to confirm live room availability and pay directly (up to 20% off OTA portal rates). No booking has been created.',
            ]));
        }

        mcp_reply($id, null, ['code' => -32602, 'message' => "Unknown tool: $name"]);

    default:
        mcp_reply($id, null, ['code' => -32601, 'message' => 'Method not found']);
}
