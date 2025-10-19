<?php
require_once __DIR__ . '/../_auth.php';
require_once __DIR__ . '/../config.php';

// Get predictions for a specific match
function get_match_predictions($match_id) {
    global $conn;
    
    $sql = "SELECT p.*, 
            m.home_team_id, m.away_team_id,
            h.name as home_team_name, a.name as away_team_name,
            c.name as championship_name
            FROM match_predictions p
            JOIN matches m ON p.match_id = m.id
            JOIN teams h ON m.home_team_id = h.id
            JOIN teams a ON m.away_team_id = a.id
            LEFT JOIN championships c ON m.championship_id = c.id
            WHERE p.match_id = ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $match_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $predictions = [];
    while ($row = $result->fetch_assoc()) {
        $predictions[] = [
            'id' => $row['id'],
            'match_id' => $row['match_id'],
            'prediction_type' => $row['prediction_type'],
            'confidence' => $row['confidence'],
            'explanation' => $row['explanation'],
            'accuracy' => $row['accuracy'],
            'odds' => $row['odds'],
            'match' => [
                'home_team' => [
                    'id' => $row['home_team_id'],
                    'name' => $row['home_team_name']
                ],
                'away_team' => [
                    'id' => $row['away_team_id'],
                    'name' => $row['away_team_name']
                ],
                'championship' => $row['championship_name']
            ]
        ];
    }
    
    return $predictions;
}

// Get all recent predictions with pagination
function get_recent_predictions($page = 1, $per_page = 10) {
    global $conn;
    
    $offset = ($page - 1) * $per_page;
    
    $sql = "SELECT p.*, 
            m.start_time, m.home_team_id, m.away_team_id,
            h.name as home_team_name, a.name as away_team_name,
            c.name as championship_name
            FROM match_predictions p
            JOIN matches m ON p.match_id = m.id
            JOIN teams h ON m.home_team_id = h.id
            JOIN teams a ON m.away_team_id = a.id
            LEFT JOIN championships c ON m.championship_id = c.id
            ORDER BY m.start_time DESC
            LIMIT ? OFFSET ?";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $per_page, $offset);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $predictions = [];
    while ($row = $result->fetch_assoc()) {
        $predictions[] = [
            'id' => $row['id'],
            'match_id' => $row['match_id'],
            'prediction_type' => $row['prediction_type'],
            'confidence' => $row['confidence'],
            'explanation' => $row['explanation'],
            'accuracy' => $row['accuracy'],
            'odds' => $row['odds'],
            'match' => [
                'start_time' => $row['start_time'],
                'home_team' => [
                    'id' => $row['home_team_id'],
                    'name' => $row['home_team_name']
                ],
                'away_team' => [
                    'id' => $row['away_team_id'],
                    'name' => $row['away_team_name']
                ],
                'championship' => $row['championship_name']
            ]
        ];
    }
    
    // Get total count for pagination
    $count_sql = "SELECT COUNT(*) as count FROM match_predictions";
    $count_result = $conn->query($count_sql);
    $total = $count_result->fetch_assoc()['count'];
    
    return [
        'predictions' => $predictions,
        'pagination' => [
            'current_page' => $page,
            'per_page' => $per_page,
            'total' => $total,
            'total_pages' => ceil($total / $per_page)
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
            $response = get_match_predictions($match_id);
        } else {
            $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
            $per_page = isset($_GET['per_page']) ? intval($_GET['per_page']) : 10;
            $response = get_recent_predictions($page, $per_page);
        }
        echo json_encode($response);
        break;
        
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}