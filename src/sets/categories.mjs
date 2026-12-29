// The gallery reads categories in this order. Keep each family together,
// starting with the base icon, then its variants and opposite pairs.
export default {
  general: ['General', 'home', `
    home home-plus home-check home-heart home-window home-lock home-search home-star
    search search-check search-x search-more
    heart heart-plus heart-minus heart-check heart-sparkle
    star sparkles
    bookmark bookmark-plus bookmark-minus bookmark-check bookmark-heart bookmark-list bookmark-clock bookmark-star bookmark-x
    eye eye-off
    settings sliders filter filter-plus filter-x
    toggle-left toggle-right
    grid grid-compact grid-plus grid-check grid-edit grid-x
    list list-check list-ordered list-plus list-minus list-search list-filter list-x
    layers menu
    tabs input-field dropdown table accordion carousel
    panel-left-open panel-left-close panel-right-open panel-right-close
    loader loader-dots progress-bar hourglass
    more more-vertical more-circle more-square
    grip-horizontal grip-vertical
    flag pin pin-off cursor-click hand reduced-motion
  `],
  actions: ['Actions', 'edit', `
    plus plus-circle plus-square plus-minus
    minus minus-circle minus-square equal
    check check-circle check-square check-check
    close x-circle x-square ban
    edit save-as
    trash trash-restore trash-x trash-empty trash-clock
    copy copy-check copy-x copy-link copy-code duplicate paste cut replace
    select-all deselect move
    group ungroup bring-to-front send-to-back
    download upload share
    import export sync
    link link-plus link-check link-x unlink
    log-in log-out
    undo undo-circle redo redo-circle history
    reply forward
    backspace enter
    zoom-in zoom-out focus
    maximize shrink fullscreen
  `],
  datetime: ['Date & Time', 'calendar', `
    calendar calendar-plus calendar-minus calendar-check calendar-x calendar-day calendar-range
    calendar-week calendar-month calendar-previous calendar-next
    calendar-clock calendar-search calendar-heart calendar-star
    clock clock-fast alarm-clock alarm-plus alarm-check alarm-x stopwatch timer
  `],
  notifications: ['Notifications', 'bell', `
    bell bell-plus bell-minus bell-check bell-alert
    bell-x bell-ring bell-snooze bell-dot bell-heart
    alert alert-circle info help
    megaphone
  `],

  arrows: ['Arrows', 'arrow-right', `
    arrow-left arrow-right arrow-up arrow-down
    arrow-up-left arrow-up-right arrow-down-left arrow-down-right
    arrow-to-left arrow-to-right arrow-to-up arrow-to-down
    arrow-left-circle arrow-right-circle arrow-up-circle arrow-down-circle
    arrow-up-left-circle arrow-up-right-circle arrow-down-left-circle arrow-down-right-circle
    arrow-left-square arrow-right-square arrow-up-square arrow-down-square
    corner-up-right corner-right-down corner-down-left corner-left-up
    u-turn-up u-turn-down
    move-horizontal move-vertical
    swap swap-vertical
    rotate-left rotate-right
    sort-ascending sort-descending
  `],
  navigation: ['Navigation', 'compass', `
    navigation compass
    chevron-left chevron-right chevron-up chevron-down
    chevron-left-circle chevron-right-circle chevron-up-circle chevron-down-circle
    chevrons-left chevrons-right chevrons-up chevrons-down
    expand minimize
    external-link refresh
  `],
  users: ['Users', 'user', `
    user user-plus user-minus user-check user-x user-heart user-edit user-alert user-circle
    user-square user-card user-scan user-search user-clock user-settings
    user-lock user-shield user-key user-ban
    user-star user-crown user-tag user-pin
    user-message user-online user-offline
    user-mail user-download user-upload user-more user-share user-code
    user-voice user-question user-book user-off user-tie
    users users-plus users-minus users-check users-group
    users-switch users-chat users-link users-tree users-search users-shield users-x users-heart contact
  `],
  communication: ['Communication', 'chat', `
    chat chat-plus chat-check chat-x chat-heart chat-alert chat-typing chat-bolt
    chat-minus chat-text chat-pin chat-star chat-search chat-clock chat-lock chat-edit
    chat-voice chat-image chat-user chat-question chat-reply chat-forward chat-smile chat-off
    messages mention-bubble quote send
    mail mail-open mail-plus mail-check mail-x mail-heart mail-unread mail-more
    mail-minus mail-alert mail-star mail-search mail-lock mail-clock mail-send mail-download mail-edit mail-off
    mailbox at-sign
    inbox inbox-in inbox-out
    phone phone-call phone-plus phone-check phone-x phone-incoming phone-outgoing
    phone-minus phone-pause phone-forwarded phone-missed phone-clock phone-off phone-end
    voicemail dialpad headset
  `],
  emoji: ['Emoji', 'smile', `
    smile frown
    face-neutral face-laugh face-wink face-surprised face-angry face-sleep
    face-love face-star face-cool face-cry face-dizzy face-confused face-kiss face-zipper face-tongue face-blush
    thumbs-up thumbs-down
  `],
  files: ['Files', 'folder', `
    folder folder-open folder-plus folder-minus folder-check folder-x folder-heart
    folder-download folder-upload folder-lock
    folder-key folder-search folder-edit folder-share folder-clock folder-star folder-link
    folder-image folder-code folder-music folder-cloud folder-user
    folder-move folder-tree folder-sync folder-archive folder-more folder-video folder-warning folder-list
    file file-text file-plus file-minus file-check file-x file-heart file-download file-upload
    file-edit file-code file-video file-spreadsheet file-archive
    file-image file-audio file-pdf file-scan file-signature file-chart file-list
    file-search file-clock file-star file-share file-link file-copy file-arrow-right
    file-lock file-shield file-warning file-question
    file-user file-key file-music file-cloud file-sync file-more files
    clipboard clipboard-plus clipboard-check clipboard-x clipboard-alert clipboard-list
    clipboard-minus clipboard-search clipboard-clock clipboard-edit clipboard-heart
    paperclip save archive
    database database-plus database-minus database-check
    database-lock database-upload database-download database-search database-x
    hard-drive
    cloud cloud-plus cloud-check cloud-x cloud-download cloud-upload cloud-lock cloud-more
    cloud-search cloud-sync cloud-share cloud-alert cloud-link cloud-code
  `],
  weather: ['Weather', 'cloud-sun', `
    cloud-sun cloud-moon cloud-rain cloud-drizzle cloud-hail cloud-snow
    cloud-lightning cloud-wind cloud-fog
    sun sun-rain sun-haze sunrise sunset
    moon moon-rain half-moon full-moon
    solar-eclipse shooting-star constellation comet aurora
    fog wind wind-turbine windsock weather-vane
    lightning thunderstorm heavy-rain
    raindrops rain-gauge umbrella rainbow
    droplet humidity barometer
    thermometer temperature-high temperature-low
    snowflake icicles heatwave uv-index
    tornado hurricane sandstorm
    waves high-tide water-level flood
  `],
  maps: ['Maps', 'map', `
    globe globe-stand globe-pin
    map map-pin-check map-pin-plus map-pin-minus map-pin-x map-pin-heart map-pin-star
    map-pin-search map-pin-home map-pin-user map-pin-clock map-pin-flag
    map-layers map-search map-route
    location location-off location-live location-share locate locate-off
    route route-off route-alt signpost milestone
    turn-left turn-right fork-left fork-right roundabout
  `],

  photography: ['Photography', 'camera', `
    camera camera-plus camera-flash camera-timer
    aperture webcam
    image image-plus image-ai
    gallery crop
  `],
  media: ['Media', 'play', `
    play play-circle pause pause-circle stop stop-circle
    record eject
    skip-back skip-forward rewind fast-forward
    repeat repeat-one shuffle playlist
    video video-play video-pause video-ai video-off video-plus
    film film-reel film-strip
    clapperboard subtitles closed-captions audio-description picture-in-picture
  `],
  audio: ['Audio', 'music', `
    music music-note music-player music-ai
    headphones microphone microphone-off microphone-stand speaker smart-speaker
    volume mute equalizer
    radio podcast vinyl cassette
    voice-wave voice-ai text-to-speech
  `],

  shopping: ['Shopping', 'shopping-bag', `
    shopping-bag shopping-bag-add shopping-bag-remove shopping-bag-check shopping-bag-favorite shopping-bag-lock
    shopping-basket
    cart cart-add cart-remove cart-check cart-clear
    store store-pin cash-register
    tag tag-percent price-label
    ticket coupon gift gift-card
    t-shirt hoodie dress trousers sock cap hanger handbag wristwatch perfume
    package package-open package-add package-check package-return package-cancel
    truck truck-fast hand-truck pallet fragile
  `],
  business: ['Business', 'briefcase', `
    briefcase briefcase-plus briefcase-check briefcase-search briefcase-lock
    kanban gantt roadmap timesheet
    strategy target presentation
    handshake contract stamp
    employee-badge award
    necktie office-chair meeting-room
    calculator percent
    receipt receipt-check receipt-cancel receipt-plus receipt-search receipt-refund receipt-percent receipt-clock
    invoice invoice-send invoice-download
    budget balance-scale
  `],
  finance: ['Finance', 'wallet', `
    wallet wallet-add wallet-remove wallet-send wallet-receive
    credit-card card-add card-remove card-check card-decline card-lock
    contactless payment-terminal split-payment recurring-payment
    bank bank-transfer atm deposit withdraw checkbook
    investment stock bond interest-rate
    piggy-bank savings-jar safe
    coins banknote cash-stack money-roll money-bag
    exchange currency-convert
    dollar rupiah euro pound yen rupee ruble won lira franc
    bitcoin ethereum
  `],
  charts: ['Charts', 'chart-bar', `
    chart-bar chart-bar-horizontal chart-bar-stacked chart-bar-grouped
    chart-line chart-line-dashed chart-spline chart-step chart-area chart-area-stacked chart-mixed
    chart-pie chart-donut chart-radar
    chart-scatter chart-bubble chart-heatmap chart-treemap
    chart-range chart-candlestick chart-waterfall chart-funnel
    chart-gauge chart-pyramid chart-histogram chart-box-plot chart-polar
    chart-sankey chart-bullet chart-pareto
    trending-up trending-down
  `],

  devices: ['Devices', 'monitor', `
    monitor monitor-check monitor-play monitor-code monitor-chart monitor-split
    laptop laptop-lock
    pc-tower cpu ram graphics-card
    keyboard mouse printer
    smartphone smartphone-plus smartphone-check smartphone-x smartphone-alert
    tablet smartwatch e-reader drawing-tablet
    projector smart-tv remote-control earbuds
    battery battery-low battery-medium battery-full battery-charging battery-alert battery-empty
    power power-bank plug wireless-charger
    usb-c usb-stick memory-card
    gamepad joystick handheld-console arcade-machine game-cartridge racing-wheel directional-pad
  `],
  security: ['Security', 'shield', `
    shield shield-plus shield-minus shield-check shield-x shield-alert shield-off
    shield-keyhole shield-lock shield-user shield-heart shield-star
    shield-bolt shield-search shield-clock shield-refresh shield-code shield-globe
    lock lock-plus lock-minus lock-check lock-x lock-alert
    lock-clock lock-search lock-reset lock-keyhole lock-open-keyhole unlock
    key key-round key-plus key-x security-key passkey
    password password-show password-hide password-check password-reset
    otp two-factor authenticator recovery-codes
    fingerprint fingerprint-check fingerprint-off face-scan
    incognito firewall security-camera
  `],
  connectivity: ['Connectivity', 'wifi', `
    wifi wifi-low wifi-medium wifi-off
    wifi-lock wifi-check wifi-x wifi-plus wifi-alert wifi-search wifi-router hotspot
    bluetooth bluetooth-connected bluetooth-search bluetooth-off
    signal-bars signal-low signal-medium signal-off mobile-data airplane-mode
    sim-card dual-sim esim
    network network-switch ethernet ethernet-port
    cable usb
    antenna-tower broadcast satellite satellite-dish radar
    nfc cast screen-share
  `],
  developer: ['Developer', 'code', `
    code code-square code-comment code-diff code-hash code-ai indent-code
    terminal terminal-split terminal-play terminal-check terminal-x command
    braces brackets parentheses
    variable function binary regex
    bug bug-check bug-off breakpoint test-check
    browser browser-plus browser-check browser-error browser-lock browser-code browser-search
    browser-minus browser-refresh browser-download browser-tabs
    server server-rack server-check server-error server-plus server-lock server-clock
    git-branch git-branch-plus git-fork git-commit git-merge git-compare
    git-push git-pull git-pull-request git-pull-request-closed git-tag git-revert
    repository pipeline workflow rocket
    api webhook sitemap state-machine
    container modules extension
  `],
  ai: ['AI & tech', 'robot', `
    robot robot-happy robot-sad robot-sleep robot-typing robot-error robot-vacuum
    robot-heart robot-wink robot-thinking robot-code robot-off
    chatbot ai-assistant ai-agent ai-safety ai-memory ai-chip ai-model
    brain neural-network connected-nodes model-routing training-data token embeddings model-tuning decision-tree
    prompt-ai prompt-library prompt-play prompt-plus prompt-history
    summarize-ai translate-ai expand-ai erase-ai write-ai magnifier-ai magic-wand language
    automation circuit-board smart-sensor
    vision hand-tracking vr-headset hologram drone
    qr-code barcode barcode-scan
    scan-barcode scan-qr scan-line scan-check scan-eye scan-object scan-text
    scan-card scan-document scan-search scan-target scan-heart
  `],
  design: ['Design', 'pen-tool', `
    pen-tool vector brush scissors cursor
    palette color-swatch eyedropper paint-bucket
    gradient contrast blend opacity
    shapes polygon corner-radius sticker
    frame artboard component
    transform flip-horizontal flip-vertical
    typography text-box text-bold text-italic text-underline text-strikethrough
    text-case text-size text-line-height text-justify text-ai text-increase text-decrease
    align-left align-center align-right
    align-objects-left align-objects-center align-objects-right
    align-objects-top align-objects-middle align-objects-bottom
    layout-columns layout-rows layout-sidebar layout-header layout-dashboard
    layout-masonry layout-feed layout-split
  `],

  transport: ['Transport', 'car', `
    car car-key car-battery
    taxi pickup-truck camper-trailer
    bus bus-stop
    motorcycle motorcycle-helmet scooter bicycle
    tractor forklift
    train train-ticket tram railway-track cable-car
    plane plane-takeoff plane-landing helicopter hot-air-balloon parachute
    boarding-pass passport suitcase suitcase-check luggage-tag
    airport-tower departure-board baggage-claim
    ship ferry sailboat speedboat kayak submarine anchor life-buoy
    steering-wheel speedometer seat seat-belt tire engine
    fuel fuel-can charging-station
    parking parking-meter parking-off
    road road-sign road-tunnel road-curve suspension-bridge
    traffic-light traffic-cone traffic-barrier
    railway-crossing highway toll-booth
  `],
  food: ['Food & drink', 'coffee', `
    coffee teapot tea-bag drink milk
    utensils chef-hat cooking-pot
    bread cheese fried-egg
    pizza burger french-fries taco
    rice-bowl noodles dumpling sushi
    drumstick steak
    apple pear peach banana grapes cherries strawberry
    watermelon pineapple lemon orange-slice avocado
    carrot corn broccoli tomato bell-pepper chili-pepper garlic eggplant
    cake cupcake doughnut cookie chocolate ice-cream honey-jar
  `],
  education: ['Education', 'graduation-cap', `
    graduation-cap diploma ribbon-scroll
    school school-bell school-bus student-id class-schedule chalkboard backpack
    book book-open book-audio notebook library-books dictionary
    letter-blocks flashcards spell-check exam
    pencil pencil-cup pencil-case pencil-sharpener
    fountain-pen quill highlighter eraser glue
    ruler set-square protractor drawing-compass
    abacus square-root pi division venn-diagram
    science-fair microscope safety-goggles
    test-tube test-tube-rack flask chemistry-beaker pipette
    atom molecule dna magnet light-bulb
    planet telescope observatory
  `],
  health: ['Health', 'heartbeat', `
    heartbeat pulse pulse-monitor
    hospital hospital-bed hospital-sign
    medical-cross medical-shield medical-pin medical-folder medical-record medical-thermometer
    ambulance emergency-siren first-aid
    nurse-cap stethoscope syringe bandage cotton-swab
    blood-drop blood-bag blood-test iv-drip
    pharmacy prescription medicine-bottle
    pill pill-box tablet-pill blister-pack
    saline-spray inhaler oxygen-tank
    lungs virus face-mask
    bone x-ray crutch wheelchair ramp white-cane
    tooth toothbrush dental-floss
    accessibility braille
    ear ear-off hearing-aid hearing-loop glasses eye-chart low-vision
    weighing-scale awareness-ribbon
  `],
  property: ['Home & living', 'building', `
    building apartment skyscraper townhouse cottage hotel
    castle church mosque lighthouse
    factory warehouse barn garage
    construction-crane floor-plan for-sale
    gate fence
    door door-closed doorbell window
    stairs elevator
    sofa armchair stool desk bed wardrobe dresser
    floor-lamp table-lamp pendant-light
    fan ceiling-fan air-conditioner radiator
    refrigerator cooktop oven microwave
    washing-machine bathtub shower toilet sink mirror
  `],
  sports: ['Sports', 'football', `
    football soccer-field goal american-football
    basketball volleyball
    baseball baseball-bat
    tennis-ball tennis-racket table-tennis shuttlecock
    golf archery bowling billiards
    running running-shoe racetrack finish-flag
    swimming swim-goggles surfboard
    boxing-glove boxing-ring
    dumbbell barbell kettlebell weight-plate gym-bench jump-rope yoga-mat
    skateboard skis hockey-stick
    stadium scoreboard whistle podium trophy medal
    chessboard chess-king chess-queen chess-bishop chess-knight chess-rook chess-pawn
    dice dice-d20 domino playing-card playing-cards poker-chip
    sword swords potion treasure-chest gem crosshair ghost health-bar
  `],
  nature: ['Nature', 'leaf', `
    tree pine-tree palm-tree bonsai bamboo forest
    leaf sprout acorn clover grass wheat
    flower tulip lotus cactus mushroom
    mountain hills volcano island
    river waterfall coral shell
    campfire
  `],
  animals: ['Animals', 'paw-print', `
    cat dog guide-dog rabbit paw-print
    bear panda fox
    bird owl penguin feather bat
    butterfly bee ladybug dragonfly snail
    frog turtle fish whale jellyfish octopus shrimp crab starfish
  `],
};
