<?php
require_once __DIR__ . '/../_auth.php';
require_once __DIR__ . '/../config.php';

// Get team's overall statistics for the season
function get_team_season_stats($team_id, $season = null) {
    global $conn;
    
    if (!$season) {
        // Get current active season if not specified
        $season_sql = "SELECT season FROM championships 
                      ORDER BY created_at DESC LIMIT 1";
        $season_result = $conn->query($season_sql);
        $season = $season_result->fetch_assoc()['season'];
    }
    
    // Get team history record
    $sql = "SELECT * FROM team_history 
            WHERE team_id = ? AND season = ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("is", $team_id, $season);
    $stmt->execute();
    $history = $stmt->get_result()->fetch_assoc();
    
    // Get average statistics from team_statistics
    $stats_sql = "SELECT 
                  AVG(shots_total) as avg_shots,
                  AVG(shots_on_target) as avg_shots_on_target,
                  AVG(possession) as avg_possession,
                  AVG(pass_accuracy) as avg_pass_accuracy,
                  AVG(fouls_committed) as avg_fouls
                  FROM team_statistics ts
                  JOIN matches m ON ts.match_id = m.id
                  WHERE ts.team_id = ? 
                  AND m.start_time >= ?";
                  
    $season_start = substr($season, 0, 4) . '-01-01';
    $stmt = $conn->prepare($stats_sql);
    $stmt->bind_param("is", $team_id, $season_start);
    $stmt->execute();
    $stats = $stmt->get_result()->fetch_assoc();
    
    return [
        'season' => $season,
        'record' => [
            'matches_played' => $history['matches_played'],
            'wins' => $history['wins'],
            'draws' => $history['draws'],
            'losses' => $history['losses'],
            'goals_for' => $history['goals_for'],
            'goals_against' => $history['goals_against'],
            'points' => $history['points']
        ],
        'averages' => [
            'shots_per_game' => round(floatval($stats['avg_shots']), 1),
            'shots_on_target' => round(floatval($stats['avg_shots_on_target']), 1),
            'possession' => round(floatval($stats['avg_possession']), 1),
            'pass_accuracy' => round(floatval($stats['avg_pass_accuracy']), 1),
            'fouls_per_game' => round(floatval($stats['avg_fouls']), 1)
        ]
    ];
}

// Get league standings
function get_league_standings($championship_id, $season = null) {
    global $conn;
    
    if (!$season) {
        // Get current active season
        $season_sql = "SELECT season FROM championships 
                      WHERE id = ?";
        $stmt = $conn->prepare($season_sql);
        $stmt->bind_param("i", $championship_id);
        $stmt->execute();
        $season = $stmt->get_result()->fetch_assoc()['season'];
    }
    
    $sql = "SELECT 
            t.id, t.name, t.short_name, t.logo,
            th.matches_played, th.wins, th.draws, th.losses,
            th.goals_for, th.goals_against, th.points
            FROM teams t
            JOIN team_history th ON t.id = th.team_id
            WHERE t.championship_id = ?
            AND th.season = ?
            ORDER BY th.points DESC, 
                     (th.goals_for - th.goals_against) DESC,
                     th.goals_for DESC";
                     
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("is", $championship_id, $season);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $standings = [];
    $position = 1;
    
    while ($row = $result->fetch_assoc()) {
        $standings[] = [
            'position' => $position++,
            'team' => [
                'id' => $row['id'],
                'name' => $row['name'],
                'short_name' => $row['short_name'],
                'logo' => $row['logo']
            ],
            'stats' => [
                'matches_played' => $row['matches_played'],
                'wins' => $row['wins'],
                'draws' => $row['draws'],
                'losses' => $row['losses'],
                'goals_for' => $row['goals_for'],
                'goals_against' => $row['goals_against'],
                'goal_difference' => $row['goals_for'] - $row['goals_against'],
                'points' => $row['points']
            ]
        ];
    }
    
    return [
        'championship_id' => $championship_id,
        'season' => $season,
        'standings' => $standings
    ];
}

// Get team comparison (for match preview)
function get_team_comparison($team1_id, $team2_id) {
    global $conn;
    
    // Get season stats for both teams
    $team1_stats = get_team_season_stats($team1_id);
    $team2_stats = get_team_season_stats($team2_id);
    
    // Get head to head record
    $h2h_sql = "SELECT * FROM head_to_head 
                WHERE (team1_id = ? AND team2_id = ?)
                OR (team1_id = ? AND team2_id = ?)";
                
    $stmt = $conn->prepare($h2h_sql);
    $stmt->bind_param("iiii", $team1_id, $team2_id, $team2_id, $team1_id);
    $stmt->execute();
    $h2h = $stmt->get_result()->fetch_assoc();
    
    // Normalize h2h data
    $h2h_stats = $h2h ? [
        'matches_played' => $h2h['matches_played'],
        'team1_wins' => $h2h['team1_id'] == $team1_id ? $h2h['team1_wins'] : $h2h['team2_wins'],
        'team2_wins' => $h2h['team1_id'] == $team1_id ? $h2h['team2_wins'] : $h2h['team1_wins'],
        'draws' => $h2h['draws']
    ] : null;
    
    return [
        'team1' => $team1_stats,
        'team2' => $team2_stats,
        'head_to_head' => $h2h_stats
    ];
}

// Handle endpoints
$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['REQUEST_URI'],'/'));
$endpoint = array_pop($request);

switch ($method) {
    case 'GET':
        switch ($endpoint) {
            case 'team':
                if (isset($_GET['team_id'])) {
                    $team_id = intval($_GET['team_id']);
                    $season = isset($_GET['season']) ? $_GET['season'] : null;
                    $response = get_team_season_stats($team_id, $season);
                    echo json_encode($response);
                } else {
                    http_response_code(400);
                    echo json_encode(['error' => 'Team ID is required']);
                }
                break;
                
            case 'standings':
                if (isset($_GET['championship_id'])) {
                    $championship_id = intval($_GET['championship_id']);
                    $season = isset($_GET['season']) ? $_GET['season'] : null;
                    $response = get_league_standings($championship_id, $season);
                    echo json_encode($response);
                } else {
                    http_response_code(400);
                    echo json_encode(['error' => 'Championship ID is required']);
                }
                break;
                
            case 'comparison':
                if (isset($_GET['team1_id']) && isset($_GET['team2_id'])) {
                    $team1_id = intval($_GET['team1_id']);
                    $team2_id = intval($_GET['team2_id']);
                    $response = get_team_comparison($team1_id, $team2_id);
                    echo json_encode($response);
                } else {
                    http_response_code(400);
                    echo json_encode(['error' => 'Both team IDs are required']);
                }
                break;
                
            default:
                http_response_code(404);
                echo json_encode(['error' => 'Endpoint not found']);
                break;
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}