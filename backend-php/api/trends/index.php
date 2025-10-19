<?php
require_once __DIR__ . '/../_auth.php';
require_once __DIR__ . '/../config.php';

// Get betting trends for a match
function get_match_betting_trends($match_id) {
    global $conn;
    
    // Calculate betting distribution
    $sql = "SELECT 
            COUNT(CASE WHEN bs.selection = '1' THEN 1 END) as home_bets,
            COUNT(CASE WHEN bs.selection = 'X' THEN 1 END) as draw_bets,
            COUNT(CASE WHEN bs.selection = '2' THEN 1 END) as away_bets,
            SUM(CASE WHEN bs.selection = '1' THEN b.stake END) as home_stake,
            SUM(CASE WHEN bs.selection = 'X' THEN b.stake END) as draw_stake,
            SUM(CASE WHEN bs.selection = '2' THEN b.stake END) as away_stake
            FROM bet_selections bs
            JOIN bets b ON bs.bet_id = b.id
            WHERE bs.match_id = ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $match_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $trends = $result->fetch_assoc();
    
    // Calculate total bets and stakes
    $total_bets = $trends['home_bets'] + $trends['draw_bets'] + $trends['away_bets'];
    $total_stake = $trends['home_stake'] + $trends['draw_stake'] + $trends['away_stake'];
    
    // Calculate percentages
    return [
        'distribution' => [
            'home' => [
                'bets' => intval($trends['home_bets']),
                'percentage' => $total_bets > 0 ? round(($trends['home_bets'] / $total_bets) * 100, 2) : 0,
                'stake' => floatval($trends['home_stake'])
            ],
            'draw' => [
                'bets' => intval($trends['draw_bets']),
                'percentage' => $total_bets > 0 ? round(($trends['draw_bets'] / $total_bets) * 100, 2) : 0,
                'stake' => floatval($trends['draw_stake'])
            ],
            'away' => [
                'bets' => intval($trends['away_bets']),
                'percentage' => $total_bets > 0 ? round(($trends['away_bets'] / $total_bets) * 100, 2) : 0,
                'stake' => floatval($trends['away_stake'])
            ]
        ],
        'totals' => [
            'bets' => $total_bets,
            'stake' => $total_stake
        ]
    ];
}

// Get popular bets (most bet on matches)
function get_popular_bets($limit = 5) {
    global $conn;
    
    $sql = "SELECT 
            m.id as match_id,
            m.start_time,
            h.name as home_team,
            a.name as away_team,
            c.name as championship,
            COUNT(DISTINCT b.id) as total_bets,
            SUM(b.stake) as total_stake
            FROM matches m
            JOIN teams h ON m.home_team_id = h.id
            JOIN teams a ON m.away_team_id = a.id
            LEFT JOIN championships c ON m.championship_id = c.id
            JOIN bet_selections bs ON m.id = bs.match_id
            JOIN bets b ON bs.bet_id = b.id
            WHERE m.start_time > NOW()
            GROUP BY m.id
            ORDER BY total_bets DESC
            LIMIT ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $limit);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $popular = [];
    while ($row = $result->fetch_assoc()) {
        $popular[] = [
            'match_id' => $row['match_id'],
            'start_time' => $row['start_time'],
            'home_team' => $row['home_team'],
            'away_team' => $row['away_team'],
            'championship' => $row['championship'],
            'betting_stats' => [
                'total_bets' => intval($row['total_bets']),
                'total_stake' => floatval($row['total_stake'])
            ]
        ];
    }
    
    return $popular;
}

// Handle endpoints
$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['REQUEST_URI'],'/'));
$endpoint = array_pop($request);

switch ($method) {
    case 'GET':
        if (isset($_GET['match_id'])) {
            $match_id = intval($_GET['match_id']);
            $response = get_match_betting_trends($match_id);
            echo json_encode($response);
        } else if ($endpoint === 'popular') {
            $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 5;
            $response = get_popular_bets($limit);
            echo json_encode($response);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid request parameters']);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}