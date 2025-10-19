<?php
require_once __DIR__ . '/../_auth.php';
require_once __DIR__ . '/../config.php';

// Get team statistics for a match
function get_team_match_stats($match_id, $team_id) {
    global $conn;
    
    $sql = "SELECT * FROM team_statistics 
            WHERE match_id = ? AND team_id = ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $match_id, $team_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    return $result->fetch_assoc();
}

// Get head-to-head statistics
function get_head_to_head($team1_id, $team2_id) {
    global $conn;
    
    // First try one way
    $sql = "SELECT * FROM head_to_head 
            WHERE (team1_id = ? AND team2_id = ?)
            OR (team1_id = ? AND team2_id = ?)";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("iiii", $team1_id, $team2_id, $team2_id, $team1_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($row = $result->fetch_assoc()) {
        // Normalize the response so team1 is always the requested team1
        if ($row['team1_id'] == $team1_id) {
            return [
                'matches_played' => $row['matches_played'],
                'team1_wins' => $row['team1_wins'],
                'team2_wins' => $row['team2_wins'],
                'draws' => $row['draws']
            ];
        } else {
            return [
                'matches_played' => $row['matches_played'],
                'team1_wins' => $row['team2_wins'],
                'team2_wins' => $row['team1_wins'],
                'draws' => $row['draws']
            ];
        }
    }
    
    return null;
}

// Get team's recent form (last 5 matches)
function get_team_form($team_id) {
    global $conn;
    
    $sql = "SELECT m.*, 
            h.name as home_team_name, a.name as away_team_name
            FROM matches m
            JOIN teams h ON m.home_team_id = h.id
            JOIN teams a ON m.away_team_id = a.id
            WHERE (home_team_id = ? OR away_team_id = ?)
            AND status = 'finished'
            ORDER BY start_time DESC
            LIMIT 5";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $team_id, $team_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $matches = [];
    while ($row = $result->fetch_assoc()) {
        $isHome = $row['home_team_id'] == $team_id;
        $teamScore = $isHome ? $row['home_score'] : $row['away_score'];
        $oppScore = $isHome ? $row['away_score'] : $row['home_score'];
        
        $outcome = $teamScore > $oppScore ? 'W' : ($teamScore < $oppScore ? 'L' : 'D');
        
        $matches[] = [
            'match_id' => $row['id'],
            'date' => $row['start_time'],
            'opponent' => $isHome ? $row['away_team_name'] : $row['home_team_name'],
            'score' => "$teamScore - $oppScore",
            'outcome' => $outcome
        ];
    }
    
    return $matches;
}

// Get comprehensive team statistics for the match page
function get_match_statistics($match_id) {
    global $conn;
    
    // Get the match details first
    $match_sql = "SELECT m.*, 
                h.name as home_team_name, a.name as away_team_name,
                c.name as championship_name
                FROM matches m
                JOIN teams h ON m.home_team_id = h.id
                JOIN teams a ON m.away_team_id = a.id
                LEFT JOIN championships c ON m.championship_id = c.id
                WHERE m.id = ?";
                
    $stmt = $conn->prepare($match_sql);
    $stmt->bind_param("i", $match_id);
    $stmt->execute();
    $match = $stmt->get_result()->fetch_assoc();
    
    if (!$match) {
        return null;
    }
    
    // Get statistics for both teams
    $home_stats = get_team_match_stats($match_id, $match['home_team_id']);
    $away_stats = get_team_match_stats($match_id, $match['away_team_id']);
    
    // Get head-to-head record
    $h2h = get_head_to_head($match['home_team_id'], $match['away_team_id']);
    
    // Get recent form for both teams
    $home_form = get_team_form($match['home_team_id']);
    $away_form = get_team_form($match['away_team_id']);
    
    return [
        'match' => [
            'id' => $match['id'],
            'start_time' => $match['start_time'],
            'status' => $match['status'],
            'home_team' => [
                'id' => $match['home_team_id'],
                'name' => $match['home_team_name']
            ],
            'away_team' => [
                'id' => $match['away_team_id'],
                'name' => $match['away_team_name']
            ],
            'championship' => $match['championship_name'],
            'score' => [
                'home' => $match['home_score'],
                'away' => $match['away_score']
            ],
            'minute' => $match['minute']
        ],
        'statistics' => [
            'home' => $home_stats,
            'away' => $away_stats
        ],
        'head_to_head' => $h2h,
        'form' => [
            'home' => $home_form,
            'away' => $away_form
        ]
    ];
}

// Handle endpoints
$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['REQUEST_URI'],'/'));
$endpoint = array_pop($request);

switch ($method) {
    case 'GET':
        if (isset($_GET['match_id'])) {
            $match_id = intval($_GET['match_id']);
            $response = get_match_statistics($match_id);
            if ($response) {
                echo json_encode($response);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Match not found']);
            }
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Match ID is required']);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}