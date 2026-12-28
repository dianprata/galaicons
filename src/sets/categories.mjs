// The gallery reads categories in this order. Keep each family together,
// starting with the base icon, then its variants and opposite pairs.
export default {
  general: ['General', 'home', `
    home home-plus home-check home-heart home-window
    search search-check search-x search-more
    heart heart-plus heart-minus heart-check heart-sparkle
    star sparkles
    bookmark bookmark-plus bookmark-minus bookmark-check bookmark-heart bookmark-list
    eye eye-off
    settings sliders filter
    grid list layers menu
    more more-vertical more-circle more-square
    grip-horizontal grip-vertical
    flag pin
  `],
  actions: ['Actions', 'edit', `
    plus plus-circle plus-square plus-minus
    minus minus-circle minus-square equal
    check check-circle check-square check-check
    close x-circle x-square ban
    edit trash
    copy copy-check copy-x
    download upload share
    link unlink
    log-in log-out
    undo redo
    reply forward
    backspace enter
    zoom-in zoom-out focus
  `],
  datetime: ['Date & Time', 'calendar', `
    calendar calendar-plus calendar-minus calendar-check calendar-x calendar-day calendar-range
    clock alarm-clock alarm-plus alarm-check alarm-x stopwatch
  `],
  notifications: ['Notifications', 'bell', `
    bell bell-plus bell-minus bell-check bell-alert
    alert alert-circle info help
    megaphone
  `],

  arrows: ['Arrows', 'arrow-right', `
    arrow-left arrow-right arrow-up arrow-down
    arrow-up-left arrow-up-right arrow-down-left arrow-down-right
    arrow-to-left arrow-to-right arrow-to-up arrow-to-down
    arrow-left-circle arrow-right-circle arrow-up-circle arrow-down-circle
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
    chevrons-left chevrons-right chevrons-up chevrons-down
    expand minimize
    external-link refresh
  `],
  users: ['Users', 'user', `
    user user-plus user-minus user-check user-x user-heart user-edit user-alert user-circle
    users contact
  `],
  communication: ['Communication', 'chat', `
    chat chat-plus chat-check chat-x chat-heart chat-alert chat-typing chat-bolt
    messages mention-bubble quote send
    mail mail-open mail-plus mail-check mail-x mail-heart mail-unread mail-more
    mailbox at-sign
    inbox inbox-in inbox-out
    phone phone-call phone-plus phone-check phone-x phone-incoming phone-outgoing
  `],
  emoji: ['Emoji', 'smile', `
    smile frown
    face-neutral face-laugh face-wink face-surprised face-angry face-sleep
    thumbs-up thumbs-down
  `],
  files: ['Files', 'folder', `
    folder folder-open folder-plus folder-minus folder-check folder-x folder-heart
    folder-download folder-upload folder-lock
    file file-text file-plus file-minus file-check file-x file-heart file-download file-upload
    file-edit file-code file-video file-spreadsheet file-archive files
    clipboard clipboard-plus clipboard-check clipboard-x clipboard-alert clipboard-list
    paperclip save archive
    database database-plus database-minus database-check
    hard-drive
    cloud cloud-plus cloud-check cloud-x cloud-download cloud-upload cloud-lock cloud-more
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
    globe globe-stand
    map map-pin-check
    location locate
    route signpost milestone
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
    video video-play video-pause video-ai
    film film-reel film-strip
    clapperboard subtitles picture-in-picture
  `],
  audio: ['Audio', 'music', `
    music music-note music-player music-ai
    headphones microphone speaker smart-speaker
    volume mute equalizer
    radio podcast vinyl cassette
    voice-wave voice-ai
  `],

  shopping: ['Shopping', 'shopping-bag', `
    shopping-bag shopping-bag-add shopping-bag-remove shopping-bag-check shopping-bag-favorite shopping-bag-lock
    shopping-basket
    cart cart-add cart-remove cart-check cart-clear
    store store-pin cash-register
    tag tag-percent price-label
    ticket coupon gift gift-card
    package package-open package-add package-check package-return package-cancel
    truck truck-fast hand-truck pallet fragile
  `],
  business: ['Business', 'briefcase', `
    briefcase award
    calculator percent
    receipt receipt-check receipt-cancel invoice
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
    chart-bar chart-line chart-area chart-pie chart-donut
    trending-up trending-down
  `],

  devices: ['Devices', 'monitor', `
    monitor monitor-check monitor-play monitor-code monitor-chart monitor-split
    laptop laptop-lock
    pc-tower cpu
    keyboard mouse printer
    smartphone smartphone-plus smartphone-check smartphone-x smartphone-alert
    tablet smartwatch
    battery battery-low battery-medium battery-full battery-charging battery-alert
    power plug wireless-charger
    usb-c usb-stick memory-card
  `],
  security: ['Security', 'shield', `
    shield shield-plus shield-check shield-x shield-alert shield-keyhole
    lock unlock
    key password fingerprint face-scan
  `],
  connectivity: ['Connectivity', 'wifi', `
    wifi wifi-router hotspot
    bluetooth ethernet
    signal-bars sim-card
    satellite radar
  `],
  developer: ['Developer', 'code', `
    code code-square code-comment code-diff code-hash code-ai indent-code
    terminal terminal-split command
    braces brackets parentheses
    variable function binary regex
    bug breakpoint test-check
    browser browser-plus browser-check browser-error browser-lock browser-code browser-search
    server server-rack server-check server-error
    git-branch git-branch-plus git-fork git-commit git-merge git-compare
    git-pull-request git-pull-request-closed
    repository pipeline workflow rocket
    api webhook sitemap state-machine
    container modules extension
  `],
  ai: ['AI & tech', 'robot', `
    robot robot-happy robot-sad robot-sleep robot-typing robot-error robot-vacuum
    chatbot ai-assistant ai-chip ai-model
    brain neural-network connected-nodes model-routing training-data token
    prompt-ai write-ai magnifier-ai magic-wand language
    automation circuit-board smart-sensor
    vision hand-tracking vr-headset hologram drone
    qr-code barcode barcode-scan
    scan-barcode scan-qr scan-line scan-check scan-eye scan-object scan-text
  `],
  design: ['Design', 'pen-tool', `
    pen-tool vector brush scissors cursor
    palette color-swatch eyedropper paint-bucket
    gradient contrast blend opacity
    shapes polygon corner-radius sticker
    frame artboard component
    transform flip-horizontal flip-vertical
    typography text-box text-bold text-italic text-underline text-strikethrough
    text-case text-size text-line-height text-justify text-ai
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
    train tram railway-track cable-car
    plane helicopter hot-air-balloon parachute
    boarding-pass passport suitcase
    ship sailboat speedboat kayak submarine anchor life-buoy
    steering-wheel speedometer seat-belt tire engine
    fuel fuel-can charging-station
    parking parking-meter
    road road-sign road-tunnel suspension-bridge
    traffic-light traffic-cone traffic-barrier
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
    bone x-ray crutch wheelchair
    tooth toothbrush dental-floss
    ear hearing-aid glasses eye-chart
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
    dice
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
    cat dog rabbit paw-print
    bear panda fox
    bird owl penguin feather bat
    butterfly bee ladybug dragonfly snail
    frog turtle fish whale jellyfish octopus shrimp crab starfish
  `],
};
