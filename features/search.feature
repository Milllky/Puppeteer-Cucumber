Feature: Cinema booking page tests
    Background: 
        Given User goes to cinema page "https://qamid.tmweb.ru/client/index.php"
        And clicks data "a:nth-child(4)"
        And clicks movie ".movie-seances__time[href='#'][data-seance-id='199']"
    Scenario: Ordinary tickets is booked successfully
        Given user chooses ordinary ticket "div:nth-child(4) span:nth-child(3)"
        When user books ticket by ".acceptin-button"
        Then user sees ordinary ticket book confirmation "4/3"
    Scenario: "VIP tickets is booked successfully"
        Given user chooses VIP ticket "div:nth-child(7) span:nth-child(6)"
        When user books ticket by ".acceptin-button"
        Then user sees VIP ticket book confirmation "7/6"
    Scenario: Can't use allredy booked
        When user books allredy booked ticket "div:nth-child(5) span:nth-child(3)" 
        Then system throws error "Text is not available for selector: '.movie-seances__time[href='#'][data-seance-id='199']'" 